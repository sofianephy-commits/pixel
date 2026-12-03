import re
import json

with open('scratch/yt_page.html', 'r', encoding='utf-8') as f:
    text = f.read()

# Let's find description
m = re.findall(r'"description":\{"runs":(\[.*?\])\}', text)
for i, d in enumerate(m):
    try:
        runs = json.loads(d)
        desc_text = "".join([r.get('text', '') for r in runs])
        print(f"Desc {i}:", desc_text)
    except:
        pass

# Also look for title
m_title = re.findall(r'"videoDetails":\{"videoId":"4Rwi9Khfv2c".*?"title":"(.*?)".*?"shortDescription":"(.*?)"', text)
if m_title:
    print("Title:", m_title[0][0])
    print("ShortDesc:", m_title[0][1].replace('\\n', '\n'))
