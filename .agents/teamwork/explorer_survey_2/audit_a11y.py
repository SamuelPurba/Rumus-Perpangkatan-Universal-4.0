import re
import os

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

with open('style.css', 'r', encoding='utf-8') as f:
    css = f.read()

aria_matches = re.findall(r'aria-[\w-]+', html)
role_matches = re.findall(r'role=["\'][^"\']+["\']', html)
all_buttons = re.findall(r'<button[^>]*>', html)
inputs = re.findall(r'<input[^>]*>', html)
selects = re.findall(r'<select[^>]*>', html)

print(f"Total buttons: {len(all_buttons)}")
print(f"Total inputs: {len(inputs)}")
print(f"Total selects: {len(selects)}")
print(f"Total aria-* attributes in HTML: {len(aria_matches)}")
print(f"Unique aria-* attributes: {set(aria_matches)}")
print(f"Total role=* attributes in HTML: {len(role_matches)}")
print(f"Unique role=* attributes: {set(role_matches)}")

# Check nav tabs
nav_buttons = re.findall(r'<button[^>]*class=["\'][^"\']*nav-item[^"\']*["\'][^>]*>', html)
print(f"Nav tab buttons count: {len(nav_buttons)}")
for btn in nav_buttons:
    has_role = 'role=' in btn
    has_aria = 'aria-' in btn
    # print if missing
    if not has_role or not has_aria:
        print(f"Nav button missing role/aria: {btn[:60]}...")
        break

# Check focus styles in css
focus_rules = [line.strip() for line in css.split('\n') if ':focus' in line]
print(f"CSS :focus occurrences: {len(focus_rules)}")
for r in focus_rules[:10]:
    print("  Focus rule:", r)

# Check touch target sizes in css
touch_rules = [line.strip() for line in css.split('\n') if 'min-height: 48px' in line or 'min-width: 48px' in line or 'height: 48px' in line]
print(f"CSS 48px touch target occurrences: {len(touch_rules)}")
