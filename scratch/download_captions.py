import json
import urllib.request
import xml.etree.ElementTree as ET

with open('scratch/captions_info.json', 'r', encoding='utf-8') as f:
    tracks = json.load(f)

for i, t in enumerate(tracks):
    base_url = t.get('baseUrl')
    print(f"Track {i}: {t.get('name', {}).get('simpleText')} - {base_url}")
    if base_url:
        req = urllib.request.Request(base_url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as resp:
            xml_data = resp.read()
        
        # parse xml
        root = ET.fromstring(xml_data)
        lines = []
        for elem in root.findall('text'):
            start = elem.attrib.get('start', '')
            dur = elem.attrib.get('dur', '')
            txt = elem.text or ''
            lines.append(f"[{start}s] {txt}")
        
        with open('scratch/video_transcript.txt', 'w', encoding='utf-8') as out:
            out.write('\n'.join(lines))
        print("Wrote transcript to scratch/video_transcript.txt!")
        break
