import subprocess
import os
import pymupdf

pdf_p = os.path.abspath('scratch/test_exp2.pdf')
html_p = os.path.abspath('scratch/test_exp2.html')

subprocess.run([
    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    '--headless',
    '--disable-gpu',
    '--no-pdf-header-footer',
    f'--print-to-pdf={pdf_p}',
    html_p
], check=True)

doc = pymupdf.open(pdf_p)
for i, page in enumerate(doc):
    pix = page.get_pixmap(dpi=150)
    pix.save(f'scratch/test_exp2_p{i+1}.png')
    print(f"Page {i+1} saved.")
