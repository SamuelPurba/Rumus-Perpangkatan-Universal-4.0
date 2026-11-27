import os, re

# Check file existence and line ranges for citations in README.md
citations = [
    # Pillar 1
    ('engine/proof_verification.py', 26, 42),
    ('tests/test_mathematical_proofs.py', 18, 52),
    ('app.js', 895, 940),
    ('app.js', 1772, 1874),
    ('Program.cs', 206, 216),
    # Pillar 2
    ('app.js', 644, 656),
    ('app.js', 707, 749),
    ('Program.cs', 22, 34),
    ('engine/quadrature_engine.py', 15, 113),
    # Pillar 3
    ('app.js', 2152, 2211),
    ('app.js', 2216, 2379),
    ('index.html', 1887, 1964),
    # Pillar 4
    ('app.js', 1989, 2026),
    ('app.js', 2030, 2148),
    ('Program.cs', 385, 389),
    ('index.html', 1788, 1886),
    # Pillar 5
    ('app.js', 2560, 2663),
    ('app.js', 2668, 2733),
    ('app.js', 2735, 2847),
    ('index.html', 2070, 2138),
    # Pillar 6
    ('app.js', 2851, 2988),
    ('app.js', 2990, 3063),
    ('Program.cs', 98, 101),
    ('build_exponentialenergy.rsp', 1, 15),
    # Pillar 7
    ('app.js', 2386, 2435),
    ('app.js', 2440, 2475),
    ('app.js', 2476, 2555),
    ('index.html', 1965, 2069),
    # Pillar 8
    ('app.js', 40, 115),
    ('app.js', 126, 268),
    ('app.js', 276, 580),
    ('app.js', 3471, 3555),
    ('style.css', 3755, 3890),
    # Pillar 9
    ('manifest.json', 1, 20),
    ('sw.js', 1, 67),
    ('app.js', 3563, 3619),
    ('app.js', 3665, 3670),
    ('build_mac_app.py', 1, 224),
    ('Program.cs', 359, 365),
    # Pillar 10
    ('style.css', 1, 60),
    ('style.css', 1050, 1120),
    ('style.css', 1765, 1798),
    ('index.html', 657, 884),
    # Pillar 11
    ('app.js', 658, 677),
    ('app.js', 679, 704),
    ('app.js', 866, 894),
    ('app.js', 895, 940),
    ('app.js', 1081, 1136),
    ('app.js', 1137, 1305),
    ('app.js', 1384, 1420),
    ('app.js', 3434, 3460),
    ('index.html', 603, 656),
    # Pillar 12
    ('Program.cs', 1, 775),
    ('build_samuelai.rsp', 1, 15),
    ('build_exponentialenergy.rsp', 1, 15),
    ('build_samuelai_exe.bat', 1, 23),
    ('verify_samuelai_server.js', 1, 131),
]

passed = 0
failed = 0

for filepath, start_line, end_line in citations:
    if not os.path.exists(filepath):
        print(f"FAIL: File not found: {filepath}")
        failed += 1
        continue
    with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
        file_lines = f.readlines()
    total_lines = len(file_lines)
    if start_line > total_lines or end_line > total_lines:
        print(f"FAIL: Line range {start_line}-{end_line} exceeds file length {total_lines} in {filepath}")
        failed += 1
    else:
        passed += 1

print(f"\nVerification of line references in README.md: {passed} passed, {failed} failed out of {len(citations)} citations.")
