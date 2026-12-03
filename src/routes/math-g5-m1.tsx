import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g5-m1")({
  head: () => ({
    meta: [
      { title: "اختبار رياضيات خامس ابتدائي الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة الرياضيات للصف الخامس الابتدائي - الفترة الأولى - الفصل الدراسي الأول للعام الدراسي 1448 هـ" },
    ],
  }),
  component: MathG5M1Page,
});

/* =========================================================================
   1. MATHEMATICAL COMPONENTS & PRECISION ALIGNMENT
   ========================================================================= */

// Horizontal fraction line component (AGENTS.md mandatory standard)
const MathFraction = ({ num, den }: { num: React.ReactNode; den: React.ReactNode }) => (
  <span style={{ display: "inline-flex", flexDirection: "column", verticalAlign: "middle", textAlign: "center", padding: "0 3px", fontSize: "0.95em", lineHeight: "1.1" }}>
    <span style={{ borderBottom: "1.5px solid currentColor", paddingBottom: "1px", display: "block" }}>{num}</span>
    <span style={{ paddingTop: "1px", display: "block" }}>{den}</span>
  </span>
);

// Mixed Number Component (عدد كسري: عدد صحيح وبجانبه كسر أفقي)
const MixedNumber = ({ whole, num, den }: { whole: React.ReactNode; num: React.ReactNode; den: React.ReactNode }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: "3px", direction: "rtl", verticalAlign: "middle" }}>
    <span style={{ fontWeight: "bold" }}>{whole}</span>
    <MathFraction num={num} den={den} />
  </span>
);

// High-precision SVG MCQ Badge - guaranteed 100% horizontal & vertical centering across all browsers
const McqBadgeSVG = ({ letter, isHighlighted = false, size = 22 }: { letter: string; isHighlighted?: boolean; size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0, marginLeft: "4px" }}
  >
    <circle
      cx="12"
      cy="12"
      r="10.5"
      fill={isHighlighted ? "#16a34a" : "#ffffff"}
      stroke={isHighlighted ? "#16a34a" : "#000000"}
      strokeWidth="1.5"
    />
    <text
      x="12"
      y="12.8"
      textAnchor="middle"
      dominantBaseline="central"
      fill={isHighlighted ? "#ffffff" : "#000000"}
      fontSize="13"
      fontWeight="bold"
      fontFamily="'Calibri', 'Segoe UI', Tahoma, sans-serif"
    >
      {letter}
    </text>
  </svg>
);

/* =========================================================================
   2. EXAM DATA (GRADE 5 MATHEMATICS - PERIOD 1)
   ========================================================================= */

interface MCQItem {
  id: number;
  questionText: React.ReactNode;
  options: (string | React.ReactNode)[];
  correctAnswer: string;
  correctIndex: number;
  explanation: React.ReactNode;
}

const mathG5MCQs: MCQItem[] = [
  {
    id: 1,
    questionText: "١/ ما اسم منزلة الرقم ٩ في العدد : ٩١٣٠٦٢٠٠٥١٣ ؟",
    options: ["آحاد الملايين", "عشرات الملايين", "مئات الملايين", "عشرات البلايين"],
    correctAnswer: "عشرات البلايين",
    correctIndex: 3,
    explanation: (
      <span>
        بتقسيم العدد إلى دورات من اليمين لليسار:
        <br />
        • دورة الوحدات: ٥١٣ &nbsp;|&nbsp; • دورة الألوف: ٢٠٠ &nbsp;|&nbsp; • دورة الملايين: ٣٠٦ &nbsp;|&nbsp; • دورة البلايين: ٩١
        <br />
        الرقم ٩ يقع في دورة البلايين في خانة العشرات، إذن اسم منزلته هو: <b>عشرات البلايين</b>.
      </span>
    ),
  },
  {
    id: 2,
    questionText: "٢/ ما القيمة المنزلية للرقم ٥ في العدد : ٤٢,٥٧ ؟",
    options: ["٥", "٠,٥", "٠,٠٥", "٠,٠٠٥"],
    correctAnswer: "٠,٥",
    correctIndex: 1,
    explanation: (
      <span>
        الرقم ٥ هو أول رقم يقع على يمين الفاصلة العشرية مباشرة، فهو يقع في منزلة <b>الأجزاء من عشرة (الأعشار)</b>، وقيمته المنزلية هي: <b>٠,٥</b>.
      </span>
    ),
  },
  {
    id: 3,
    questionText: "٣/ ١٦ مليون و ٣٠ ألف و ٨ = .....",
    options: ["١٦٣٠٠٨", "١٦٣٠٠٠٨", "١٦٠٣٠٠٠٨", "١٦٠٠٣٠٠٨"],
    correctAnswer: "١٦٠٣٠٠٠٨",
    correctIndex: 2,
    explanation: (
      <span>
        لكتابة العدد بالصيغة القياسية نحجز ٣ منازل لكل دورة:
        <br />
        • الملايين: ١٦ &nbsp;|&nbsp; • الألوف: ٠٣٠ &nbsp;|&nbsp; • الوحدات: ٠٠٨
        <br />
        فيكون العدد: <b>١٦٠٣٠٠٠٨</b>.
      </span>
    ),
  },
  {
    id: 4,
    questionText: "٤/ ٤,٨ ....... ٤,٧٨٥",
    options: [">", "<", "=", "≤"],
    correctAnswer: ">",
    correctIndex: 0,
    explanation: (
      <span>
        بمقارنة المنازل العشرية من اليسار لليمين:
        <br />
        الجزء الصحيح متساوٍ (٤ = ٤)، وبمقارنة منزلة الأعشار نجد أن ٨ أكبر من ٧ (٤,٨٠٠ &gt; ٤,٧٨٥)، فالإشارة الصحيحة هي ( <b>&gt;</b> ).
      </span>
    ),
  },
  {
    id: 5,
    questionText: (
      <span>
        ٥/ <MathFraction num="١٦" den="١٠٠" /> = ...
      </span>
    ),
    options: ["١,٦", "٠,١٦", "٠,٠١٦", "٠,٠٠١٦"],
    correctAnswer: "٠,١٦",
    correctIndex: 1,
    explanation: (
      <span>
        الكسر الاعتيادي الذي مقامه ١٠٠ يكتب ككسر عشري برقمين عشريين على يمين الفاصلة:
        <br />
        <MathFraction num="١٦" den="١٠٠" /> = <b>٠,١٦</b>.
      </span>
    ),
  },
  {
    id: 6,
    questionText: "٦/ ناتج ضرب ٢٠٠ × ٣٠٠ ؟",
    options: ["٦٠٠٠٠", "٦٠٠٠٠٠", "٦٠٠", "٦٠٠٠"],
    correctAnswer: "٦٠٠٠٠",
    correctIndex: 0,
    explanation: (
      <span>
        نضرب حقيقة الضرب الأساسية: ٢ × ٣ = ٦.
        <br />
        ثم نضع الأصفار الأربعة (صفران من ٢٠٠ وصفران من ٣٠٠) على يمين الناتج: <b>٦٠٠٠٠</b> (ستون ألفاً).
      </span>
    ),
  },
  {
    id: 7,
    questionText: "٧/ ٥,٨٧٣ لأقرب جزء من مئة = ..........",
    options: ["٥,٨", "٥,٩", "٥,٨٧", "٥,٠٨"],
    correctAnswer: "٥,٨٧",
    correctIndex: 2,
    explanation: (
      <span>
        الرقم في منزلة أجزاء المئة هو ٧، والرقم الذي يليه على اليمين في أجزاء الألف هو ٣ (أصغر من ٥).
        <br />
        يبقى الرقم ٧ كما هو وتُحذف المنازل التالية، فيكون التقريب: <b>٥,٨٧</b>.
      </span>
    ),
  },
  {
    id: 8,
    questionText: "٨/ تقدير ناتج ضرب ١٩ × ٢٨ يساوي :",
    options: ["٣٠٠", "٦٠٠", "٢٠٠", "٤٠٠"],
    correctAnswer: "٦٠٠",
    correctIndex: 1,
    explanation: (
      <span>
        نقرب كل عدد لأقرب عشرة (أعلى منزلة):
        <br />
        • ١٩ تقرب إلى ٢٠ &nbsp;|&nbsp; • ٢٨ تقرب إلى ٣٠
        <br />
        ناتج التقدير = ٢٠ × ٣٠ = <b>٦٠٠</b>.
      </span>
    ),
  },
  {
    id: 9,
    questionText: (
      <span>
        ٩/ <MixedNumber whole="١٣" num="٧" den="١٠٠٠" /> = ...
      </span>
    ),
    options: ["١٣,٧", "١٣,٠٧", "٧,١٣", "١٣,٠٠٧"],
    correctAnswer: "١٣,٠٠٧",
    correctIndex: 3,
    explanation: (
      <span>
        العدد الصحيح هو ١٣، والكسر <MathFraction num="٧" den="١٠٠٠" /> يكتب ٠,٠٠٧ (ثلاث منازل عشرية).
        <br />
        فيكون الكسر العشري المكافئ: <b>١٣,٠٠٧</b>.
      </span>
    ),
  },
  {
    id: 10,
    questionText: "١٠/ التقدير الأفضل لناتج : ٢٨٧,٣٥ + ٤١١,٦ = ...........",
    options: ["٤٠٠", "٦٠٠", "٧٠٠", "٥٠٠"],
    correctAnswer: "٧٠٠",
    correctIndex: 2,
    explanation: (
      <span>
        نقرب كلا العددين لأقرب مئة للحصول على التقدير الأفضل:
        <br />
        • ٢٨٧,٣٥ تقرب إلى ٣٠٠ &nbsp;|&nbsp; • ٤١١,٦ تقرب إلى ٤٠٠
        <br />
        التقدير = ٣٠٠ + ٤٠٠ = <b>٧٠٠</b> (الناتج الفعلي هو ٦٩٨,٩٥ وهو قريب جداً من ٧٠٠).
      </span>
    ),
  },
];

// Question 2: True/False Data
const mathG5TrueFalse = [
  {
    id: 1,
    statement: "١٩,٤ تقرأ تسعة عشر و أربعة من عشرة .",
    correctAnswer: true,
    explanation: "صحيحة: العدد يتكون من ١٩ صحيحاً و ٤ أجزاء من عشرة، فيقرأ تسعة عشر وأربعة من عشرة.",
  },
  {
    id: 2,
    statement: "ناتج ٥ + ٣,٦ = ٤,١ .",
    correctAnswer: false,
    explanation: "خاطئة: ناتج الجمع الصحيح هو ٥,٠ + ٣,٦ = ٨,٦ (جمعت الآحاد ٥ + ٣ = ٨ مع الأعشار ٠,٦).",
  },
  {
    id: 3,
    statement: "( ٠,٤ + ٠,٣ ) + ٦ = ٠,٤ + ( ٠,٣ + ٦ ) خاصية التجميع .",
    correctAnswer: true,
    explanation: "صحيحة: تم تغيير تجميع الحدود بالأقواس دون تغيير ترتيبها، وهذه هي خاصية التجميع لعملية الجمع.",
  },
  {
    id: 4,
    statement: "لجمع ٤,٦ + ١,٥ بالموازنة نضيف ٠,٤ للعدد الأول و ٠,٤ للعدد الثاني .",
    correctAnswer: false,
    explanation: "خاطئة: في الموازنة لعملية الجمع، إذا أضفنا ٠,٤ لأحد العددين يجب أن نطرح ٠,٤ من العدد الآخر للحفاظ على المجموع دون تغيير.",
  },
];

/* =========================================================================
   3. PDF GENERATION LOGIC (EXACT 2 BALANCED PAGES)
   ========================================================================= */

function generateMathG5M1PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار.");
    return;
  }

  const titleSuffix = isAnswerKey ? "نموذج الإجابة" : "الأسئلة";

  const renderBadgeSVGHTML = (letter: string, highlight: boolean, size = 16) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" style="display: inline-block; vertical-align: middle; flex-shrink: 0; margin-left: 4px;">
      <circle cx="12" cy="12" r="10.5" fill="${highlight ? '#16a34a' : '#ffffff'}" stroke="${highlight ? '#16a34a' : '#000000'}" stroke-width="1.5" />
      <text x="12" y="12.8" text-anchor="middle" dominant-baseline="central" fill="${highlight ? '#ffffff' : '#000000'}" font-size="13" font-weight="bold" font-family="'Calibri', sans-serif">${letter}</text>
    </svg>
  `;

  const renderFractionHTML = (num: string, den: string) => `
    <span class="math-frac"><span class="math-frac-num">${num}</span><span class="math-frac-den">${den}</span></span>
  `;

  const renderMixedHTML = (whole: string, num: string, den: string) => `
    <span style="display:inline-flex; align-items:center; gap:2px; direction:rtl;">
      <b>${whole}</b>${renderFractionHTML(num, den)}
    </span>
  `;

  const html = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>اختبار رياضيات خامس ابتدائي - الفترة الأولى - ${titleSuffix}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    body {
      margin: 0;
      padding: 0;
      font-family: 'Calibri', 'Segoe UI', Tahoma, sans-serif;
      font-size: 13.5px;
      line-height: 1.4;
      color: #000000;
      background-color: #ffffff;
      direction: rtl;
    }

    /* Page Container with exact 10mm (1cm) padding */
    .page-container {
      width: 210mm;
      min-height: 297mm;
      height: 297mm;
      padding: 10mm;
      box-sizing: border-box;
      position: relative;
      background: #ffffff;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }
    .page-break {
      page-break-before: always;
      break-before: page;
    }

    .page-content {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    /* Header Table */
    .exam-header-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 4px;
      font-size: 11.5px;
    }
    .exam-header-table td {
      vertical-align: middle;
      padding: 1px 4px;
    }

    /* Section Headings */
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 4px;
      margin-bottom: 4px;
      padding-bottom: 2px;
      border-bottom: 1.5px solid #000000;
    }
    .section-title {
      font-size: 14px;
      font-weight: bold;
      color: #000000;
      margin: 0;
    }
    .grade-badge {
      display: inline-flex;
      border: 1.2px solid #000000;
      border-radius: 3px;
      overflow: hidden;
      font-size: 11px;
      font-weight: bold;
    }
    .grade-label {
      background: #f1f5f9;
      padding: 1px 6px;
      border-left: 1.2px solid #000000;
    }
    .grade-value {
      padding: 1px 7px;
    }

    /* MCQ Question Box */
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 4px;
      margin-bottom: 4px;
      page-break-inside: avoid;
      break-inside: avoid;
      overflow: hidden;
    }
    .mcq-question-bar {
      background: #f1f5f9;
      padding: 3px 8px;
      font-weight: bold;
      font-size: 12.5px;
      border-bottom: 1px solid #cbd5e1;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .mcq-options-grid {
      display: grid;
      width: 100%;
      background: #ffffff;
      direction: rtl;
    }
    .mcq-option {
      padding: 3px 4px;
      font-size: 12px;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      gap: 3px;
      text-align: center;
      direction: rtl;
    }

    /* Custom Tables */
    .custom-table {
      width: 100%;
      border-collapse: collapse;
      margin: 4px 0;
      font-size: 12px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .custom-table th, .custom-table td {
      border: 1px solid #000000;
      padding: 4px 6px;
      text-align: center;
    }
    .custom-table th {
      background: #f1f5f9;
      font-weight: bold;
    }

    /* Math fraction formatting */
    .math-frac {
      display: inline-flex;
      flex-direction: column;
      vertical-align: middle;
      text-align: center;
      padding: 0 2px;
      font-size: 0.95em;
      line-height: 1.1;
    }
    .math-frac-num {
      border-bottom: 1.2px solid currentColor;
      padding-bottom: 0.5px;
    }
    .math-frac-den {
      padding-top: 0.5px;
    }

    /* Footer Bar */
    .footer-bar {
      margin-top: 3px;
      padding-top: 3px;
      border-top: 1px dashed #64748b;
      display: flex;
      justify-content: space-between;
      font-size: 10.5px;
      color: #334155;
      font-weight: bold;
    }

    .prompt-box {
      border: 1.2px solid #000000;
      border-radius: 4px;
      background: #ffffff;
      margin-top: 4px;
      padding: 6px 10px;
    }

    /* Precision Vertical Math Table */
    .vert-math-table {
      border-collapse: collapse;
      margin: 0 auto;
      font-size: 16px;
      font-family: 'Calibri', monospace;
      font-weight: bold;
      direction: ltr;
    }
    .vert-math-table td {
      width: 24px;
      height: 24px;
      text-align: center;
      vertical-align: middle;
      padding: 1px;
    }
    .vert-math-table .sign-col {
      width: 20px;
    }
    .vert-math-table .comma-col {
      width: 10px;
    }
    .vert-carry-badge {
      display: inline-block;
      width: 17px;
      height: 17px;
      line-height: 15px;
      border-radius: 50%;
      background: #fee2e2;
      border: 1.2px solid #dc2626;
      color: #b91c1c;
      font-size: 11px;
      font-weight: bold;
    }
    .vert-line-row td {
      border-bottom: 2px solid #000000;
      padding-bottom: 2px;
    }
    .vert-result-row td {
      padding-top: 4px;
      color: ${isAnswerKey ? "#15803d" : "#000000"};
    }
  </style>
</head>
<body>

  <!-- ========================================================================= -->
  <!-- PAGE 1: EXAM HEADER + QUESTION 1 (MCQ ITEMS 1 TO 8)                       -->
  <!-- ========================================================================= -->
  <div class="page-container">
    <div class="page-content">

      <!-- Official Exam Header -->
      <table class="exam-header-table">
        <tr>
          <td style="width: 32%; text-align: right; line-height: 1.35;">
            <div>المملكة العربية السعودية</div>
            <div>وزارة التعليم</div>
            <div>الإدارة العامة للتعليم بمحافظة .............</div>
            <div>مدرسة: .......................................</div>
          </td>
          <td style="width: 36%; text-align: center;">
            <div style="font-weight: bold; font-size: 14.5px;">اختبار مادة الرياضيات</div>
            <div style="font-size: 13px; font-weight: bold; color: #1e293b;">الصف الخامس الابتدائي</div>
            <div style="font-size: 11.5px;">الفصل الدراسي الأول - الفترة الأولى ١٤٤٨ هـ</div>
            <div style="display: inline-block; margin-top: 2px; padding: 2px 12px; border: 1.2px solid #000000; font-weight: bold; border-radius: 3px; background: ${isAnswerKey ? "#dcfce7" : "#f8fafc"}; color: ${isAnswerKey ? "#15803d" : "#000000"}; font-size: 11.5px;">
              ${isAnswerKey ? "[ نموذج الإجابة ]" : "الزمن: ساعة ونصف"}
            </div>
          </td>
          <td style="width: 32%; text-align: left; line-height: 1.35;">
            <div>اسم الطالب: ....................................</div>
            <div>رقم الجلوس: ....................................</div>
            <div>الصف: خامس ابتدائي / ......</div>
            <div>الدرجة الكلية: ( ٢٠ ) درجة</div>
          </td>
        </tr>
      </table>

      <div style="border-bottom: 1.5px solid #000000; margin-bottom: 4px;"></div>

      <!-- Question 1 Header -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : اختر الإجابة الصحيحة مما يأتي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">١٠</span>
        </div>
      </div>

      <!-- Page 1 Items: 1 to 8 -->
      ${mathG5MCQs.slice(0, 8).map((q) => {
        let titleHtml = "";
        if (q.id === 1) titleHtml = "١/ ما اسم منزلة الرقم ٩ في العدد : ٩١٣٠٦٢٠٠٥١٣ ؟";
        else if (q.id === 2) titleHtml = "٢/ ما القيمة المنزلية للرقم ٥ في العدد : ٤٢,٥٧ ؟";
        else if (q.id === 3) titleHtml = "٣/ ١٦ مليون و ٣٠ ألف و ٨ = .....";
        else if (q.id === 4) titleHtml = "٤/ ٤,٨ ....... ٤,٧٨٥";
        else if (q.id === 5) titleHtml = "٥/ " + renderFractionHTML("١٦", "١٠٠") + " = ...";
        else if (q.id === 6) titleHtml = "٦/ ناتج ضرب ٢٠٠ × ٣٠٠ ؟";
        else if (q.id === 7) titleHtml = "٧/ ٥,٨٧٣ لأقرب جزء من مئة = ..........";
        else if (q.id === 8) titleHtml = "٨/ تقدير ناتج ضرب ١٩ × ٢٨ يساوي :";

        return `
        <div class="mcq-box">
          <div class="mcq-question-bar">
            <span>${titleHtml}</span>
          </div>
          <div class="mcq-options-grid" style="grid-template-columns: repeat(4, 1fr);">
            ${q.options.map((opt, idx) => {
              const isCorrect = idx === q.correctIndex;
              const optHighlight = isAnswerKey && isCorrect;
              const letter = ["أ", "ب", "جـ", "د"][idx];
              return `
                <div class="mcq-option" style="
                  border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                  background: ${optHighlight ? "#dcfce7" : "transparent"};
                  color: ${optHighlight ? "#15803d" : "#000000"};
                  font-weight: ${optHighlight ? "bold" : "normal"};
                ">
                  ${renderBadgeSVGHTML(letter, optHighlight, 16)}
                  <span>${opt}</span>
                </div>
              `;
            }).join("")}
          </div>
        </div>
        `;
      }).join("")}

    </div>

    <!-- Page 1 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة الرياضيات - الصف الخامس الابتدائي - الفصل الدراسي الأول</span>
      <span>الصفحة ( ١ ) من ( ٢ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: ITEMS 9-10 + QUESTION 2 (TRUE/FALSE) + QUESTION 3 (VERTICAL OPS)  -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- Question 1 Continued: Items 9 and 10 -->
      <div style="font-weight: bold; font-size: 12.5px; margin-bottom: 3px; border-bottom: 1px dashed #94a3b8; padding-bottom: 1px;">
        تكملة السؤال الأول :
      </div>

      <!-- Item 9 -->
      <div class="mcq-box">
        <div class="mcq-question-bar">
          <span>٩/ ${renderMixedHTML("١٣", "٧", "١٠٠٠")} = ...</span>
        </div>
        <div class="mcq-options-grid" style="grid-template-columns: repeat(4, 1fr);">
          ${mathG5MCQs[8].options.map((opt, idx) => {
            const isCorrect = idx === mathG5MCQs[8].correctIndex;
            const optHighlight = isAnswerKey && isCorrect;
            const letter = ["أ", "ب", "جـ", "د"][idx];
            return `
              <div class="mcq-option" style="
                border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                background: ${optHighlight ? "#dcfce7" : "transparent"};
                color: ${optHighlight ? "#15803d" : "#000000"};
                font-weight: ${optHighlight ? "bold" : "normal"};
              ">
                ${renderBadgeSVGHTML(letter, optHighlight, 16)}
                <span>${opt}</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Item 10 -->
      <div class="mcq-box" style="margin-bottom: 6px;">
        <div class="mcq-question-bar">
          <span>١٠/ التقدير الأفضل لناتج : ٢٨٧,٣٥ + ٤١١,٦ = ...........</span>
        </div>
        <div class="mcq-options-grid" style="grid-template-columns: repeat(4, 1fr);">
          ${mathG5MCQs[9].options.map((opt, idx) => {
            const isCorrect = idx === mathG5MCQs[9].correctIndex;
            const optHighlight = isAnswerKey && isCorrect;
            const letter = ["أ", "ب", "جـ", "د"][idx];
            return `
              <div class="mcq-option" style="
                border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                background: ${optHighlight ? "#dcfce7" : "transparent"};
                color: ${optHighlight ? "#15803d" : "#000000"};
                font-weight: ${optHighlight ? "bold" : "normal"};
              ">
                ${renderBadgeSVGHTML(letter, optHighlight, 16)}
                <span>${opt}</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- ================================================================= -->
      <!-- QUESTION 2: TRUE / FALSE (4 MARKS)                                -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 4px;">
        <h3 class="section-title">السؤال الثاني : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      <table class="custom-table" style="margin-bottom: 6px;">
        <tr>
          <th style="width: 5%;">م</th>
          <th style="width: 83%;">العبارة</th>
          <th style="width: 12%;">العلامة</th>
        </tr>
        ${mathG5TrueFalse.map((tf) => `
          <tr>
            <td>${tf.id}</td>
            <td style="text-align: right; padding-right: 8px;">${tf.statement}</td>
            <td style="font-weight: bold; font-size: 13.5px; color: ${isAnswerKey ? (tf.correctAnswer ? "#15803d" : "#dc2626") : "#000000"};">
              ${isAnswerKey ? (tf.correctAnswer ? "✓" : "✗") : "( &nbsp;&nbsp; )"}
            </td>
          </tr>
        `).join("")}
      </table>

      <!-- ================================================================= -->
      <!-- QUESTION 3: VERTICAL ARITHMETIC & ORDERING (6 MARKS)              -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 4px;">
        <h3 class="section-title">السؤال الثالث : أجب عما يأتي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٦</span>
        </div>
      </div>

      <!-- Parts (1) and (2): Side-by-side vertical operations -->
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 6px; direction: rtl;">
        
        <!-- Box 1: Vertical Decimal Addition -->
        <div class="prompt-box" style="margin-top: 0; padding: 6px 10px;">
          <div style="font-weight: bold; font-size: 13px; margin-bottom: 6px; border-bottom: 1px solid #cbd5e1; padding-bottom: 3px;">
            ١) أوجد الناتج :
          </div>
          
          <table class="vert-math-table">
            <!-- Carry Row (الاحتفاظ) -->
            ${isAnswerKey ? `
              <tr>
                <td class="sign-col"></td>
                <td><span class="vert-carry-badge">١</span></td>
                <td class="comma-col"></td>
                <td></td>
                <td></td>
              </tr>
            ` : `
              <tr>
                <td class="sign-col"></td>
                <td>&nbsp;</td>
                <td class="comma-col"></td>
                <td></td>
                <td></td>
              </tr>
            `}
            <!-- Row 1: 0.54 -->
            <tr>
              <td class="sign-col"></td>
              <td>٠</td>
              <td class="comma-col">,</td>
              <td>٥</td>
              <td>٤</td>
            </tr>
            <!-- Row 2: + 7.8(0) -->
            <tr class="vert-line-row">
              <td class="sign-col">+</td>
              <td>٧</td>
              <td class="comma-col">,</td>
              <td>٨</td>
              <td style="color: ${isAnswerKey ? "#64748b" : "transparent"};">٠</td>
            </tr>
            <!-- Row 3: Result 8.34 -->
            <tr class="vert-result-row">
              <td class="sign-col"></td>
              <td>${isAnswerKey ? "٨" : "."}</td>
              <td class="comma-col">${isAnswerKey ? "," : "."}</td>
              <td>${isAnswerKey ? "٣" : "."}</td>
              <td>${isAnswerKey ? "٤" : "."}</td>
            </tr>
          </table>

          ${isAnswerKey ? `
            <div style="background: #dcfce7; border: 1px solid #86efac; border-radius: 3px; padding: 4px 6px; color: #166534; font-size: 11px; margin-top: 6px; line-height: 1.5;">
              <div>• أجزاء المئة: ٤ + ٠ = <b>٤</b></div>
              <div>• الأعشار: ٥ + ٨ = ١٣ (٣ وباليد <b>١</b> في خانة الآحاد)</div>
              <div>• الآحاد: ١ (الاحتفاظ) + ٠ + ٧ = <b>٨</b> → الناتج: <b>٨,٣٤</b></div>
            </div>
          ` : `
            <div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 8px;">الناتج: ....................</div>
          `}
        </div>

        <!-- Box 2: Vertical Multiplication Estimation -->
        <div class="prompt-box" style="margin-top: 0; padding: 6px 10px;">
          <div style="font-weight: bold; font-size: 13px; margin-bottom: 6px; border-bottom: 1px solid #cbd5e1; padding-bottom: 3px;">
            ٢) قدر الناتج :
          </div>

          <table class="vert-math-table">
            <!-- Row 1: 32 (estimated to 30) -->
            <tr>
              <td class="sign-col"></td>
              <td style="width: 20px;"></td>
              <td>٣</td>
              <td>٢</td>
            </tr>
            <!-- Row 2: x 18 (estimated to 20) -->
            <tr class="vert-line-row">
              <td class="sign-col">×</td>
              <td></td>
              <td>١</td>
              <td>٨</td>
            </tr>
            <!-- Row 3: Result -->
            <tr class="vert-result-row">
              <td colspan="4" style="text-align: center; font-size: 15px; padding-top: 6px;">
                ${isAnswerKey ? "≈ ٦٠٠" : "................"}
              </td>
            </tr>
          </table>

          ${isAnswerKey ? `
            <div style="background: #dcfce7; border: 1px solid #86efac; border-radius: 3px; padding: 4px 6px; color: #166534; font-size: 11px; margin-top: 6px; line-height: 1.5;">
              <div>• نقرب ٣٢ لأقرب عشرة: <b>٣٠</b></div>
              <div>• نقرب ١٨ لأقرب عشرة: <b>٢٠</b></div>
              <div>• تقدير الناتج = ٣٠ × ٢٠ = <b>٦٠٠</b></div>
            </div>
          ` : `
            <div style="text-align: center; color: #64748b; font-size: 11px; margin-top: 8px;">التقدير: ....................</div>
          `}
        </div>

      </div>

      <!-- Part (3): Ordering Decimals Ascendingly -->
      <div class="prompt-box" style="margin-top: 2px; padding: 6px 10px;">
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 6px; border-bottom: 1px solid #cbd5e1; padding-bottom: 3px;">
          ٣) رتب تصاعديًا :
        </div>

        <div style="text-align: center; font-size: 15px; font-weight: bold; margin-bottom: 6px; letter-spacing: 2px;">
          ١,٣٥ &nbsp;،&nbsp; ٠,٩ &nbsp;،&nbsp; ١,٤٨ &nbsp;،&nbsp; ١,٨
        </div>

        ${isAnswerKey ? `
          <div style="background: #dcfce7; border: 1.2px solid #86efac; border-radius: 4px; padding: 6px 10px; color: #166534; font-size: 13.5px; text-align: center; font-weight: bold;">
            الترتيب التصاعدي (من الأصغر للأكبر): &nbsp;
            <span style="color: #15803d; font-size: 15px;">٠,٩ &nbsp;،&nbsp; ١,٣٥ &nbsp;،&nbsp; ١,٤٨ &nbsp;،&nbsp; ١,٨</span>
          </div>
          <div style="font-size: 11px; color: #166534; margin-top: 4px; text-align: center;">
            (بمساواة المنازل: ٠,٩٠ &lt; ١,٣٥ &lt; ١,٤٨ &lt; ١,٨٠)
          </div>
        ` : `
          <div style="display: flex; justify-content: space-around; align-items: center; padding: 6px 0; font-size: 13px; font-weight: bold; direction: rtl;">
            <span>.....................</span>
            <span>،</span>
            <span>.....................</span>
            <span>،</span>
            <span>.....................</span>
            <span>،</span>
            <span>.....................</span>
          </div>
        `}
      </div>

    </div>

    <!-- Page 2 Footer -->
    <div class="footer-bar">
      <span>${isAnswerKey ? "تم بحمد الله • نموذج الإجابة" : "انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح"}</span>
      <span>الصفحة ( ٢ ) من ( ٢ )</span>
    </div>
  </div>

</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}

/* =========================================================================
   4. MAIN INTERACTIVE REACT COMPONENT
   ========================================================================= */

function MathG5M1Page() {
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
        padding: "32px 16px",
        fontFamily: "'Calibri', 'Segoe UI', Tahoma, sans-serif",
        fontSize: "15.5px",
        lineHeight: 1.6,
        color: "#000000",
      }}
    >
      {/* =================================================================
          UNIFIED FLOATING ACTION BUTTONS STACK (AGENTS.md Standard)
          ================================================================= */}
      {/* 1. Green button: Download Answer Key PDF (bottom: 288px) */}
      <button
        onClick={() => generateMathG5M1PDF(true)}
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
        onClick={() => generateMathG5M1PDF(false)}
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
        title={showAllAnswers ? "إخفاء جميع الإجابات والحلول والشرح" : "إظهار جميع الإجابات والحلول والشرح"}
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

      {/* 4. Audio Player (bottom: 104px, right: 16px - minimized by default per AGENTS.md rule) */}
      <AudioPlayer />

      {/* Main Exam Paper Container */}
      <div
        style={{
          maxWidth: 920,
          margin: "0 auto",
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          border: "1px solid #cbd5e1",
          boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
          padding: "36px 40px",
        }}
      >
        {/* Exam Official Header */}
        <ExamHeader
          title="اختبار مادة الرياضيات - الصف الخامس الابتدائي"
          subtitle="الفترة الأولى - الفصل الدراسي الأول للعام الدراسي ١٤٤٨ هـ"
          grade="الدرجة الكلية: ( ٢٠ ) درجة"
        />

        {/* Separator Line */}
        <div style={{ borderBottom: "2px solid #000000", margin: "20px 0" }} />

        {/* =================================================================
            السؤال الأول : اختر الإجابة الصحيحة مما يأتي (١٠ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الأول : اختر الإجابة الصحيحة مما يأتي :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>١٠</div>
            </div>
          </div>

          {/* 10 MCQs */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
            {mathG5MCQs.map((q) => {
              const isRevealed = showAllAnswers || revealedItems[`q1_${q.id}`];

              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`q1_${q.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "6px",
                    overflow: "hidden",
                    cursor: "pointer",
                    transition: "border-color 0.15s ease",
                  }}
                >
                  <div
                    style={{
                      background: "#f1f5f9",
                      padding: "8px 14px",
                      fontWeight: "bold",
                      fontSize: "15px",
                      borderBottom: "1px solid #cbd5e1",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span>{q.questionText}</span>
                  </div>

                  {/* Options Grid */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(4, 1fr)",
                      background: "#ffffff",
                      direction: "rtl",
                    }}
                  >
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = optIdx === q.correctIndex;
                      const isHighlighted = isRevealed && isCorrect;

                      return (
                        <div
                          key={optIdx}
                          style={{
                            padding: "8px 12px",
                            textAlign: "center",
                            borderRight: optIdx !== 0 ? "1px solid #cbd5e1" : "none",
                            backgroundColor: isHighlighted ? "#dcfce7" : "transparent",
                            color: isHighlighted ? "#15803d" : "#000000",
                            fontWeight: isHighlighted ? "bold" : "normal",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            direction: "rtl",
                            gap: "8px",
                            transition: "background-color 0.15s ease",
                          }}
                        >
                          <McqBadgeSVG
                            letter={["أ", "ب", "جـ", "د"][optIdx]}
                            isHighlighted={isHighlighted}
                            size={22}
                          />
                          <span style={{ verticalAlign: "baseline" }}>{opt}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Math Explanation box */}
                  {isRevealed && (
                    <div
                      style={{
                        backgroundColor: "#ecfdf5",
                        borderTop: "1px solid #a7f3d0",
                        padding: "10px 16px",
                        fontSize: "14.5px",
                        color: "#065f46",
                        lineHeight: "1.8",
                      }}
                    >
                      <span style={{ fontWeight: "bold" }}>💡 الشرح والتوضيح: </span>
                      <span>{q.explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثاني : ضع علامة صح أو خطأ (٤ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الثاني : ضع علامة ( ✓ ) أمام العبارات الصحيحة وعلامة ( ✗ ) أمام العبارات الخاطئة :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٤</div>
            </div>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                textAlign: "center",
                backgroundColor: "#ffffff",
                border: "1.5px solid #000000",
              }}
            >
              <thead>
                <tr style={{ backgroundColor: "#f1f5f9" }}>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "48px" }}>م</th>
                  <th style={{ border: "1px solid #000", padding: "8px 14px", textAlign: "right" }}>العبارة</th>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "90px" }}>العلامة</th>
                </tr>
              </thead>
              <tbody>
                {mathG5TrueFalse.map((tf) => {
                  const isRevealed = showAllAnswers || revealedItems[`tf_${tf.id}`];
                  return (
                    <React.Fragment key={tf.id}>
                      <tr
                        onClick={() => toggleItem(`tf_${tf.id}`)}
                        style={{
                          cursor: "pointer",
                          backgroundColor: isRevealed ? (tf.correctAnswer ? "#f0fdf4" : "#fef2f2") : "transparent",
                          transition: "background-color 0.15s ease",
                        }}
                      >
                        <td style={{ border: "1px solid #000", padding: "8px" }}>{tf.id}</td>
                        <td style={{ border: "1px solid #000", padding: "8px 14px", textAlign: "right", fontWeight: "bold" }}>
                          {tf.statement}
                        </td>
                        <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold", fontSize: "18px" }}>
                          {isRevealed ? (
                            <span style={{ color: tf.correctAnswer ? "#16a34a" : "#dc2626" }}>
                              {tf.correctAnswer ? "✓" : "✗"}
                            </span>
                          ) : (
                            <span style={{ color: "#94a3b8" }}>( &nbsp;&nbsp; )</span>
                          )}
                        </td>
                      </tr>
                      {isRevealed && (
                        <tr>
                          <td colSpan={3} style={{ border: "1px solid #000", padding: "8px 16px", textAlign: "right", fontSize: "14px", background: "#f8fafc", color: "#334155", lineHeight: "1.8" }}>
                            💡 <b>الشرح:</b> {tf.explanation}
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثالث : أجب عما يأتي - العمليات العمودية والترتيب (٦ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الثالث : أجب عما يأتي :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٦</div>
            </div>
          </div>

          {/* Grid for Vertical Math Operations 1 & 2 */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "16px", direction: "rtl" }}>
            
            {/* Box 1: Vertical Decimal Addition */}
            <div
              onClick={() => toggleItem("q3_part_1")}
              style={{
                border: "1.5px solid #000000",
                borderRadius: "6px",
                padding: "16px 20px",
                background: "#ffffff",
                cursor: "pointer",
              }}
            >
              <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "12px", borderBottom: "1.5px solid #e2e8f0", paddingBottom: "6px" }}>
                ١) أوجد الناتج :
              </div>

              {/* High-Precision Vertical Math Layout: units under units, carry over, decimals aligned */}
              <div style={{ display: "flex", justifyContent: "center", margin: "16px 0" }}>
                <table style={{ borderCollapse: "collapse", direction: "ltr", fontSize: "20px", fontWeight: "bold", fontFamily: "Calibri, monospace" }}>
                  {/* Carry Row */}
                  {(showAllAnswers || revealedItems["q3_part_1"]) ? (
                    <tr>
                      <td style={{ width: 26, height: 26 }}></td>
                      <td style={{ width: 26, textAlign: "center" }}>
                        <span style={{ display: "inline-block", width: 20, height: 20, lineHeight: "18px", borderRadius: "50%", background: "#fee2e2", border: "1.5px solid #dc2626", color: "#b91c1c", fontSize: "12px", fontWeight: "bold" }}>
                          ١
                        </span>
                      </td>
                      <td style={{ width: 12 }}></td>
                      <td style={{ width: 26 }}></td>
                      <td style={{ width: 26 }}></td>
                    </tr>
                  ) : (
                    <tr>
                      <td style={{ width: 26, height: 26 }}></td>
                      <td style={{ width: 26 }}></td>
                      <td style={{ width: 12 }}></td>
                      <td style={{ width: 26 }}></td>
                      <td style={{ width: 26 }}></td>
                    </tr>
                  )}
                  {/* Number 1: 0.54 */}
                  <tr>
                    <td style={{ width: 26, textAlign: "center" }}></td>
                    <td style={{ width: 26, textAlign: "center" }}>٠</td>
                    <td style={{ width: 12, textAlign: "center" }}>,</td>
                    <td style={{ width: 26, textAlign: "center" }}>٥</td>
                    <td style={{ width: 26, textAlign: "center" }}>٤</td>
                  </tr>
                  {/* Number 2: + 7.8(0) */}
                  <tr>
                    <td style={{ width: 26, textAlign: "center" }}>+</td>
                    <td style={{ width: 26, textAlign: "center" }}>٧</td>
                    <td style={{ width: 12, textAlign: "center" }}>,</td>
                    <td style={{ width: 26, textAlign: "center" }}>٨</td>
                    <td style={{ width: 26, textAlign: "center", color: (showAllAnswers || revealedItems["q3_part_1"]) ? "#94a3b8" : "transparent" }}>٠</td>
                  </tr>
                  {/* Divider line */}
                  <tr>
                    <td colSpan={5} style={{ borderBottom: "2.5px solid #000000", paddingBottom: "2px" }}></td>
                  </tr>
                  {/* Sum Row */}
                  <tr>
                    <td style={{ width: 26, textAlign: "center" }}></td>
                    <td style={{ width: 26, textAlign: "center", paddingTop: "8px", color: (showAllAnswers || revealedItems["q3_part_1"]) ? "#15803d" : "#64748b" }}>
                      {(showAllAnswers || revealedItems["q3_part_1"]) ? "٨" : "."}
                    </td>
                    <td style={{ width: 12, textAlign: "center", paddingTop: "8px", color: (showAllAnswers || revealedItems["q3_part_1"]) ? "#15803d" : "#64748b" }}>
                      {(showAllAnswers || revealedItems["q3_part_1"]) ? "," : "."}
                    </td>
                    <td style={{ width: 26, textAlign: "center", paddingTop: "8px", color: (showAllAnswers || revealedItems["q3_part_1"]) ? "#15803d" : "#64748b" }}>
                      {(showAllAnswers || revealedItems["q3_part_1"]) ? "٣" : "."}
                    </td>
                    <td style={{ width: 26, textAlign: "center", paddingTop: "8px", color: (showAllAnswers || revealedItems["q3_part_1"]) ? "#15803d" : "#64748b" }}>
                      {(showAllAnswers || revealedItems["q3_part_1"]) ? "٤" : "."}
                    </td>
                  </tr>
                </table>
              </div>

              {(showAllAnswers || revealedItems["q3_part_1"]) ? (
                <div style={{ background: "#f0fdf4", border: "1.5px solid #86efac", borderRadius: "6px", padding: "10px 14px", color: "#166534", fontSize: "14px", lineHeight: "1.8" }}>
                  <div style={{ fontWeight: "bold", marginBottom: "4px" }}>💡 خطوات الجمع العمودي الدقيق:</div>
                  <div>• <b>أجزاء المئة:</b> ٤ + ٠ = <b>٤</b></div>
                  <div>• <b>الأعشار:</b> ٥ + ٨ = ١٣ (نكتب <b>٣</b> ونحتفظ بـ <b>١</b> فوق خانة الآحاد).</div>
                  <div>• <b>الفاصلة العشرية:</b> تنزل في موضعها المحاذي تماماً.</div>
                  <div>• <b>الآحاد:</b> ١ (الاحتفاظ) + ٠ + ٧ = <b>٨</b>.</div>
                  <div style={{ marginTop: "4px", fontWeight: "bold", fontSize: "15px", color: "#15803d" }}>الناتج النهائي = ٨,٣٤</div>
                </div>
              ) : (
                <div style={{ textAlign: "center", color: "#64748b", fontSize: "13px" }}>
                  الناتج: .......................................
                </div>
              )}
            </div>

            {/* Box 2: Vertical Multiplication Estimation */}
            <div
              onClick={() => toggleItem("q3_part_2")}
              style={{
                border: "1.5px solid #000000",
                borderRadius: "6px",
                padding: "16px 20px",
                background: "#ffffff",
                cursor: "pointer",
              }}
            >
              <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "12px", borderBottom: "1.5px solid #e2e8f0", paddingBottom: "6px" }}>
                ٢) قدر الناتج :
              </div>

              {/* Vertical Multiplication Layout */}
              <div style={{ display: "flex", justifyContent: "center", margin: "16px 0" }}>
                <table style={{ borderCollapse: "collapse", direction: "ltr", fontSize: "20px", fontWeight: "bold", fontFamily: "Calibri, monospace" }}>
                  <tr>
                    <td style={{ width: 26 }}></td>
                    <td style={{ width: 26, textAlign: "center" }}>٣</td>
                    <td style={{ width: 26, textAlign: "center" }}>٢</td>
                  </tr>
                  <tr>
                    <td style={{ width: 26, textAlign: "center" }}>×</td>
                    <td style={{ width: 26, textAlign: "center" }}>١</td>
                    <td style={{ width: 26, textAlign: "center" }}>٨</td>
                  </tr>
                  <tr>
                    <td colSpan={3} style={{ borderBottom: "2.5px solid #000000", paddingBottom: "2px" }}></td>
                  </tr>
                  <tr>
                    <td colSpan={3} style={{ textAlign: "center", paddingTop: "8px", color: (showAllAnswers || revealedItems["q3_part_2"]) ? "#15803d" : "#64748b" }}>
                      {(showAllAnswers || revealedItems["q3_part_2"]) ? "≈ ٦٠٠" : "................"}
                    </td>
                  </tr>
                </table>
              </div>

              {(showAllAnswers || revealedItems["q3_part_2"]) ? (
                <div style={{ background: "#f0fdf4", border: "1.5px solid #86efac", borderRadius: "6px", padding: "10px 14px", color: "#166534", fontSize: "14px", lineHeight: "1.8" }}>
                  <div style={{ fontWeight: "bold", marginBottom: "4px" }}>💡 خطوات التقدير العمودي:</div>
                  <div>• نقرب العدد ٣٢ لأقرب عشرة: <b>٣٠</b></div>
                  <div>• نقرب العدد ١٨ لأقرب عشرة: <b>٢٠</b></div>
                  <div>• ناتج الضرب التقديري: ٣٠ × ٢٠ = <b>٦٠٠</b>.</div>
                  <div style={{ fontSize: "12.5px", color: "#475569", marginTop: "4px" }}>
                    (ملاحظة إضافية: ناتج الضرب الفعلي الدقيق: ٣٢ × ١٨ = ٥٧٦ وهو قريب جداً من التقدير ٦٠٠).
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: "center", color: "#64748b", fontSize: "13px" }}>
                  التقدير: .......................................
                </div>
              )}
            </div>

          </div>

          {/* Part 3: Ordering Decimals Ascendingly */}
          <div
            onClick={() => toggleItem("q3_part_3")}
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "18px 22px",
              background: "#ffffff",
              cursor: "pointer",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "14px", borderBottom: "1.5px solid #e2e8f0", paddingBottom: "6px" }}>
              ٣) رتب تصاعديًا :
            </div>

            <div style={{ textAlign: "center", fontSize: "18px", fontWeight: "bold", marginBottom: "14px", letterSpacing: "3px" }}>
              ١,٣٥ &nbsp;،&nbsp; ٠,٩ &nbsp;،&nbsp; ١,٤٨ &nbsp;،&nbsp; ١,٨
            </div>

            {(showAllAnswers || revealedItems["q3_part_3"]) ? (
              <div style={{ background: "#f0fdf4", border: "1.5px solid #86efac", borderRadius: "6px", padding: "14px 18px", color: "#166534", fontSize: "15px", lineHeight: "1.8" }}>
                <div style={{ fontWeight: "bold", marginBottom: "6px", fontSize: "16px" }}>
                  ✔ الترتيب التصاعدي (من الأصغر إلى الأكبر):
                </div>
                <div style={{ display: "flex", justifyContent: "center", gap: "12px", alignItems: "center", fontSize: "18px", fontWeight: "bold", color: "#15803d", direction: "rtl", margin: "10px 0" }}>
                  <span style={{ padding: "4px 12px", background: "#dcfce7", borderRadius: "4px", border: "1px solid #86efac" }}>٠,٩</span>
                  <span>←</span>
                  <span style={{ padding: "4px 12px", background: "#dcfce7", borderRadius: "4px", border: "1px solid #86efac" }}>١,٣٥</span>
                  <span>←</span>
                  <span style={{ padding: "4px 12px", background: "#dcfce7", borderRadius: "4px", border: "1px solid #86efac" }}>١,٤٨</span>
                  <span>←</span>
                  <span style={{ padding: "4px 12px", background: "#dcfce7", borderRadius: "4px", border: "1px solid #86efac" }}>١,٨</span>
                </div>
                <div style={{ fontSize: "14px", color: "#166534", marginTop: "8px" }}>
                  <b>💡 توضيح خطوات المقارنة:</b>
                  <br />
                  ١) نساوي عدد المنازل العشرية بإضافة أصفار: ٠,٩٠ &nbsp;،&nbsp; ١,٣٥ &nbsp;،&nbsp; ١,٤٨ &nbsp;،&nbsp; ١,٨٠.
                  <br />
                  ٢) نقارن الأعداد:
                  <br />
                  • ٠,٩٠ هو الأصغر لأن الجزء الصحيح (٠) أصغر من (١).
                  <br />
                  • بمقارنة الأعداد ذات الجزء الصحيح (١): نجد الأعشار (٣ في ١,٣٥) أصغر من (٤ في ١,٤٨) وأصغر من (٨ في ١,٨٠).
                  <br />
                  ٣) إذن الترتيب التصاعدي هو: <b>٠,٩ &nbsp;،&nbsp; ١,٣٥ &nbsp;،&nbsp; ١,٤٨ &nbsp;،&nbsp; ١,٨</b>.
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", padding: "12px 0", fontSize: "16px", fontWeight: "bold", direction: "rtl" }}>
                <span>.............................</span>
                <span>،</span>
                <span>.............................</span>
                <span>،</span>
                <span>.............................</span>
                <span>،</span>
                <span>.............................</span>
              </div>
            )}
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
