import urllib.request
import re
import json

url = 'https://www.youtube.com/watch?v=4Rwi9Khfv2c'
req = urllib.request.Request(
    url,
    headers={
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
        'Accept-Language': 'ar,en-US;q=0.9,en;q=0.8'
    }
)
with urllib.request.urlopen(req) as resp:
    content = resp.read()

# YouTube sends UTF-8
html = content.decode('utf-8', errors='replace')
with open('scratch/yt_page.html', 'w', encoding='utf-8') as f:
    f.write(html)

m = re.search(r'<title>(.*?)</title>', html)
print('Title:', m.group(1) if m else 'None')

m_desc = re.search(r'<meta name="description" content="(.*?)">', html)
print('Meta desc:', m_desc.group(1) if m_desc else 'None')
