import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

try:
    with open('scratch/yt_g8_ch1.json', 'r', encoding='utf-16') as f:
        data = json.load(f)
except Exception:
    with open('scratch/yt_g8_ch1.json', 'r', encoding='utf-8', errors='ignore') as f:
        data = json.load(f)

print("Title:", data.get('title'))
print("Description:\n", data.get('description'))
subtitles = data.get('subtitles') or data.get('automatic_captions')
print("Available captions:", list(subtitles.keys()) if subtitles else "None")
