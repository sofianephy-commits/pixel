import json
import urllib.request
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('scratch/yt_g8_ch1.json', 'r', encoding='utf-16') as f:
    data = json.load(f)

captions = data.get('automatic_captions', {}).get('ar') or data.get('automatic_captions', {}).get('ar-orig')
if not captions:
    print("No arabic captions found")
    sys.exit(1)

# Find vtt or json3 url
vtt_url = None
for fmt in captions:
    if fmt.get('ext') == 'vtt':
        vtt_url = fmt.get('url')
        break
if not vtt_url:
    vtt_url = captions[0].get('url')

print("Fetching captions from:", vtt_url[:80])
req = urllib.request.Request(vtt_url, headers={'User-Agent': 'Mozilla/5.0'})
content = urllib.request.urlopen(req).read().decode('utf-8')

with open('scratch/g8_ch1_captions.vtt', 'w', encoding='utf-8') as f:
    f.write(content)

# Clean text from vtt
lines = content.splitlines()
clean_text = []
last_line = ""
for line in lines:
    line = line.strip()
    if not line or '-->' in line or line.startswith('WEBVTT') or line.startswith('Kind:') or line.startswith('Language:'):
        continue
    # remove html tags
    line = re.sub(r'<[^>]+>', '', line).strip()
    if line and line != last_line:
        clean_text.append(line)
        last_line = line

clean_str = "\n".join(clean_text)
with open('scratch/g8_ch1_subs_clean.txt', 'w', encoding='utf-8') as f:
    f.write(clean_str)

print("Saved clean subtitles, total lines:", len(clean_text))
print("\nFirst 50 lines:")
for l in clean_text[:50]:
    print(l)
