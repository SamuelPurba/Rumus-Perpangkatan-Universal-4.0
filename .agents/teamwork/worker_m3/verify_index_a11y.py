import sys
import os
import re

html_path = 'index.html'
if not os.path.exists(html_path):
    print("index.html not found!")
    sys.exit(1)

html = open(html_path, 'r', encoding='utf-8').read()

print("=== 1. Semantic Landmarks ===")
for tag in ['header', 'nav', 'main', 'footer', 'section', 'aside']:
    matches = re.findall(rf'<{tag}\b', html, re.IGNORECASE)
    print(f"<{tag}> count: {len(matches)}")

print("\n=== 2. Tabs and Tabpanels ===")
tabs = re.findall(r'role=["\']tab["\'][^>]*aria-controls=["\']([^"\']+)["\']', html)
if not tabs:
    # Try alternative attribute order
    tabs = re.findall(r'aria-controls=["\']([^"\']+)["\'][^>]*role=["\']tab["\']', html)
print(f"Found role='tab' buttons: {len(tabs)}")
for t in tabs:
    has_panel = bool(re.search(rf'id=["\']{t}["\'][^>]*role=["\']tabpanel["\']', html) or
                      re.search(rf'role=["\']tabpanel["\'][^>]*id=["\']{t}["\']', html))
    print(f"  Tab -> Panel '{t}': {has_panel}")

print("\n=== 3. Buttons accessible names ===")
button_tags = re.findall(r'<button\b[^>]*>(.*?)</button>', html, re.DOTALL | re.IGNORECASE)
print(f"Total buttons: {len(button_tags)}")

button_matches = re.finditer(r'<button\b([^>]*)>(.*?)</button>', html, re.DOTALL | re.IGNORECASE)
unnamed = []
for m in button_matches:
    attrs = m.group(1)
    content = m.group(2)
    # Strip HTML tags from content
    text = re.sub(r'<[^>]+>', '', content).strip()
    has_aria = bool(re.search(r'aria-label=["\']', attrs))
    has_title = bool(re.search(r'title=["\']', attrs))
    if not text and not has_aria and not has_title:
        unnamed.append(m.group(0)[:80])
print(f"Buttons without accessible name: {len(unnamed)}")
for u in unnamed:
    print("  ", u)

print("\n=== 4. aria-live Regions ===")
live = re.findall(r'id=["\']([^"\']+)["\'][^>]*aria-live=["\']([^"\']+)["\']', html)
live += re.findall(r'aria-live=["\']([^"\']+)["\'][^>]*id=["\']([^"\']+)["\']', html)
print(f"aria-live elements found: {len(live)}")
for item in live:
    print(f"  {item}")

print("\n=== 5. Specific UX Components ===")
for comp_id in ['samuel-tour-overlay', 'btn-start-tour', 'btn-mobile-menu', 
                'quick-glossary-drawer', 'toast-container', 'calc-error-recovery-container',
                'global-tooltip-container']:
    found = bool(re.search(rf'id=["\']{comp_id}["\']', html))
    print(f"  #{comp_id}: {found}")

print("\n=== 6. Total Terms in Dictionary ===")
dict_cards = re.findall(r'<div class=["\']glass-card dict-card["\']', html)
print(f"Total dict cards: {len(dict_cards)}")

print("\n=== 7. Dead Links Check ===")
links = re.findall(r'<a\b[^>]*href=["\']([^"\'#]+)["\']', html)
broken = []
for l in links:
    if not l.startswith('http') and not l.startswith('mailto'):
        if not os.path.exists(l):
            broken.append(l)
print(f"Broken relative file links: {broken}")
