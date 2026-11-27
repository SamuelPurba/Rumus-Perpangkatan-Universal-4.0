import os, re

tree_files = [
    'index.html',
    'app.js',
    'style.css',
    'manifest.json',
    'sw.js',
    'Program.cs',
    'build_samuelai.rsp',
    'build_exponentialenergy.rsp',
    'build_samuelai_exe.bat',
    'build_mac_app.py',
    'build_ieee_pdf.py',
    'generate_pdf.js',
    'avatar_profile.png',
    'Rumus Perpangkatan Universal 4.0.pdf',
    'Rumus Perpangkatan Universal 4.0.docx',
    'SamuelAI.exe',
    'ExponentialEnergy.exe',
    'engine/__init__.py',
    'engine/proof_verification.py',
    'engine/arbitrary_precision.py',
    'engine/quadrature_engine.py',
    'paper/paper.tex',
    'paper/references.bib',
    'paper/IEEEtran.cls',
    'paper/avatar_profile.png',
    'src/csharp/Program.cs',
    'src/csharp/SamuelAI.csproj',
    'src/js/core/math_engine.js',
    'src/js/core/kinematics.js',
    'src/js/core/complex_binomial.js',
    'src/js/ui/charts.js',
    'src/js/ui/i18n.js',
    'src/js/ui/pdf_export.js',
    'tests/__init__.py',
    'tests/test_mathematical_proofs.py',
    'parking-system/backend',
    'parking-system/firmware',
    '.github/workflows/ci.yml',
    '.github/workflows/test.yml',
    '.github/workflows/build-pdf.yml',
    '.github/workflows/pages.yml',
    'test_all_features.js',
    'test_suite.js',
    'test_e2e_full.js',
    'verify_samuelai_server.js',
    'SKILL.md',
    'LICENSE',
    'CITATION.cff',
    'README.md'
]

missing = []
for f in tree_files:
    if not os.path.exists(f):
        missing.append(f)

print(f"Tree validation: {len(tree_files) - len(missing)}/{len(tree_files)} exist.")
if missing:
    print(f"Missing from disk: {missing}")
else:
    print("ALL tree files verified present on disk! Zero phantom files!")
