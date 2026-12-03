import subprocess
import os
import pymupdf

html = """<!DOCTYPE html>
<html>
<head>
<style>
@page {
  size: A4 portrait;
  margin: 10mm;
}
body {
  margin: 0;
  padding: 0;
}
.content {
  width: 100%;
  height: 100px;
  background: blue;
  border: 2px solid black;
}
</style>
</head>
<body>
<div class="content">TEST</div>
</body>
</html>"""

with open('scratch/test_margin.html', 'w', encoding='utf-8') as f:
    f.write(html)

pdf_path = os.path.abspath('scratch/test_margin.pdf')
html_path = os.path.abspath('scratch/test_margin.html')

subprocess.run([
    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    '--headless',
    '--disable-gpu',
    '--no-pdf-header-footer',
    f'--print-to-pdf={pdf_path}',
    html_path
], check=True)

doc = pymupdf.open(pdf_path)
page = doc[0]
pix = page.get_pixmap(dpi=150)
pix.save('scratch/test_margin.png')
print('Page rect:', page.rect)
drawings = page.get_drawings()
for d in drawings[:5]:
    print('Drawing rect:', d['rect'])
