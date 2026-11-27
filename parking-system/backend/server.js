/**
 * ============================================================================
 * PROJECT: SAMUEL.AI - HIGH CONCURRENCY WEBSOCKET & APB ENGINE
 * ARCHITECT: Samuel Hasiholan Omega Purba, S. Tr. T.
 * INSTITUTION: Politeknik Negeri Batam / BeruangLaut.ID
 * SPECIFICATION: Full-Duplex WS, Atomic POSIX Mutex, Zero-Loss Anti-Passback
 * ============================================================================
 */

const http = require('http');
const express = require('express');
const { WebSocketServer } = require('ws');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8080;
const MEMBERS_FILE = path.join(__dirname, 'members.json');
const LOGS_FILE = path.join(__dirname, 'logs.json');

const app = express();
app.use(express.json());

const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/gate/ws' });

// ----------------------------------------------------------------------------
// ASYNCHRONOUS RESOURCE MUTEX (PREVENTS RACE CONDITIONS PER CREDENTIAL)
// ----------------------------------------------------------------------------
class KeyedAsyncMutex {
    constructor() {
        this.queues = new Map();
    }

    async acquire(key) {
        if (!this.queues.has(key)) {
            this.queues.set(key, Promise.resolve());
        }

        let releaseLock;
        const currentPromise = this.queues.get(key);
        const nextPromise = new Promise(resolve => {
            releaseLock = resolve;
        });

        // Chain the queue promise
        this.queues.set(key, currentPromise.then(() => releaseLock));
        await currentPromise;

        return () => {
            releaseLock();
            if (this.queues.get(key) === nextPromise) {
                this.queues.delete(key);
            }
        };
    }
}

const apbMutex = new KeyedAsyncMutex();
const diskWriteMutex = new KeyedAsyncMutex();

// ----------------------------------------------------------------------------
// ATOMIC POSIX FILE SYSTEM PERSISTENCE
// ----------------------------------------------------------------------------
function initializeDatastores() {
    if (!fs.existsSync(MEMBERS_FILE)) {
        const seedMembers = {
            "E2000019": { name: "Samuel Hasiholan", vehicleType: "CAR", isInside: false, balance: 500000 },
            "A3B4C5D6": { name: "Polibatam Robotics 01", vehicleType: "CAR", isInside: false, balance: 250000 },
            "99887766": { name: "Guest Motorbike", vehicleType: "MOTOR", isInside: false, balance: 100000 }
        };
        fs.writeFileSync(MEMBERS_FILE, JSON.stringify(seedMembers, null, 2), 'utf-8');
    }

    if (!fs.existsSync(LOGS_FILE)) {
        fs.writeFileSync(LOGS_FILE, JSON.stringify([], null, 2), 'utf-8');
    }
}

initializeDatastores();

async function readDatastore(filePath) {
    const raw = await fs.promises.readFile(filePath, 'utf-8');
    return JSON.parse(raw);
}

async function writeAtomicJson(filePath, data) {
    const release = await diskWriteMutex.acquire(filePath);
    try {
        const tempPath = `${filePath}.${Date.now()}.${Math.random().toString(36).substr(2, 6)}.tmp`;
        const serialized = JSON.stringify(data, null, 2);
        await fs.promises.writeFile(tempPath, serialized, 'utf-8');
        await fs.promises.rename(tempPath, filePath);
    } finally {
        release();
    }
}

// ----------------------------------------------------------------------------
// ANTI-PASSBACK (APB) VALIDATION & TRANSACTION ENGINE
// ----------------------------------------------------------------------------
async function processCredentialVerification(gateRole, credType, payload) {
    const release = await apbMutex.acquire(payload);
    try {
        const members = await readDatastore(MEMBERS_FILE);
        const member = members[payload];

        // 1. Handling for Registered Member Accounts
        if (member) {
            const isCurrentlyInside = Boolean(member.isInside);

            // Entry Gate Validation
            if (gateRole === 'ENTRY') {
                if (isCurrentlyInside) {
                    // APB Violation: Attempting to enter while recorded as already inside
                    await logAudit(payload, credType, 'DENIED_APB_INSIDE', gateRole);
                    return {
                        authorized: false,
                        audioCode: 4, // APB Violation Audio
                        message: "Anti-Passback: Vehicle is already marked inside premises."
                    };
                }

                // Grant access and flip state
                member.isInside = true;
                member.lastEntryTimestamp = Date.now();
                await writeAtomicJson(MEMBERS_FILE, members);
                await logAudit(payload, credType, 'GRANTED_ENTRY', gateRole);

                return {
                    authorized: true,
                    audioCode: 2, // Access Granted Audio
                    message: `Welcome, ${member.name}. Entry recorded.`
                };
            }

            // Exit Gate Validation
            if (gateRole === 'EXIT') {
                if (!isCurrentlyInside) {
                    // APB Violation: Attempting to exit when recorded as outside
                    await logAudit(payload, credType, 'DENIED_APB_OUTSIDE', gateRole);
                    return {
                        authorized: false,
                        audioCode: 4, // APB Violation Audio
                        message: "Anti-Passback: Vehicle has no recorded entry."
                    };
                }

                member.isInside = false;
                member.lastExitTimestamp = Date.now();
                await writeAtomicJson(MEMBERS_FILE, members);
                await logAudit(payload, credType, 'GRANTED_EXIT', gateRole);

                return {
                    authorized: true,
                    audioCode: 2,
                    message: `Goodbye, ${member.name}. Exit recorded.`
                };
            }
        }

        // 2. Handling for Transient Ticket Barcodes
        if (credType === 'TICKET') {
            await logAudit(payload, credType, 'GRANTED_TICKET', gateRole);
            return {
                authorized: true,
                audioCode: 2,
                message: "Ticket accepted. Gate arm raised."
            };
        }

        // 3. Fallback: Unregistered Credential
        await logAudit(payload, credType, 'DENIED_UNKNOWN', gateRole);
        return {
            authorized: false,
            audioCode: 3, // Access Denied Audio
            message: "Unregistered credential rejected."
        };

    } finally {
        release();
    }
}

async function logAudit(credential, type, disposition, gate) {
    try {
        const logs = await readDatastore(LOGS_FILE);
        logs.push({
            timestamp: new Date().toISOString(),
            credential,
            type,
            disposition,
            gate
        });
        if (logs.length > 5000) {
            logs.shift(); // Bound memory footprint
        }
        await writeAtomicJson(LOGS_FILE, logs);
    } catch (err) {
        console.error("Audit write failure:", err);
    }
}

// ----------------------------------------------------------------------------
// WEBSOCKET CLIENT MANAGEMENT & REAL-TIME EVENT DISPATCH
// ----------------------------------------------------------------------------
wss.on('connection', (ws, req) => {
    const remoteAddr = req.socket.remoteAddress;
    console.log(`[WS] Client Connected from: ${remoteAddr}`);

    let gateRole = 'ENTRY'; // Defaults to ENTRY; negotiated upon handshake

    ws.on('message', async (messageBuffer) => {
        const startTime = process.hrtime.bigint();
        try {
            const raw = messageBuffer.toString('utf-8');
            const data = JSON.parse(raw);

            if (data.event === 'HANDSHAKE') {
                console.log(`[WS] Handshake established with device: ${data.deviceId} (${data.role})`);
                if (data.role && data.role.includes('EXIT')) {
                    gateRole = 'EXIT';
                }
                ws.send(JSON.stringify({ event: 'HANDSHAKE_ACK', status: 'SYNCHRONIZED' }));
                return;
            }

            if (data.event === 'VERIFY_CREDENTIAL') {
                const result = await processCredentialVerification(gateRole, data.type, data.payload);

                const responsePacket = {
                    event: 'AUTH_DECISION',
                    authorized: result.authorized,
                    audioCode: result.audioCode,
                    message: result.message
                };

                ws.send(JSON.stringify(responsePacket));

                const endTime = process.hrtime.bigint();
                const latencyMs = Number(endTime - startTime) / 1e6;
                console.log(`[AUTH] Ref: ${data.payload} | Latency: ${latencyMs.toFixed(3)} ms | Auth: ${result.authorized}`);
            }
        } catch (err) {
            console.error('[WS] Protocol error:', err);
            ws.send(JSON.stringify({
                event: 'AUTH_DECISION',
                authorized: false,
                audioCode: 3,
                message: "Internal server protocol error."
            }));
        }
    });

    ws.on('close', () => {
        console.log(`[WS] Connection closed: ${remoteAddr}`);
    });
});

server.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(` SAMUEL.AI BACKEND SERVER LISTENING ON PORT : ${PORT}`);
    console.log(` WEBSOCKET MOUNTED AT                      : /gate/ws`);
    console.log(`=======================================================`);
});
