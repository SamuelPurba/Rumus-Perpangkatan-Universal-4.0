import re

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

with open('app.js', 'r', encoding='utf-8') as f:
    js = f.read()

with open('style.css', 'r', encoding='utf-8') as f:
    css = f.read()

print("=== DICTIONARY AUDIT ===")
cards = re.findall(r'<div class="glass-card dict-card"[^>]*>[\s\S]*?<h4>([^<]+)</h4>', html)
print(f"Total dictionary cards: {len(cards)}")
for i, c in enumerate(cards, 1):
    print(f"  {i}. {c}")

print("\n=== INPUT VALIDATION & ERROR GUIDANCE AUDIT ===")
calc_inputs = re.findall(r'<input[^>]*id="calc-[^>]*>', html)
for ci in calc_inputs:
    print(f"  Calc input: {ci}")

# Check evaluateSamuelFormula error cases
print("\n=== FORMULA ERROR HANDLING AUDIT IN APP.JS ===")
err_matches = re.findall(r'return \{ value: [^,]+, error: [^}]+ \}', js)
for em in err_matches:
    print(f"  Error return: {em}")

print("\n=== RESPONSIVENESS & BREAKPOINTS AUDIT ===")
media_queries = re.findall(r'@media[^{]+', css)
for mq in media_queries:
    print(f"  MQ: {mq.strip()}")
