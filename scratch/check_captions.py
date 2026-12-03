import re
import json

with open('scratch/yt_page.html', 'r', encoding='utf-8') as f:
    text = f.read()

# search for captionTracks
m = re.search(r'"captionTracks":(\[.*?\])', text)
if m:
    tracks = json.loads(m.group(1))
    with open('scratch/captions_info.json', 'w', encoding='utf-8') as out:
        json.dump(tracks, out, ensure_ascii=False, indent=2)
    print("Found captions!")
else:
    print("No captionTracks in page html")
