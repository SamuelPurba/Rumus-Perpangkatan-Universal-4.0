#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Samuel.A.I - macOS Application Bundle (.app) & Release Package Generator
Author: Samuel Hasiholan Omega Purba, S. Tr. T. (ORCID: 0009-0003-8271-9214)
Affiliation: Politeknik Negeri Batam & BeruangLaut.ID
"""

import os
import sys
import shutil
import zipfile
import stat

if sys.stdout.encoding and sys.stdout.encoding.lower() != 'utf-8':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass

APP_NAME = "SamuelAI.app"
ZIP_NAME = "SamuelAI-macOS.zip"

INFO_PLIST_CONTENT = """<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>CFBundleDevelopmentRegion</key>
    <string>en</string>
    <key>CFBundleDisplayName</key>
    <string>Samuel.A.I</string>
    <key>CFBundleExecutable</key>
    <string>SamuelAI</string>
    <key>CFBundleIconFile</key>
    <string>AppIcon</string>
    <key>CFBundleIdentifier</key>
    <string>id.beruanglaut.samuelai</string>
    <key>CFBundleInfoDictionaryVersion</key>
    <string>6.0</string>
    <key>CFBundleName</key>
    <string>Samuel.A.I</string>
    <key>CFBundlePackageType</key>
    <string>APPL</string>
    <key>CFBundleShortVersionString</key>
    <string>4.0.0</string>
    <key>CFBundleSignature</key>
    <string>????</string>
    <key>CFBundleVersion</key>
    <string>4.0.0</string>
    <key>LSMinimumSystemVersion</key>
    <string>10.13.0</string>
    <key>NSHighResolutionCapable</key>
    <true/>
    <key>NSHumanReadableCopyright</key>
    <string>© 2026 Samuel Hasiholan Omega Purba, S. Tr. T. | Politeknik Negeri Batam &amp; BeruangLaut.ID</string>
</dict>
</plist>
"""

PKGINFO_CONTENT = "APPL????"

LAUNCHER_SCRIPT_CONTENT = """#!/bin/bash
# ==============================================================================
# Samuel.A.I - Universal Exponentiation Formula 4.0 (macOS Native Launcher)
# Author: Samuel Hasiholan Omega Purba, S. Tr. T. (ORCID: 0009-0003-8271-9214)
# Politeknik Negeri Batam & BeruangLaut.ID
# ==============================================================================

DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )/.." && pwd )"
RESOURCES="$DIR/Resources"
cd "$RESOURCES" || exit 1

# Detect sequential available port in range 3000..3025
PORT=3000
for p in $(seq 3000 3025); do
    if ! lsof -Pi :$p -sTCP:LISTEN -t >/dev/null 2>&1; then
        PORT=$p
        break
    fi
done

echo "Starting Samuel.A.I host on http://localhost:$PORT ..."

# Start background local HTTP host
SERVER_PID=""
if command -v python3 >/dev/null 2>&1; then
    python3 -m http.server $PORT --bind 127.0.0.1 >/dev/null 2>&1 &
    SERVER_PID=$!
elif command -v python >/dev/null 2>&1; then
    python -m SimpleHTTPServer $PORT >/dev/null 2>&1 &
    SERVER_PID=$!
elif command -v node >/dev/null 2>&1; then
    node -e "
    const http = require('http');
    const fs = require('fs');
    const path = require('path');
    const mime = {
      '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css',
      '.png': 'image/png', '.pdf': 'application/pdf', '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      '.json': 'application/json'
    };
    const baseDir = path.resolve('$RESOURCES');
    http.createServer((req, res) => {
      try {
        const rawUrl = (req.url || '/').split('?')[0];
        let rel = decodeURIComponent(rawUrl).replace(/^\\/+/, '');
        if (!rel) rel = 'index.html';
        if (rel.includes('\\\\') || rel.includes('\\0')) {
          res.writeHead(403); res.end('Forbidden'); return;
        }
        const f = path.resolve(baseDir, rel);
        if (f !== baseDir && !f.startsWith(baseDir + path.sep)) {
          res.writeHead(403); res.end('Forbidden'); return;
        }
        if (fs.existsSync(f) && fs.statSync(f).isFile()) {
          res.writeHead(200, {'Content-Type': mime[path.extname(f)] || 'application/octet-stream', 'Access-Control-Allow-Origin': '*'});
          fs.createReadStream(f).pipe(res);
        } else {
          res.writeHead(404); res.end('Not Found');
        }
      } catch (e) {
        res.writeHead(400); res.end('Bad Request');
      }
    }).listen($PORT, '127.0.0.1');
    " >/dev/null 2>&1 &
    SERVER_PID=$!
else
    # Fallback directly opening html file in default browser
    open "index.html"
    exit 0
fi

# Give local host half a second to bind socket, then open default web browser
sleep 0.8
open "http://localhost:$PORT/"

# Safe termination hook
trap "kill -9 $SERVER_PID 2>/dev/null; exit 0" SIGINT SIGTERM EXIT
wait $SERVER_PID
"""

RESOURCE_FILES = [
    "index.html",
    "app.js",
    "style.css",
    "avatar_profile.png",
    "manifest.json",
    "sw.js",
    "Rumus Perpangkatan Universal 4.0.pdf",
    "Rumus Perpangkatan Universal 4.0.docx",
    "CITATION.cff",
    "LICENSE"
]

def build_mac_app():
    print("=" * 75)
    print(" 🍏 BUILDING SAMUEL.A.I MACOS APPLICATION BUNDLE (SamuelAI.app)")
    print(" Author: Samuel Hasiholan Omega Purba, S. Tr. T. (ORCID: 0009-0003-8271-9214)")
    print("=" * 75)

    if os.path.exists(APP_NAME):
        shutil.rmtree(APP_NAME)

    contents_dir = os.path.join(APP_NAME, "Contents")
    macos_dir = os.path.join(contents_dir, "MacOS")
    resources_dir = os.path.join(contents_dir, "Resources")

    os.makedirs(macos_dir, exist_ok=True)
    os.makedirs(resources_dir, exist_ok=True)

    # 1. Write Info.plist
    info_plist_path = os.path.join(contents_dir, "Info.plist")
    with open(info_plist_path, "w", encoding="utf-8") as f:
        f.write(INFO_PLIST_CONTENT)
    print(" [*] Created Contents/Info.plist")

    # 2. Write PkgInfo
    pkginfo_path = os.path.join(contents_dir, "PkgInfo")
    with open(pkginfo_path, "w", encoding="utf-8") as f:
        f.write(PKGINFO_CONTENT)
    print(" [*] Created Contents/PkgInfo")

    # 3. Write Launcher Script
    launcher_path = os.path.join(macos_dir, "SamuelAI")
    with open(launcher_path, "w", encoding="utf-8", newline="\n") as f:
        f.write(LAUNCHER_SCRIPT_CONTENT)
    try:
        os.chmod(launcher_path, stat.S_IRWXU | stat.S_IRGRP | stat.S_IXGRP | stat.S_IROTH | stat.S_IXOTH)
    except Exception:
        pass
    print(" [*] Created Contents/MacOS/SamuelAI (POSIX executable launcher)")

    # 4. Copy Resources
    copied_count = 0
    for file_name in RESOURCE_FILES:
        if os.path.exists(file_name):
            shutil.copy2(file_name, os.path.join(resources_dir, file_name))
            copied_count += 1
        else:
            print(f" [!] Warning: Resource '{file_name}' not found on disk.")
    print(f" [*] Copied {copied_count} offline resources into Contents/Resources/")

    # 5. Package into SamuelAI-macOS.zip with preserved POSIX permissions
    if os.path.exists(ZIP_NAME):
        os.remove(ZIP_NAME)

    print(f" [*] Compressing into '{ZIP_NAME}' with UNIX 0755 execution attributes...")
    with zipfile.ZipFile(ZIP_NAME, "w", zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk(APP_NAME):
            for d in dirs:
                dir_path = os.path.join(root, d)
                arcname = os.path.relpath(dir_path, ".")
                zinfo = zipfile.ZipInfo(arcname + "/")
                zinfo.create_system = 3
                zinfo.external_attr = 0o755 << 16
                zipf.writestr(zinfo, "")

            for f in files:
                file_path = os.path.join(root, f)
                arcname = os.path.relpath(file_path, ".")
                zinfo = zipfile.ZipInfo(arcname)
                zinfo.create_system = 3
                # If executable launcher, set 0o755 permissions
                if arcname.endswith("MacOS/SamuelAI") or arcname.endswith("MacOS\\SamuelAI"):
                    zinfo.external_attr = 0o755 << 16
                else:
                    zinfo.external_attr = 0o644 << 16
                with open(file_path, "rb") as fp:
                    zipf.writestr(zinfo, fp.read())

    zip_size_kb = os.path.getsize(ZIP_NAME) / 1024
    print("=" * 75)
    print(f" ✅ [SUCCESS] '{APP_NAME}' and '{ZIP_NAME}' ({zip_size_kb:.1f} KB) built 100%!")
    print("=" * 75)
    return True

if __name__ == "__main__":
    build_mac_app()
