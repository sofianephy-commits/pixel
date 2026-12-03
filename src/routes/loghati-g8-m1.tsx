import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/loghati-g8-m1")({
  head: () => ({
    meta: [
      { title: "اختبار لغتي الخالدة ثاني متوسط الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة لغتي الخالدة للصف الثاني المتوسط - الفترة الأولى - الوحدة الأولى (تقنيات) للعام الدراسي 1448 هـ" },
    ],
  }),
  component: LoghatiG8M1Page,
});

/* =========================================
   1. DATA & HELPERS
   ========================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// نص فهم المقروء
const readingText = `مع التطور الرقمي المتسارع، وتعدّد منصات التواصل الاجتماعي، أصبح من السهل الوصول إلى جماهير واسعة، دون الحاجة إلى سعي طويل أو جُهد معرفي عميق. فبلمح البصر، وبمقطع عابر، ينطلق المرء من دائرة المجهول إلى عيون الملايين، ووسيلته إلى ذلك ما يُعرف بالمحتوى الرقمي.

فبعض الباحثين عن الشهرة يعرضون تفاصيل حياتهم وممتلكاتهم، وينشرون الأخبار الملفقة لتحقيق الانتشار والمكاسب، وتكمن خطورة الشهرة الزائفة في تأثيرها في عقول الناشئة، وإبعادهم عن الإخلاص والعمل المثمر والقيم النبيلة.
وعلى صفحات التاريخ بقي العلماء والأدباء؛ لأنهم جعلوا العلم والمعرفة رسالة، ولم يجعلوا الشهرة غاية يسعون إليها، وقد ترك هؤلاء آثارًا عظيمة أسهمت في خدمة الإنسان في مجالات متعددة، كالطب واللغة والهندسة والرياضيات.
فالشهرة الحقيقية لا تُقاس بعدد المتابعين، وإنما بما يتركه الإنسان من أثر نافع وقيم نبيلة في حياة الآخرين. وللجمهور دور مهم في توجيه الشهرة؛ بدعم المحتوى الهادف وتجاهل المحتوى السطحي، فالأضواء تنفع حين تسلط على الحقيقة.`;

// السؤال الأول: فهم المقروء (٥ فقرات)
const readingQuestions = [
  {
    id: 1,
    questionText: "١- ما الوسيلة التي أسهمت في سهولة الوصول إلى جمهور واسع كما ورد في النص؟",
    options: [
      "وسائل الإعلام التقليدية.",
      "المحتوى الرقمي.",
      "المؤلفات العلمية",
      "الأنشطة الاجتماعية",
    ],
    correctAnswer: "المحتوى الرقمي.",
  },
  {
    id: 2,
    questionText: "٢- متى يفقد المحتوى الرقمي قيمته في نظر الكاتب؟",
    options: [
      "عندما يزداد عدد متابعيه بسرعة",
      "عندما يعتمد على الكذب والتضليل وحب الظهور",
      "عندما ينتشر في أكثر من منصة رقمية",
      "عندما يتناول موضوعات الحياة اليومية",
    ],
    correctAnswer: "عندما يعتمد على الكذب والتضليل وحب الظهور",
  },
  {
    id: 3,
    questionText: "٣- نشر طالب مقطعًا يشرح فيه معلومة علمية صحيحة بطريقة مفيدة للناس، فأيّ مفهوم من النص ينطبق على هذا السلوك؟",
    options: [
      "الشهرة الزائفة",
      "المحتوى السطحي",
      "الشهرة القائمة على الأثر النافع",
      "البحث عن المكانة الوهمية",
    ],
    correctAnswer: "الشهرة القائمة على الأثر النافع",
  },
  {
    id: 4,
    questionText: "٤- (فَبِلَمْحِ البَصَرِ يَنطَلِقُ المَرْءُ مِنْ دَائِرَةِ المَجْهُولِ إِلَى عُيُونِ المَلَايِينِ) يدل التعبير (بلمح البصر) على:",
    options: [
      "حاسة البصر",
      "السطوع والوضوح.",
      "السرعة الخاطفة",
      "الوقت الطويل",
    ],
    correctAnswer: "السرعة الخاطفة",
  },
  {
    id: 5,
    questionText: "٥- ما موقفُ الكاتِبِ تُجَاهَ صُنَّاعِ المحتوى الذينَ يَسْتَعْرِضُونَ شُؤُونَ حياتِهِم على منصَّاتِ التواصلِ؟",
    options: [
      "يدعم محتواهم",
      "يرفض سلوكهم",
      "يؤيد أسلوبهم",
      "يلتزم الحياد تجاههم.",
    ],
    correctAnswer: "يرفض سلوكهم",
  },
];

// السؤال الثاني: الصنف اللغوي (٣ درجات)
const nounTFQuestions = [
  {
    id: "tf1",
    statement: "ظرف المكان : اسم منصوب على الظرفية يدل على مكان حدوث الفعل ويتضمن معنى في .",
    isCorrect: true,
    correctSymbol: "✓",
  },
];

const nounMCQQuestions = [
  {
    id: 1,
    questionText: "الجملة التي تحتوي على ظرف زمان:",
    options: [
      "وقفتُ يمين الطريق.",
      "انتظرتك لحظةً.",
      "الكتاب فوق الطاولة .",
      "سرت نحو الشمال.",
    ],
    correctAnswer: "انتظرتك لحظةً.",
  },
  {
    id: 2,
    questionText: 'وقف الجندي بين جنوده . كلمة "بين"',
    options: [
      "ظرف مكان منصوب",
      "ظرف مكان مرفوع",
      "مفعول به منصوب",
      "ظرف زمان منصوب",
    ],
    correctAnswer: "ظرف مكان منصوب",
  },
];

// السؤال الثالث: الوظيفة النحوية (٤ درجات)
const grammarMCQs = [
  {
    id: 1,
    questionText: "١ - أجاب ......... عن السؤال.",
    options: [
      "الطالبُ",
      "الطالبَ",
      "الطالبِ",
      "الطالبْ",
    ],
    correctAnswer: "الطالبُ",
  },
  {
    id: 2,
    questionText: "٢- يبني المهندسون المنازل . علامة رفع الفاعل في الجملة السابقة:",
    options: [
      "الضمة",
      "الواو",
      "الألف",
      "ثبوت النون",
    ],
    correctAnswer: "الواو",
  },
  {
    id: 3,
    questionText: "٣- تولى ........ بن الجراح قيادة الجيوش الإسلامية",
    options: [
      "أبو عبيدة",
      "أبي عبيدة",
      "أبا عبيدة",
    ],
    correctAnswer: "أبو عبيدة",
  },
];

// السؤال الرابع: الأسلوب اللغوي (٣ درجات)
const styleMCQs = [
  {
    id: 1,
    questionText: "١ – الجملة الخبرية المنفية فيما يأتي :",
    options: [
      "ما أكبر الحيوانات",
      "نفذ ما أمرت به",
      "ما المؤمن بجبان",
      "ما أضخم الحوت",
    ],
    correctAnswer: "ما المؤمن بجبان",
  },
  {
    id: 2,
    questionText: "٢- (لا مخترعَ خاسرٌ) نوع لا في الجملة السابقة:",
    options: [
      "نافية لا عمل لها",
      "نافية للجنس تعمل عمل إن",
      "ناهية",
      "زائدة",
    ],
    correctAnswer: "نافية للجنس تعمل عمل إن",
  },
];

// السؤال الخامس: الرسم الإملائي (٣ درجات)
const spellingMCQs = [
  {
    id: 1,
    questionText: "١ – الجهاز يعمل بـ................ عالية",
    options: [
      "كفائة",
      "كفآة",
      "كفاءة",
      "كفؤة",
    ],
    correctAnswer: "كفاءة",
  },
  {
    id: 2,
    questionText: "٢- كن متفائلًا؛ فالتفاؤل روح الحياة. كتبت الهمزة على الياء في (متفائلًا) لأنها",
    options: [
      "مكسورة وما قبلها مفتوح",
      "مكسورة وما قبلها مضموم",
      "مكسورة وما قبلها مكسور",
      "مكسورة بعد مد",
    ],
    correctAnswer: "مكسورة بعد مد",
  },
];

/* =========================================
   2. PDF GENERATION LOGIC
   ========================================= */

function generateLoghatiG8M1PDF(isAnswerKey: boolean) {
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
  <title>اختبار لغتي الخالدة ثاني متوسط - الفترة الأولى - ${titleSuffix}</title>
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

    /* True / False Row */
    .tf-table {
      width: 100%;
      border-collapse: collapse;
      border: 1px solid #000000;
      margin-bottom: 4px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .tf-table td {
      padding: 4px 10px;
      border: 1px solid #000000;
      font-size: 13px;
    }
    .tf-ans {
      text-align: center;
      width: 70px;
      font-weight: bold;
      font-size: 15px;
    }
    .tf-ans.correct {
      color: #15803d;
    }

    /* Answer box */
    .ans-box {
      border: 1px solid #000000;
      border-radius: 3px;
      padding: 6px 10px;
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
      font-family: 'Aref Ruqaa', 'Ruqaa', Calibri, cursive;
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
            <div style="font-size: 13px; color: #475569; margin-top: 2px;">مادة لغتي الخالدة</div>
            <div style="font-weight: bold; font-size: 14px; color: ${isAnswerKey ? "#15803d" : "#0284c7"}; margin-top: 3px;">
              [ ${isAnswerKey ? "نموذج الإجابة" : "نموذج الأسئلة"} ]
            </div>
          </td>
          <td style="width: 32%; text-align: left; line-height: 1.5;">
            <div>الصف: الثاني المتوسط</div>
            <div>الفصل الدراسي الأول 1448 هـ</div>
            <div>الزمن: حصة دراسية واحدة</div>
            <div>الدرجة الكلية: ( ٢٠ ) درجة</div>
          </td>
        </tr>
      </table>

      <!-- Main Title -->
      <div class="main-title-box">
        <h1 class="main-title">اختبار مادة لغتي الخالدة - الفترة الأولى - العام الدراسي 1448 هـ</h1>
        <p class="subtitle">نستعن بالله ثم نبدأ بالإجابة عن الأسئلة الآتية</p>
      </div>

      <!-- السؤال الأول : فهم المقروء (٥ درجات) -->
      <div class="section-header">
        <h2 class="section-title">السؤال الأول : فهم المقروء :</h2>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٥</span>
        </div>
      </div>

      <!-- Reading Passage -->
      <div class="reading-box">
        ${readingText
          .split("\n\n")
          .map((p) => `<p>${p}</p>`)
          .join("")}
      </div>

      <!-- Reading Questions (5 MCQs) -->
      ${readingQuestions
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

      <!-- السؤال الثاني : الصنف اللغوي (٣ درجات) -->
      <div class="section-header" style="margin-top: 8px;">
        <h2 class="section-title">السؤال الثاني : الصنف اللغوي :</h2>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      <div style="font-weight: bold; font-size: 13px; margin-bottom: 3px;">
        أولاً : ضع علامة ( ✓ ) إذا كانت الإجابة صحيحة ، وعلامة ( × ) إذا كانت الإجابة خاطئة:
      </div>
      <table class="tf-table">
        ${nounTFQuestions
          .map((q) => {
            return `
            <tr>
              <td style="width: 85%; font-weight: bold;">• ${q.statement}</td>
              <td class="tf-ans ${isAnswerKey ? "correct" : ""}">${isAnswerKey ? q.correctSymbol : "(   )"}</td>
            </tr>
            `;
          })
          .join("")}
      </table>

      <div style="font-weight: bold; font-size: 13px; margin: 4px 0 3px 0;">
        ثانيًا : اختر الإجابة الصحيحة بين الخيارات المعطاة:
      </div>
      ${nounMCQQuestions
        .map((q, qIndex) => {
          return `
          <div class="mcq-box">
            <div class="mcq-question-bar">${toArabicDigits(qIndex + 1)}- ${q.questionText}</div>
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

      <!-- Grammar Written Question -->
      <div class="ans-box" style="margin-top: 4px;">
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 4px;">
          ٤- مثل لما يأتي في جملة مفيدة:
        </div>
        <div style="font-size: 13.5px; font-weight: bold; display: flex; align-items: center; gap: 8px;">
          <span>فاعل ضمير متصل : </span>
          ${
            isAnswerKey
              ? `<span class="ans-text-key">كَتَبْتُ الدَّرْسَ (أو: حَفِظْنَا القُرْآنَ / الطُّلَّابُ فَهِمُوا)</span>`
              : `<span>.......................................................................................................................</span>`
          }
        </div>
      </div>

      <!-- السؤال الرابع : الأسلوب اللغوي (٣ درجات) -->
      <div class="section-header" style="margin-top: 6px;">
        <h2 class="section-title">السؤال الرابع : الأسلوب اللغوي :</h2>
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

      <!-- Style Written Question -->
      <div class="ans-box" style="margin-top: 4px;">
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 4px;">
          ٣- ( السيارة آخر المخترعات الحديثة ) حوّل الجملة الخبرية الاسمية المثبتة إلى جملة منفية:
        </div>
        <div style="font-size: 13.5px; font-weight: bold; display: flex; align-items: center; gap: 8px;">
          <span>الجملة المنفية : </span>
          ${
            isAnswerKey
              ? `<span class="ans-text-key">ليست السيارةُ آخرَ المخترعاتِ الحديثةِ. (أو: ما السيارةُ آخرَ المخترعاتِ الحديثةِ)</span>`
              : `<span>.......................................................................................................................</span>`
          }
        </div>
      </div>

      <!-- السؤال الخامس : الرسم الإملائي (٣ درجات) -->
      <div class="section-header" style="margin-top: 6px;">
        <h2 class="section-title">السؤال الخامس : الرسم الإملائي : اختر الإجابة الصحيحة :</h2>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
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

      <!-- Spelling Written Question -->
      <div class="ans-box" style="margin-top: 4px;">
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 4px;">
          ٣- صوب الأخطاء الإملائية في الجملة التالية: (عُرفت طراءق جديدة في الجراحة)
        </div>
        <div style="display: flex; gap: 40px; font-size: 13.5px; font-weight: bold;">
          <div>
            الخطأ : ${isAnswerKey ? `<span class="ans-text-key">طراءق</span>` : `<span>........................................</span>`}
          </div>
          <div>
            التصويب : ${isAnswerKey ? `<span class="ans-text-key">طرائق</span>` : `<span>........................................</span>`}
          </div>
        </div>
      </div>

      <!-- السؤال السادس : الرسم الكتابي (درجتان) -->
      <div class="section-header" style="margin-top: 6px;">
        <h2 class="section-title">السؤال السادس : الرسم الكتابي : اكتب ما يلي بخط الرقعة :</h2>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <div class="calligraphy-box">
        <div style="font-size: 14px; font-weight: bold; color: #1e293b; margin-bottom: 4px;">
          (الاختراعات الحديثة تسهل للإنسان المتعلم الوصول إلى المعلومة الصحيحة)
        </div>
        <div class="calligraphy-sample">
          (الاختراعات الحديثة تسهل للإنسان المتعلم الوصول إلى المعلومة الصحيحة)
        </div>
        <div class="dotted-line"></div>
        <div class="dotted-line"></div>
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

function LoghatiG8M1Page() {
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
        onClick={() => generateLoghatiG8M1PDF(true)}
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
        onClick={() => generateLoghatiG8M1PDF(false)}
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
          subject="لغتي الخالدة"
          grade="الثاني المتوسط"
          academicYear="1448 هـ"
          defaultTitle="اختبار مادة لغتي الخالدة: الفترة الأولى العام الدراسي 1448 هـ"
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
            السؤال الأول : فهم المقروء (٥ درجات)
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
              <div style={{ padding: "4px 16px" }}>٥</div>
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
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {readingQuestions.map((q) => {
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
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثاني : الصنف اللغوي (٣ درجات)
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
              السؤال الثاني : الصنف اللغوي :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٣</div>
            </div>
          </div>

          {/* Part 1: True / False */}
          <div style={{ marginBottom: "12px" }}>
            <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
              أولاً : ضع علامة ( ✓ ) إذا كانت الإجابة صحيحة ، وعلامة ( × ) إذا كانت الإجابة خاطئة:
            </div>
            {nounTFQuestions.map((q) => {
              const isRevealed = !!revealedItems[q.id] || showAllAnswers;
              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(q.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 16px",
                    background: isRevealed ? "#f0fdf4" : "#ffffff",
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "15.5px",
                    fontWeight: "bold",
                    transition: "all 0.15s",
                  }}
                >
                  <span>• {q.statement}</span>
                  <span
                    style={{
                      fontSize: "18px",
                      color: isRevealed ? "#15803d" : "#64748b",
                      background: isRevealed ? "#dcfce7" : "transparent",
                      padding: "2px 14px",
                      borderRadius: "4px",
                      border: isRevealed ? "1.5px solid #16a34a" : "none",
                    }}
                  >
                    ( {isRevealed ? q.correctSymbol : "   "} )
                  </span>
                </div>
              );
            })}
          </div>

          {/* Part 2: MCQ */}
          <div>
            <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
              ثانيًا : اختر الإجابة الصحيحة بين الخيارات المعطاة:
            </div>
            <div style={{ border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden" }}>
              {nounMCQQuestions.map((q, qIndex) => {
                const isRevealed = !!revealedItems[`noun_${q.id}`] || showAllAnswers;
                return (
                  <div
                    key={q.id}
                    style={{
                      borderBottom: qIndex !== nounMCQQuestions.length - 1 ? "1.5px solid #000000" : "none",
                    }}
                  >
                    <div
                      onClick={() => toggleItem(`noun_${q.id}`)}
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
                        <span>{toArabicDigits(qIndex + 1)}- {q.questionText}</span>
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
          </div>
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

          {/* Grammar Written Question */}
          {(() => {
            const isRevealed = !!revealedItems["grammar_written"] || showAllAnswers;
            return (
              <div
                onClick={() => toggleItem("grammar_written")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "4px",
                  padding: "14px 18px",
                  background: isRevealed ? "#f0fdf4" : "#ffffff",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "8px" }}>
                  ٤- مثل لما يأتي في جملة مفيدة:
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "15.5px", fontWeight: "bold" }}>
                  <span>فاعل ضمير متصل : </span>
                  {isRevealed ? (
                    <span style={{ color: "#15803d", background: "#dcfce7", padding: "2px 12px", borderRadius: "4px" }}>
                      كَتَبْتُ الدَّرْسَ (أو: حَفِظْنَا القُرْآنَ / الطُّلَّابُ فَهِمُوا)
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
            السؤال الرابع : الأسلوب اللغوي (٣ درجات)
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
              السؤال الرابع : الأسلوب اللغوي :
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
                  ٣- ( السيارة آخر المخترعات الحديثة ) حوّل الجملة الخبرية الاسمية المثبتة إلى جملة منفية:
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "15.5px", fontWeight: "bold" }}>
                  <span>الجملة المنفية : </span>
                  {isRevealed ? (
                    <span style={{ color: "#15803d", background: "#dcfce7", padding: "2px 12px", borderRadius: "4px" }}>
                      ليست السيارةُ آخرَ المخترعاتِ الحديثةِ. (أو: ما السيارةُ آخرَ المخترعاتِ الحديثةِ)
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
            السؤال الخامس : الرسم الإملائي (٣ درجات)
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
              السؤال الخامس : الرسم الإملائي : ** اختر الإجابة الصحيحة :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٣</div>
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
                  ٣- صوب الأخطاء الإملائية الآتية في الجملة التالية:
                </div>
                <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "10px", color: "#334155" }}>
                  (عُرفت طراءق جديدة في الجراحة)
                </div>
                <div style={{ display: "flex", gap: "60px", fontSize: "15.5px", fontWeight: "bold" }}>
                  <div>
                    الخطأ :{" "}
                    {isRevealed ? (
                      <span style={{ color: "#dc2626", background: "#fee2e2", padding: "2px 10px", borderRadius: "4px" }}>
                        طراءق
                      </span>
                    ) : (
                      "...................................."
                    )}
                  </div>
                  <div>
                    التصويب :{" "}
                    {isRevealed ? (
                      <span style={{ color: "#15803d", background: "#dcfce7", padding: "2px 10px", borderRadius: "4px" }}>
                        طرائق
                      </span>
                    ) : (
                      "...................................."
                    )}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال السادس : الرسم الكتابي (درجتان)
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
              السؤال السادس : الرسم الكتابي : اكتب ما يلي بخط الرقعة :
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
            <div style={{ fontSize: "16px", fontWeight: "bold", color: "#334155", marginBottom: "8px" }}>
              (الاختراعات الحديثة تسهل للإنسان المتعلم الوصول إلى المعلومة الصحيحة)
            </div>
            <div
              style={{
                fontSize: "22px",
                fontWeight: "bold",
                color: "#dc2626",
                fontFamily: "'Aref Ruqaa', 'Ruqaa', Calibri, cursive",
                margin: "12px 0",
              }}
            >
              (الاختراعات الحديثة تسهل للإنسان المتعلم الوصول إلى المعلومة الصحيحة)
            </div>
            <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "24px" }} />
            <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "24px" }} />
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
