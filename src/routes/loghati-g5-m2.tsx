import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/loghati-g5-m2")({
  head: () => ({
    meta: [
      { title: "اختبار لغتي الجميلة خامس الفترة الثانية 1448 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة لغتي الجميلة للصف الخامس الابتدائي - الفترة الثانية - الفصل الدراسي الأول للعام 1448 هـ - فهم المقروء، الصنف اللغوي، الوظيفة النحوية، الأسلوب اللغوي، الظاهرة الإملائية والرسم الكتابي",
      },
    ],
  }),
  component: LoghatiG5M2Page,
});

/* =========================================================================
   1. DATA DEFINITIONS & QUESTIONS
   ========================================================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// نص فهم المقروء
const readingPassage = `«خرج رجلٌ في يومٍ شديدِ الحرِّ قاصدًا سفرًا بعيدًا، وقد اشتدّ عليه العطش حتى كاد يهلك، فأخذ يبحث في الصحراء عن ماءٍ يروي به ظمأه، حتى عثر على بئرٍ عميقة، فنزل فيها وشرب حتى ارتوى واستعاد نشاطه.
وبينما هو خارجٌ من البئر، لمح كلبًا يلهث بشدة ويأكل التراب الرطب من شدة العطش، وقد بدت عليه علامات التعب والإعياء، فتأثر الرجل بحاله وقال في نفسه: لقد بلغ بهذا الكلب من العطش مثل ما بلغ مني. عندئذٍ شعر بالرحمة تجاهه، وفكّر في وسيلةٍ ليسقيه بها رغم صعوبة الموقف، فنزل مرةً أخرى إلى البئر، وملأ حذاءه ماءً، ثم أمسكه بفمه حتى صعد، وسقى الكلب حتى ارتوى.
ولم يكن هذا العمل بدافع المصلحة، بل كان نابعًا من قلبٍ رحيم يشعر بمعاناة غيره، فجازاه الله تعالى على هذا الإحسان، فغفر له ذنوبه وأثابه خير الجزاء، ليدل ذلك على عظمة الرحمة وأثرها في نيل رضا الله.»`;

// السؤال الأول: فهم المقروء (٥ درجات - ٥ أسئلة MCQ)
const readingMCQs = [
  {
    id: 1,
    questionText: "١- وقعت أحداث هذه القصة في:",
    options: ["الصحراء", "القرية", "المدينة", "الوادي"],
    correctAnswer: "الصحراء",
  },
  {
    id: 2,
    questionText: "٢- معنى \"ظمأه\":",
    options: ["عطشه", "جوعه", "تعبه", "خوفه"],
    correctAnswer: "عطشه",
  },
  {
    id: 3,
    questionText: "٣- كيف استطاع الرجل حمل الماء ليسقي الكلب؟",
    options: [
      "استعمل دلواً صغيراً",
      "ملأ حذاءه ماءً",
      "استعان بوعاء جلدي",
      "ملأ كفيه مضمومة",
    ],
    correctAnswer: "ملأ حذاءه ماءً",
  },
  {
    id: 4,
    questionText: "٤- ما الجزاء الإلهي الذي ناله الرجل بسبب صنيعه؟",
    options: [
      "غفر الله له ذنوبه",
      "رزقه مالاً",
      "أعطاه دابة",
      "أطال عمره في الدنيا",
    ],
    correctAnswer: "غفر الله له ذنوبه",
  },
  {
    id: 5,
    questionText: "٥- ما القيمة الأساسية المستفادة من النص؟",
    options: [
      "أهمية السفر والترحال",
      "عظمة الرحمة وأثرها",
      "ضرورة اقتناء الحيوانات",
      "كيفية حفر الآبار",
    ],
    correctAnswer: "عظمة الرحمة وأثرها",
  },
];

// السؤال الثاني: الصنف اللغوي - الأفعال الخمسة والجموع (٣ درجات)
const nounMCQs = [
  {
    id: 1,
    questionText: "١. ( المخترعون يعملون عملاً متقناً ) الكلمة التي من الأفعال الخمسة في الجملة هي:",
    options: ["المخترعون", "يعملون", "عملاً", "متقناً"],
    correctAnswer: "يعملون",
  },
  {
    id: 2,
    questionText: "٢. جمع المذكر السالم فيما يلي هو:",
    options: ["المسلمون", "العيون", "الغصون", "يكتبون"],
    correctAnswer: "المسلمون",
  },
  {
    id: 3,
    questionText: "٣. نَعوذُ بالله من وساوس الشياطين. كلمة (الشياطين):",
    options: ["جمع مذكر سالم", "جمع تكسير", "جمع مؤنث سالم", "مفرد"],
    correctAnswer: "جمع تكسير",
  },
];

// السؤال الثالث: الوظيفة النحوية - علامات رفع الفاعل (٤ درجات)
const grammarMCQs = [
  {
    id: 1,
    questionText: "١. يلعب أخوك في الحديقة. علامة إعراب (أخوك):",
    options: ["الضمة", "الألف", "الواو", "الفتحة"],
    correctAnswer: "الواو",
  },
  {
    id: 2,
    questionText: "٢. علامة رفع الفاعل الألف إذا كان :",
    options: ["مثنى", "مفرد", "جمع تكسير", "جمع مؤنث سالم"],
    correctAnswer: "مثنى",
  },
  {
    id: 3,
    questionText: "٣. يمارس محمد رياضة المشي. الفاعل في الجملة السابقة:",
    options: ["يمارس", "محمد", "رياضة", "المشي"],
    correctAnswer: "محمد",
  },
];

// السؤال الرابع: الأسلوب اللغوي - النداء والتفضيل (درجتان)
const styleMCQs = [
  {
    id: 1,
    questionText: "١. عند النداء على الطالبة نقول:",
    options: ["يا الطالبة", "يا أيها الطالبة", "يا أيتها الطالبة"],
    correctAnswer: "يا أيتها الطالبة",
  },
  {
    id: 2,
    questionText: "٢. الجملة التي بها أسلوب تفضيل:",
    options: ["الطائرة سريعة", "ما أسرع الطائرة", "الطائرة أسرع من السيارة"],
    correctAnswer: "الطائرة أسرع من السيارة",
  },
];

// السؤال الخامس: الظاهرة الإملائية (٤ درجات)
const spellingMCQs = [
  {
    id: 1,
    questionText: "١. الكلمة التي بها همزة متوسطة على الألف:",
    options: ["أخذ", "سأل", "شاطئ", "بدأ"],
    correctAnswer: "سأل",
  },
  {
    id: 2,
    questionText: "٢. الحفاظ على البيئة مسؤولية الجميع . كتبت الهمزة على الواو في (مسؤولية) لأنها:",
    options: [
      "مضمومة وقبلها مضموم",
      "مفتوحة وقبلها مضموم",
      "مفتوحة وقبلها مفتوح",
      "مضمومة وقبلها ساكن",
    ],
    correctAnswer: "مضمومة وقبلها ساكن",
  },
];

/* =========================================================================
   2. HIGH-PRECISION PDF EXPORT (2 BALANCED A4 PAGES)
   ========================================================================= */

function generateLoghatiG5M2PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  // Dynamic header lookup: reads active edits from DOM and localStorage for loghati-g5-m2
  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-loghati-g5-m2-${id}`;
      const domEl = document.getElementById(pageKey);
      if (domEl && domEl.innerHTML && domEl.innerHTML.trim()) {
        return domEl.innerHTML;
      }
      const pageVal = localStorage.getItem(pageKey);
      if (pageVal && pageVal.trim()) {
        return pageVal;
      }
      if (["r1", "r2", "r3", "r4"].includes(id)) {
        const globalVal = localStorage.getItem(`editable-header-global-${id}`);
        if (globalVal && globalVal.trim()) {
          return globalVal;
        }
      }
    }
    return fallback;
  };

  const r1 = getHeaderVal("r1", "المملكة العربية السعودية");
  const r2 = getHeaderVal("r2", "وزارة التعليم");
  const r3 = getHeaderVal("r3", "إدارة تعليم .........");
  const r4 = getHeaderVal("r4", "مدرسة ....................");
  const m1 = getHeaderVal(
    "m1",
    'اختبار مادة لغتي الجميلة: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
  );
  const l1 = getHeaderVal("l1", "المادة: لغتي الجميلة");
  const l2 = getHeaderVal("l2", "الصف: الخامس الابتدائي");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة لغتي الجميلة - الفترة الثانية - خامس ابتدائي 1448</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body {
      margin: 0;
      padding: 0;
      font-family: 'Calibri', 'Segoe UI', Tahoma, sans-serif;
      font-size: 11.5pt;
      line-height: 1.35;
      color: #000;
      background: #fff;
      direction: rtl;
    }
    .page-container {
      width: 100%;
      min-height: 297mm;
      padding: 10mm;
      box-sizing: border-box;
      position: relative;
    }
    .page-break {
      page-break-before: always;
      break-before: page;
    }

    /* Official Exam Header Table */
    .header-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 8px;
    }
    .header-table td {
      border: 1.5px solid #000;
      padding: 4px 6px;
      vertical-align: middle;
      font-size: 10pt;
    }
    .header-right {
      width: 30%;
      text-align: right;
      line-height: 1.3;
    }
    .header-center {
      width: 40%;
      text-align: center;
      line-height: 1.3;
    }
    .header-left {
      width: 30%;
      text-align: right;
      line-height: 1.3;
    }
    .header-logo {
      height: 48px;
      max-width: 130px;
      object-fit: contain;
      margin: 0 auto 3px auto;
      display: block;
    }
    .exam-title-box {
      font-size: 11pt;
      font-weight: bold;
      margin-top: 2px;
    }
    .key-badge {
      display: inline-block;
      margin-top: 3px;
      padding: 1px 8px;
      font-size: 9.5pt;
      font-weight: bold;
      color: #15803d;
      background: #dcfce7;
      border: 1px solid #16a34a;
      border-radius: 4px;
    }

    /* Student Info Bar */
    .student-bar {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 8px;
      font-size: 10pt;
    }
    .student-bar td {
      border: 1.5px solid #000;
      padding: 4px 8px;
    }

    /* Section Container & Badges */
    .section-title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 6px;
      border-bottom: 1.5px solid #000;
      padding-bottom: 3px;
    }
    .section-heading {
      font-size: 11.5pt;
      font-weight: bold;
      color: #000;
      text-decoration: underline;
    }
    .section-grade-box {
      border: 1.5px solid #000;
      border-radius: 3px;
      display: inline-flex;
      font-size: 9.5pt;
      font-weight: bold;
      overflow: hidden;
    }
    .section-grade-label {
      background: #f1f5f9;
      padding: 1px 6px;
      border-left: 1.5px solid #000;
    }
    .section-grade-val {
      padding: 1px 8px;
    }

    /* Reading passage text box */
    .passage-box {
      border: 1.5px solid #000;
      border-radius: 4px;
      padding: 6px 10px;
      margin-bottom: 8px;
      background: #fafafa;
      text-align: justify;
      font-size: 10.5pt;
      line-height: 1.45;
    }

    /* MCQ Box */
    .mcq-box {
      border: 1px solid #94a3b8;
      border-radius: 4px;
      margin-bottom: 5px;
      background: #ffffff;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .mcq-q {
      padding: 4px 8px;
      font-weight: bold;
      font-size: 10.5pt;
      border-bottom: 1px solid #e2e8f0;
      background: #f8fafc;
    }
    .mcq-opts {
      display: flex;
      flex-direction: row-reverse;
      width: 100%;
    }
    .mcq-opt {
      flex: 1;
      padding: 4px 6px;
      font-size: 10pt;
      display: flex;
      align-items: center;
      gap: 5px;
      border-right: 1px solid #cbd5e1;
      box-sizing: border-box;
    }
    .mcq-opt:last-child {
      border-right: none;
    }
    .mcq-opt.correct {
      background-color: #dcfce7 !important;
      font-weight: bold;
      color: #15803d;
    }
    .opt-badge {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: 1px solid #64748b;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 8.5pt;
      font-weight: bold;
      flex-shrink: 0;
      background: #ffffff;
    }
    .mcq-opt.correct .opt-badge {
      border-color: #16a34a;
      background: #16a34a;
      color: #ffffff;
    }

    /* Applied & Handwriting Boxes */
    .app-box {
      border: 1px solid #94a3b8;
      border-radius: 4px;
      padding: 6px 8px;
      margin-bottom: 5px;
      background: #ffffff;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
      font-size: 10.5pt;
    }
    .ans-tag {
      display: inline-block;
      padding: 1px 8px;
      font-weight: bold;
      color: #15803d;
      background: #dcfce7;
      border-radius: 3px;
      margin-right: 4px;
    }

    .handwriting-box {
      border: 1.5px dashed #000;
      border-radius: 4px;
      padding: 8px 12px;
      text-align: center;
      margin-top: 4px;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .handwriting-sample {
      font-size: 16pt;
      font-weight: bold;
      margin-bottom: 6px;
      color: #0f172a;
    }
    .handwriting-lines {
      border-top: 1px solid #94a3b8;
      border-bottom: 1px dashed #cbd5e1;
      height: 28px;
      margin: 4px 16px;
    }

    /* Dotted line separator */
    .dotted-sep {
      border-bottom: 1.5px dotted #94a3b8;
      margin: 8px 0;
    }

    /* Page Footer Note */
    .exam-footer-note {
      text-align: center;
      font-size: 10pt;
      font-weight: bold;
      color: #475569;
      border-top: 1px dashed #cbd5e1;
      padding-top: 6px;
      margin-top: 10px;
    }
  </style>
</head>
<body>

  <!-- =====================================================================
       PAGE 1: Official Header + Q1 (Reading) + Q2 (Noun) + Q3 (Grammar)
       ===================================================================== -->
  <div class="page-container">
    
    <!-- Official Header Table -->
    <table class="header-table">
      <tr>
        <td class="header-right">
          <div>${r1}</div>
          <div>${r2}</div>
          <div>${r3}</div>
          <div>${r4}</div>
        </td>
        <td class="header-center">
          <img src="/loog.png" class="header-logo" alt="وزارة التعليم - رؤية 2030" />
          <div class="exam-title-box">${m1}</div>
          ${isAnswerKey ? '<div class="key-badge">[ نموذج الإجابة ]</div>' : ""}
        </td>
        <td class="header-left">
          <div>${l1}</div>
          <div>${l2}</div>
          <div>${l3}</div>
        </td>
      </tr>
    </table>

    <!-- Student Info Bar -->
    <table class="student-bar">
      <tr>
        <td style="width: 70%;"><strong>اسم الطالب:</strong> ...................................................................................</td>
        <td style="width: 30%;"><strong>رقم الجلوس:</strong> ......................</td>
      </tr>
    </table>

    <!-- السؤال الأول: فهم المقروء (٥ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الأول : فهم المقروء</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٥</span>
      </div>
    </div>

    <div class="passage-box">
      ${readingPassage}
    </div>

    <!-- 5 MCQ questions for Section 1 -->
    ${readingMCQs
      .map(
        (q) => `
      <div class="mcq-box">
        <div class="mcq-q">${q.questionText}</div>
        <div class="mcq-opts">
          ${q.options
            .map((opt, i) => {
              const letter = ["أ", "ب", "جـ", "د"][i];
              const isCorrect = isAnswerKey && opt === q.correctAnswer;
              return `
              <div class="mcq-opt ${isCorrect ? "correct" : ""}">
                <span class="opt-badge">${letter}</span>
                <span>${opt}</span>
              </div>
            `;
            })
            .reverse()
            .join("")}
        </div>
      </div>
    `
      )
      .join("")}

    <div class="dotted-sep"></div>

    <!-- السؤال الثاني: الصنف اللغوي (٣ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الثاني : الصنف اللغوي (الأفعال الخمسة والجموع)</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٣</span>
      </div>
    </div>

    ${nounMCQs
      .map(
        (q) => `
      <div class="mcq-box">
        <div class="mcq-q">${q.questionText}</div>
        <div class="mcq-opts">
          ${q.options
            .map((opt, i) => {
              const letter = ["أ", "ب", "جـ", "د"][i];
              const isCorrect = isAnswerKey && opt === q.correctAnswer;
              return `
              <div class="mcq-opt ${isCorrect ? "correct" : ""}">
                <span class="opt-badge">${letter}</span>
                <span>${opt}</span>
              </div>
            `;
            })
            .reverse()
            .join("")}
        </div>
      </div>
    `
      )
      .join("")}

    <div class="dotted-sep"></div>

    <!-- السؤال الثالث: الوظيفة النحوية (٤ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الثالث : الوظيفة النحوية (علامات رفع الفاعل)</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٤</span>
      </div>
    </div>

    <div style="font-weight: bold; margin-bottom: 4px; font-size: 10pt;">أ- اختر الإجابة الصحيحة:</div>

    ${grammarMCQs
      .map(
        (q) => `
      <div class="mcq-box">
        <div class="mcq-q">${q.questionText}</div>
        <div class="mcq-opts">
          ${q.options
            .map((opt, i) => {
              const letter = ["أ", "ب", "جـ", "د"][i];
              const isCorrect = isAnswerKey && opt === q.correctAnswer;
              return `
              <div class="mcq-opt ${isCorrect ? "correct" : ""}">
                <span class="opt-badge">${letter}</span>
                <span>${opt}</span>
              </div>
            `;
            })
            .reverse()
            .join("")}
        </div>
      </div>
    `
      )
      .join("")}

    <div class="app-box" style="margin-top: 4px;">
      <div style="font-weight: bold; margin-bottom: 3px;">ب- أكمل إعراب الكلمة التي تحتها خط فيما يلي:</div>
      <div>
        <span>فاز <strong><u>المتسابقان</u></strong> : </span>
        ${isAnswerKey
      ? `<span class="ans-tag">فاعل</span> مرفوع وعلامة رفعه <span class="ans-tag">الألف</span> لأنه مثنى.`
      : `................................... مرفوع وعلامة رفعه ................................... لأنه مثنى.`
    }
      </div>
    </div>

  </div>

  <!-- =====================================================================
       PAGE 2: Q4 (Style) + Q5 (Spelling) + Q6 (Handwriting) + Footer Note
       ===================================================================== -->
  <div class="page-container page-break">

    <!-- السؤال الرابع: الأسلوب اللغوي (درجتان) -->
    <div class="section-title">
      <div class="section-heading">السؤال الرابع : الأسلوب اللغوي (النداء والتفضيل)</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٢</span>
      </div>
    </div>

    ${styleMCQs
      .map(
        (q) => `
      <div class="mcq-box">
        <div class="mcq-q">${q.questionText}</div>
        <div class="mcq-opts">
          ${q.options
            .map((opt, i) => {
              const letter = ["أ", "ب", "جـ", "د"][i];
              const isCorrect = isAnswerKey && opt === q.correctAnswer;
              return `
              <div class="mcq-opt ${isCorrect ? "correct" : ""}">
                <span class="opt-badge">${letter}</span>
                <span>${opt}</span>
              </div>
            `;
            })
            .reverse()
            .join("")}
        </div>
      </div>
    `
      )
      .join("")}

    <div class="dotted-sep"></div>

    <!-- السؤال الخامس: الظاهرة الإملائية (٤ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الخامس : الظاهرة الإملائية (الهمزة المتوسطة)</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٤</span>
      </div>
    </div>

    <div style="font-weight: bold; margin-bottom: 4px; font-size: 10pt;">أ- اختر الإجابة الصحيحة:</div>

    ${spellingMCQs
      .map(
        (q) => `
      <div class="mcq-box">
        <div class="mcq-q">${q.questionText}</div>
        <div class="mcq-opts">
          ${q.options
            .map((opt, i) => {
              const letter = ["أ", "ب", "جـ", "د"][i];
              const isCorrect = isAnswerKey && opt === q.correctAnswer;
              return `
              <div class="mcq-opt ${isCorrect ? "correct" : ""}">
                <span class="opt-badge">${letter}</span>
                <span>${opt}</span>
              </div>
            `;
            })
            .reverse()
            .join("")}
        </div>
      </div>
    `
      )
      .join("")}

    <div class="app-box" style="margin-top: 6px;">
      <div style="font-weight: bold; margin-bottom: 4px;">ب- أجب حسب المطلوب:</div>
      
      <div style="margin-bottom: 6px;">
        <div>١- لا تأجل عمل اليوم إلى الغد. <strong>(صوّب الخطأ في الجملة السابقة)</strong></div>
        <div style="margin-top: 2px;">
          ${isAnswerKey
      ? `الصواب: <span class="ans-tag">تؤجل</span> (أو <span class="ans-tag">تُؤَجِّلْ</span> - كتبت الهمزة على الواو لأنها مفتوحة وما قبلها مضموم).`
      : `الصواب: .....................................................................................................................`
    }
        </div>
      </div>

      <div>
        <div>٢- عند وصل هذه الحروف { م - ء - ج - و - ر } تكتب:</div>
        <div style="margin-top: 2px;">
          ${isAnswerKey
      ? `الكلمة: <span class="ans-tag">مأجور</span> (مَأْجُور - همزة متوسطة ساكنة بعد فتح فتكتب على الألف).`
      : `الكلمة: .....................................................................................................................`
    }
        </div>
      </div>
    </div>

    <div class="dotted-sep"></div>

    <!-- السؤال السادس: الرسم الكتابي (درجتان) -->
    <div class="section-title">
      <div class="section-heading">السؤال السادس : الرسم الكتابي (خط النسخ)</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٢</span>
      </div>
    </div>

    <div style="font-weight: bold; font-size: 10pt; margin-bottom: 4px;">
      اكْتُبِ الجُمْلَةَ الآتِيَةَ بِخَطِّ النَّسْخِ وَفْقَ القَوَاعِدِ الصَّحِيحَةِ:
    </div>

    <div class="handwriting-box">
      <div class="handwriting-sample">« وَطَنُكَ لَحْمُكَ وَدَمُكَ فَحَافِظْ عَلَيْهِ »</div>
      ${isAnswerKey
      ? `<div style="font-size: 10pt; color: #15803d; font-weight: bold; background: #dcfce7; padding: 4px 8px; border-radius: 4px; display: inline-block;">
              [ يُراعى رسم الحروف وميلها واستقرارها على السطر والتزام قواعد خط النسخ بدقة ]
             </div>`
      : `<div class="handwriting-lines"></div>`
    }
    </div>

    <!-- Mandatory Page Footer Note (Rule 11) -->
    <div class="exam-footer-note">
      ${isAnswerKey
      ? "تم بحمد الله • نموذج الإجابة"
      : "انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح"
    }
    </div>

  </div>

</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();

  // Print automatically after content is loaded
  printWindow.onload = () => {
    printWindow.focus();
    printWindow.print();
  };
}

/* =========================================================================
   3. REACT INTERACTIVE SCREEN VIEW COMPONENT
   ========================================================================= */

function LoghatiG5M2Page() {
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [revealedItems, setRevealedItems] = useState<{ [key: string]: boolean }>({});

  const toggleAllAnswers = () => {
    setShowAllAnswers(!showAllAnswers);
  };

  const toggleItem = (key: string) => {
    setRevealedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div
      style={{
        direction: "rtl",
        backgroundColor: "#f8fafc",
        minHeight: "100vh",
        padding: "24px 16px",
        fontFamily: "Calibri, sans-serif",
        fontSize: "15.5px",
        color: "#0f172a",
      }}
    >
      {/* ===================================================================
          FLOATING ACTION BUTTONS STACK (RULE 2)
          =================================================================== */}

      {/* 1. Green button: Download Answer Key PDF (bottom: 288px) */}
      <button
        onClick={() => generateLoghatiG5M2PDF(true)}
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

      {/* 2. Blue button: Download Blank Questions PDF (bottom: 228px) */}
      <button
        onClick={() => generateLoghatiG5M2PDF(false)}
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

      {/* 3. Yellow bulb button: Toggle All Answers on Screen (bottom: 168px) */}
      <button
        onClick={toggleAllAnswers}
        title={showAllAnswers ? "إخفاء جميع الإجابات والحلول" : "إظهار جميع الإجابات والحلول"}
        style={{
          position: "fixed",
          bottom: "168px",
          right: "16px",
          width: "46px",
          height: "46px",
          backgroundColor: showAllAnswers ? "#eab308" : "#fef08a",
          border: "2px solid #000000",
          borderRadius: "6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 9999,
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          fontSize: "20px",
          transition: "transform 0.15s ease-in-out",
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

      {/* 4. Audio Player button (bottom: 104px) - Minimized by default */}
      <AudioPlayer isMinimizedByDefault={true} />

      {/* ===================================================================
          MAIN EXAM CONTAINER
          =================================================================== */}
      <div
        style={{
          maxWidth: "920px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          border: "1.5px solid #cbd5e1",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          padding: "24px 28px",
        }}
      >
        {/* Official Three-Column Editable Exam Header */}
        <ExamHeader
          pageId="loghati-g5-m2"
          grade="الصف الخامس الابتدائي"
          subject="لغتي"
          defaultTitle='اختبار مادة لغتي الجميلة: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
          coloredTitlePart="الفترة الثانية"
        />

        {/* Student Name and Seating Info */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 220px",
            border: "1.5px solid #000",
            borderRadius: "6px",
            marginBottom: "24px",
            fontSize: "15px",
            fontWeight: "bold",
          }}
        >
          <div style={{ padding: "8px 12px", borderLeft: "1.5px solid #000" }}>
            اسم الطالب: ............................................................................................
          </div>
          <div style={{ padding: "8px 12px" }}>
            رقم الجلوس: ..............................
          </div>
        </div>

        {/* =================================================================
            السؤال الأول : فهم المقروء (٥ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
            }}
          >
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الأول : فهم المقروء
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
              }}
            >
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٥</div>
            </div>
          </div>

          {/* Reading passage box */}
          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "16px 20px",
              backgroundColor: "#fdfefe",
              lineHeight: 1.6,
              textAlign: "justify",
              marginBottom: "16px",
              fontSize: "15.5px",
            }}
          >
            {readingPassage}
          </div>

          {/* 5 MCQ questions for Reading */}
          {readingMCQs.map((q) => {
            const isRevealed = showAllAnswers || revealedItems[`reading-${q.id}`];

            return (
              <div
                key={q.id}
                onClick={() => toggleItem(`reading-${q.id}`)}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  marginBottom: "10px",
                  overflow: "hidden",
                  cursor: "pointer",
                  backgroundColor: "#ffffff",
                  transition: "all 0.15s",
                }}
              >
                {/* Question Text */}
                <div
                  style={{
                    backgroundColor: "#f8fafc",
                    padding: "10px 14px",
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    borderBottom: "1px solid #cbd5e1",
                  }}
                >
                  {q.questionText}
                </div>

                {/* Options Row (RTL) */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row-reverse",
                    width: "100%",
                  }}
                >
                  {q.options
                    .map((option, idx) => {
                      const letter = ["أ", "ب", "جـ", "د"][idx];
                      const isCorrect = isRevealed && option === q.correctAnswer;

                      return (
                        <div
                          key={idx}
                          style={{
                            flex: 1,
                            padding: "10px 12px",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            fontSize: "15px",
                            fontWeight: isCorrect ? "bold" : "normal",
                            backgroundColor: isCorrect ? "#dcfce7" : "transparent",
                            color: isCorrect ? "#15803d" : "#0f172a",
                            borderRight: idx !== 0 ? "1px solid #cbd5e1" : "none",
                            transition: "background 0.2s",
                          }}
                        >
                          <span
                            style={{
                              width: "24px",
                              height: "24px",
                              borderRadius: "50%",
                              border: isCorrect ? "1.5px solid #16a34a" : "1.5px solid #64748b",
                              backgroundColor: isCorrect ? "#16a34a" : "#ffffff",
                              color: isCorrect ? "#ffffff" : "#475569",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "13px",
                              fontWeight: "bold",
                              flexShrink: 0,
                            }}
                          >
                            {letter}
                          </span>
                          <span>{option}</span>
                        </div>
                      );
                    })
                    .reverse()}
                </div>
              </div>
            );
          })}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثاني : الصنف اللغوي (٣ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
            }}
          >
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الثاني : الصنف اللغوي (الأفعال الخمسة والجموع)
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
              }}
            >
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٣</div>
            </div>
          </div>

          {nounMCQs.map((q) => {
            const isRevealed = showAllAnswers || revealedItems[`noun-${q.id}`];

            return (
              <div
                key={q.id}
                onClick={() => toggleItem(`noun-${q.id}`)}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  marginBottom: "10px",
                  overflow: "hidden",
                  cursor: "pointer",
                  backgroundColor: "#ffffff",
                  transition: "all 0.15s",
                }}
              >
                <div
                  style={{
                    backgroundColor: "#f8fafc",
                    padding: "10px 14px",
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    borderBottom: "1px solid #cbd5e1",
                  }}
                >
                  {q.questionText}
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row-reverse",
                    width: "100%",
                  }}
                >
                  {q.options
                    .map((option, idx) => {
                      const letter = ["أ", "ب", "جـ", "د"][idx];
                      const isCorrect = isRevealed && option === q.correctAnswer;

                      return (
                        <div
                          key={idx}
                          style={{
                            flex: 1,
                            padding: "10px 12px",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            fontSize: "15px",
                            fontWeight: isCorrect ? "bold" : "normal",
                            backgroundColor: isCorrect ? "#dcfce7" : "transparent",
                            color: isCorrect ? "#15803d" : "#0f172a",
                            borderRight: idx !== 0 ? "1px solid #cbd5e1" : "none",
                            transition: "background 0.2s",
                          }}
                        >
                          <span
                            style={{
                              width: "24px",
                              height: "24px",
                              borderRadius: "50%",
                              border: isCorrect ? "1.5px solid #16a34a" : "1.5px solid #64748b",
                              backgroundColor: isCorrect ? "#16a34a" : "#ffffff",
                              color: isCorrect ? "#ffffff" : "#475569",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "13px",
                              fontWeight: "bold",
                              flexShrink: 0,
                            }}
                          >
                            {letter}
                          </span>
                          <span>{option}</span>
                        </div>
                      );
                    })
                    .reverse()}
                </div>
              </div>
            );
          })}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثالث : الوظيفة النحوية (٤ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
            }}
          >
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الثالث : الوظيفة النحوية (علامات رفع الفاعل)
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
              }}
            >
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٤</div>
            </div>
          </div>

          <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "8px" }}>
            أ- اختر الإجابة الصحيحة:
          </div>

          {grammarMCQs.map((q) => {
            const isRevealed = showAllAnswers || revealedItems[`grammar-${q.id}`];

            return (
              <div
                key={q.id}
                onClick={() => toggleItem(`grammar-${q.id}`)}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  marginBottom: "10px",
                  overflow: "hidden",
                  cursor: "pointer",
                  backgroundColor: "#ffffff",
                  transition: "all 0.15s",
                }}
              >
                <div
                  style={{
                    backgroundColor: "#f8fafc",
                    padding: "10px 14px",
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    borderBottom: "1px solid #cbd5e1",
                  }}
                >
                  {q.questionText}
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row-reverse",
                    width: "100%",
                  }}
                >
                  {q.options
                    .map((option, idx) => {
                      const letter = ["أ", "ب", "جـ", "د"][idx];
                      const isCorrect = isRevealed && option === q.correctAnswer;

                      return (
                        <div
                          key={idx}
                          style={{
                            flex: 1,
                            padding: "10px 12px",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            fontSize: "15px",
                            fontWeight: isCorrect ? "bold" : "normal",
                            backgroundColor: isCorrect ? "#dcfce7" : "transparent",
                            color: isCorrect ? "#15803d" : "#0f172a",
                            borderRight: idx !== 0 ? "1px solid #cbd5e1" : "none",
                            transition: "background 0.2s",
                          }}
                        >
                          <span
                            style={{
                              width: "24px",
                              height: "24px",
                              borderRadius: "50%",
                              border: isCorrect ? "1.5px solid #16a34a" : "1.5px solid #64748b",
                              backgroundColor: isCorrect ? "#16a34a" : "#ffffff",
                              color: isCorrect ? "#ffffff" : "#475569",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "13px",
                              fontWeight: "bold",
                              flexShrink: 0,
                            }}
                          >
                            {letter}
                          </span>
                          <span>{option}</span>
                        </div>
                      );
                    })
                    .reverse()}
                </div>
              </div>
            );
          })}

          {/* أكمل الإعراب */}
          {(() => {
            const isRevealed = showAllAnswers || revealedItems["grammar-parsing"];

            return (
              <div
                onClick={() => toggleItem("grammar-parsing")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "14px 16px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                  marginTop: "8px",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "8px" }}>
                  ب- أكمل إعراب الكلمة التي تحتها خط فيما يلي:
                </div>
                <div style={{ fontSize: "15.5px", lineHeight: "1.8" }}>
                  فاز <span style={{ fontWeight: "bold", textDecoration: "underline" }}>المتسابقان</span> :{" "}
                  {isRevealed ? (
                    <span>
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          color: "#15803d",
                          fontWeight: "bold",
                          padding: "2px 8px",
                          borderRadius: "4px",
                        }}
                      >
                        فاعل
                      </span>{" "}
                      مرفوع وعلامة رفعه{" "}
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          color: "#15803d",
                          fontWeight: "bold",
                          padding: "2px 8px",
                          borderRadius: "4px",
                        }}
                      >
                        الألف
                      </span>{" "}
                      لأنه مثنى.
                    </span>
                  ) : (
                    <span style={{ color: "#64748b" }}>
                      .............................. مرفوع وعلامة رفعه .............................. لأنه مثنى.
                    </span>
                  )}
                </div>
              </div>
            );
          })()}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الرابع : الأسلوب اللغوي (درجتان)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
            }}
          >
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الرابع : الأسلوب اللغوي (النداء والتفضيل)
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
              }}
            >
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٢</div>
            </div>
          </div>

          {styleMCQs.map((q) => {
            const isRevealed = showAllAnswers || revealedItems[`style-${q.id}`];

            return (
              <div
                key={q.id}
                onClick={() => toggleItem(`style-${q.id}`)}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  marginBottom: "10px",
                  overflow: "hidden",
                  cursor: "pointer",
                  backgroundColor: "#ffffff",
                  transition: "all 0.15s",
                }}
              >
                <div
                  style={{
                    backgroundColor: "#f8fafc",
                    padding: "10px 14px",
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    borderBottom: "1px solid #cbd5e1",
                  }}
                >
                  {q.questionText}
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row-reverse",
                    width: "100%",
                  }}
                >
                  {q.options
                    .map((option, idx) => {
                      const letter = ["أ", "ب", "جـ", "د"][idx];
                      const isCorrect = isRevealed && option === q.correctAnswer;

                      return (
                        <div
                          key={idx}
                          style={{
                            flex: 1,
                            padding: "10px 12px",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            fontSize: "15px",
                            fontWeight: isCorrect ? "bold" : "normal",
                            backgroundColor: isCorrect ? "#dcfce7" : "transparent",
                            color: isCorrect ? "#15803d" : "#0f172a",
                            borderRight: idx !== 0 ? "1px solid #cbd5e1" : "none",
                            transition: "background 0.2s",
                          }}
                        >
                          <span
                            style={{
                              width: "24px",
                              height: "24px",
                              borderRadius: "50%",
                              border: isCorrect ? "1.5px solid #16a34a" : "1.5px solid #64748b",
                              backgroundColor: isCorrect ? "#16a34a" : "#ffffff",
                              color: isCorrect ? "#ffffff" : "#475569",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "13px",
                              fontWeight: "bold",
                              flexShrink: 0,
                            }}
                          >
                            {letter}
                          </span>
                          <span>{option}</span>
                        </div>
                      );
                    })
                    .reverse()}
                </div>
              </div>
            );
          })}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الخامس : الظاهرة الإملائية (٤ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
            }}
          >
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الخامس : الظاهرة الإملائية (الهمزة المتوسطة)
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
              }}
            >
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٤</div>
            </div>
          </div>

          <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "8px" }}>
            أ- اختر الإجابة الصحيحة:
          </div>

          {spellingMCQs.map((q) => {
            const isRevealed = showAllAnswers || revealedItems[`spelling-${q.id}`];

            return (
              <div
                key={q.id}
                onClick={() => toggleItem(`spelling-${q.id}`)}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  marginBottom: "10px",
                  overflow: "hidden",
                  cursor: "pointer",
                  backgroundColor: "#ffffff",
                  transition: "all 0.15s",
                }}
              >
                <div
                  style={{
                    backgroundColor: "#f8fafc",
                    padding: "10px 14px",
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    borderBottom: "1px solid #cbd5e1",
                  }}
                >
                  {q.questionText}
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "row-reverse",
                    width: "100%",
                  }}
                >
                  {q.options
                    .map((option, idx) => {
                      const letter = ["أ", "ب", "جـ", "د"][idx];
                      const isCorrect = isRevealed && option === q.correctAnswer;

                      return (
                        <div
                          key={idx}
                          style={{
                            flex: 1,
                            padding: "10px 12px",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            fontSize: "15px",
                            fontWeight: isCorrect ? "bold" : "normal",
                            backgroundColor: isCorrect ? "#dcfce7" : "transparent",
                            color: isCorrect ? "#15803d" : "#0f172a",
                            borderRight: idx !== 0 ? "1px solid #cbd5e1" : "none",
                            transition: "background 0.2s",
                          }}
                        >
                          <span
                            style={{
                              width: "24px",
                              height: "24px",
                              borderRadius: "50%",
                              border: isCorrect ? "1.5px solid #16a34a" : "1.5px solid #64748b",
                              backgroundColor: isCorrect ? "#16a34a" : "#ffffff",
                              color: isCorrect ? "#ffffff" : "#475569",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "13px",
                              fontWeight: "bold",
                              flexShrink: 0,
                            }}
                          >
                            {letter}
                          </span>
                          <span>{option}</span>
                        </div>
                      );
                    })
                    .reverse()}
                </div>
              </div>
            );
          })}

          {/* ب- أجب حسب المطلوب */}
          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "14px 16px",
              backgroundColor: "#ffffff",
              marginTop: "8px",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "10px" }}>
              ب- أجب حسب المطلوب:
            </div>

            {/* تصويب الخطأ */}
            {(() => {
              const isRevealed = showAllAnswers || revealedItems["spelling-fix"];

              return (
                <div
                  onClick={() => toggleItem("spelling-fix")}
                  style={{
                    marginBottom: "14px",
                    cursor: "pointer",
                    padding: "8px",
                    borderRadius: "4px",
                    backgroundColor: "#f8fafc",
                    border: "1px dashed #cbd5e1",
                  }}
                >
                  <div style={{ fontWeight: "bold", marginBottom: "4px" }}>
                    ١- لا تأجل عمل اليوم إلى الغد. (صوّب الخطأ في الجملة السابقة)
                  </div>
                  <div>
                    الصواب :{" "}
                    {isRevealed ? (
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          color: "#15803d",
                          fontWeight: "bold",
                          padding: "2px 12px",
                          borderRadius: "4px",
                        }}
                      >
                        تؤجل (أو تُؤَجِّلْ - همزة متوسطة مفتوحة وما قبلها مضموم فتكتب على الواو).
                      </span>
                    ) : (
                      <span style={{ color: "#64748b" }}>
                        ....................................................................................................................
                      </span>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* وصل الحروف */}
            {(() => {
              const isRevealed = showAllAnswers || revealedItems["spelling-combine"];

              return (
                <div
                  onClick={() => toggleItem("spelling-combine")}
                  style={{
                    cursor: "pointer",
                    padding: "8px",
                    borderRadius: "4px",
                    backgroundColor: "#f8fafc",
                    border: "1px dashed #cbd5e1",
                  }}
                >
                  <div style={{ fontWeight: "bold", marginBottom: "4px" }}>
                    ٢- عند وصل هذه الحروف &#123; م - ء - ج - و - ر &#125; تكتب:
                  </div>
                  <div>
                    الكلمة :{" "}
                    {isRevealed ? (
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          color: "#15803d",
                          fontWeight: "bold",
                          padding: "2px 12px",
                          borderRadius: "4px",
                        }}
                      >
                        مأجور (مَأْجُور - همزة متوسطة ساكنة بعد فتح فتكتب على الألف).
                      </span>
                    ) : (
                      <span style={{ color: "#64748b" }}>
                        ....................................................................................................................
                      </span>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال السادس : الرسم الكتابي (خط النسخ - درجتان)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
            }}
          >
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال السادس : الرسم الكتابي (خط النسخ)
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
              }}
            >
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٢</div>
            </div>
          </div>

          <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "8px" }}>
            اكْتُبِ الجُمْلَةَ الآتِيَةَ بِخَطِّ النَّسْخِ وَفْقَ القَوَاعِدِ الصَّحِيحَةِ:
          </div>

          <div
            onClick={() => toggleItem("handwriting")}
            style={{
              border: "1.5px dashed #000000",
              borderRadius: "6px",
              padding: "16px 20px",
              background: "#ffffff",
              cursor: "pointer",
              textAlign: "center",
              transition: "all 0.15s",
            }}
          >
            <div
              style={{
                fontSize: "22px",
                fontWeight: "bold",
                color: "#0f172a",
                letterSpacing: "0.5px",
                marginBottom: "12px",
              }}
            >
              « وَطَنُكَ لَحْمُكَ وَدَمُكَ فَحَافِظْ عَلَيْهِ »
            </div>

            {showAllAnswers || revealedItems["handwriting"] ? (
              <div
                style={{
                  fontSize: "15.5px",
                  color: "#15803d",
                  background: "#dcfce7",
                  padding: "6px 14px",
                  borderRadius: "4px",
                  fontWeight: "bold",
                  display: "inline-block",
                }}
              >
                [ يُراعى رسم الحروف وميلها واستقرارها على السطر والتزام قواعد خط النسخ بدقة ]
              </div>
            ) : (
              <div
                style={{
                  borderTop: "1px solid #94a3b8",
                  borderBottom: "1px dashed #cbd5e1",
                  height: "36px",
                  margin: "8px 24px",
                }}
              />
            )}
          </div>
        </div>

        {/* =================================================================
            MANDATORY EXAM ENDING FOOTER NOTE (Rule 11)
            ================================================================= */}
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

