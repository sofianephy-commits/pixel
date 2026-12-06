import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g4-p2")({
  head: () => ({
    meta: [
      {
        title:
          "اختبار مادة الرياضيات - الصف الرابع الابتدائي - الفترة الثانية 1448 | منصة مناهل العلم",
      },
      {
        name: "description",
        content:
          "اختبار مادة الرياضيات للصف الرابع الابتدائي - الفترة الثانية - الفصل الدراسي الأول 1448 هـ - التمثيل بالقطاعات والخطوط والأعمدة، العبارات والجمل العددية، جداول الدوال، والاحتمال مع نموذج الإجابة والتحميل المباشر PDF.",
      },
    ],
  }),
  component: MathG4P2Page,
});

/* =========================================================================
   1. DATA & SHARED HELPERS
   ========================================================================= */

interface MCQItem {
  id: number;
  questionText: string;
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  hasFuncTable?: boolean;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  pdfConciseStep: string;
}

const getQ1FuncTableHTML = (compact = false) => `
  <table dir="rtl" style="border-collapse: collapse; background: #ffffff; font-family: 'Calibri', sans-serif; font-size: ${
    compact ? "11.5px" : "14.5px"
  }; font-weight: bold; text-align: center; border: 1.5px solid #000;">
    <tbody>
      <tr>
        <td style="border: 1.2px solid #000; background: #cbd5e1; padding: ${compact ? "2px 6px" : "4px 10px"};">المدخلة △</td>
        <td style="border: 1.2px solid #000; width: ${compact ? "26px" : "34px"}; padding: ${compact ? "2px 4px" : "4px 6px"};">٣</td>
        <td style="border: 1.2px solid #000; width: ${compact ? "26px" : "34px"}; padding: ${compact ? "2px 4px" : "4px 6px"};">٤</td>
        <td style="border: 1.2px solid #000; width: ${compact ? "26px" : "34px"}; padding: ${compact ? "2px 4px" : "4px 6px"};">٥</td>
      </tr>
      <tr>
        <td style="border: 1.2px solid #000; background: #cbd5e1; padding: ${compact ? "2px 6px" : "4px 10px"};">المخرجة □</td>
        <td style="border: 1.2px solid #000; padding: ${compact ? "2px 4px" : "4px 6px"};">١٥</td>
        <td style="border: 1.2px solid #000; padding: ${compact ? "2px 4px" : "4px 6px"};">٢٠</td>
        <td style="border: 1.2px solid #000; padding: ${compact ? "2px 4px" : "4px 6px"};">٢٥</td>
      </tr>
    </tbody>
  </table>
`;

const q1MCQs: MCQItem[] = [
  {
    id: 1,
    questionText:
      "١- من خلال التمثيل المجاور، ما المشروب الأقل تفضيلاً لدى الطلاب في وجبة الإفطار ؟",
    imageSrc: "/math_g4_p2_assets/g4_q1_drinks_pie.png",
    imageAlt: "التمثيل بالقطاعات الدائرية للمشروبات المفضلة",
    imageWidth: 118,
    imageHeight: 118,
    options: ["الحليب", "عصير البرتقال", "عصير التفاح", "الماء"],
    correctAnswerIndex: 3,
    explanation:
      "نقرأ القيم من القطاعات الدائرية: الحليب (٢٠)، عصير البرتقال (١٠)، عصير التفاح (٦)، الماء (٤). وبما أن ٤ هو أصغر عدد فإن المشروب الأقل تفضيلاً هو: الماء.",
    pdfConciseStep: "الماء = ٤ وهو أصغر عدد مقارنة ببقية المشروبات (٦، ١٠، ٢٠).",
  },
  {
    id: 2,
    questionText:
      "٢- الشكل المجاور يمثل عدد الدقائق التي يقضيها خالد أمام التلفاز، أي يوم يقضي خالد وقتاً أطول في مشاهدة التلفاز ؟",
    imageSrc: "/math_g4_p2_assets/g4_q2_tv_line.png",
    imageAlt: "التمثيل بالخطوط لعدد دقائق مشاهدة التلفاز",
    imageWidth: 220,
    imageHeight: 122,
    options: ["الأحد", "الثلاثاء", "الأربعاء", "الخميس"],
    correctAnswerIndex: 3,
    explanation:
      "نلاحظ من التمثيل بالخطوط أن أعلى نقطة في الرسم تقع فوق يوم الخميس عند ١٥٠ دقيقة تقريباً، لذا يقضي خالد وقتاً أطول يوم الخميس.",
    pdfConciseStep: "أعلى نقطة في التمثيل بالخطوط تقع عند يوم الخميس (١٥٠ دقيقة).",
  },
  {
    id: 3,
    questionText:
      "٣- العملية المناسبة التي تجعل الجملة العددية الآتية ( ١٨  ●  ٩  =  ٩ ) صحيحة هي :",
    options: ["-", "÷", "+", "×"],
    correctAnswerIndex: 0,
    explanation:
      "نجرّب العمليات الحسابية بين ١٨ و ٩: نجد أن ١٨ - ٩ = ٩؛ إذن العملية المناسبة هي الطرح (-).",
    pdfConciseStep: "١٨ - ٩ = ٩ ⇐ العملية المناسبة هي (-).",
  },
  {
    id: 4,
    questionText: "٤- أي مما يلي ليس عبارة عددية ؟",
    options: ["٤١ + ٦٦", "١٧ + ٣", "٢٨ - ٩ = ١٩", "١٢ + ٢ + ٦"],
    correctAnswerIndex: 2,
    explanation:
      "العبارة العددية تتضمن أعداداً وعمليات دون إشارة (=)، أما (٢٨ - ٩ = ١٩) فتحتوي على إشارة المساواة (=) لذا تُسمى جملة عددية وليست عبارة عددية.",
    pdfConciseStep: "(٢٨ - ٩ = ١٩) تحتوي على إشارة (=) فهي جملة عددية وليست عبارة عددية.",
  },
  {
    id: 5,
    questionText: "٥- قاعدة الدالة في الجدول المجاور هي :",
    hasFuncTable: true,
    options: ["△ + ٥", "△ ÷ ٥", "△ × ٥", "△ - ٥"],
    correctAnswerIndex: 2,
    explanation:
      "نلاحظ العلاقة بين المدخلة والمخرجة: ٣ × ٥ = ١٥، ٤ × ٥ = ٢٠، ٥ × ٥ = ٢٥ ⇐ القاعدة هي الضرب في ٥ (△ × ٥).",
    pdfConciseStep: "٣ × ٥ = ١٥ ، ٤ × ٥ = ٢٠ ، ٥ × ٥ = ٢٥ ⇐ القاعدة: △ × ٥.",
  },
];

interface TrueFalseItem {
  id: number;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

const q2TrueFalse: TrueFalseItem[] = [
  {
    id: 1,
    statement: "٣ + ٢ + ٤ = ٩ تسمى عبارة عددية",
    isTrue: false,
    explanation:
      "عبارة خاطئة؛ لأنها تحتوي على إشارة المساواة (=) لذا تُسمى جملة عددية وليس عبارة عددية.",
  },
  {
    id: 2,
    statement: "نجد قيمة المدخلة باستعمال عكس قاعدة الدالة",
    isTrue: true,
    explanation:
      "عبارة صحيحة؛ لإيجاد المدخلة من المخرجة نستعمل العملية العكسية لقاعدة الدالة.",
  },
  {
    id: 3,
    statement:
      "يستعمل التمثيل بالخطوط لتوضيح كيف تتغير مجموعة من البيانات مع مرور الزمن",
    isTrue: true,
    explanation:
      "عبارة صحيحة؛ يُعد التمثيل بالخطوط الأنسب لإظهار تغير البيانات عبر فترات زمنية متعاقبة.",
  },
  {
    id: 4,
    statement: "تسمى فرصة الحصول على ناتج الاحتمال",
    isTrue: true,
    explanation:
      "عبارة صحيحة؛ الاحتمال هو فرصة الحصول على ناتج معين عند إجراء تجربة.",
  },
];

const q3aQuestions = [
  {
    id: 1,
    text: "١- ما الصف الذي حصل على ٦ بطولات ؟",
    answer: "الصف السادس",
    explanation: "عند قراءة العمود الأفقي للصف السادس نجد أنه يصل إلى العدد ٦.",
  },
  {
    id: 2,
    text: "٢- كم تزيد بطولات الصف الخامس على الصف الرابع ؟",
    answer: "٨ - ٣ = ٥ بطولات",
    explanation:
      "بطولات الصف الخامس = ٨، وبطولات الصف الرابع = ٣ ⇐ مقدار الزيادة = ٨ - ٣ = ٥ بطولات.",
  },
];

const q3bTableAdd = {
  title: "القاعدة : △ + ٧",
  rows: [
    { input: "٣", output: "١٠", step: "٣ + ٧ = ١٠" },
    { input: "٤", output: "١١", step: "٤ + ٧ = ١١" },
    { input: "٥", output: "١٢", step: "٥ + ٧ = ١٢" },
    { input: "٦", output: "١٣", step: "٦ + ٧ = ١٣" },
  ],
};

const q3bTableDiv = {
  title: "القاعدة : △ ÷ ٤",
  rows: [
    { input: "١٢", output: "٣", step: "١٢ ÷ ٤ = ٣" },
    { input: "١٦", output: "٤", step: "١٦ ÷ ٤ = ٤" },
    { input: "٢٠", output: "٥", step: "٢٠ ÷ ٤ = ٥" },
    { input: "٢٤", output: "٦", step: "٢٤ ÷ ٤ = ٦" },
  ],
};

const q3cProbability = [
  {
    id: 1,
    prompt: "١- عدد زوجي",
    answer: "مؤكد",
    explanation: "جميع الأعداد على القرص (٢، ٤، ٦، ٨، ١٠، ١٢) أعداد زوجية ⇐ مؤكد.",
  },
  {
    id: 2,
    prompt: "٢- عدد فردي",
    answer: "مستحيل",
    explanation: "لا يوجد أي عدد فردي على القرص الدوار ⇐ مستحيل.",
  },
  {
    id: 3,
    prompt: "٣- عدد أقل من ٦",
    answer: "أقل احتمالاً",
    explanation:
      "الأعداد الأقل من ٦ هي (٢، ٤) فقط أي قطاعان من أصل ٦ قطاعات (أقل من النصف) ⇐ أقل احتمالاً.",
  },
];

/* =========================================================================
   2. HIGH-PRECISION PDF EXPORT (EXACT 2 BALANCED A4 PAGES, 10MM MARGINS)
   ========================================================================= */

function generateMathG4P2PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-math-g4-p2-${id}`;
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
    'اختبار مادة الرياضيات: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
  );
  const l1 = getHeaderVal("l1", "المادة: الرياضيات");
  const l2 = getHeaderVal("l2", "الصف: الرابع الابتدائي");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const letters = ["أ", "ب", "جـ", "د"];

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة الرياضيات - رابع ابتدائي - الفترة الثانية 1448</title>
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
      font-size: 11pt;
      line-height: 1.28;
      color: #000;
      background: #fff;
      direction: rtl;
    }
    .page-container {
      width: 100%;
      padding: 10mm;
      box-sizing: border-box;
      position: relative;
    }
    .page-break {
      page-break-before: always;
      break-before: page;
    }

    /* Official Header Table */
    .header-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 5px;
    }
    .header-table td {
      border: 1.5px solid #000;
      padding: 3px 6px;
      vertical-align: middle;
      font-size: 9.5pt;
    }
    .header-right {
      width: 30%;
      text-align: right;
      line-height: 1.22;
    }
    .header-center {
      width: 40%;
      text-align: center;
      line-height: 1.22;
    }
    .header-left {
      width: 30%;
      text-align: right;
      line-height: 1.22;
    }
    .header-logo {
      height: 40px;
      max-width: 115px;
      object-fit: contain;
      margin: 0 auto 2px auto;
      display: block;
    }
    .exam-title-box {
      font-size: 10pt;
      font-weight: bold;
      margin-top: 1px;
    }
    .key-badge {
      display: inline-block;
      margin-top: 2px;
      padding: 1px 6px;
      font-size: 9pt;
      font-weight: bold;
      color: #15803d;
      background: #dcfce7;
      border: 1px solid #16a34a;
      border-radius: 3px;
    }

    /* Student Bar */
    .student-bar {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 6px;
      font-size: 9.5pt;
    }
    .student-bar td {
      border: 1.5px solid #000;
      padding: 3px 8px;
    }

    /* Section Header */
    .section-title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 4px;
      border-bottom: 1.5px solid #000;
      padding-bottom: 2px;
    }
    .section-heading {
      font-size: 10.8pt;
      font-weight: bold;
      color: #000;
      text-decoration: underline;
    }
    .section-grade-box {
      border: 1.5px solid #000;
      border-radius: 3px;
      display: inline-flex;
      font-size: 9pt;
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

    /* MCQ Box */
    .mcq-box {
      border: 1px solid #64748b;
      border-radius: 4px;
      margin-bottom: 4px;
      background: #ffffff;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
      overflow: hidden;
    }
    .mcq-q {
      padding: 3px 8px;
      font-weight: bold;
      font-size: 9.8pt;
      border-bottom: 1px solid #cbd5e1;
      background: #f8fafc;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
    }
    .mcq-opts {
      display: flex;
      flex-direction: row;
      width: 100%;
    }
    .mcq-opt {
      flex: 1;
      padding: 3px 6px;
      font-size: 9.5pt;
      display: flex;
      align-items: center;
      gap: 5px;
      box-sizing: border-box;
    }
    .mcq-opt-sep {
      border-right: 1px solid #cbd5e1;
    }
    .mcq-opt.correct {
      background-color: #dcfce7 !important;
      font-weight: bold;
      color: #15803d;
    }
    .opt-badge {
      width: 17px;
      height: 17px;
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
    .exp-box {
      background: #f0fdf4;
      border-top: 1px dashed #86efac;
      padding: 2px 8px;
      font-size: 8.4pt;
      color: #166534;
      line-height: 1.2;
    }

    /* True/False Table */
    .tf-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 3px;
      font-size: 9.8pt;
    }
    .tf-table td {
      border: 1px solid #000;
      padding: 3.5px 8px;
    }
    .tf-table tr {
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }

    /* Step Card */
    .step-box {
      border: 1px solid #64748b;
      border-radius: 4px;
      padding: 5px 8px;
      margin-bottom: 5px;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
      background: #ffffff;
      font-size: 9.8pt;
    }
    .func-table {
      border-collapse: collapse;
      width: 100%;
      text-align: center;
      font-size: 9.5pt;
      border: 1.5px solid #000;
    }
    .func-table th, .func-table td {
      border: 1px solid #000;
      padding: 2px 6px;
    }
    .ans-red {
      color: #dc2626;
      font-weight: bold;
    }
    .exam-footer-note {
      margin-top: 10px;
      padding-top: 5px;
      border-top: 1px dashed #cbd5e1;
      text-align: center;
      font-size: 9.2pt;
      font-weight: bold;
      color: #64748b;
    }
  </style>
</head>
<body>

  <!-- =====================================================================
       PAGE 1: Header + Student Bar + Question 1 (5 MCQs) + Question 2 (4 True/False)
       ===================================================================== -->
  <div class="page-container">
    <table class="header-table">
      <tr>
        <td class="header-right">
          <div>${r1}</div>
          <div>${r2}</div>
          <div>${r3}</div>
          <div>${r4}</div>
        </td>
        <td class="header-center">
          <img src="/loog.png" class="header-logo" alt="Logo" onerror="this.style.display='none'" />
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

    <table class="student-bar">
      <tr>
        <td style="width: 65%;"><strong>اسم الطالب :</strong> ............................................................................................</td>
        <td style="width: 35%;"><strong>صف ٤ /</strong> ........................</td>
      </tr>
    </table>

    <!-- السؤال الأول: (٥ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الأول : اختر الإجابة الصحيحة فيما يلي :</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٥</span>
      </div>
    </div>

    ${q1MCQs
      .map((q) => {
        const rightVisual = q.imageSrc
          ? `<img src="${q.imageSrc}" alt="${q.imageAlt || ""}" style="width: ${
              q.id === 1 ? "88px" : "165px"
            }; height: auto; max-height: 78px; object-fit: contain; display: block; flex-shrink: 0; background: #fff; border-radius: 3px;" />`
          : q.hasFuncTable
          ? `<div style="flex-shrink: 0;">${getQ1FuncTableHTML(true)}</div>`
          : "";

        return `
        <div class="mcq-box">
          <div class="mcq-q">
            <span style="flex: 1;">${q.questionText}</span>
            ${rightVisual}
          </div>
          <div class="mcq-opts">
            ${q.options
              .map((opt, idx) => {
                const isCorrect = isAnswerKey && idx === q.correctAnswerIndex;
                return `
                <div class="mcq-opt ${idx !== 0 ? "mcq-opt-sep" : ""} ${isCorrect ? "correct" : ""}">
                  <span class="opt-badge">${letters[idx]}</span>
                  <span>${opt}</span>
                </div>
              `;
              })
              .join("")}
          </div>
          ${
            isAnswerKey
              ? `<div class="exp-box"><strong>الشرح:</strong> ${q.pdfConciseStep}</div>`
              : ""
          }
        </div>
      `;
      })
      .join("")}

    <!-- السؤال الثاني: (٤ درجات) -->
    <div class="section-title" style="margin-top: 7px;">
      <div class="section-heading">السؤال الثاني : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة فيما يلي :</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٤</span>
      </div>
    </div>

    <table class="tf-table">
      ${q2TrueFalse
        .map(
          (item) => `
        <tr>
          <td style="width: 34px; text-align: center; font-weight: bold; background: #f8fafc;">${item.id}-</td>
          <td style="font-weight: bold;">${item.statement}</td>
          <td style="width: 82px; text-align: center; font-weight: bold; font-size: 11.5pt; color: ${
            isAnswerKey ? (item.isTrue ? "#15803d" : "#dc2626") : "#64748b"
          };">
            ${isAnswerKey ? (item.isTrue ? "( ✓ )" : "( ✗ )") : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
      `
        )
        .join("")}
    </table>
  </div>

  <!-- =====================================================================
       PAGE 2: Question 3 (أ, ب, جـ, د) + Question 4 (Word Problem) + Footer
       ===================================================================== -->
  <div class="page-container page-break">
    <!-- السؤال الثالث: (١١ درجة) -->
    <div class="section-title">
      <div class="section-heading">السؤال الثالث : أجب عن المطلوب فيما يلي :</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">١١</span>
      </div>
    </div>

    <!-- أ ) التمثيل بالأعمدة -->
    <div class="step-box">
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 14px;">
        <div style="flex: 1;">
          <div style="font-weight: bold; margin-bottom: 6px; font-size: 10.2pt;">أ ) من خلال التمثيل المجاور أجب عما يلي :</div>
          ${q3aQuestions
            .map(
              (item) => `
            <div style="margin-bottom: 6px; line-height: 1.35;">
              <div style="font-weight: bold;">${item.text}</div>
              <div style="padding-right: 16px; min-height: 18px; color: ${
                isAnswerKey ? "#dc2626" : "#64748b"
              }; font-weight: bold;">
                ${isAnswerKey ? item.answer : ".................................................."}
              </div>
            </div>
          `
            )
            .join("")}
        </div>
        <div style="flex-shrink: 0;">
          <img src="/math_g4_p2_assets/g4_q3a_sports_bar.png" alt="البطولات الرياضية للصفوف" style="width: 195px; height: auto; object-fit: contain; display: block; border-radius: 4px;" />
        </div>
      </div>
    </div>

    <!-- ب ) أكمل الجدولين التاليين -->
    <div class="step-box">
      <div style="font-weight: bold; margin-bottom: 5px; font-size: 10.2pt;">ب ) أكمل الجدولين التاليين :</div>
      <div style="display: flex; gap: 22px; justify-content: center; align-items: stretch;">
        <!-- جدول 1: △ + ٧ -->
        <div style="width: 38%;">
          <table class="func-table">
            <thead>
              <tr style="background: #cbd5e1;">
                <th colspan="2">${q3bTableAdd.title}</th>
              </tr>
              <tr style="background: #e2e8f0;">
                <th style="width: 50%;">المدخلة △</th>
                <th style="width: 50%;">المخرجة □</th>
              </tr>
            </thead>
            <tbody>
              ${q3bTableAdd.rows
                .map(
                  (r) => `
                <tr>
                  <td style="font-weight: bold;">${r.input}</td>
                  <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#000"};">
                    ${isAnswerKey ? `□ ${r.output}` : "□"}
                  </td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>

        <!-- جدول 2: △ ÷ ٤ -->
        <div style="width: 38%;">
          <table class="func-table">
            <thead>
              <tr style="background: #cbd5e1;">
                <th colspan="2">${q3bTableDiv.title}</th>
              </tr>
              <tr style="background: #e2e8f0;">
                <th style="width: 50%;">المدخلة △</th>
                <th style="width: 50%;">المخرجة □</th>
              </tr>
            </thead>
            <tbody>
              ${q3bTableDiv.rows
                .map(
                  (r) => `
                <tr>
                  <td style="font-weight: bold;">${r.input}</td>
                  <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#000"};">
                    ${isAnswerKey ? `□ ${r.output}` : "□"}
                  </td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- جـ ) الاحتمال بالقرص الدوار -->
    <div class="step-box">
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 14px;">
        <div style="flex: 1;">
          <div style="font-weight: bold; margin-bottom: 4px; font-size: 10pt;">
            جـ ) إذا تم تدوير المؤشر فصف احتمال النواتج الآتية مستعملاً :
            <span style="display: block; margin-top: 2px; color: #1e293b;">( مؤكد ، أكثر احتمالاً ، متساوي الإمكانية ، أقل احتمالاً ، مستحيل )</span>
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 6px;">
            ${q3cProbability
              .map(
                (p) => `
              <div>
                <strong>${p.prompt} :</strong>
                <span style="color: ${isAnswerKey ? "#dc2626" : "#64748b"}; font-weight: bold;">
                  ${isAnswerKey ? p.answer : "..................."}
                </span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
        <div style="flex-shrink: 0;">
          <img src="/math_g4_p2_assets/g4_q3c_spinner.png" alt="قرص الاحتمال الدوار" style="width: 105px; height: 105px; object-fit: contain; display: block;" />
        </div>
      </div>
    </div>

    <!-- د ) اكتب عبارة وجملة عددية -->
    <div class="step-box">
      <div style="font-weight: bold; margin-bottom: 3px; font-size: 10.2pt;">د ) اكتب عبارة وجملة عددية تمثل المسألة الآتية :</div>
      <div style="margin-bottom: 5px;">اصطاد عبدالله ٤٠ سمكة أعاد منها ١٠ سمكات إلى الماء، فكم سمكة بقيت لديه ؟</div>
      <div style="min-height: 22px; font-weight: bold; color: ${
        isAnswerKey ? "#dc2626" : "#64748b"
      };">
        ${
          isAnswerKey
            ? "العبارة العددية: ٤٠ - ١٠ &nbsp;&nbsp;|&nbsp;&nbsp; الجملة العددية: ٤٠ - ١٠ = ٣٠ سمكة"
            : "........................................................................................................................................"
        }
      </div>
    </div>

    <!-- السؤال الرابع (ورد بالسؤال الخامس في النموذج) -->
    <div class="section-title" style="margin-top: 6px;">
      <div class="section-heading">السؤال الرابع : اكتب جملة عددية لحل المسألة التالية :</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٢</span>
      </div>
    </div>

    <div class="step-box">
      <div style="font-weight: bold; margin-bottom: 5px;">يمشي محمد ٣٠ دقيقة في اليوم، فكم دقيقة يمشي في ٧ أيام ؟</div>
      <div style="min-height: 22px; font-weight: bold; color: ${
        isAnswerKey ? "#dc2626" : "#64748b"
      };">
        ${
          isAnswerKey
            ? "٣٠ × ٧ = ٢١٠ دقائق"
            : "........................................................................................................................................"
        }
      </div>
    </div>

    <div class="exam-footer-note">
      ${isAnswerKey ? "تم بحمد الله • نموذج الإجابة" : "انتهت الأسئلة • موادي تتمنى لكم التوفيق والنجاح"}
    </div>
  </div>

</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(() => {
    printWindow.print();
  }, 400);
}

/* =========================================================================
   3. INTERACTIVE REACT COMPONENT (SCREEN VIEW)
   ========================================================================= */

function MathG4P2Page() {
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [revealedItems, setRevealedItems] = useState<Record<string, boolean>>({});

  const toggleAllAnswers = () => {
    setShowAllAnswers((prev) => !prev);
  };

  const toggleItem = (key: string) => {
    setRevealedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const letters = ["أ", "ب", "جـ", "د"];

  return (
    <div
      dir="rtl"
      style={{
        fontFamily: "'Calibri', 'Segoe UI', Tahoma, sans-serif",
        fontSize: "15.5px",
        backgroundColor: "#f8fafc",
        minHeight: "100vh",
        padding: "24px 16px",
        color: "#0f172a",
      }}
    >
      {/* ===================================================================
          FLOATING ACTION BUTTONS STACK (Mandatory Rules)
          =================================================================== */}
      <div style={{ position: "fixed", zIndex: 9999 }}>
        {/* 1. Top button (bottom: 288px, right: 16px): Green Official Answer Key PDF */}
        <button
          onClick={() => generateMathG4P2PDF(true)}
          title="تحميل نموذج الإجابة (PDF)"
          style={{
            position: "fixed",
            bottom: "288px",
            right: "16px",
            width: "46px",
            height: "46px",
            backgroundColor: "#16a34a",
            border: "2px solid #000000",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transition: "transform 0.15s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              backgroundColor: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              fontSize: "18px",
              color: "#16a34a",
            }}
          >
            ↓
          </div>
        </button>

        {/* 2. Second button (bottom: 228px, right: 16px): Blue Blank Questions PDF */}
        <button
          onClick={() => generateMathG4P2PDF(false)}
          title="تحميل نموذج الأسئلة فقط (PDF)"
          style={{
            position: "fixed",
            bottom: "228px",
            right: "16px",
            width: "46px",
            height: "46px",
            backgroundColor: "#0284c7",
            border: "2px solid #000000",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transition: "transform 0.15s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              backgroundColor: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              fontSize: "18px",
              color: "#0284c7",
            }}
          >
            ↓
          </div>
        </button>

        {/* 3. Third button (bottom: 168px, right: 16px): Yellow Bulb Toggle */}
        <button
          onClick={toggleAllAnswers}
          title={showAllAnswers ? "إخفاء كل الإجابات" : "إظهار كل الإجابات"}
          style={{
            position: "fixed",
            bottom: "168px",
            right: "16px",
            width: "46px",
            height: "46px",
            backgroundColor: "#eab308",
            border: "2px solid #000000",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: "22px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transition: "transform 0.15s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          💡
        </button>

        {/* 4. Fourth button (bottom: 104px, right: 16px): Audio Player (minimized by default) */}
        <AudioPlayer />
      </div>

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
        <ExamHeader
          pageId="math-g4-p2"
          grade="الصف الرابع الابتدائي"
          subject="الرياضيات"
          defaultTitle='اختبار مادة الرياضيات: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
          coloredTitlePart="الفترة الثانية"
        />

        {/* Student Info Bar */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 220px",
            border: "1.5px solid #000000",
            borderRadius: "6px",
            marginBottom: "24px",
            fontSize: "15.5px",
            fontWeight: "bold",
          }}
        >
          <div style={{ padding: "8px 12px", borderLeft: "1.5px solid #000000" }}>
            اسم الطالب : ............................................................................................
          </div>
          <div style={{ padding: "8px 12px" }}>
            صف ٤ / ........................
          </div>
        </div>

        {/* =================================================================
            QUESTION 1: MULTIPLE CHOICE (5 MARKS)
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
              السؤال الأول : اختر الإجابة الصحيحة فيما يلي :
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
              <div
                style={{
                  background: "#f1f5f9",
                  padding: "4px 14px",
                  borderLeft: "1.5px solid #000",
                }}
              >
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٥</div>
            </div>
          </div>

          {q1MCQs.map((q) => {
            const isRevealed =
              showAllAnswers || revealedItems[`q1-mcq-${q.id}`];

            return (
              <div
                key={q.id}
                onClick={() => toggleItem(`q1-mcq-${q.id}`)}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  marginBottom: "12px",
                  overflow: "hidden",
                  cursor: "pointer",
                  backgroundColor: "#ffffff",
                  transition: "all 0.15s",
                }}
              >
                {/* Question Row (Text on Right + Visual on Left if present) */}
                <div
                  style={{
                    backgroundColor: "#f8fafc",
                    padding: "12px 14px",
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    borderBottom: "1px solid #cbd5e1",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "16px",
                    flexWrap: "wrap",
                  }}
                >
                  <span style={{ flex: 1, minWidth: "240px" }}>
                    {q.questionText}
                  </span>

                  {q.imageSrc && (
                    <img
                      src={q.imageSrc}
                      alt={q.imageAlt || ""}
                      style={{
                        width: q.imageWidth ? `${q.imageWidth}px` : "auto",
                        height: q.imageHeight ? `${q.imageHeight}px` : "auto",
                        objectFit: "contain",
                        display: "block",
                        backgroundColor: "#ffffff",
                        borderRadius: "6px",
                        padding: "4px",
                        border: "1px solid #e2e8f0",
                      }}
                    />
                  )}

                  {q.hasFuncTable && (
                    <div
                      dangerouslySetInnerHTML={{
                        __html: getQ1FuncTableHTML(false),
                      }}
                    />
                  )}
                </div>

                {/* Options Row (RTL natural order, separated by border-right on idx !== 0) */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                  }}
                >
                  {q.options.map((option, idx) => {
                    const isCorrect =
                      isRevealed && idx === q.correctAnswerIndex;

                    return (
                      <div
                        key={idx}
                        style={{
                          flex: 1,
                          padding: "10px 12px",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "15.5px",
                          fontWeight: isCorrect ? "bold" : "normal",
                          backgroundColor: isCorrect
                            ? "#dcfce7"
                            : "transparent",
                          color: isCorrect ? "#15803d" : "#0f172a",
                          borderRight:
                            idx !== 0 ? "1px solid #cbd5e1" : "none",
                          transition: "background 0.2s",
                        }}
                      >
                        <span
                          style={{
                            width: "24px",
                            height: "24px",
                            borderRadius: "50%",
                            border: isCorrect
                              ? "1.5px solid #16a34a"
                              : "1.5px solid #64748b",
                            backgroundColor: isCorrect
                              ? "#16a34a"
                              : "#ffffff",
                            color: isCorrect ? "#ffffff" : "#475569",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "13px",
                            fontWeight: "bold",
                            flexShrink: 0,
                          }}
                        >
                          {letters[idx]}
                        </span>
                        <span>{option}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Mathematics Explanation */}
                {isRevealed && (
                  <div
                    style={{
                      padding: "10px 14px",
                      backgroundColor: "#f0fdf4",
                      borderTop: "1px dashed #86efac",
                      color: "#166534",
                      fontSize: "14.5px",
                      lineHeight: "1.6",
                    }}
                  >
                    <strong>الشرح والتوضيح:</strong> {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* =================================================================
            QUESTION 2: TRUE OR FALSE (4 MARKS)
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
              السؤال الثاني : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة فيما يلي :
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  background: "#f1f5f9",
                  padding: "4px 14px",
                  borderLeft: "1.5px solid #000",
                }}
              >
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٤</div>
            </div>
          </div>

          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              overflow: "hidden",
            }}
          >
            {q2TrueFalse.map((item, idx) => {
              const isRevealed =
                showAllAnswers || revealedItems[`q2-tf-${item.id}`];

              return (
                <div
                  key={item.id}
                  onClick={() => toggleItem(`q2-tf-${item.id}`)}
                  style={{
                    borderBottom:
                      idx !== q2TrueFalse.length - 1
                        ? "1px solid #000000"
                        : "none",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      backgroundColor: isRevealed ? "#f8fafc" : "#ffffff",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        flex: 1,
                      }}
                    >
                      <div
                        style={{
                          width: "44px",
                          padding: "10px",
                          textAlign: "center",
                          fontWeight: "bold",
                          backgroundColor: "#f1f5f9",
                          borderLeft: "1px solid #000000",
                          alignSelf: "stretch",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {item.id}-
                      </div>
                      <div
                        style={{
                          padding: "10px 14px",
                          fontWeight: "bold",
                          fontSize: "15.5px",
                          flex: 1,
                        }}
                      >
                        {item.statement}
                      </div>
                    </div>

                    <div
                      style={{
                        width: "96px",
                        padding: "10px",
                        textAlign: "center",
                        fontWeight: "bold",
                        fontSize: "18px",
                        borderRight: "1px solid #000000",
                        alignSelf: "stretch",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: isRevealed
                          ? item.isTrue
                            ? "#15803d"
                            : "#dc2626"
                          : "#64748b",
                      }}
                    >
                      {isRevealed ? (item.isTrue ? "( ✓ )" : "( ✗ )") : "(     )"}
                    </div>
                  </div>

                  {isRevealed && (
                    <div
                      style={{
                        padding: "8px 14px",
                        backgroundColor: "#f0fdf4",
                        borderTop: "1px dashed #86efac",
                        color: "#166534",
                        fontSize: "14.5px",
                      }}
                    >
                      <strong>الشرح والتوضيح:</strong> {item.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* =================================================================
            QUESTION 3: أ، ب، جـ، د (11 MARKS)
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
              السؤال الثالث : أجب عن المطلوب فيما يلي :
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
              <div
                style={{
                  background: "#f1f5f9",
                  padding: "4px 14px",
                  borderLeft: "1.5px solid #000",
                }}
              >
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>١١</div>
            </div>
          </div>

          {/* فقرة أ: التمثيل بالأعمدة */}
          {(() => {
            const isRevealed = showAllAnswers || revealedItems["q3a"];
            return (
              <div
                onClick={() => toggleItem("q3a")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px",
                  marginBottom: "14px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "20px",
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ flex: 1, minWidth: "280px" }}>
                    <div
                      style={{
                        fontWeight: "bold",
                        fontSize: "16px",
                        marginBottom: "12px",
                      }}
                    >
                      أ ) من خلال التمثيل المجاور أجب عما يلي :
                    </div>

                    {q3aQuestions.map((item) => (
                      <div key={item.id} style={{ marginBottom: "12px" }}>
                        <div style={{ fontWeight: "bold", marginBottom: "4px" }}>
                          {item.text}
                        </div>
                        <div
                          style={{
                            paddingRight: "18px",
                            fontWeight: "bold",
                            color: isRevealed ? "#dc2626" : "#94a3b8",
                          }}
                        >
                          {isRevealed
                            ? item.answer
                            : ".................................................."}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ flexShrink: 0 }}>
                    <img
                      src="/math_g4_p2_assets/g4_q3a_sports_bar.png"
                      alt="البطولات الرياضية للصفوف"
                      style={{
                        width: "310px",
                        height: "auto",
                        objectFit: "contain",
                        display: "block",
                        borderRadius: "6px",
                      }}
                    />
                  </div>
                </div>

                {isRevealed && (
                  <div
                    style={{
                      marginTop: "12px",
                      padding: "10px 14px",
                      backgroundColor: "#f0fdf4",
                      borderTop: "1px dashed #86efac",
                      color: "#166534",
                      fontSize: "14.5px",
                      borderRadius: "4px",
                    }}
                  >
                    <strong>الشرح والتوضيح:</strong>
                    <div>• {q3aQuestions[0].explanation}</div>
                    <div>• {q3aQuestions[1].explanation}</div>
                  </div>
                )}
              </div>
            );
          })()}

          {/* فقرة ب: أكمل الجدولين */}
          {(() => {
            const isRevealed = showAllAnswers || revealedItems["q3b"];
            return (
              <div
                onClick={() => toggleItem("q3b")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px",
                  marginBottom: "14px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    fontWeight: "bold",
                    fontSize: "16px",
                    marginBottom: "14px",
                  }}
                >
                  ب ) أكمل الجدولين التاليين :
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "36px",
                    flexWrap: "wrap",
                  }}
                >
                  {[q3bTableAdd, q3bTableDiv].map((tbl, tIdx) => (
                    <table
                      key={tIdx}
                      style={{
                        width: "240px",
                        borderCollapse: "collapse",
                        textAlign: "center",
                        border: "1.5px solid #000000",
                        fontSize: "15.5px",
                      }}
                    >
                      <thead>
                        <tr style={{ backgroundColor: "#cbd5e1" }}>
                          <th
                            colSpan={2}
                            style={{
                              border: "1px solid #000000",
                              padding: "8px",
                            }}
                          >
                            {tbl.title}
                          </th>
                        </tr>
                        <tr style={{ backgroundColor: "#e2e8f0" }}>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "6px",
                              width: "50%",
                            }}
                          >
                            المدخلة △
                          </th>
                          <th
                            style={{
                              border: "1px solid #000000",
                              padding: "6px",
                              width: "50%",
                            }}
                          >
                            المخرجة □
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {tbl.rows.map((r, rIdx) => (
                          <tr key={rIdx}>
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "6px",
                                fontWeight: "bold",
                              }}
                            >
                              {r.input}
                            </td>
                            <td
                              style={{
                                border: "1px solid #000000",
                                padding: "6px",
                                fontWeight: "bold",
                                color: isRevealed ? "#dc2626" : "#000000",
                              }}
                            >
                              {isRevealed ? `□ ${r.output}` : "□"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ))}
                </div>

                {isRevealed && (
                  <div
                    style={{
                      marginTop: "14px",
                      padding: "10px 14px",
                      backgroundColor: "#f0fdf4",
                      borderTop: "1px dashed #86efac",
                      color: "#166534",
                      fontSize: "14.5px",
                      borderRadius: "4px",
                    }}
                  >
                    <strong>الشرح والتوضيح:</strong>
                    <div>
                      • الجدول الأول (△ + ٧): نعوّض مكان المثلث بكل مدخلة ⇐{" "}
                      {q3bTableAdd.rows.map((r) => r.step).join(" ، ")}.
                    </div>
                    <div>
                      • الجدول الثاني (△ ÷ ٤): نقسم كل مدخلة على ٤ ⇐{" "}
                      {q3bTableDiv.rows.map((r) => r.step).join(" ، ")}.
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {/* فقرة جـ: الاحتمال */}
          {(() => {
            const isRevealed = showAllAnswers || revealedItems["q3c"];
            return (
              <div
                onClick={() => toggleItem("q3c")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px",
                  marginBottom: "14px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "20px",
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ flex: 1, minWidth: "280px" }}>
                    <div
                      style={{
                        fontWeight: "bold",
                        fontSize: "16px",
                        marginBottom: "8px",
                      }}
                    >
                      جـ ) إذا تم تدوير المؤشر فصف احتمال النواتج الآتية مستعملاً :
                      <div
                        style={{
                          marginTop: "4px",
                          color: "#1e293b",
                          fontSize: "15px",
                        }}
                      >
                        ( مؤكد ، أكثر احتمالاً ، متساوي الإمكانية ، أقل احتمالاً ، مستحيل )
                      </div>
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "12px",
                        marginTop: "12px",
                      }}
                    >
                      {q3cProbability.map((p) => (
                        <div key={p.id} style={{ fontSize: "15.5px" }}>
                          <strong>{p.prompt} : </strong>
                          <span
                            style={{
                              fontWeight: "bold",
                              color: isRevealed ? "#dc2626" : "#94a3b8",
                            }}
                          >
                            {isRevealed ? p.answer : "....................."}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ flexShrink: 0 }}>
                    <img
                      src="/math_g4_p2_assets/g4_q3c_spinner.png"
                      alt="قرص الاحتمال الدوار"
                      style={{
                        width: "145px",
                        height: "145px",
                        objectFit: "contain",
                        display: "block",
                      }}
                    />
                  </div>
                </div>

                {isRevealed && (
                  <div
                    style={{
                      marginTop: "12px",
                      padding: "10px 14px",
                      backgroundColor: "#f0fdf4",
                      borderTop: "1px dashed #86efac",
                      color: "#166534",
                      fontSize: "14.5px",
                      borderRadius: "4px",
                    }}
                  >
                    <strong>الشرح والتوضيح:</strong>
                    {q3cProbability.map((p) => (
                      <div key={p.id}>• {p.explanation}</div>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}

          {/* فقرة د: العبارة والجملة العددية */}
          {(() => {
            const isRevealed = showAllAnswers || revealedItems["q3d"];
            return (
              <div
                onClick={() => toggleItem("q3d")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    fontWeight: "bold",
                    fontSize: "16px",
                    marginBottom: "6px",
                  }}
                >
                  د ) اكتب عبارة وجملة عددية تمثل المسألة الآتية :
                </div>
                <div style={{ marginBottom: "10px" }}>
                  اصطاد عبدالله ٤٠ سمكة أعاد منها ١٠ سمكات إلى الماء، فكم سمكة بقيت لديه ؟
                </div>

                <div
                  style={{
                    fontWeight: "bold",
                    color: isRevealed ? "#dc2626" : "#94a3b8",
                  }}
                >
                  {isRevealed
                    ? "العبارة العددية: ٤٠ - ١٠   |   الجملة العددية: ٤٠ - ١٠ = ٣٠ سمكة"
                    : "............................................................................................................................"}
                </div>

                {isRevealed && (
                  <div
                    style={{
                      marginTop: "10px",
                      padding: "10px 14px",
                      backgroundColor: "#f0fdf4",
                      borderTop: "1px dashed #86efac",
                      color: "#166534",
                      fontSize: "14.5px",
                      borderRadius: "4px",
                    }}
                  >
                    <strong>الشرح والتوضيح:</strong> كان مع عبدالله ٤٠ سمكة وأعاد ١٠ سمكات (أي نطرح ١٠) ⇐ العبارة العددية هي (٤٠ - ١٠) بدون إشارة المساواة، والجملة العددية الكاملة هي: ٤٠ - ١٠ = ٣٠ سمكة.
                  </div>
                )}
              </div>
            );
          })()}
        </div>

        {/* =================================================================
            QUESTION 4: WORD PROBLEM (2 MARKS)
            ================================================================= */}
        <div style={{ marginBottom: "16px" }}>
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
              السؤال الرابع : اكتب جملة عددية لحل المسألة التالية :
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
              <div
                style={{
                  background: "#f1f5f9",
                  padding: "4px 14px",
                  borderLeft: "1.5px solid #000",
                }}
              >
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٢</div>
            </div>
          </div>

          {(() => {
            const isRevealed = showAllAnswers || revealedItems["q4"];
            return (
              <div
                onClick={() => toggleItem("q4")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontWeight: "bold", marginBottom: "10px" }}>
                  يمشي محمد ٣٠ دقيقة في اليوم، فكم دقيقة يمشي في ٧ أيام ؟
                </div>
                <div
                  style={{
                    fontWeight: "bold",
                    color: isRevealed ? "#dc2626" : "#94a3b8",
                  }}
                >
                  {isRevealed
                    ? "٣٠ × ٧ = ٢١٠ دقائق"
                    : "............................................................................................................................"}
                </div>

                {isRevealed && (
                  <div
                    style={{
                      marginTop: "10px",
                      padding: "10px 14px",
                      backgroundColor: "#f0fdf4",
                      borderTop: "1px dashed #86efac",
                      color: "#166534",
                      fontSize: "14.5px",
                      borderRadius: "4px",
                    }}
                  >
                    <strong>الشرح والتوضيح:</strong> يمشي محمد ٣٠ دقيقة كل يوم لمدة ٧ أيام، فنضرب ٣٠ × ٧ (نضرب ٣ × ٧ = ٢١ ثم نضع الصفر) ⇐ ٢١٠ دقائق.
                  </div>
                )}
              </div>
            );
          })()}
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
          انتهت الأسئلة • موادي تتمنى لكم التوفيق والنجاح
        </div>
      </div>
    </div>
  );
}
