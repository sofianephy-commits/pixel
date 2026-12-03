import json
import urllib.request

with open('scratch/captions_info.json', 'r', encoding='utf-8') as f:
    tracks = json.load(f)

base_url = tracks[0].get('baseUrl')
# try json3
url_json = base_url + '&fmt=json3'
req = urllib.request.Request(url_json, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
with urllib.request.urlopen(req) as resp:
    data = resp.read()

with open('scratch/captions_raw.json', 'wb') as f:
    f.write(data)

try:
    j = json.loads(data.decode('utf-8'))
    events = j.get('events', [])
    text_lines = []
    for ev in events:
        segs = ev.get('segs', [])
        s = "".join([x.get('utf8', '') for x in segs]).strip()
        t = ev.get('tStartMs', 0) / 1000.0
        if s:
            text_lines.append(f"[{t:.1f}s] {s}")
    with open('scratch/transcript_clean.txt', 'w', encoding='utf-8') as f:
        f.write("\n".join(text_lines))
    print(f"Success! Extracted {len(text_lines)} transcript lines.")
except Exception as e:
    print("Error parsing json:", e)
    print("Data preview:", data[:200])
