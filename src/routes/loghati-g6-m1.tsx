import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/loghati-g6-m1")({
  head: () => ({
    meta: [
      { title: "اختبار لغتي الجميلة سادس الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة لغتي الجميلة للصف السادس الابتدائي - الفترة الأولى - الوحدة الأولى (قدوات ومثل عليا) للعام الدراسي 1448 هـ" },
    ],
  }),
  component: LoghatiG6M1Page,
});

/* =========================================
   1. DATA & HELPERS
   ========================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// نص فهم المقروء
const readingText = `كان خالد بن الوليد رضي الله عنه قبل إسلامه فارسًا شجاعًا، يتميز بقوة الملاحظة وحسن التخطيط في المعارك. وقد ظهرت مهارته العسكرية في غزوة أُحد، عندما ترك بعض الرماة أماكنهم، فاستغل خالد ذلك الموقف، وقاد فرسانه من خلف الجبل، مما أدى إلى تغير سير المعركة، وكان ذلك درساً قاسيةً للمسلمين في أهمية طاعة أوامر القائد.

وفي السنة الثامنة للهجرة، شرح الله صدر خالد للإسلام، فذهب إلى المدينة المنورة وأعلن إسلامه. ورحّب به النبي ﷺ، وأثنى على عقله وحسن تفكيره.
وفي غزوة مؤتة، استشهد قادة المسلمين الثلاثة، فتولى خالد حمل الراية، وقاد الجيش بحكمة وشجاعة، وتمكن من إعادة الجيش إلى المدينة بطريقة منظمة، فسماه النبي ﷺ «سيفًا من سيوف الله».

وكان خالد رضي الله عنه مخلصًا ومتواضعًا، ومن ذلك أنه تقبّل قرار الخليفة عمر بن الخطاب رضي الله عنه بعزله من قيادة الجيش؛ لمنع فتنة الناس به فالنصر من عند الله وليس بسبب خالد، ولم يتوقف عن خدمة الإسلام، بل واصل الجهاد جنديًّا، فكان مثالًا في الطاعة والإخلاص والتواضع.`;

// السؤال الأول: فهم المقروء (٤ فقرات اختيار من متعدد + سؤال مقالي) (٦ درجات)
const readingMCQs = [
  {
    id: 1,
    questionText: "١- الغزوة التي شهدها خالد بن الوليد قبل إسلامه:",
    options: [
      "غزوة بدر",
      "غزوة أحد",
      "فتح مكة",
      "صلح الحديبية",
    ],
    correctAnswer: "غزوة أحد",
  },
  {
    id: 2,
    questionText: "٢- قاد خالد بن الوليد انسحاباً آمناً لجيش المسلمين في غزوة:",
    options: [
      "أحد",
      "مؤتة",
      "حنين",
      "الخندق",
    ],
    correctAnswer: "مؤتة",
  },
  {
    id: 3,
    questionText: "٣- أصدر أمر عزل خالد بن الوليد الخليفة:",
    options: [
      "أبو بكر الصديق",
      "عمر بن الخطاب",
      "عثمان بن عفان",
      "علي بن أبي طالب",
    ],
    correctAnswer: "عمر بن الخطاب",
  },
  {
    id: 4,
    questionText: "٤- لقب خالد بن الوليد بـ:",
    options: [
      "أسد الله",
      "سيف الله",
      "أمين الأمة",
      "الفاروق",
    ],
    correctAnswer: "سيف الله",
  },
];

// السؤال الثاني: الأسلوب اللغوي (٣ درجات)
const styleMCQs = [
  {
    id: 1,
    questionText: "١. الجملة المشتملة على أسلوب مدح:",
    options: [
      "ما أجملَ الطبيعةَ",
      "نِعْمَ الطالبُ المتفوقُ",
      "صالحٌ صديقٌ وفيٌّ",
      "الأمانةُ صفةٌ محمودة",
    ],
    correctAnswer: "نِعْمَ الطالبُ المتفوقُ",
  },
  {
    id: 2,
    questionText: "٢. (يا بُنَيَّ، بِئْسَ الخُلُقُ الغَدْرُ)، المخصوصُ بالذَّمِّ في الجملة:",
    options: [
      "بِئْسَ",
      "يا بني",
      "الغدرُ",
      "الخلقُ",
    ],
    correctAnswer: "الغدرُ",
  },
];

// السؤال الثالث: الوظيفة النحوية (٤ درجات)
const grammarMCQs = [
  {
    id: 1,
    questionText: "١. كان - الرسول صلى الله عليه وسلم - أحسن الناس أخلاقا. اسم كان ............ وخبرها ............:",
    options: [
      "الرسول، أحسن",
      "أحسن، أخلاقا",
      "الناس، أخلاقا",
      "أحسن، الناس",
    ],
    correctAnswer: "الرسول، أحسن",
  },
  {
    id: 2,
    questionText: "٢. (الرَّسَّامونَ مُبْدِعُونَ)، الكتابة الصحيحة نحويًّا للجملة بعد دخول الفعل الناسخ «كان» عليها:",
    options: [
      "كان الرَّسَّامون مُبْدِعُون",
      "كان الرَّسَّامين مُبْدِعُون",
      "كان الرَّسَّامين مُبْدِعين",
      "كان الرَّسَّامون مُبْدِعِينَ",
    ],
    correctAnswer: "كان الرَّسَّامون مُبْدِعِينَ",
  },
];

// السؤال الرابع: الظاهرة الإملائية (٤ درجات)
const spellingMCQs = [
  {
    id: 1,
    questionText: "١ . (...... عباسٌ صَحَابِيٌّ جَلِيلٌ)، (خالِدُ ...... الوَلِيدِ قائدٌ عظيمٌ)، الكلمتان الصحيحتان إملائيًّا لملء الفراغين على الترتيب:",
    options: [
      "ابن - بن",
      "بن - بن",
      "بن - ابن",
      "ابن - ابن",
    ],
    correctAnswer: "ابن - بن",
  },
  {
    id: 2,
    questionText: "٢. (أَخْبَرَ المُجْتَهِدُ والِدَيهِ بالتفوق)، الفعل الماضي «أَخْبَرَ» همزته همزة قطع لأنّه:",
    options: [
      "ثلاثي",
      "رباعي",
      "خماسي",
      "سداسي",
    ],
    correctAnswer: "رباعي",
  },
];

/* =========================================
   2. PDF GENERATION LOGIC
   ========================================= */

function generateLoghatiG6M1PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار.");
    return;
  }

  const titleSuffix = isAnswerKey ? "نموذج الإجابة" : "الأسئلة";

  const html = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>اختبار لغتي الجميلة سادس - الفترة الأولى - ${titleSuffix}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }
    *, *::before, *::after {
      box-sizing: border-box;
    }
    body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #000000;
      font-family: 'Calibri', 'Segoe UI', Tahoma, sans-serif;
      font-size: 13.5px;
      line-height: 1.45;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .page-container {
      width: 210mm;
      min-height: 297mm;
      height: 297mm;
      padding: 10mm;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-after: always;
      overflow: hidden;
    }
    .page-container:last-child {
      page-break-after: auto;
    }
    .page-content {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    /* Header styling */
    .exam-header-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 6px;
    }
    .exam-header-table td {
      vertical-align: middle;
      font-size: 13px;
    }

    .main-title-box {
      text-align: center;
      margin-bottom: 8px;
    }
    .main-title {
      font-size: 15.5px;
      font-weight: bold;
      color: #000000;
      margin: 0 0 2px 0;
    }
    .subtitle {
      font-size: 13px;
      color: #1e293b;
      margin: 0;
    }

    /* Section Headings */
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 6px;
      margin-bottom: 4px;
      padding-bottom: 2px;
      border-bottom: 1.5px solid #000000;
    }
    .section-title {
      font-size: 14.5px;
      font-weight: bold;
      color: #000000;
      margin: 0;
    }
    .grade-badge {
      display: inline-flex;
      border: 1.5px solid #000000;
      border-radius: 3px;
      overflow: hidden;
      font-size: 12px;
      font-weight: bold;
    }
    .grade-label {
      background: #f1f5f9;
      padding: 1px 8px;
      border-left: 1.5px solid #000000;
    }
    .grade-value {
      padding: 1px 10px;
    }

    /* Reading Passage */
    .reading-box {
      background: #f8fafc;
      border: 1px solid #94a3b8;
      border-radius: 4px;
      padding: 8px 12px;
      font-size: 12.5px;
      line-height: 1.5;
      text-align: justify;
      margin-bottom: 6px;
    }
    .reading-box p {
      margin: 0 0 4px 0;
    }
    .reading-box p:last-child {
      margin-bottom: 0;
    }

    /* MCQ Question Box */
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 3px;
      margin-bottom: 4px;
      page-break-inside: avoid;
      break-inside: avoid;
      overflow: hidden;
    }
    .mcq-question-bar {
      background: #f1f5f9;
      padding: 3px 10px;
      font-weight: bold;
      font-size: 13px;
      border-bottom: 1px solid #cbd5e1;
    }
    .mcq-options-grid {
      display: grid;
      width: 100%;
      background: #ffffff;
    }
    .mcq-option {
      padding: 3px 6px;
      font-size: 12.5px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      text-align: center;
    }
    .mcq-badge {
      width: 18px;
      height: 18px;
      min-width: 18px;
      min-height: 18px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: bold;
      border: 1px solid #000000;
    }
    .mcq-badge.highlighted {
      background: #16a34a;
      color: #ffffff;
      border-color: #16a34a;
    }
    .mcq-option.highlighted {
      background: #f0fdf4;
      font-weight: bold;
      color: #15803d;
    }

    /* Answer box */
    .ans-box {
      border: 1px solid #000000;
      border-radius: 3px;
      padding: 5px 10px;
      margin-bottom: 4px;
      page-break-inside: avoid;
      break-inside: avoid;
      background: #ffffff;
    }
    .ans-text-key {
      color: #15803d;
      font-weight: bold;
      background: #dcfce7;
      padding: 2px 8px;
      border-radius: 3px;
    }

    /* Grammar Table */
    .grammar-table {
      width: 100%;
      border-collapse: collapse;
      border: 1px solid #000000;
      margin-top: 4px;
    }
    .grammar-table td {
      border: 1px solid #000000;
      padding: 4px 8px;
      font-size: 12.5px;
      font-weight: bold;
    }

    /* Calligraphy */
    .calligraphy-box {
      border: 1px solid #000000;
      border-radius: 4px;
      padding: 8px 12px;
      text-align: center;
      background: #ffffff;
      margin-top: 4px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .calligraphy-sample {
      font-size: 17px;
      font-weight: bold;
      color: #000000;
      font-family: 'Amiri', 'Traditional Arabic', Calibri, serif;
      margin: 4px 0 8px 0;
    }
    .dotted-line {
      border-bottom: 1px dotted #94a3b8;
      height: 18px;
    }

    /* Footer */
    .page-footer {
      text-align: center;
      font-size: 12px;
      font-weight: bold;
      color: #475569;
      border-top: 1px dashed #cbd5e1;
      padding-top: 4px;
      margin-top: 4px;
    }

    @media print {
      body {
        margin: 0;
        padding: 0;
      }
      .page-container {
        height: 297mm;
        page-break-after: always;
      }
    }
  </style>
</head>
<body>

  <!-- ==================== PAGE 1 ==================== -->
  <div class="page-container">
    <div class="page-content">
      <!-- Official Header -->
      <table class="exam-header-table">
        <tr>
          <td style="width: 32%; text-align: right; line-height: 1.5;">
            <div>المملكة العربية السعودية</div>
            <div>وزارة التعليم</div>
            <div>الإدارة العامة للتعليم</div>
            <div>مدرسة: ................................</div>
          </td>
          <td style="width: 36%; text-align: center;">
            <div style="font-weight: bold; font-size: 16px;">بسم الله الرحمن الرحيم</div>
            <div style="font-size: 13px; color: #475569; margin-top: 2px;">مادة لغتي الجميلة</div>
            <div style="font-weight: bold; font-size: 14px; color: ${isAnswerKey ? "#15803d" : "#0284c7"}; margin-top: 3px;">
              [ ${isAnswerKey ? "نموذج الإجابة" : "نموذج الأسئلة"} ]
            </div>
          </td>
          <td style="width: 32%; text-align: left; line-height: 1.5;">
            <div>الصف: السادس الابتدائي</div>
            <div>الفصل الدراسي الأول 1448 هـ</div>
            <div>الزمن: حصة دراسية واحدة</div>
            <div>الدرجة الكلية: ( ٢٠ ) درجة</div>
          </td>
        </tr>
      </table>

      <!-- Main Title -->
      <div class="main-title-box">
        <h1 class="main-title">اختبار مادة لغتي الجميلة - الفترة الأولى - العام الدراسي 1448 هـ</h1>
        <p class="subtitle">نستعن بالله ثم نبدأ بالإجابة عن الأسئلة الآتية</p>
      </div>

      <!-- السؤال الأول : فهم المقروء (٦ درجات) -->
      <div class="section-header">
        <h2 class="section-title">السؤال الأول : فهم المقروء :</h2>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٦</span>
        </div>
      </div>

      <!-- Reading Passage -->
      <div class="reading-box">
        ${readingText
          .split("\n\n")
          .map((p) => `<p>${p}</p>`)
          .join("")}
      </div>

      <!-- Reading MCQs (4 items) -->
      ${readingMCQs
        .map((q) => {
          return `
          <div class="mcq-box">
            <div class="mcq-question-bar">${q.questionText}</div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
                .map((opt, optIdx) => {
                  const isCorrect = opt === q.correctAnswer;
                  const highlighted = isAnswerKey && isCorrect;
                  const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
                  return `
                  <div class="mcq-option ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                    <span class="mcq-badge ${highlighted ? "highlighted" : ""}">${["أ", "ب", "جـ", "د"][optIdx]}</span>
                    <span>${opt}</span>
                  </div>
                  `;
                })
                .join("")}
            </div>
          </div>
          `;
        })
        .join("")}

      <!-- Reading Written Question 5 -->
      <div class="ans-box">
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 2px;">
          ٥- لماذا تحول النصر إلى هزيمة في غزوة أحد؟
        </div>
        <div style="font-size: 13px; font-weight: bold;">
          ج/ ${
            isAnswerKey
              ? `<span class="ans-text-key">بسبب ترك بعض الرماة أماكنهم وعصيان أوامر القائد، فاستغل خالد ذلك وقاد فرسانه من خلف الجبل.</span>`
              : `<span>.......................................................................................................................</span>`
          }
        </div>
      </div>

      <!-- السؤال الثاني : الأسلوب اللغوي (٣ درجات) -->
      <div class="section-header" style="margin-top: 6px;">
        <h2 class="section-title">السؤال الثاني : الأسلوب اللغوي : اختر الإجابة الصحيحة :</h2>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      ${styleMCQs
        .map((q) => {
          return `
          <div class="mcq-box">
            <div class="mcq-question-bar">${q.questionText}</div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
                .map((opt, optIdx) => {
                  const isCorrect = opt === q.correctAnswer;
                  const highlighted = isAnswerKey && isCorrect;
                  const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
                  return `
                  <div class="mcq-option ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                    <span class="mcq-badge ${highlighted ? "highlighted" : ""}">${["أ", "ب", "جـ", "د"][optIdx]}</span>
                    <span>${opt}</span>
                  </div>
                  `;
                })
                .join("")}
            </div>
          </div>
          `;
        })
        .join("")}

      <div class="ans-box">
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 2px;">
          ٣. حَذِّرْ أخاكَ من الوقوع في «الغضب»، مستخدمًا أسلوبَ التحذيرِ بـ «إِيَّاكَ»:
        </div>
        <div style="font-size: 13px; font-weight: bold;">
          ج/ ${
            isAnswerKey
              ? `<span class="ans-text-key">إِيَّاكَ والغَضَبَ. (أو: إِيَّاكَ أنْ تَغْضَبَ)</span>`
              : `<span>.......................................................................................................................</span>`
          }
        </div>
      </div>
    </div>

    <!-- Page 1 Footer -->
    <div class="page-footer">
      الصفحة ( ١ ) • تابع الأسئلة في الصفحة التالية
    </div>
  </div>

  <!-- ==================== PAGE 2 ==================== -->
  <div class="page-container">
    <div class="page-content">
      <!-- السؤال الثالث : الوظيفة النحوية (٤ درجات) -->
      <div class="section-header" style="margin-top: 0;">
        <h2 class="section-title">السؤال الثالث : الوظيفة النحوية : اختر الإجابة الصحيحة :</h2>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      ${grammarMCQs
        .map((q) => {
          return `
          <div class="mcq-box">
            <div class="mcq-question-bar">${q.questionText}</div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
                .map((opt, optIdx) => {
                  const isCorrect = opt === q.correctAnswer;
                  const highlighted = isAnswerKey && isCorrect;
                  const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
                  return `
                  <div class="mcq-option ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                    <span class="mcq-badge ${highlighted ? "highlighted" : ""}">${["أ", "ب", "جـ", "د"][optIdx]}</span>
                    <span>${opt}</span>
                  </div>
                  `;
                })
                .join("")}
            </div>
          </div>
          `;
        })
        .join("")}

      <!-- Grammar 3: Transformation -->
      <div class="ans-box">
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 2px;">
          ٣) أجبْ حسب المطلوب بين القوسين:
        </div>
        <div style="font-size: 13px; font-weight: bold; display: flex; align-items: center; gap: 8px;">
          <span>.................................... الحلم السعودي واقعًا. { ضع فعلًا ناسخًا يفيد التحول } : </span>
          ${
            isAnswerKey
              ? `<span class="ans-text-key">صارَ الحلمُ السعوديُّ واقعًا.</span>`
              : `<span>.......................................................</span>`
          }
        </div>
      </div>

      <!-- Grammar 4: Parsing Table -->
      <div class="ans-box">
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 2px;">
          ٤- شارك في إعراب ما تحته خط فيما يأتي: ( ليس الغش <u>مقبولا</u> )
        </div>
        <table class="grammar-table">
          <tr style="background: #f1f5f9;">
            <td style="width: 25%;">الكلمة</td>
            <td style="width: 75%;">الإعراب</td>
          </tr>
          <tr>
            <td>ليس</td>
            <td>
              ${isAnswerKey ? `<span class="ans-text-key">فعلٌ ماضٍ</span>` : `........................`} ناسخ مبني على الفتح.
            </td>
          </tr>
          <tr>
            <td>مقبولا</td>
            <td>
              ${isAnswerKey ? `<span class="ans-text-key">خبرُ</span>` : `........................`} ليس منصوب وعلامة نصبه ${isAnswerKey ? `<span class="ans-text-key">الفتحةُ</span>` : `........................`} الظاهرة على آخره.
            </td>
          </tr>
        </table>
      </div>

      <!-- السؤال الرابع : الظاهرة الإملائية (٤ درجات) -->
      <div class="section-header" style="margin-top: 6px;">
        <h2 class="section-title">السؤال الرابع : الظاهرة الإملائية : اختر الإجابة الصحيحة :</h2>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      ${spellingMCQs
        .map((q) => {
          return `
          <div class="mcq-box">
            <div class="mcq-question-bar">${q.questionText}</div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
                .map((opt, optIdx) => {
                  const isCorrect = opt === q.correctAnswer;
                  const highlighted = isAnswerKey && isCorrect;
                  const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
                  return `
                  <div class="mcq-option ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                    <span class="mcq-badge ${highlighted ? "highlighted" : ""}">${["أ", "ب", "جـ", "د"][optIdx]}</span>
                    <span>${opt}</span>
                  </div>
                  `;
                })
                .join("")}
            </div>
          </div>
          `;
        })
        .join("")}

      <div class="ans-box">
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 2px;">
          ٣- ( يَنْشَئُ الفتى على مكارم الأخلاق ) صوب ما تحته خط:
        </div>
        <div style="font-size: 13px; font-weight: bold;">
          التصويب : ${
            isAnswerKey
              ? `<span class="ans-text-key">يَنْشَأُ (همزة متطرفة كُتبت على الألف لأن ما قبلها مفتوح)</span>`
              : `<span>.......................................................................................................................</span>`
          }
        </div>
      </div>

      <!-- السؤال الخامس : الرسم الكتابي (درجتان) -->
      <div class="section-header" style="margin-top: 6px;">
        <h2 class="section-title">السؤال الخامس : الرسم الكتابي :</h2>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <div class="calligraphy-box">
        <div style="font-size: 13px; font-weight: bold; color: #1e293b; margin-bottom: 2px;">
          أعد كتابة الجملة الآتية بخط النسخ متّبعًا القواعد التي درستها:
        </div>
        <div class="calligraphy-sample">
          مَنْ سَارَ عَلَى الدَّرْبِ وَصَلَ.
        </div>
        <div class="dotted-line"></div>
        <div class="dotted-line"></div>
      </div>
    </div>

    <!-- Page 2 Footer -->
    <div class="page-footer">
      ${isAnswerKey ? "تم بحمد الله • نموذج الإجابة" : "انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح"}
    </div>
  </div>

  <script>
    window.onload = function() {
      window.print();
    };
  </script>
</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}

/* =========================================
   3. MAIN REACT COMPONENT
   ========================================= */

function LoghatiG6M1Page() {
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [revealedItems, setRevealedItems] = useState<Record<string, boolean>>({});

  const toggleItem = (key: string) => {
    setRevealedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const toggleAllAnswers = () => {
    setShowAllAnswers((prev) => !prev);
  };

  return (
    <div
      dir="rtl"
      style={{
        backgroundColor: "#f8fafc",
        minHeight: "100vh",
        padding: "24px 16px",
        fontFamily: "'Calibri', 'Segoe UI', Tahoma, sans-serif",
        fontSize: "15.5px",
        color: "#0f172a",
        position: "relative",
      }}
    >
      {/* =================================================================
          UNIFIED FLOATING ACTION BUTTONS STACK (4 BUTTONS)
          ================================================================= */}
      {/* 1. Green button: Download Answer Key PDF */}
      <button
        onClick={() => generateLoghatiG6M1PDF(true)}
        title="تحميل نموذج الإجابة (PDF)"
        style={{
          position: "fixed",
          bottom: "288px",
          right: "16px",
          width: "46px",
          height: "46px",
          backgroundColor: "#16a34a",
          border: "2px solid #000000",
          borderRadius: "6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 9999,
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          transition: "transform 0.15s ease-in-out",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.08)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        <span
          style={{
            width: "30px",
            height: "30px",
            borderRadius: "50%",
            backgroundColor: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#16a34a",
            fontWeight: "bold",
            fontSize: "18px",
          }}
        >
          ↓
        </span>
      </button>

      {/* 2. Blue button: Download Blank Questions PDF */}
      <button
        onClick={() => generateLoghatiG6M1PDF(false)}
        title="تحميل نموذج الأسئلة فقط (PDF)"
        style={{
          position: "fixed",
          bottom: "228px",
          right: "16px",
          width: "46px",
          height: "46px",
          backgroundColor: "#0284c7",
          border: "2px solid #000000",
          borderRadius: "6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 9999,
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          transition: "transform 0.15s ease-in-out",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.08)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        <span
          style={{
            width: "30px",
            height: "30px",
            borderRadius: "50%",
            backgroundColor: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#0284c7",
            fontWeight: "bold",
            fontSize: "18px",
          }}
        >
          ↓
        </span>
      </button>

      {/* 3. Yellow bulb button: Toggle All Answers on Screen */}
      <button
        onClick={toggleAllAnswers}
        title={showAllAnswers ? "إخفاء جميع الإجابات والحلول" : "إظهار جميع الإجابات والحلول"}
        style={{
          position: "fixed",
          bottom: "168px",
          right: "16px",
          width: "46px",
          height: "46px",
          backgroundColor: showAllAnswers ? "#eab308" : "#ffffff",
          border: "2px solid #000000",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 9999,
          fontSize: "20px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.18)",
          transition: "all 0.15s ease-in-out",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.08)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        💡
      </button>

      {/* Main Container */}
      <div
        style={{
          maxWidth: 920,
          margin: "0 auto",
          background: "#ffffff",
          padding: "32px 36px",
          border: "1px solid #e2e8f0",
          borderRadius: "8px",
          boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
        }}
      >
        {/* Exam Header */}
        <ExamHeader
          showAnswers={showAllAnswers}
          subject="لغتي الجميلة"
          grade="السادس الابتدائي"
          academicYear="1448 هـ"
          defaultTitle="اختبار مادة لغتي الجميلة: الفترة الأولى العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الأولى"
        />

        {/* Subtitle */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <p
            style={{
              fontSize: "16px",
              fontWeight: "bold",
              color: "#000000",
              margin: 0,
            }}
          >
            نستعن بالله ثم نبدأ بالإجابة عن الأسئلة الآتية
          </p>
        </div>

        {/* =================================================================
            السؤال الأول : فهم المقروء (٦ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الأول : فهم المقروء :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٦</div>
            </div>
          </div>

          {/* Reading Passage Box */}
          <div
            style={{
              background: "#f8fafc",
              border: "1.5px solid #cbd5e1",
              borderRadius: "6px",
              padding: "16px 20px",
              fontSize: "15.5px",
              lineHeight: "1.8",
              textAlign: "justify",
              marginBottom: "16px",
              color: "#1e293b",
            }}
          >
            {readingText.split("\n\n").map((para, pIdx) => (
              <p key={pIdx} style={{ margin: pIdx !== 0 ? "10px 0 0 0" : 0 }}>
                {para}
              </p>
            ))}
          </div>

          {/* Reading MCQs */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "14px" }}>
            {readingMCQs.map((q) => {
              const isRevealed = !!revealedItems[`reading_${q.id}`] || showAllAnswers;

              return (
                <div
                  key={q.id}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    overflow: "hidden",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                  onClick={() => toggleItem(`reading_${q.id}`)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#f8fafc";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  {/* Clean Header: strictly question text only */}
                  <div
                    style={{
                      background: "#f1f5f9",
                      padding: "10px 16px",
                      fontWeight: "bold",
                      fontSize: "15.5px",
                      borderBottom: "1px solid #cbd5e1",
                    }}
                  >
                    <span>{q.questionText}</span>
                  </div>

                  {/* Options Grid */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: `repeat(${q.options.length}, 1fr)`,
                      background: "#ffffff",
                    }}
                  >
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = opt === q.correctAnswer;
                      const isHighlighted = isRevealed && isCorrect;

                      return (
                        <div
                          key={opt}
                          style={{
                            padding: "10px 14px",
                            textAlign: "center",
                            borderRight: optIdx !== 0 ? "1px solid #cbd5e1" : "none",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "8px",
                            fontWeight: isHighlighted ? "bold" : "normal",
                            color: isHighlighted ? "#15803d" : "#000000",
                            background: isHighlighted ? "#f0fdf4" : "transparent",
                            transition: "all 0.2s",
                          }}
                        >
                          <span
                            style={{
                              width: "22px",
                              height: "22px",
                              minWidth: "22px",
                              minHeight: "22px",
                              borderRadius: "50%",
                              border: isHighlighted ? "2px solid #16a34a" : "1.5px solid #000000",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              background: isHighlighted ? "#16a34a" : "#ffffff",
                              color: isHighlighted ? "#ffffff" : "#000000",
                              fontSize: "13px",
                              fontWeight: "bold",
                              lineHeight: 1,
                              flexShrink: 0,
                            }}
                          >
                            {["أ", "ب", "جـ", "د"][optIdx]}
                          </span>
                          <span>{opt}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Reading Written Question 5 */}
          {(() => {
            const isRevealed = !!revealedItems["reading_5"] || showAllAnswers;
            return (
              <div
                onClick={() => toggleItem("reading_5")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "4px",
                  padding: "14px 18px",
                  background: isRevealed ? "#f0fdf4" : "#ffffff",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
                  ٥- لماذا تحول النصر إلى هزيمة في غزوة أحد؟
                </div>
                <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "#334155" }}>
                  ج/{" "}
                  {isRevealed ? (
                    <span style={{ color: "#15803d", background: "#dcfce7", padding: "2px 12px", borderRadius: "4px" }}>
                      بسبب ترك بعض الرماة أماكنهم وعصيان أوامر القائد، فاستغل خالد ذلك وقاد فرسانه من خلف الجبل.
                    </span>
                  ) : (
                    <span style={{ color: "#64748b" }}>....................................................................................................................</span>
                  )}
                </div>
              </div>
            );
          })()}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثاني : الأسلوب اللغوي (٣ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الثاني : الأسلوب اللغوي : ** اختر الإجابة الصحيحة :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٣</div>
            </div>
          </div>

          <div style={{ border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", marginBottom: "14px" }}>
            {styleMCQs.map((q, qIndex) => {
              const isRevealed = !!revealedItems[`style_${q.id}`] || showAllAnswers;
              return (
                <div
                  key={q.id}
                  style={{
                    borderBottom: qIndex !== styleMCQs.length - 1 ? "1.5px solid #000000" : "none",
                  }}
                >
                  <div
                    onClick={() => toggleItem(`style_${q.id}`)}
                    style={{ cursor: "pointer" }}
                  >
                    <div
                      style={{
                        background: "#f1f5f9",
                        padding: "8px 16px",
                        fontWeight: "bold",
                        fontSize: "15.5px",
                        borderBottom: "1px solid #cbd5e1",
                      }}
                    >
                      <span>{q.questionText}</span>
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: `repeat(${q.options.length}, 1fr)`,
                        background: "#ffffff",
                      }}
                    >
                      {q.options.map((opt, optIdx) => {
                        const isCorrect = opt === q.correctAnswer;
                        const isHighlighted = isRevealed && isCorrect;
                        return (
                          <div
                            key={opt}
                            style={{
                              padding: "10px 14px",
                              textAlign: "center",
                              borderRight: optIdx !== 0 ? "1px solid #e2e8f0" : "none",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "8px",
                              fontWeight: isHighlighted ? "bold" : "normal",
                              color: isHighlighted ? "#15803d" : "#000",
                              background: isHighlighted ? "#f0fdf4" : "transparent",
                            }}
                          >
                            <span
                              style={{
                                width: "22px",
                                height: "22px",
                                minWidth: "22px",
                                minHeight: "22px",
                                borderRadius: "50%",
                                border: isHighlighted ? "2px solid #16a34a" : "1.5px solid #000",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background: isHighlighted ? "#16a34a" : "#ffffff",
                                color: isHighlighted ? "#ffffff" : "#000",
                                fontSize: "13px",
                                fontWeight: "bold",
                              }}
                            >
                              {["أ", "ب", "جـ", "د"][optIdx]}
                            </span>
                            <span>{opt}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Style Written Question */}
          {(() => {
            const isRevealed = !!revealedItems["style_written"] || showAllAnswers;
            return (
              <div
                onClick={() => toggleItem("style_written")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "4px",
                  padding: "14px 18px",
                  background: isRevealed ? "#f0fdf4" : "#ffffff",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "15px", marginBottom: "8px" }}>
                  ٣. حَذِّرْ أخاكَ من الوقوع في «الغضب»، مستخدمًا أسلوبَ التحذيرِ بـ «إِيَّاكَ» :
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "15.5px", fontWeight: "bold" }}>
                  <span>جملة التحذير : </span>
                  {isRevealed ? (
                    <span style={{ color: "#15803d", background: "#dcfce7", padding: "2px 12px", borderRadius: "4px" }}>
                      إِيَّاكَ والغَضَبَ. (أو: إِيَّاكَ أنْ تَغْضَبَ)
                    </span>
                  ) : (
                    <span style={{ color: "#64748b" }}>.............................................................................................</span>
                  )}
                </div>
              </div>
            );
          })()}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثالث : الوظيفة النحوية (٤ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الثالث : الوظيفة النحوية : اختر الإجابة الصحيحة :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٤</div>
            </div>
          </div>

          <div style={{ border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", marginBottom: "14px" }}>
            {grammarMCQs.map((q, qIndex) => {
              const isRevealed = !!revealedItems[`grammar_${q.id}`] || showAllAnswers;
              return (
                <div
                  key={q.id}
                  style={{
                    borderBottom: qIndex !== grammarMCQs.length - 1 ? "1.5px solid #000000" : "none",
                  }}
                >
                  <div
                    onClick={() => toggleItem(`grammar_${q.id}`)}
                    style={{ cursor: "pointer" }}
                  >
                    <div
                      style={{
                        background: "#f1f5f9",
                        padding: "8px 16px",
                        fontWeight: "bold",
                        fontSize: "15.5px",
                        borderBottom: "1px solid #cbd5e1",
                      }}
                    >
                      <span>{q.questionText}</span>
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: `repeat(${q.options.length}, 1fr)`,
                        background: "#ffffff",
                      }}
                    >
                      {q.options.map((opt, optIdx) => {
                        const isCorrect = opt === q.correctAnswer;
                        const isHighlighted = isRevealed && isCorrect;
                        return (
                          <div
                            key={opt}
                            style={{
                              padding: "10px 14px",
                              textAlign: "center",
                              borderRight: optIdx !== 0 ? "1px solid #e2e8f0" : "none",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "8px",
                              fontWeight: isHighlighted ? "bold" : "normal",
                              color: isHighlighted ? "#15803d" : "#000",
                              background: isHighlighted ? "#f0fdf4" : "transparent",
                            }}
                          >
                            <span
                              style={{
                                width: "22px",
                                height: "22px",
                                minWidth: "22px",
                                minHeight: "22px",
                                borderRadius: "50%",
                                border: isHighlighted ? "2px solid #16a34a" : "1.5px solid #000",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background: isHighlighted ? "#16a34a" : "#ffffff",
                                color: isHighlighted ? "#ffffff" : "#000",
                                fontSize: "13px",
                                fontWeight: "bold",
                              }}
                            >
                              {["أ", "ب", "جـ", "د"][optIdx]}
                            </span>
                            <span>{opt}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Grammar Part 3: Transformation */}
          {(() => {
            const isRevealed = !!revealedItems["grammar_3"] || showAllAnswers;
            return (
              <div
                onClick={() => toggleItem("grammar_3")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "4px",
                  padding: "14px 18px",
                  background: isRevealed ? "#f0fdf4" : "#ffffff",
                  cursor: "pointer",
                  transition: "all 0.15s",
                  marginBottom: "12px",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "15px", marginBottom: "8px" }}>
                  ٣) أجبْ حسب المطلوب بين القوسين:
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "15.5px", fontWeight: "bold" }}>
                  <span>.................................... الحلم السعودي واقعًا. &#123; ضع فعلًا ناسخًا يفيد التحول &#125; : </span>
                  {isRevealed ? (
                    <span style={{ color: "#15803d", background: "#dcfce7", padding: "2px 12px", borderRadius: "4px" }}>
                      صارَ الحلمُ السعوديُّ واقعًا.
                    </span>
                  ) : (
                    <span style={{ color: "#64748b" }}>.......................................................</span>
                  )}
                </div>
              </div>
            );
          })()}

          {/* Grammar Part 4: Parsing Table */}
          {(() => {
            const isRevealed = !!revealedItems["grammar_4"] || showAllAnswers;
            return (
              <div
                onClick={() => toggleItem("grammar_4")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "4px",
                  padding: "14px 18px",
                  background: isRevealed ? "#f0fdf4" : "#ffffff",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "15px", marginBottom: "8px" }}>
                  ٤- شارك في إعراب ما تحته خط فيما يأتي: ( ليس الغش <u>مقبولا</u> )
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", border: "1.5px solid #000000", borderRadius: "4px", overflow: "hidden" }}>
                  <div style={{ background: "#f1f5f9", padding: "10px 14px", fontWeight: "bold", borderBottom: "1px solid #000" }}>الكلمة</div>
                  <div style={{ background: "#f1f5f9", padding: "10px 14px", fontWeight: "bold", borderBottom: "1px solid #000", borderRight: "1.5px solid #000" }}>الإعراب</div>

                  <div style={{ padding: "10px 14px", fontWeight: "bold", borderBottom: "1px solid #cbd5e1" }}>ليس</div>
                  <div style={{ padding: "10px 14px", borderBottom: "1px solid #cbd5e1", borderRight: "1.5px solid #000" }}>
                    {isRevealed ? (
                      <span style={{ color: "#15803d", fontWeight: "bold", background: "#dcfce7", padding: "1px 8px", borderRadius: "3px" }}>
                        فعلٌ ماضٍ
                      </span>
                    ) : (
                      "........................"
                    )}{" "}
                    ناسخ مبني على الفتح.
                  </div>

                  <div style={{ padding: "10px 14px", fontWeight: "bold" }}>مقبولا</div>
                  <div style={{ padding: "10px 14px", borderRight: "1.5px solid #000" }}>
                    {isRevealed ? (
                      <span style={{ color: "#15803d", fontWeight: "bold", background: "#dcfce7", padding: "1px 8px", borderRadius: "3px" }}>
                        خبرُ
                      </span>
                    ) : (
                      "........................"
                    )}{" "}
                    ليس منصوب وعلامة نصبه{" "}
                    {isRevealed ? (
                      <span style={{ color: "#15803d", fontWeight: "bold", background: "#dcfce7", padding: "1px 8px", borderRadius: "3px" }}>
                        الفتحةُ
                      </span>
                    ) : (
                      "........................"
                    )}{" "}
                    الظاهرة على آخره.
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الرابع : الظاهرة الإملائية (٤ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الرابع : الظاهرة الإملائية : أ- اختر الإجابة الصحيحة :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٤</div>
            </div>
          </div>

          <div style={{ border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", marginBottom: "14px" }}>
            {spellingMCQs.map((q, qIndex) => {
              const isRevealed = !!revealedItems[`spelling_${q.id}`] || showAllAnswers;
              return (
                <div
                  key={q.id}
                  style={{
                    borderBottom: qIndex !== spellingMCQs.length - 1 ? "1.5px solid #000000" : "none",
                  }}
                >
                  <div
                    onClick={() => toggleItem(`spelling_${q.id}`)}
                    style={{ cursor: "pointer" }}
                  >
                    <div
                      style={{
                        background: "#f1f5f9",
                        padding: "8px 16px",
                        fontWeight: "bold",
                        fontSize: "15.5px",
                        borderBottom: "1px solid #cbd5e1",
                      }}
                    >
                      <span>{q.questionText}</span>
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: `repeat(${q.options.length}, 1fr)`,
                        background: "#ffffff",
                      }}
                    >
                      {q.options.map((opt, optIdx) => {
                        const isCorrect = opt === q.correctAnswer;
                        const isHighlighted = isRevealed && isCorrect;
                        return (
                          <div
                            key={opt}
                            style={{
                              padding: "10px 14px",
                              textAlign: "center",
                              borderRight: optIdx !== 0 ? "1px solid #e2e8f0" : "none",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "8px",
                              fontWeight: isHighlighted ? "bold" : "normal",
                              color: isHighlighted ? "#15803d" : "#000",
                              background: isHighlighted ? "#f0fdf4" : "transparent",
                            }}
                          >
                            <span
                              style={{
                                width: "22px",
                                height: "22px",
                                minWidth: "22px",
                                minHeight: "22px",
                                borderRadius: "50%",
                                border: isHighlighted ? "2px solid #16a34a" : "1.5px solid #000",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background: isHighlighted ? "#16a34a" : "#ffffff",
                                color: isHighlighted ? "#ffffff" : "#000",
                                fontSize: "13px",
                                fontWeight: "bold",
                              }}
                            >
                              {["أ", "ب", "جـ", "د"][optIdx]}
                            </span>
                            <span>{opt}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Spelling Written Question */}
          {(() => {
            const isRevealed = !!revealedItems["spelling_written"] || showAllAnswers;
            return (
              <div
                onClick={() => toggleItem("spelling_written")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "4px",
                  padding: "14px 18px",
                  background: isRevealed ? "#f0fdf4" : "#ffffff",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "15px", marginBottom: "8px" }}>
                  ٣- ( يَنْشَئُ الفتى على مكارم الأخلاق ) صوب ما تحته خط:
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "15.5px", fontWeight: "bold" }}>
                  <span>التصويب : </span>
                  {isRevealed ? (
                    <span style={{ color: "#15803d", background: "#dcfce7", padding: "2px 14px", borderRadius: "4px" }}>
                      يَنْشَأُ (همزة متطرفة كُتبت على الألف لأن ما قبلها مفتوح)
                    </span>
                  ) : (
                    <span style={{ color: "#64748b" }}>.............................................................................................</span>
                  )}
                </div>
              </div>
            );
          })()}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الخامس : الرسم الكتابي (درجتان)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الخامس : الرسم الكتابي :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٢</div>
            </div>
          </div>

          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "4px",
              padding: "16px 20px",
              textAlign: "center",
              background: "#ffffff",
            }}
          >
            <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "#1e293b", marginBottom: "8px" }}>
              أعد كتابة الجملة الآتية بخط النسخ متّبعًا القواعد التي درستها:
            </div>
            <div
              style={{
                fontSize: "24px",
                fontWeight: "bold",
                color: "#dc2626",
                fontFamily: "'Amiri', 'Traditional Arabic', Calibri, serif",
                margin: "12px 0",
              }}
            >
              مَنْ سَارَ عَلَى الدَّرْبِ وَصَلَ.
            </div>
            <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "24px" }} />
            <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "24px" }} />
          </div>
        </div>

        {/* Footer Note */}
        <div
          style={{
            marginTop: "32px",
            paddingTop: "12px",
            borderTop: "1px dashed #cbd5e1",
            textAlign: "center",
            fontSize: "14px",
            fontWeight: "bold",
            color: "#64748b",
          }}
        >
          انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح
        </div>
      </div>
    </div>
  );
}
