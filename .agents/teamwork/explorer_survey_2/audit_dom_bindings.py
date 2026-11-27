import re

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

with open('app.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Find all IDs in HTML
html_ids = set(re.findall(r'id=["\']([^"\']+)["\']', html))

# Find all getElementById in JS
js_get_ids = set(re.findall(r'document\.getElementById\(["\']([^"\']+)["\']\)', js))

# Find all querySelector #id in JS
js_qs_ids = set(re.findall(r'document\.querySelector\(["\']#([^"\']+)["\']\)', js))

all_js_ids = js_get_ids.union(js_qs_ids)

print(f"Total IDs in index.html: {len(html_ids)}")
print(f"Total IDs referenced in app.js: {len(all_js_ids)}")

missing_in_html = all_js_ids - html_ids
print(f"\nIDs referenced in app.js but MISSING in index.html ({len(missing_in_html)}):")
for mid in sorted(missing_in_html):
    print(f"  [MISSING] {mid}")

missing_in_js = html_ids - all_js_ids
print(f"\nIDs in index.html NOT referenced in app.js ({len(missing_in_js)}):")
for mid in sorted(missing_in_js):
    print(f"  [STATIC/UNREFERENCED] {mid}")
