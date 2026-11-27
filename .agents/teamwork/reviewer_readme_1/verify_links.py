import re, os

with open('README.md', 'r', encoding='utf-8') as f:
    content = f.read()

# Check internal anchors: [text](#anchor)
anchors = re.findall(r'\[([^\]]+)\]\((#[^\)]+)\)', content)
headers = re.findall(r'^(#{1,6})\s+(.+)$', content, re.M)

def slugify(text):
    # GitHub markdown slugify
    # Remove formatting, emojis, convert to lower, replace spaces with hyphens, remove non-alphanumeric except hyphen
    text = text.strip().lower()
    text = re.sub(r'<[^>]+>', '', text) # remove html tags
    # Keep alphanumeric, spaces, hyphens
    # GitHub removes punctuation like () : / etc.
    # but handles unicode emojis by stripping them
    # Let's inspect raw headers vs anchors
    return text

print(f"Total internal anchor links: {len(anchors)}")
print(f"Total headers: {len(headers)}")

# Check local file links: [text](path) or <a href="path"> or <img src="path">
file_links = re.findall(r'\[([^\]]+)\]\(([^#][^\)]*)\)', content)
html_links = re.findall(r'href="([^"#][^"]*)"', content)
img_links = re.findall(r'src="([^"]+)"', content)

print("\n--- File link checks ---")
for text, path in file_links:
    if path.startswith('http://') or path.startswith('https://') or path.startswith('mailto:'):
        continue
    clean_path = path.split('?')[0]
    exists = os.path.exists(clean_path)
    print(f"Markdown file link: '{path}' -> {'EXISTS' if exists else 'BROKEN'}")

for path in html_links:
    if path.startswith('http://') or path.startswith('https://') or path.startswith('mailto:'):
        continue
    clean_path = path.split('?')[0]
    exists = os.path.exists(clean_path)
    print(f"HTML href link: '{path}' -> {'EXISTS' if exists else 'BROKEN'}")

for path in img_links:
    if path.startswith('http://') or path.startswith('https://'):
        continue
    clean_path = path.split('?')[0]
    exists = os.path.exists(clean_path)
    print(f"Image src link: '{path}' -> {'EXISTS' if exists else 'BROKEN'}")
