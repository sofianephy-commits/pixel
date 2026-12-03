import pymupdf
import subprocess
import os

html = """<!DOCTYPE html>
<html dir="rtl">
<head>
<meta charset="utf-8">
<style>
@page {
  size: A4 portrait;
  margin: 0;
}
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  padding: 0;
  font-family: Calibri, sans-serif;
}
.page-container {
  box-sizing: border-box;
  width: 100%;
  padding: 10mm;
  background: white;
}
.page-break {
  page-break-before: always;
  break-before: page;
}
table {
  width: 100%;
  border-collapse: collapse;
}
td {
  border: 1.5px solid black;
  padding: 10px;
  text-align: center;
  font-size: 16px;
}
</style>
</head>
<body>
<div class="page-container">
  <table><tr><td>الصفحة 1 - داخل إطار 10مم</td></tr></table>
</div>
<div class="page-container page-break">
  <table><tr><td>الصفحة 2 - داخل إطار 10مم</td></tr></table>
</div>
</body>
</html>"""

with open('scratch/test_container.html', 'w', encoding='utf-8') as f:
    f.write(html)

pdf_path = os.path.abspath('scratch/test_container.pdf')
html_path = os.path.abspath('scratch/test_container.html')

subprocess.run([
    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    '--headless',
    '--disable-gpu',
    '--no-pdf-header-footer',
    f'--print-to-pdf={pdf_path}',
    html_path
], check=True)

doc = pymupdf.open(pdf_path)
print('Page count:', len(doc))
for i, page in enumerate(doc):
    pix = page.get_pixmap(dpi=150)
    pix.save(f'scratch/test_container_p{i+1}.png')
    drawings = page.get_drawings()
    if drawings:
        print(f'Page {i+1} rect:', drawings[0]['rect'])
