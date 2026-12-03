import re
import json

with open('scratch/yt_page.html', 'r', encoding='utf-8') as f:
    text = f.read()

out_lines = []

m_title = re.findall(r'"videoDetails":\{"videoId":"4Rwi9Khfv2c".*?"title":"(.*?)".*?"shortDescription":"(.*?)"', text)
if m_title:
    out_lines.append(f"Title: {m_title[0][0]}")
    out_lines.append(f"ShortDesc: {m_title[0][1]}")

m = re.findall(r'"description":\{"runs":(\[.*?\])\}', text)
for i, d in enumerate(m):
    try:
        runs = json.loads(d)
        desc_text = "".join([r.get('text', '') for r in runs])
        out_lines.append(f"Desc {i}: {desc_text}")
    except:
        pass

with open('scratch/desc_utf8.txt', 'w', encoding='utf-8') as f:
    f.write('\n'.join(out_lines))
print("Done")
