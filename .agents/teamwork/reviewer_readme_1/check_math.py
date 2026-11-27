import re

with open('README.md', 'r', encoding='utf-8') as f:
    lines = f.readlines()

in_code_block = False
errors = []
in_block_math = False

for i, line in enumerate(lines, 1):
    stripped = line.strip()
    if stripped.startswith('```'):
        in_code_block = not in_code_block
        continue
    if in_code_block:
        continue

    line_clean = re.sub(r'`[^`]*`', '', line)
    
    # check for $$
    d_dollars = line_clean.count('$$')
    if d_dollars % 2 != 0:
        in_block_math = not in_block_math
        continue
    if in_block_math:
        continue
        
    # count single dollars
    s_dollars = len(re.findall(r'(?<!\$)\$(?!\$)', line_clean))
    if s_dollars % 2 != 0:
        errors.append((i, stripped))

print(f"Total potential mismatched inline math lines: {len(errors)}")
for lnum, ltext in errors:
    print(f"Line {lnum}: {ltext}")
