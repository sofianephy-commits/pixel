import re

with open(r'C:\Users\sofiane\.gemini\antigravity-ide\brain\2724b4b1-3c3f-48aa-a044-8bf045a6f3b7\.system_generated\steps\1711\content.md', 'r', encoding='utf-8', errors='ignore') as f:
    text = f.read()

titles = re.findall(r'<title>(.*?)</title>', text)
print('Titles:', titles)
desc = re.findall(r'"shortDescription":"(.*?)"', text)
if desc:
    print('Desc:', desc[0][:500])
else:
    print('No shortDescription')

m = re.findall(r'"title":\{"runs":\[\{"text":"(.*?)"\}\]', text)
if m:
    print('Title runs:', m[:5])
