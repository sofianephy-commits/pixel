import re

with open('scratch/4Rwi9Khfv2c.ar.vtt', 'r', encoding='utf-8') as f:
    content = f.read()

# WebVTT parser
lines = content.splitlines()
clean_lines = []
last_text = ""

for line in lines:
    line = line.strip()
    if not line or '-->' in line or line.startswith('WEBVTT') or line.startswith('Kind:') or line.startswith('Language:'):
        continue
    # remove tags like <c> </c> <00:00:00.000>
    clean = re.sub(r'<[^>]+>', '', line).strip()
    if clean and clean != last_text:
        clean_lines.append(clean)
        last_text = clean
        
with open('scratch/subs_clean.txt', 'w', encoding='utf-8') as f:
    f.write('\n'.join(clean_lines))

print(f"Total lines: {len(clean_lines)}")
print("First 30 lines:\n" + '\n'.join(clean_lines[:30]))
