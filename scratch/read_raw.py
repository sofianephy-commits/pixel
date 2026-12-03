import re

with open('scratch/yt_page.html', 'rb') as f:
    raw = f.read()

# find <title> in raw
idx = raw.find(b'<title>')
if idx != -1:
    end = raw.find(b'</title>', idx)
    title_bytes = raw[idx+7:end]
    print("Raw title hex:", title_bytes[:100])
    try:
        print("Decoded utf-8:", title_bytes.decode('utf-8'))
    except Exception as e:
        print("utf-8 decode err:", e)

# search for og:title
m = re.search(rb'<meta property="og:title" content="(.*?)">', raw)
if m:
    print("og:title:", m.group(1).decode('utf-8', errors='replace'))

# search for og:video:tag or keywords
for kw in re.findall(rb'<meta property="og:video:tag" content="(.*?)">', raw):
    print("tag:", kw.decode('utf-8', errors='replace'))
