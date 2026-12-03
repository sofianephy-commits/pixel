import pymupdf
import subprocess
import os

with open('scratch/data_parsed.json', 'r', encoding='utf-8') as f:
    import json
    data = json.load(f)

mathMCQ = data['mathMCQ']
mathTF = data['mathTF']
mathSteps = data['mathSteps']

loghatiReading = data['loghatiReading']
loghatiGrammar = data['loghatiGrammar']
loghatiTF = data['loghatiTF']

def to_arabic_digits(num):
    arabic_digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩']
    return ''.join(arabic_digits[int(d)] if d.isdigit() else d for d in str(num))

BASE_CSS = """
  @page {
    size: A4 portrait;
    margin: 0;
  }
  * {
    box-sizing: border-box;
  }
  html, body {
    margin: 0;
    padding: 0;
    font-family: Calibri, sans-serif;
    font-size: 13.5px;
    color: #000000;
    background: #ffffff;
    line-height: 1.25;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .page-container {
    box-sizing: border-box;
    width: 100%;
    max-width: 100%;
    margin: 0;
    border: none;
    padding: 10mm;
    background: #ffffff;
  }
  .page-break {
    page-break-before: always;
    break-before: page;
  }
  table {
    width: 100%;
    border-collapse: collapse;
  }
  .header-table td {
    border: 1px solid #000;
    text-align: center;
    vertical-align: middle;
    font-weight: bold;
    font-size: 13px;
    padding: 2.5px 5px;
  }
  .section-title {
    background: #f1f5f9;
    border: 1.5px solid #000;
    color: #000000;
    font-size: 14px;
    font-weight: bold;
    margin: 3px 0;
    padding: 3px 6px;
  }
  .tf-table {
    width: 100%;
    border-collapse: collapse;
    border: 1.5px solid #000;
    margin-bottom: 3px;
  }
  .tf-table td {
    border: 1px solid #000;
    padding: 3px 6px;
    font-weight: bold;
    font-size: 13px;
  }
  .mcq-box {
    border: 1.5px solid #000;
    margin-bottom: 2.5px;
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }
  .mcq-header {
    background: #f1f5f9;
    padding: 2.5px 6px;
    font-weight: bold;
    border-bottom: 1px solid #000;
    font-size: 13px;
  }
  .mcq-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    background: #ffffff;
  }
  .mcq-opt {
    padding: 2px 4px;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    font-size: 13px;
    font-weight: normal;
    direction: rtl;
  }
  .mcq-circle {
    width: 16px;
    height: 16px;
    min-width: 16px;
    min-height: 16px;
    border-radius: 50%;
    border: 1.5px solid #000000;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-family: Calibri, sans-serif;
    font-size: 11px;
    font-weight: bold;
    color: #000000;
    line-height: 1;
    flex-shrink: 0;
    background: #ffffff;
    box-sizing: border-box;
  }
  .mcq-circle-correct {
    background: #16a34a !important;
    color: #ffffff !important;
    border-color: #16a34a !important;
  }
  .opt-correct {
    background: #dcfce7 !important;
    font-weight: bold !important;
    color: #15803d !important;
  }
  .step-box, .app-box {
    border: 1.5px solid #000;
    border-radius: 4px;
    padding: 4px 8px;
    margin-bottom: 4px;
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }
  .frac {
    display: inline-flex;
    flex-direction: column;
    vertical-align: middle;
    text-align: center;
    padding: 0 3px;
    line-height: 1.05;
    font-size: 0.95em;
  }
  .frac-top {
    border-bottom: 1.5px solid currentColor;
    padding-bottom: 1px;
    display: block;
  }
  .frac-bottom {
    padding-top: 1px;
    display: block;
  }
"""

def generate_math_ans():
    mcq_html = ""
    for q in mathMCQ:
        opts_html = ""
        for i, opt in enumerate(q['options']):
            border = "border-right: 1px solid #cbd5e1;" if i != 0 else ""
            is_correct = (opt == q['correctAnswer'])
            opt_class = "opt-correct" if is_correct else ""
            circle_class = "mcq-circle-correct" if is_correct else ""
            opts_html += f"""
              <div class="mcq-opt {opt_class}" style="{border}">
                <span class="mcq-circle {circle_class}">{['أ', 'ب', 'ج', 'د'][i]}</span>
                <span>{opt}</span>
              </div>
            """
        mcq_html += f"""
          <div class="mcq-box">
            <div class="mcq-header">{q['questionText']}</div>
            <div class="mcq-grid">{opts_html}</div>
          </div>
        """

    tf_html = ""
    for q in mathTF:
        sym_color = "#16a34a" if q['isCorrect'] else "#dc2626"
        tf_html += f"""
          <tr>
            <td style="width: 82%;">{to_arabic_digits(q['id'])}- {q['statement']}</td>
            <td style="width: 18%; text-align: center; border-right: 1.5px solid #000; font-weight: bold; font-size: 14px;">
              ( <span style="color: {sym_color};">{q['symbol']}</span> )
            </td>
          </tr>
        """

    steps_html = ""
    for q in mathSteps:
        steps_divs = "".join(f'<div style="margin-bottom: 1.5px;">• {s}</div>' for s in q['steps'])
        steps_html += f"""
          <div class="step-box">
            <div style="font-weight: bold; margin-bottom: 3px; font-size: 13.5px; color: #000000;">
              {to_arabic_digits(q['id'])}) المعادلة : {q['equation']}
            </div>
            <div style="padding: 4px 8px; background: #f0fdf4; border: 1.5px solid #86efac; border-radius: 4px; font-size: 13px;">
              <div style="font-weight: bold; color: #15803d; margin-bottom: 2px;">
                الإجابة الصحيحة : {q['finalAnswer']}
              </div>
              <div style="color: #0f172a; font-size: 12.5px; line-height: 1.4;">
                {steps_divs}
              </div>
            </div>
          </div>
        """

    return f"""<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="utf-8" />
  <title>نموذج-إجابة-اختبار-الفصل-الأول-المعادلات-الخطية-ثالث-متوسط</title>
  <style>{BASE_CSS}</style>
</head>
<body>
  <div class="page-container">
    <table class="header-table" style="margin-bottom: 4px;">
      <tbody>
        <tr>
          <td style="width: 25%;" rowspan="3">
            <div>المملكة العربية السعودية</div>
            <div>وزارة التعليم</div>
            <div>إدارة تعليم .........</div>
            <div>مدرسة ....................</div>
          </td>
          <td style="width: 50%;" rowspan="3">
            <img src="/loog.png" alt="Vision 2030" style="display: block; margin: 0 auto 2px auto; max-width: 85px; height: auto;" />
            <div style="text-decoration: underline; font-size: 13.5px;">
              اختبار الفترة الأولى : <span style="color: red;">المعادلات الخطية (النموذج 2)</span> رياضيات ثالث متوسط
            </div>
            <div style="color: #16a34a; font-weight: bold; font-size: 13px; margin-top: 1px;">
              [ نموذج الإجابة فقط ]
            </div>
          </td>
          <td style="width: 25%; text-align: right;">المادة: الرياضيات</td>
        </tr>
        <tr><td style="text-align: right;">الصف: الثالث المتوسط</td></tr>
        <tr><td style="text-align: right;">الزمن: ساعتان</td></tr>
      </tbody>
    </table>

    <div style="text-align: center; margin-bottom: 4px;">
      <p style="font-size: 13.5px; font-weight: bold; color: #000000; margin: 0;">
        نستعن بالله ثم نبدأ بالإجابة على الأسئلة التالية
      </p>
    </div>

    <div class="question-block">
      <div class="section-title">السؤال الأول : اختر الإجابة الصحيحة فيما يلي :</div>
      {mcq_html}
    </div>

    <div class="question-block" style="margin-top: 4px;">
      <div class="section-title">السؤال الثاني : ضع علامة (✓) أو (×) أمام ما يناسبها من عبارات :</div>
      <table class="tf-table">
        <tbody>{tf_html}</tbody>
      </table>
    </div>
  </div>

  <div class="page-container page-break">
    <div class="question-block" style="margin-bottom: 0;">
      <div class="section-title">السؤال الثالث : أوجد حل كل من المعادلات الآتية موضحاً خطوات الحل :</div>
      {steps_html}
    </div>

    <div style="margin-top: 8px; padding-top: 4px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 12.5px; font-weight: bold; color: #64748b;">
      تم بحمد الله • نموذج الإجابة فقط
    </div>
  </div>
</body>
</html>"""

html_code = generate_math_ans()
with open('scratch/test_math_ans_with_padding.html', 'w', encoding='utf-8') as f:
    f.write(html_code)

pdf_p = os.path.abspath('scratch/test_math_ans_with_padding.pdf')
html_p = os.path.abspath('scratch/test_math_ans_with_padding.html')

subprocess.run([
    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    '--headless',
    '--disable-gpu',
    '--no-pdf-header-footer',
    f'--print-to-pdf={pdf_p}',
    html_p
], check=True)

doc = pymupdf.open(pdf_p)
print(f"Total pages: {len(doc)}")
for i, page in enumerate(doc):
    pix = page.get_pixmap(dpi=150)
    pix.save(f'scratch/test_padding_p{i+1}.png')
    print(f"Page {i+1} saved.")
