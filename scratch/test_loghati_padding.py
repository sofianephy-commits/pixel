import pymupdf
import subprocess
import os
import json

with open('scratch/data_parsed.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

loghatiReading = data['loghatiReading']
loghatiGrammar = data['loghatiGrammar']
loghatiTF = data['loghatiTF']

def to_arabic_digits(num):
    arabic_digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩']
    return ''.join(arabic_digits[int(d)] if d.isdigit() else d for d in str(num))

concise_applied = [
  {
    "id": 1,
    "instruction": "صُغ اسم الفاعل من الأفعال الآتية، مع الضبط التام وبيان طريقة الصياغة : (سَجَدَ ، قَضَى ، اسْتَغْفَرَ ، أَنْفَقَ)",
    "answers": [
      "• سَجَدَ ⟵ سَاجِد (ثلاثي مجرد على وزن فَاعِل).",
      "• قَضَى ⟵ قَاضٍ / القَاضِي (ثلاثي معتل الآخر على وزن فَاعٍ / الفَاعِل).",
      "• اسْتَغْفَرَ ⟵ مُسْتَغْفِر (سداسي: إبدال ياء المضارعة ميماً مضمومة وكسر ما قبل الآخر).",
      "• أَنْفَقَ ⟵ مُنْفِق (رباعي: إبدال ياء المضارعة ميماً مضمومة وكسر ما قبل الآخر)."
    ]
  },
  {
    "id": 2,
    "instruction": "حدّد أركان أسلوب القَسَم الثلاثة في قوله تعالى: {وَالْعَصْرِ (١) إِنَّ الْإِنسَانَ لَفِي خُسْرٍ (٢)} موضحاً المؤكدات :",
    "answers": [
      "• أداة القَسَم: حرف الواو (واو القسم). | المُقْسَم به: {الْعَصْرِ}.",
      "• جواب القَسَم: {إِنَّ الْإِنسَانَ لَفِي خُسْرٍ}. | المؤكدات: الحرف الناسخ (إنّ) ، واللام المزحلقة (لَفِي)."
    ]
  },
  {
    "id": 3,
    "instruction": "عيّن الحال وصاحبها وبيّن نوعها وإعرابها في الجملة: «أَقْبَلَ المُعَلِّمُونَ يَشْرَحُونَ الدَّرْسَ بِهِمَّةٍ» :",
    "answers": [
      "• صاحب الحال: «المُعَلِّمُونَ» (اسم معرفة فاعل مرفوع بالواو).",
      "• الحال: جملة «يَشْرَحُونَ الدَّرْسَ» | نوعها: جملة فعلية | إعرابها: في محل نصب حال."
    ]
  },
  {
    "id": 4,
    "instruction": "حلل الجملتين الآتيتين واستدل على الخطأ النحوي فيهما مع التصويب والتعليل: ١) «شُوهِدَ مَرِيضٌ صَابِرًا» ، ٢) «سَمِعَ المُصَلِّي خُطْبَةَ الجُمُعَةِ مُنْتَبِهِينَ» :",
    "answers": [
      "• تصويب الجملة الأولى: «شُوهِدَ المَرِيضُ صَابِرًا» (لأن صاحب الحال يجب أن يكون اسماً معرفة).",
      "• تصويب الجملة الثانية: «سَمِعَ المُصَلِّي خُطْبَةَ الجُمُعَةِ مُنْتَبِهًا» (لأن الحال يجب أن يطابق صاحب الحال في الإفراد)."
    ]
  },
  {
    "id": 5,
    "instruction": "علل سبب كتابة الألف اللينة بالصورة التي رُسمت عليها في الأفعال الثلاثية الآتية: (رَجَا ، بَنَى ، عَفَا ، رَمَى) :",
    "answers": [
      "• «رَجَا ، عَفَا»: رُسمت ألفاً قائمة (ا) لأنها ثلاثية أصلها واو بدليل المضارع: (يَرْجُو ، يَعْفُو).",
      "• «بَنَى ، رَمَى»: رُسمت على صورة ياء غير منقوطة (ى) لأنها ثلاثية أصلها ياء بدليل المضارع: (يَبْنِي ، يَرْمِي)."
    ]
  }
]

CSS = """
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
  .question-block {
    margin-bottom: 4px;
  }
  table {
    width: 100%;
    border-collapse: collapse;
  }
  .header-table td {
    border: 1px solid #000;
    padding: 2.5px 5px;
    text-align: center;
    font-weight: bold;
    font-size: 13px;
  }
  .section-title {
    background: #f1f5f9;
    border: 1.5px solid #000;
    padding: 3px 6px;
    font-weight: bold;
    font-size: 14px;
    color: #000000;
    margin: 3px 0 3px 0;
  }
  .mcq-box {
    border: 1.5px solid #000;
    margin-bottom: 2.5px;
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }
  .mcq-header {
    background: #f8fafc;
    padding: 2.5px 6px;
    font-weight: bold;
    font-size: 13px;
    border-bottom: 1px solid #000;
    color: #000000;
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
  .tf-table {
    border: 1.5px solid #000;
    margin-bottom: 3px;
  }
  .tf-table td {
    border-bottom: 1px solid #cbd5e1;
    padding: 3px 6px;
    font-size: 13px;
    font-weight: bold;
  }
  .app-box {
    border: 1.5px solid #000;
    border-radius: 4px;
    padding: 3px 6px;
    margin-bottom: 3px;
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }
  .write-line {
    border-bottom: 1px dotted #94a3b8;
    height: 18px;
    margin-top: 2px;
  }
"""

def generate_loghati_ans():
    r_html = ""
    for q in loghatiReading:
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
        r_html += f"""
          <div class="mcq-box">
            <div class="mcq-header">{q['questionText']}</div>
            <div class="mcq-grid">{opts_html}</div>
          </div>
        """

    tf_html = ""
    for q in loghatiTF:
        sym_color = "#16a34a" if q['isCorrect'] else "#dc2626"
        tf_html += f"""
          <tr>
            <td style="width: 82%;">{to_arabic_digits(q['id'])}- {q['statement']}</td>
            <td style="width: 18%; text-align: center; border-right: 1.5px solid #000; font-weight: bold; font-size: 14px;">
              ( <span style="color: {sym_color};">{q['symbol']}</span> )
            </td>
          </tr>
        """

    g_html = ""
    for q in loghatiGrammar:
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
        g_html += f"""
          <div class="mcq-box">
            <div class="mcq-header">{q['questionText']}</div>
            <div class="mcq-grid">{opts_html}</div>
          </div>
        """

    app_html = ""
    for q in concise_applied:
        answers_divs = "".join(f'<div style="margin-bottom: 1.5px;">{a}</div>' for a in q['answers'])
        app_html += f"""
          <div class="app-box">
            <div style="font-weight: bold; font-size: 13px; margin-bottom: 2px;">{to_arabic_digits(q['id'])}) {q['instruction']}</div>
            <div style="padding: 2.5px 5px; background: #f0fdf4; border: 1px solid #86efac; border-radius: 3px; font-size: 12px; color: #0f172a; line-height: 1.3;">
              {answers_divs}
            </div>
          </div>
        """

    return f"""<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="utf-8" />
  <title>نموذج-إجابة-اختبار-الوحدة-الأولى-حقوق-وواجبات-لغتي-ثالث-متوسط</title>
  <style>{CSS}</style>
</head>
<body>
  <!-- PAGE 1 -->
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
              اختبار الوحدة الأولى : <span style="color: red;">حقوق وواجبات</span> لغتي الخالدة - ثالث متوسط
            </div>
            <div style="color: #16a34a; font-weight: bold; font-size: 13px; margin-top: 1px;">
              [ نموذج الإجابة فقط ]
            </div>
          </td>
          <td style="width: 25%; text-align: right;">المادة: لغتي الخالدة</td>
        </tr>
        <tr><td style="text-align: right;">الصف: الثالث المتوسط</td></tr>
        <tr><td style="text-align: right;">الزمن: ساعة ونصف</td></tr>
      </tbody>
    </table>

    <div style="text-align: center; margin-bottom: 4px;">
      <p style="font-size: 13.5px; font-weight: bold; color: #000000; margin: 0;">
        نستعن بالله ثم نبدأ بالإجابة على الأسئلة التالية
      </p>
    </div>

    <!-- Section 1 -->
    <div class="question-block">
      <div class="section-title">السؤال الأول : فهم المقروء والتحليل القرائي والأدبي (اختر الإجابة الصحيحة) :</div>
      {r_html}
    </div>

    <!-- Section 2 -->
    <div class="question-block" style="margin-top: 4px;">
      <div class="section-title">السؤال الثاني : ضع علامة (✓) أو (×) أمام ما يناسبها من عبارات :</div>
      <table class="tf-table">
        <tbody>{tf_html}</tbody>
      </table>
    </div>
  </div>

  <!-- PAGE 2 -->
  <div class="page-container page-break">
    <!-- Section 3 -->
    <div class="question-block">
      <div class="section-title">السؤال الثالث : الدروس اللغوية والنحوية والإملائية (اختر الإجابة الصحيحة) :</div>
      {g_html}
    </div>

    <!-- Section 4 -->
    <div class="question-block" style="margin-top: 4px;">
      <div class="section-title">السؤال الرابع : التطبيق اللغوي والتحليل الإعرابي والإملائي :</div>
      {app_html}
    </div>

    <div style="margin-top: 6px; padding-top: 4px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 12.5px; font-weight: bold; color: #64748b;">
      تم بحمد الله • نموذج الإجابة فقط
    </div>
  </div>
</body>
</html>"""

html_loghati = generate_loghati_ans()
with open('scratch/test_loghati_padding.html', 'w', encoding='utf-8') as f:
    f.write(html_loghati)

pdf_l = os.path.abspath('scratch/test_loghati_padding.pdf')
html_l = os.path.abspath('scratch/test_loghati_padding.html')

subprocess.run([
    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    '--headless',
    '--disable-gpu',
    '--no-pdf-header-footer',
    f'--print-to-pdf={pdf_l}',
    html_l
], check=True)

doc = pymupdf.open(pdf_l)
print(f"Loghati total pages: {len(doc)}")
for i, page in enumerate(doc):
    pix = page.get_pixmap(dpi=150)
    pix.save(f'scratch/test_loghati_padding_p{i+1}.png')
    print(f"Loghati Page {i+1} saved.")
