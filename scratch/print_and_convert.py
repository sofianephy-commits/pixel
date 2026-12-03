import subprocess
import os
import pymupdf

EDGE_PATH = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'

# First run generate_and_render.py to create the HTMLs
subprocess.run(['python', 'scratch/generate_and_render.py'], check=True)

targets = ['math_q', 'math_ans', 'loghati_q', 'loghati_ans']

for target in targets:
    html_path = os.path.abspath(f'scratch/{target}.html')
    pdf_path = os.path.abspath(f'scratch/{target}.pdf')

    cmd = [
        EDGE_PATH,
        '--headless',
        '--disable-gpu',
        '--no-pdf-header-footer',
        '--run-all-compositor-stages-before-draw',
        f'--print-to-pdf={pdf_path}',
        html_path
    ]
    subprocess.run(cmd, check=True)
    print(f"Generated {target}.pdf")

    # Now open with PyMuPDF and check page count & render PNGs
    doc = pymupdf.open(pdf_path)
    print(f"[{target}] Page count: {len(doc)}")
    for i, page in enumerate(doc):
        pix = page.get_pixmap(dpi=150)
        img_path = f'scratch/{target}_p{i+1}.png'
        pix.save(img_path)
        print(f"   Saved {img_path} ({pix.width}x{pix.height})")
