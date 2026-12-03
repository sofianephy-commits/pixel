import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/loghati-g7-m2")({
  head: () => ({
    meta: [
      { title: "اختبار لغتي الخالدة أول متوسط الفترة الثانية 1448 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة لغتي الخالدة للصف الأول المتوسط - الفترة الثانية - الفصل الدراسي الأول للعام 1448 هـ - فهم المقروء، الصنف اللغوي، الوظيفة النحوية، الأسلوب اللغوي، الرسم الإملائي والكتابي",
      },
    ],
  }),
  component: LoghatiG7M2Page,
});

/* =========================================================================
   1. DATA DEFINITIONS & QUESTIONS
   ========================================================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// نص فهم المقروء (ابن سينا)
const readingPassage = `«يُعَدُّ ابنُ سينا أحد أعظم علماء المسلمين، فهو واحد من الذين خدموا البشرية بعلمهم، وخلّد اسمه في سجل النابغين، اشتهر بلقب (الشيخ الرئيس)، وله العديد من الإسهامات في مجالات مختلفة منها: مجال الطب؛ حيث ألفَ كتاب (القانون) الذي يُعَدُّ مرجعًا مهمًّا للأطباء في الشرق والغرب، كما اهتم ابن سينا بدراسة جسم الإنسان فاكتشف طبيعة العدوى وفهم الأمراض المعدية، وكيفية انتقالها من شخص لآخر، كما بحث عن حلٍّ لعلاجها، بالإضافة إلى ذلك توصل إلى آثار التلوث على جسم الإنسان والأمراض التي قد تصيبه، وساهم في علم التشريح موضحًا أجزاء العين بشكل دقيق.

وفي مجال الفيزياء قام باختراع جهاز لقياس الطول بدقة، وقام بوصف حركة الجسم، وعرف طبيعة الضوء وكيفية انبعاثه واكتشف أن الضوء أسرع من الصوت ودرس أشكال الطاقة المختلفة، أما في علم الفلك فاخترع جهازًا لمراقبة إحداثيات النجوم، وقام بتقديم العديد من الاقتراحات الفلكية، كما كتب في الموسيقى والرياضيات والنبات، إنه بحق عالم موسوعي فاق كل المقاييس.»`;

// السؤال الأول: فهم المقروء (٥ درجات - ٥ أسئلة MCQ)
const readingMCQs = [
  {
    id: 1,
    questionText: "١- بماذا كان يلقب ابن سينا؟",
    options: [
      "أعظم علماء المسلمين",
      "أبو الطب",
      "الشيخ الرئيس",
      "عالم موسوعي",
    ],
    correctAnswer: "الشيخ الرئيس",
  },
  {
    id: 2,
    questionText: "٢- من إسهامات ابن سينا في الطب:",
    options: [
      "ألف كتاب الحاوي",
      "ألف كتاب القانون",
      "أثبت أن الضوء أسرع من الصوت",
      "اخترع جهازاً لقياس الطول بدقة",
    ],
    correctAnswer: "ألف كتاب القانون",
  },
  {
    id: 3,
    questionText: "٣- مضاد كلمة (اختراع) في قول الكاتب (قام باختراع جهاز):",
    options: ["ابتكار", "تقليد", "تصنيع", "إبداع"],
    correctAnswer: "تقليد",
  },
  {
    id: 4,
    questionText: "٤- ما الفكرة الرئيسة التي يدور حولها النص؟",
    options: [
      "تطور العلوم الطبية عند المسلمين",
      "أهمية دراسة العلوم الطبيعية",
      "تعدد إسهامات ابن سينا العلمية",
      "أثر العلماء المسلمين في الطب",
    ],
    correctAnswer: "تعدد إسهامات ابن سينا العلمية",
  },
  {
    id: 5,
    questionText: "٥- ماذا نستنتج من تنوع المجالات التي ألف فيها ابن سينا؟",
    options: [
      "أنه فضّل العلوم النظرية على التطبيقية",
      "أنه تخصص في مجال واحد ثم تركه",
      "أنه امتلك معرفة واسعة في علوم متعددة",
      "أنه اهتم بالعلوم المرتبطة بالطب فقط",
    ],
    correctAnswer: "أنه امتلك معرفة واسعة في علوم متعددة",
  },
];

// السؤال الثاني: الصنف اللغوي (٣ درجات)
const nounMCQs = [
  {
    id: 1,
    questionText: '١- مصطفى طالب متميز. نوع كلمة "مصطفى" اسم مفرد ......',
    options: ["مقصور", "منقوص", "ممدود", "صحيح"],
    correctAnswer: "مقصور",
  },
  {
    id: 2,
    questionText: "٢- ( ابن باز وابن عثيمين ................. من أئمة هذا الزمان ) الاسم الملحق بالمثنى المناسب للفراغ:",
    options: ["عالمان", "كلاهما", "رجلان", "هما"],
    correctAnswer: "كلاهما",
  },
];

// السؤال الثالث: الوظيفة النحوية - الأفعال الناسخة (٤ درجات)
const grammarMCQs = [
  {
    id: 1,
    questionText: "١- ( كان المطرُ غزيرًا ). (كان) في الجملة السابقة:",
    options: ["فعل ناسخ", "حرف ناسخ", "فعل شرط", "حرف جازم"],
    correctAnswer: "فعل ناسخ",
  },
  {
    id: 2,
    questionText: "٢- الجملة التي كُتبت بشكل صحيح:",
    options: [
      "أصبح المتميزون مكرمون",
      "أصبح المتميزون مكرمين",
      "أصبح المتميزين مكرمون",
      "أصبح المتميزين مكرمين",
    ],
    correctAnswer: "أصبح المتميزون مكرمين",
  },
];

// السؤال الرابع: الأسلوب اللغوي - أسلوب الاستفهام (٣ درجات)
const styleMCQ = {
  id: 1,
  questionText: "١- نعم، شملت رحمته كل شيء؟ أداة الاستفهام المناسبة للسؤال السابق:",
  options: ["هل", "مَن", "لماذا", "كيف"],
  correctAnswer: "هل",
};

// السؤال الخامس: الرسم الإملائي - همزة القطع والوصل (٣ درجات)
const spellingMCQs = [
  {
    id: 1,
    questionText: "١- ( الأكلُ النظيف ) كُتبت الهمزة في الكلمة التي تحتها خط همزة قطع لأنها:",
    options: ["ماضي ثلاثي", "ماضي رباعي", "ماضي خماسي", "مصدر ثلاثي"],
    correctAnswer: "مصدر ثلاثي",
  },
  {
    id: 2,
    questionText: "٢- أنا ......... دروسي و ....... على صلاتي.",
    options: [
      "اذاكر - احافظ",
      "أُذاكر - أُحافظ",
      "اذاكر - أحافظ",
      "أذاكر - احافظ",
    ],
    correctAnswer: "أُذاكر - أُحافظ",
  },
];

const spellingTF = {
  id: 3,
  statement: "جميع الأسماء همزتها همزة قطع.",
  isCorrect: false,
  correctSymbol: "✗",
};

/* =========================================================================
   2. HIGH-PRECISION PDF EXPORT (2 BALANCED A4 PAGES)
   ========================================================================= */

function generateLoghatiG7M2PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  // Dynamic header lookup: reads active edits from DOM and localStorage for loghati-g7-m2
  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-loghati-g7-m2-${id}`;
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
    'اختبار مادة لغتي الخالدة: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
  );
  const l1 = getHeaderVal("l1", "المادة: لغتي الخالدة");
  const l2 = getHeaderVal("l2", "الصف: الأول المتوسط");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة لغتي الخالدة - الفترة الثانية - أول متوسط 1448</title>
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
      font-size: 12px;
      line-height: 1.4;
      color: #000000;
      background: #ffffff;
      direction: rtl;
    }
    .page-container {
      width: 210mm;
      height: 297mm;
      padding: 10mm;
      margin: 0 auto;
      box-sizing: border-box;
      position: relative;
      background: #ffffff;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }
    .page-break {
      page-break-before: always !important;
      break-before: page !important;
    }
    .page-content {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .exam-header-table {
      width: 100%;
      border-collapse: collapse;
      border: 1.5px solid #000000;
      margin-bottom: 6px;
    }
    .exam-header-table td {
      border: 1px solid #000000;
      padding: 3px 6px;
      vertical-align: middle;
      font-size: 11.5px;
    }
    .center-logo {
      height: 38px;
      max-width: 100px;
      object-fit: contain;
      display: block;
      margin: 0 auto 2px;
    }
    .exam-title-center {
      text-align: center;
      font-size: 12.5px;
      font-weight: bold;
      line-height: 1.3;
    }
    .subtitle-note {
      text-align: center;
      font-size: 11px;
      font-weight: bold;
      color: #334155;
      margin-bottom: 6px;
    }
    .section-title-wrap {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 4px;
      margin-bottom: 3px;
      padding-bottom: 2px;
      border-bottom: 1.5px solid #000000;
    }
    .section-title {
      font-size: 13px;
      font-weight: bold;
      color: #000000;
      margin: 0;
    }
    .grade-box {
      display: inline-flex;
      border: 1.5px solid #000000;
      border-radius: 3px;
      overflow: hidden;
      font-size: 11px;
      font-weight: bold;
    }
    .grade-label {
      background: #f1f5f9;
      padding: 1px 6px;
      border-left: 1.5px solid #000000;
    }
    .grade-val {
      padding: 1px 8px;
      background: #ffffff;
    }
    .reading-box {
      background: #f8fafc;
      border: 1px solid #94a3b8;
      border-radius: 4px;
      padding: 5px 8px;
      font-size: 10.5px;
      line-height: 1.4;
      text-align: justify;
      margin-bottom: 4px;
    }
    .reading-box p {
      margin: 0 0 3px 0;
    }
    .reading-box p:last-child {
      margin-bottom: 0;
    }
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 3px;
      margin-bottom: 3px;
      page-break-inside: avoid;
      break-inside: avoid;
      overflow: hidden;
    }
    .mcq-header {
      background: #f1f5f9;
      padding: 2.5px 8px;
      font-weight: bold;
      font-size: 11.5px;
      border-bottom: 1px solid #cbd5e1;
    }
    .mcq-grid {
      display: grid;
      width: 100%;
      background: #ffffff;
    }
    .mcq-opt {
      padding: 2.5px 6px;
      font-size: 11px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      text-align: center;
    }
    .mcq-circle {
      width: 17px;
      height: 17px;
      min-width: 17px;
      min-height: 17px;
      border-radius: 50%;
      border: 1px solid #000000;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 9.5px;
      font-weight: bold;
      background: #ffffff;
    }
    .highlighted {
      background-color: #dcfce7 !important;
      color: #15803d !important;
      font-weight: bold !important;
    }
    .highlighted-circle {
      background-color: #16a34a !important;
      color: #ffffff !important;
      border-color: #16a34a !important;
    }
    .ans-box {
      border: 1px solid #000000;
      border-radius: 3px;
      padding: 3px 8px;
      margin-bottom: 3px;
      background: #ffffff;
      font-size: 11.5px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .ans-key-text {
      color: #15803d;
      background-color: #dcfce7;
      padding: 1px 6px;
      border-radius: 3px;
      font-weight: bold;
      display: inline-block;
    }
    .tf-table {
      width: 100%;
      border-collapse: collapse;
      border: 1px solid #000000;
      margin-bottom: 3px;
      font-size: 11.5px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .tf-table td {
      border: 1px solid #000000;
      padding: 3px 6px;
      vertical-align: middle;
    }
    .tf-symbol {
      width: 45px;
      text-align: center;
      font-weight: bold;
      font-size: 13px;
    }
    .handwriting-box {
      border: 1.5px dashed #000000;
      border-radius: 4px;
      padding: 6px 10px;
      background: #ffffff;
      margin-top: 3px;
      text-align: center;
    }
    .handwriting-model {
      font-size: 17px;
      font-weight: bold;
      letter-spacing: 0.5px;
      color: #0f172a;
      margin-bottom: 8px;
    }
    .handwriting-lines {
      border-top: 1px solid #94a3b8;
      border-bottom: 1px dashed #cbd5e1;
      height: 22px;
      margin: 4px 16px;
    }
    .closing-note {
      text-align: center;
      font-size: 11px;
      font-weight: bold;
      color: #475569;
      padding-top: 4px;
      border-top: 1px dashed #cbd5e1;
      margin-top: 4px;
    }
    .page-footer {
      border-top: 1px solid #000000;
      padding-top: 2px;
      font-size: 10px;
      font-weight: bold;
      color: #475569;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  </style>
</head>
<body>

  <!-- ==================== PAGE 1 ==================== -->
  <div class="page-container">
    <div class="page-content">
      <!-- Exam Header (3 columns) -->
      <table class="exam-header-table">
        <tr>
          <td style="width: 28%; line-height: 1.4;">
            <div>${r1}</div>
            <div>${r2}</div>
            <div>${r3}</div>
            <div>${r4}</div>
          </td>
          <td style="width: 44%; text-align: center;">
            <img src="/loog.png" alt="شعار الوزارة والرؤية" class="center-logo" onerror="this.style.display='none'" />
            <div class="exam-title-center">
              ${m1}
              ${isAnswerKey ? '<div style="color: #16a34a; font-size: 12px; font-weight: bold; margin-top: 2px;">[ نموذج الإجابة ]</div>' : ""}
            </div>
          </td>
          <td style="width: 28%; line-height: 1.4;">
            <div>${l1}</div>
            <div>${l2}</div>
            <div>${l3}</div>
            <div>اسم الطالب: .......................................</div>
          </td>
        </tr>
      </table>

      <!-- Subtitle -->
      <div class="subtitle-note">
        نستعن بالله ثم نبدأ بالإجابة عن الأسئلة الآتية
      </div>

      <!-- السؤال الأول : فهم المقروء (٥ درجات) -->
      <div class="section-title-wrap">
        <h2 class="section-title">السؤال الأول : فهم المقروء</h2>
        <div class="grade-box">
          <span class="grade-label">الدرجة</span>
          <span class="grade-val">٥</span>
        </div>
      </div>

      <!-- Reading Passage Box -->
      <div class="reading-box">
        ${readingPassage
      .split("\n\n")
      .map((para) => `<p>${para}</p>`)
      .join("")}
      </div>

      <div style="font-weight: bold; font-size: 11.5px; margin-bottom: 2px;">
        اختر الإجابة الصحيحة من بين الخيارات التالية:
      </div>

      <!-- 5 Reading MCQs -->
      ${readingMCQs
      .map((q) => {
        return `
          <div class="mcq-box">
            <div class="mcq-header">${q.questionText}</div>
            <div class="mcq-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
            .map((opt, optIdx) => {
              const isCorrect = opt === q.correctAnswer;
              const highlighted = isAnswerKey && isCorrect;
              const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
              return `
                  <div class="mcq-opt ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                    <span class="mcq-circle ${highlighted ? "highlighted-circle" : ""}">${["أ", "ب", "ج", "د"][optIdx]}</span>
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
      <div class="section-title-wrap" style="margin-top: 4px;">
        <h2 class="section-title">السؤال الثاني : الصنف اللغوي</h2>
        <div class="grade-box">
          <span class="grade-label">الدرجة</span>
          <span class="grade-val">٣</span>
        </div>
      </div>

      ${nounMCQs
      .map((q) => {
        return `
          <div class="mcq-box">
            <div class="mcq-header">${q.questionText}</div>
            <div class="mcq-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
            .map((opt, optIdx) => {
              const isCorrect = opt === q.correctAnswer;
              const highlighted = isAnswerKey && isCorrect;
              const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
              return `
                  <div class="mcq-opt ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                    <span class="mcq-circle ${highlighted ? "highlighted-circle" : ""}">${["أ", "ب", "ج", "د"][optIdx]}</span>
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
        <div style="font-weight: bold; margin-bottom: 2px;">
          ٣- مثّل لما يأتي في جملة مفيدة: - اسم منقوص:
        </div>
        <div>
          ج/ ${isAnswerKey
      ? `<span class="ans-key-text">حَكَمَ القَاضِي بِالعَدْلِ. (أو: جَاءَ السَّاعِي إِلَى الخَيْرِ)</span>`
      : `<span>........................................................................................................................................................</span>`
    }
        </div>
      </div>
    </div>

    <!-- Page 1 Footer -->
    <div class="page-footer">
      <span>مادة لغتي الخالدة - الصف الأول المتوسط</span>
      <span>${isAnswerKey ? "نموذج الإجابة • الصفحة ( ١ )" : "الصفحة ( ١ ) • تابع الأسئلة في الصفحة التالية"}</span>
    </div>
  </div>

  <!-- ==================== PAGE 2 ==================== -->
  <div class="page-container page-break">
    <div class="page-content">
      <!-- السؤال الثالث : الوظيفة النحوية (الأفعال الناسخة - ٤ درجات) -->
      <div class="section-title-wrap" style="margin-top: 0;">
        <h2 class="section-title">السؤال الثالث : الوظيفة النحوية (الأفعال الناسخة: كان وأخواتها)</h2>
        <div class="grade-box">
          <span class="grade-label">الدرجة</span>
          <span class="grade-val">٤</span>
        </div>
      </div>

      ${grammarMCQs
      .map((q) => {
        return `
          <div class="mcq-box">
            <div class="mcq-header">${q.questionText}</div>
            <div class="mcq-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
            .map((opt, optIdx) => {
              const isCorrect = opt === q.correctAnswer;
              const highlighted = isAnswerKey && isCorrect;
              const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
              return `
                  <div class="mcq-opt ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                    <span class="mcq-circle ${highlighted ? "highlighted-circle" : ""}">${["أ", "ب", "ج", "د"][optIdx]}</span>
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
        <div style="font-weight: bold; margin-bottom: 2px;">
          ٣- مثّل في جملة مفيدة لفعل ناسخ بمعنى الاستمرار:
        </div>
        <div>
          ج/ ${isAnswerKey
      ? `<span class="ans-key-text">مَا زَالَ المَطَرُ هَاطِلاً. (أو: مَا بَرِحَ الطَّالِبُ مُجْتَهِدًا)</span>`
      : `<span>........................................................................................................................................................</span>`
    }
        </div>
      </div>

      <div class="ans-box">
        <div style="font-weight: bold; margin-bottom: 2px;">
          ٤- أَعْرِبْ ما تحته خط فيما يأتي: (كان الجوُّ <u>معتدلاً</u>):
        </div>
        <div>
          الإعراب: ${isAnswerKey
      ? `<span class="ans-key-text">خبر كان منصوب وعلامة نصبه الفتحة الظاهرة على آخره.</span>`
      : `<span>........................................................................................................................................................</span>`
    }
        </div>
      </div>

      <!-- السؤال الرابع : الأسلوب اللغوي (أسلوب الاستفهام - ٣ درجات) -->
      <div class="section-title-wrap" style="margin-top: 4px;">
        <h2 class="section-title">السؤال الرابع : الأسلوب اللغوي (أسلوب الاستفهام)</h2>
        <div class="grade-box">
          <span class="grade-label">الدرجة</span>
          <span class="grade-val">٣</span>
        </div>
      </div>

      <div class="mcq-box">
        <div class="mcq-header">${styleMCQ.questionText}</div>
        <div class="mcq-grid" style="grid-template-columns: repeat(${styleMCQ.options.length}, 1fr);">
          ${styleMCQ.options
      .map((opt, optIdx) => {
        const isCorrect = opt === styleMCQ.correctAnswer;
        const highlighted = isAnswerKey && isCorrect;
        const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
        return `
              <div class="mcq-opt ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                <span class="mcq-circle ${highlighted ? "highlighted-circle" : ""}">${["أ", "ب", "ج", "د"][optIdx]}</span>
                <span>${opt}</span>
              </div>
              `;
      })
      .join("")}
        </div>
      </div>

      <div class="ans-box">
        <div style="font-weight: bold; margin-bottom: 2px;">
          ٢- (ألم تقرأ دروسك بشكل جيد) أجب عن السؤال في حالة الإيجاب؟
        </div>
        <div>
          الإجابة: ${isAnswerKey
      ? `<span class="ans-key-text">بَلَى، قَرَأْتُ دُرُوسِي بِشَكْلٍ جَيِّدٍ.</span>`
      : `<span>........................................................................................................................................................</span>`
    }
        </div>
      </div>

      <div class="ans-box">
        <div style="font-weight: bold; margin-bottom: 2px;">
          ٣- عدد مرات قراءة الدرس: - عبّر عن المعنى المعطى باستخدام أسلوب الاستفهام:
        </div>
        <div>
          الاستفهام: ${isAnswerKey
      ? `<span class="ans-key-text">كَمْ مَرَّةً قَرَأْتَ الدَّرْسَ؟</span>`
      : `<span>........................................................................................................................................................</span>`
    }
        </div>
      </div>

      <!-- السؤال الخامس : الرسم الإملائي (٣ درجات) -->
      <div class="section-title-wrap" style="margin-top: 4px;">
        <h2 class="section-title">السؤال الخامس : الرسم الإملائي (همزة القطع والوصل)</h2>
        <div class="grade-box">
          <span class="grade-label">الدرجة</span>
          <span class="grade-val">٣</span>
        </div>
      </div>

      ${spellingMCQs
      .map((q) => {
        return `
          <div class="mcq-box">
            <div class="mcq-header">${q.questionText}</div>
            <div class="mcq-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
            .map((opt, optIdx) => {
              const isCorrect = opt === q.correctAnswer;
              const highlighted = isAnswerKey && isCorrect;
              const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
              return `
                  <div class="mcq-opt ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                    <span class="mcq-circle ${highlighted ? "highlighted-circle" : ""}">${["أ", "ب", "ج", "د"][optIdx]}</span>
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

      <!-- True / False (Rule 10: strictly ( ✓ ) or ( ✗ ) without words صح or خطأ) -->
      <table class="tf-table">
        <tr>
          <td style="width: 32px; text-align: center; font-weight: bold;">٣</td>
          <td>${spellingTF.statement}</td>
          <td class="tf-symbol">
            ${isAnswerKey
      ? `<span style="color: #dc2626; font-weight: bold;">( ${spellingTF.correctSymbol} )</span>`
      : `<span>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>`
    }
          </td>
        </tr>
      </table>

      <!-- السؤال السادس : الرسم الكتابي (درجتان) -->
      <div class="section-title-wrap" style="margin-top: 4px;">
        <h2 class="section-title">السؤال السادس : الرسم الكتابي (خط الرقعة)</h2>
        <div class="grade-box">
          <span class="grade-label">الدرجة</span>
          <span class="grade-val">٢</span>
        </div>
      </div>

      <div style="font-weight: bold; font-size: 11.5px; margin-bottom: 2px;">
        اكْتُبِ الجُمْلَةَ الآتِيَةَ بِخَطِّ الرُّقْعَةِ وَفْقَ القَوَاعِدِ الصَّحِيحَةِ:
      </div>

      <div class="handwriting-box">
        <div class="handwriting-model">
          « إِنَّ صَفَحَاتِ التَّارِيخِ لَا تَتَّسِعُ لِذِكْرِ شَمَائِلِهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ »
        </div>
        ${isAnswerKey
      ? `<div style="font-size: 11.5px; color: #15803d; font-weight: bold;">[ يُراعى رسم الحروف وميلها واستقرارها على السطر والتزام قواعد خط الرقعة بدقة ]</div>`
      : `<div class="handwriting-lines"></div>`
    }
      </div>

      <!-- Mandatory Closing Exam Note -->
      <div class="closing-note">
        انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح
      </div>
    </div>

    <!-- Page 2 Footer -->
    <div class="page-footer">
      <span>مادة لغتي الخالدة - الصف الأول المتوسط</span>
      <span>${isAnswerKey ? "تم بحمد الله • نموذج الإجابة" : "انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح"}</span>
    </div>
  </div>

</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();

  setTimeout(() => {
    printWindow.focus();
    printWindow.print();
  }, 350);
}

/* =========================================================================
   3. REACT COMPONENT (SCREEN VIEW)
   ========================================================================= */

function LoghatiG7M2Page() {
  const [showAllAnswers, setShowAllAnswers] = useState<boolean>(false);
  const [revealedItems, setRevealedItems] = useState<{ [key: string]: boolean }>({});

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
      {/* 1. Green button: Download Answer Key PDF (bottom: 288px) */}
      <button
        onClick={() => generateLoghatiG7M2PDF(true)}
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
        onClick={() => generateLoghatiG7M2PDF(false)}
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

      {/* 4. Audio Player (bottom: 104px, right: 16px - minimized by default) */}
      <AudioPlayer />

      {/* =================================================================
          MAIN CONTAINER (PAGE CONTENT)
          ================================================================= */}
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
        {/* Official Exam Header */}
        <ExamHeader
          pageId="loghati-g7-m2"
          showAnswers={showAllAnswers}
          subject="لغتي الخالدة"
          grade="الأول المتوسط"
          academicYear="1448 هـ"
          defaultTitle="اختبار مادة لغتي الخالدة: الفترة الثانية العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الثانية"
        />

        {/* Subtitle */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <p
            style={{
              fontSize: "16px",
              fontWeight: "bold",
              color: "#334155",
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
            {readingPassage.split("\n\n").map((para, pIdx) => (
              <p key={pIdx} style={{ margin: pIdx !== 0 ? "10px 0 0 0" : 0 }}>
                {para}
              </p>
            ))}
          </div>

          <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "8px" }}>
            اختر الإجابة الصحيحة من بين الخيارات التالية:
          </div>

          {/* Reading MCQs */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "16px" }}>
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
                            padding: "9px 12px",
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
                            }}
                          >
                            {["أ", "ب", "ج", "د"][optIdx]}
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
              السؤال الثاني : الصنف اللغوي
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

          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "12px" }}>
            {nounMCQs.map((q) => {
              const isRevealed = !!revealedItems[`noun_${q.id}`] || showAllAnswers;

              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`noun_${q.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    overflow: "hidden",
                    cursor: "pointer",
                  }}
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
                            padding: "9px 12px",
                            textAlign: "center",
                            borderRight: optIdx !== 0 ? "1px solid #cbd5e1" : "none",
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
                            {["أ", "ب", "ج", "د"][optIdx]}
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

          {/* Noun Example Question */}
          {(() => {
            const isRevealed = !!revealedItems["noun_3"] || showAllAnswers;
            return (
              <div
                onClick={() => toggleItem("noun_3")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "4px",
                  padding: "12px 18px",
                  background: isRevealed ? "#f0fdf4" : "#ffffff",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
                  ٣- مثّل لما يأتي في جملة مفيدة: - اسم منقوص:
                </div>
                <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "#334155" }}>
                  ج/{" "}
                  {isRevealed ? (
                    <span
                      style={{
                        color: "#15803d",
                        background: "#dcfce7",
                        padding: "2px 12px",
                        borderRadius: "4px",
                      }}
                    >
                      حَكَمَ القَاضِي بِالعَدْلِ. (أو: جَاءَ السَّاعِي إِلَى الخَيْرِ)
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

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثالث : الوظيفة النحوية (الأفعال الناسخة - ٤ درجات)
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
              السؤال الثالث : الوظيفة النحوية (الأفعال الناسخة: كان وأخواتها)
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

          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "12px" }}>
            {grammarMCQs.map((q) => {
              const isRevealed = !!revealedItems[`grammar_${q.id}`] || showAllAnswers;

              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`grammar_${q.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    overflow: "hidden",
                    cursor: "pointer",
                  }}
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
                            padding: "9px 12px",
                            textAlign: "center",
                            borderRight: optIdx !== 0 ? "1px solid #cbd5e1" : "none",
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
                            {["أ", "ب", "ج", "د"][optIdx]}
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

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {(() => {
              const isRevealed = !!revealedItems["grammar_3"] || showAllAnswers;
              return (
                <div
                  onClick={() => toggleItem("grammar_3")}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    padding: "12px 18px",
                    background: isRevealed ? "#f0fdf4" : "#ffffff",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
                    ٣- مثّل في جملة مفيدة لفعل ناسخ بمعنى الاستمرار:
                  </div>
                  <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "#334155" }}>
                    ج/{" "}
                    {isRevealed ? (
                      <span
                        style={{
                          color: "#15803d",
                          background: "#dcfce7",
                          padding: "2px 12px",
                          borderRadius: "4px",
                        }}
                      >
                        مَا زَالَ المَطَرُ هَاطِلاً. (أو: مَا بَرِحَ الطَّالِبُ مُجْتَهِدًا)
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

            {(() => {
              const isRevealed = !!revealedItems["grammar_4"] || showAllAnswers;
              return (
                <div
                  onClick={() => toggleItem("grammar_4")}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    padding: "12px 18px",
                    background: isRevealed ? "#f0fdf4" : "#ffffff",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
                    ٤- أَعْرِبْ ما تحته خط فيما يأتي: (كان الجوُّ <u>معتدلاً</u>):
                  </div>
                  <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "#334155" }}>
                    الإعراب:{" "}
                    {isRevealed ? (
                      <span
                        style={{
                          color: "#15803d",
                          background: "#dcfce7",
                          padding: "2px 12px",
                          borderRadius: "4px",
                        }}
                      >
                        خبر كان منصوب وعلامة نصبه الفتحة الظاهرة على آخره.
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
            السؤال الرابع : الأسلوب اللغوي (أسلوب الاستفهام - ٣ درجات)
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
              السؤال الرابع : الأسلوب اللغوي (أسلوب الاستفهام)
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

          <div
            onClick={() => toggleItem("style_1")}
            style={{
              border: "1.5px solid #000",
              borderRadius: "4px",
              overflow: "hidden",
              marginBottom: "12px",
              cursor: "pointer",
            }}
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
              <span>{styleMCQ.questionText}</span>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${styleMCQ.options.length}, 1fr)`,
                background: "#ffffff",
              }}
            >
              {styleMCQ.options.map((opt, optIdx) => {
                const isRevealed = !!revealedItems["style_1"] || showAllAnswers;
                const isCorrect = opt === styleMCQ.correctAnswer;
                const isHighlighted = isRevealed && isCorrect;

                return (
                  <div
                    key={opt}
                    style={{
                      padding: "9px 12px",
                      textAlign: "center",
                      borderRight: optIdx !== 0 ? "1px solid #cbd5e1" : "none",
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
                      {["أ", "ب", "ج", "د"][optIdx]}
                    </span>
                    <span>{opt}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {(() => {
              const isRevealed = !!revealedItems["style_2"] || showAllAnswers;
              return (
                <div
                  onClick={() => toggleItem("style_2")}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    padding: "12px 18px",
                    background: isRevealed ? "#f0fdf4" : "#ffffff",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
                    ٢- (ألم تقرأ دروسك بشكل جيد) أجب عن السؤال في حالة الإيجاب؟
                  </div>
                  <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "#334155" }}>
                    الإجابة:{" "}
                    {isRevealed ? (
                      <span
                        style={{
                          color: "#15803d",
                          background: "#dcfce7",
                          padding: "2px 12px",
                          borderRadius: "4px",
                        }}
                      >
                        بَلَى، قَرَأْتُ دُرُوسِي بِشَكْلٍ جَيِّدٍ.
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

            {(() => {
              const isRevealed = !!revealedItems["style_3"] || showAllAnswers;
              return (
                <div
                  onClick={() => toggleItem("style_3")}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    padding: "12px 18px",
                    background: isRevealed ? "#f0fdf4" : "#ffffff",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
                    ٣- عدد مرات قراءة الدرس: - عبّر عن المعنى المعطى باستخدام أسلوب الاستفهام:
                  </div>
                  <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "#334155" }}>
                    الاستفهام:{" "}
                    {isRevealed ? (
                      <span
                        style={{
                          color: "#15803d",
                          background: "#dcfce7",
                          padding: "2px 12px",
                          borderRadius: "4px",
                        }}
                      >
                        كَمْ مَرَّةً قَرَأْتَ الدَّرْسَ؟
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
            السؤال الخامس : الرسم الإملائي (همزة القطع والوصل - ٣ درجات)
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
              السؤال الخامس : الرسم الإملائي (همزة القطع والوصل)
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

          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "12px" }}>
            {spellingMCQs.map((q) => {
              const isRevealed = !!revealedItems[`spelling_${q.id}`] || showAllAnswers;

              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`spelling_${q.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    overflow: "hidden",
                    cursor: "pointer",
                  }}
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
                            padding: "9px 12px",
                            textAlign: "center",
                            borderRight: optIdx !== 0 ? "1px solid #cbd5e1" : "none",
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
                            {["أ", "ب", "ج", "د"][optIdx]}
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

          {/* Subhead: True/False (Rule 10: strictly ( ✓ ) or ( ✗ ) without words صح or خطأ) */}
          <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "8px" }}>
            ضع علامة (✓) أو (✗) فيما يلي:
          </div>

          <div
            onClick={() => toggleItem("spelling_tf")}
            style={{
              border: "1.5px solid #000000",
              borderRadius: "4px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px 16px",
              background: showAllAnswers || revealedItems["spelling_tf"] ? "#f0fdf4" : "#ffffff",
              cursor: "pointer",
              transition: "all 0.15s",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontWeight: "bold" }}>٣.</span>
              <span style={{ fontSize: "15.5px" }}>{spellingTF.statement}</span>
            </div>
            <div
              style={{
                width: "48px",
                textAlign: "center",
                fontWeight: "bold",
                fontSize: "17px",
              }}
            >
              {showAllAnswers || revealedItems["spelling_tf"] ? (
                <span style={{ color: "#dc2626" }}>( {spellingTF.correctSymbol} )</span>
              ) : (
                <span style={{ color: "#64748b" }}>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
              )}
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال السادس : الرسم الكتابي (درجتان)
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
              السؤال السادس : الرسم الكتابي (خط الرقعة)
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
            اكْتُبِ الجُمْلَةَ الآتِيَةَ بِخَطِّ الرُّقْعَةِ وَفْقَ القَوَاعِدِ الصَّحِيحَةِ:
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
              « إِنَّ صَفَحَاتِ التَّارِيخِ لَا تَتَّسِعُ لِذِكْرِ شَمَائِلِهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ »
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
                [ يُراعى رسم الحروف وميلها واستقرارها على السطر والتزام قواعد خط الرقعة بدقة ]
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

