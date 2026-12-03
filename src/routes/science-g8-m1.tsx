import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/science-g8-m1")({
  head: () => ({
    meta: [
      { title: "اختبار علوم ثاني متوسط الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة العلوم للصف الثاني المتوسط - الفترة الأولى - الفصل الدراسي الأول للعام الدراسي 1448 هـ" },
    ],
  }),
  component: ScienceG8M1Page,
});

/* =========================================================================
   1. HELPER COMPONENTS
   ========================================================================= */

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
   2. EXAM DATA (GRADE 8 SCIENCE - PERIOD 1)
   ========================================================================= */

// Question 1: True / False (4 items)
const sciG8TrueFalse = [
  {
    id: 1,
    statement: "المخاليط غير المتجانسة تكون المواد فيها غير موزعة بانتظام .",
    correctAnswer: true,
  },
  {
    id: 2,
    statement: "يوصف الماء بأنه مذيب عام وذلك لقدرته على إذابة العديد من المواد .",
    correctAnswer: true,
  },
  {
    id: 3,
    statement: "كمية المذاب في محلول تمثل التعادل ..",
    correctAnswer: false,
  },
  {
    id: 4,
    statement: "نوع جزيء الماء غير قطبي ..",
    correctAnswer: false,
  },
];

// Question 2: MCQs (5 items)
const sciG8MCQs = [
  {
    id: 1,
    questionText: "١/ ما الخطوة الأولى في الطريقة العلمية ؟",
    options: ["تحديد المشكلة", "جمع العينات", "الاستنتاجات", "حفظ المتغيرات"],
    correctAnswer: "تحديد المشكلة",
    correctIndex: 0,
  },
  {
    id: 2,
    questionText: "٢/ عند دراسة أثر كمية الماء على نمو النبات فإن كمية الماء تمثل :",
    options: ["المتغير المستقل", "المتغير التابع", "العامل الضابط", "العامل الثابت"],
    correctAnswer: "المتغير المستقل",
    correctIndex: 0,
  },
  {
    id: 3,
    questionText: "٣/ العلم الذي يدرس الأدوات وما خلفته حضارات الإنسان هو :",
    options: ["علم الفلك", "علم الآثار", "علم الفيزياء", "علم الأحياء"],
    correctAnswer: "علم الآثار",
    correctIndex: 1,
  },
  {
    id: 4,
    questionText: "٤/ أي مما يلي محلول ؟",
    options: ["الماء النقي", "الخل", "كعكة الزبيب", "النحاس"],
    correctAnswer: "الخل",
    correctIndex: 1,
  },
  {
    id: 5,
    questionText: "٥/ الغاز الذي يعد مذيباً للهواء الجوي ؟",
    options: ["الأكسجين", "بخار الماء", "ثاني أكسيد الكربون", "النيتروجين"],
    correctAnswer: "النيتروجين",
    correctIndex: 3,
  },
];

// Question 3: Matching Data (Part A)
const sciG8Matching = [
  {
    id: 1,
    columnA: "١ ) طريقة العلمية",
    columnB: "النتيجة المستخلصة من التجربة .",
    correctNumber: "٤",
  },
  {
    id: 2,
    columnA: "٢ ) الملاحظة",
    columnB: "الخطوة الأولى في الطريقة العلمية .",
    correctNumber: "٥",
  },
  {
    id: 3,
    columnA: "٣ ) الفرضية",
    columnB: "الحصول على المعلومات باستخدام الحواس .",
    correctNumber: "٢",
  },
  {
    id: 4,
    columnA: "٤ ) الاستنتاج",
    columnB: "الخطوات المنظمة التي تتبع في حل المشكلات .",
    correctNumber: "١",
  },
  {
    id: 5,
    columnA: "٥ ) تحديد المشكلة",
    columnB: "استعمال المعرفة العلمية للحصول على منتجات جديدة .",
    correctNumber: "-",
  },
  {
    id: 6,
    columnA: "—",
    columnB: "تخمين علمي عن كيفية ارتباط المتغيرات بعضها مع بعض .",
    correctNumber: "٣",
  },
];

// Question 3: Factors Affecting Solubility (Part B)
const sciG8Factors = [
  { id: 1, answer: "تحريك المحلول" },
  { id: 2, answer: "زيادة درجة الحرارة" },
  { id: 3, answer: "سحق وطحن المذاب (زيادة مساحة السطح)" },
];

// Question 4: Comparison Tables (Part A: Acid vs Base, Part B: Homogeneous vs Heterogeneous)
const sciG8AcidBaseComparison = [
  {
    aspect: "التوصيل الكهربائي",
    acid: "موصل للكهرباء",
    base: "موصل للكهرباء",
  },
  {
    aspect: "الأيونات المنطلقة في الماء",
    acid: "أيونات الهيدروجين الموجبة (H⁺)",
    base: "أيونات الهيدروكسيد السالبة (OH⁻)",
  },
];

const sciG8MixturesComparison = [
  {
    aspect: "التعريف",
    homogeneous: "تكون المواد مختلطة بشكل تام ومنتظم دون أن ترتبط بعضها ببعض",
    heterogeneous: "تكون المواد غير موزعة بانتظام ويسهل فصل مكوناتها",
  },
  {
    aspect: "مثال",
    homogeneous: "السكر المذاب في الماء (أو الشاي)",
    heterogeneous: "السلطة (أو المكسرات)",
  },
];

/* =========================================================================
   3. PDF GENERATION LOGIC (EXACT 2 BALANCED PAGES)
   ========================================================================= */

function generateScienceG8M1PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار.");
    return;
  }

  const titleSuffix = isAnswerKey ? "نموذج الإجابة" : "الأسئلة";

  const renderBadgeSVGHTML = (letter: string, highlight: boolean, size = 15) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" style="display: inline-block; vertical-align: middle; flex-shrink: 0; margin-left: 3px;">
      <circle cx="12" cy="12" r="10.5" fill="${highlight ? '#16a34a' : '#ffffff'}" stroke="${highlight ? '#16a34a' : '#000000'}" stroke-width="1.5" />
      <text x="12" y="12.8" text-anchor="middle" dominant-baseline="central" fill="${highlight ? '#ffffff' : '#000000'}" font-size="13" font-weight="bold" font-family="'Calibri', sans-serif">${letter}</text>
    </svg>
  `;

  const html = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>اختبار علوم ثاني متوسط - الفترة الأولى - ${titleSuffix}</title>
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
      margin-bottom: 8px;
      font-size: 12.5px;
    }
    .exam-header-table td {
      vertical-align: middle;
      padding: 2px 4px;
    }

    /* Section Header */
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 6px 0 4px 0;
      border-bottom: 1.5px solid #000000;
      padding-bottom: 2px;
    }
    .section-title {
      font-weight: bold;
      font-size: 13.5px;
      color: #000000;
      margin: 0;
    }
    .grade-badge {
      display: flex;
      border: 1px solid #000000;
      border-radius: 3px;
      overflow: hidden;
      font-size: 11.5px;
      font-weight: bold;
    }
    .grade-label {
      background: #f1f5f9;
      padding: 1px 6px;
      border-left: 1px solid #000000;
    }
    .grade-value {
      padding: 1px 6px;
    }

    /* MCQ Question Box */
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 4px;
      margin-bottom: 6px;
      page-break-inside: avoid;
      break-inside: avoid;
      overflow: hidden;
    }
    .mcq-question-bar {
      background: #f1f5f9;
      padding: 4px 8px;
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
      padding: 4px 6px;
      font-size: 12px;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      gap: 4px;
      text-align: center;
      direction: rtl;
    }

    /* Custom Tables */
    .custom-table {
      width: 100%;
      border-collapse: collapse;
      margin: 4px 0;
      font-size: 12.5px;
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

    /* Footer Bar */
    .footer-bar {
      margin-top: 4px;
      padding-top: 4px;
      border-top: 1px dashed #64748b;
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      color: #334155;
      font-weight: bold;
    }

    .prompt-box {
      border: 1px solid #000000;
      border-radius: 4px;
      background: #ffffff;
      margin-top: 4px;
      padding: 6px 10px;
    }
  </style>
</head>
<body>

  <!-- ========================================================================= -->
  <!-- PAGE 1: EXAM HEADER + QUESTION 1 (TRUE/FALSE) + QUESTION 2 (MCQ 1 TO 5)   -->
  <!-- ========================================================================= -->
  <div class="page-container">
    <div class="page-content">

      <!-- Official Exam Header Table -->
      <table style="width: 100%; border-collapse: collapse; border: 1.5px solid #000000; font-family: 'Calibri', sans-serif; text-align: center; margin-bottom: 8px;">
        <tbody>
          <tr>
            <td style="width: 25%; border: 1.5px solid #000000; padding: 4px; vertical-align: middle; line-height: 1.35; font-size: 12.5px; font-weight: bold; text-align: center;" rowspan="3">
              <div>المملكة العربية السعودية</div>
              <div>وزارة التعليم</div>
              <div>إدارة تعليم .........</div>
              <div>مدرسة ....................</div>
            </td>
            <td style="width: 50%; border: 1.5px solid #000000; padding: 4px; vertical-align: middle; text-align: center;" rowspan="3">
              <img src="/loog.png" alt="Vision 2030" style="display: block; margin: 0 auto 2px auto; max-width: 90px; height: auto;" />
              <div style="text-decoration: underline; font-weight: bold; font-size: 13.5px;">
                اختبار مادة العلوم: <span style="color: red;">الفترة الأولى</span> العام الدراسي 1448 هـ
              </div>
              ${isAnswerKey ? `
                <div style="display: inline-block; margin-top: 3px; padding: 1px 12px; border: 1px solid #16a34a; font-weight: bold; border-radius: 3px; background: #dcfce7; color: #15803d; font-size: 11.5px;">
                  [ نموذج الإجابة ]
                </div>
              ` : ""}
            </td>
            <td style="width: 25%; border: 1.5px solid #000000; padding: 4px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 12.5px;">
              المادة: علوم
            </td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 4px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 12.5px;">
              الصف: الثاني المتوسط
            </td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 4px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 12.5px;">
              الزمن: ......
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Question 1: True / False Header -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة فيما يلي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      <!-- Question 1 Table -->
      <table class="custom-table" style="margin-bottom: 8px;">
        <tr>
          <th style="width: 6%;">م</th>
          <th style="width: 82%;">العبارة</th>
          <th style="width: 12%;">العلامة</th>
        </tr>
        ${sciG8TrueFalse.map((tf) => `
          <tr>
            <td>${tf.id}</td>
            <td style="text-align: right; padding-right: 8px;">${tf.statement}</td>
            <td style="font-weight: bold; font-size: 14px; color: ${isAnswerKey ? (tf.correctAnswer ? "#15803d" : "#dc2626") : "#000000"};">
              ${isAnswerKey ? (tf.correctAnswer ? "✓" : "✗") : "( &nbsp;&nbsp; )"}
            </td>
          </tr>
        `).join("")}
      </table>

      <!-- Question 2 Header -->
      <div class="section-header">
        <h3 class="section-title">السؤال الثاني : اختر الإجابة الصحيحة فيما يلي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٥</span>
        </div>
      </div>

      <!-- MCQs 1 to 5 -->
      ${sciG8MCQs.map((q) => `
        <div class="mcq-box">
          <div class="mcq-question-bar">
            <span>${q.questionText}</span>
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
      `).join("")}

    </div>

    <!-- Page 1 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة العلوم - الصف الثاني المتوسط - الفصل الدراسي الأول</span>
      <span>الصفحة ( ١ ) من ( ٢ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: Q3 (MATCHING + FACTORS) + Q4 (ACID/BASE + MIXTURES)               -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- ================================================================= -->
      <!-- QUESTION 3: MATCHING (A) + FACTORS (B) (5.5 MARKS)                -->
      <!-- ================================================================= -->
      <div class="section-header">
        <h3 class="section-title">السؤال الثالث :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٥.٥</span>
        </div>
      </div>

      <!-- Part A: Matching -->
      <div style="font-weight: bold; font-size: 13px; margin: 2px 0 4px 0;">
        ( أ ) ضع رقم العبارة من العمود ( أ ) أمام ما يناسبها من العمود ( ب ) :
      </div>

      <table class="custom-table" style="margin-bottom: 6px;">
        <tr>
          <th style="width: 44%;">العمود ( أ )</th>
          <th style="width: 12%;">الرقم</th>
          <th style="width: 44%;">العمود ( ب )</th>
        </tr>
        ${sciG8Matching.map((item) => `
          <tr>
            <td style="text-align: right; padding-right: 8px; font-weight: bold;">${item.columnA}</td>
            <td style="font-weight: bold; font-size: 13px; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; white-space: nowrap; direction: ltr; text-align: center;">
              ${isAnswerKey ? (item.correctNumber !== "-" ? `( ${item.correctNumber} )` : "( — )") : "( &nbsp;&nbsp;&nbsp; )"}
            </td>
            <td style="text-align: right; padding-right: 8px;">${item.columnB}</td>
          </tr>
        `).join("")}
      </table>

      <!-- Part B: Factors -->
      <div class="prompt-box" style="margin-bottom: 8px; padding: 6px 12px;">
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 4px;">
          ( ب ) عدد العوامل المؤثرة في سرعة الذوبان :
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 12.5px; padding: 2px 4px;">
          ${sciG8Factors.map((f) => `
            <div>
              <b>${f.id} -</b> <span style="color: ${isAnswerKey ? "#15803d" : "#000000"}; font-weight: ${isAnswerKey ? "bold" : "normal"};">${isAnswerKey ? f.answer : "..................................."}</span>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- ================================================================= -->
      <!-- QUESTION 4: COMPARISON TABLES (5.5 MARKS)                         -->
      <!-- ================================================================= -->
      <div class="section-header">
        <h3 class="section-title">السؤال الرابع : قارن بين كل مما يلي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٥.٥</span>
        </div>
      </div>

      <!-- Part A: Acid vs Base -->
      <div style="font-weight: bold; font-size: 13px; margin: 3px 0;">
        ( أ ) أكمل جدول المقارنة التالي : ( الحمض والقاعدة ) :
      </div>

      <table class="custom-table" style="margin-bottom: 8px;">
        <tr>
          <th style="width: 30%;">وجه المقارنة</th>
          <th style="width: 35%;">الحمض</th>
          <th style="width: 35%;">القاعدة</th>
        </tr>
        ${sciG8AcidBaseComparison.map((row) => `
          <tr>
            <td style="font-weight: bold; background: #f8fafc;">${row.aspect}</td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#f0fdf4" : "transparent"};">
              ${isAnswerKey ? row.acid : "..................................."}
            </td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#f0fdf4" : "transparent"};">
              ${isAnswerKey ? row.base : "..................................."}
            </td>
          </tr>
        `).join("")}
      </table>

      <!-- Part B: Mixtures -->
      <div style="font-weight: bold; font-size: 13px; margin: 3px 0;">
        ( ب ) المخلوط المتجانس وغير المتجانس :
      </div>

      <table class="custom-table" style="margin-bottom: 6px;">
        <tr>
          <th style="width: 25%;">وجه المقارنة</th>
          <th style="width: 38%;">المخلوط المتجانس</th>
          <th style="width: 37%;">المخلوط غير المتجانس</th>
        </tr>
        ${sciG8MixturesComparison.map((row) => `
          <tr>
            <td style="font-weight: bold; background: #f8fafc;">${row.aspect}</td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#f0fdf4" : "transparent"};">
              ${isAnswerKey ? row.homogeneous : "......................................................"}
            </td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#f0fdf4" : "transparent"};">
              ${isAnswerKey ? row.heterogeneous : "......................................................"}
            </td>
          </tr>
        `).join("")}
      </table>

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

function ScienceG8M1Page() {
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
        onClick={() => generateScienceG8M1PDF(true)}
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
        onClick={() => generateScienceG8M1PDF(false)}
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
          pageId="science-g8-m1"
          subject="علوم"
          grade="الثاني المتوسط"
          time="......"
          defaultTitle="اختبار مادة العلوم: الفترة الأولى العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الأولى"
        />

        {/* Separator Line */}
        <div style={{ borderBottom: "2px solid #000000", margin: "20px 0" }} />

        {/* =================================================================
            السؤال الأول : ضع علامة ( ✓ ) أو ( ✗ ) (٤ درجات)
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
              السؤال الأول : ضع علامة ( ✓ ) أمام العبارات الصحيحة وعلامة ( ✗ ) أمام العبارات الخاطئة :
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
                {sciG8TrueFalse.map((tf) => {
                  const isRevealed = showAllAnswers || revealedItems[`tf_${tf.id}`];
                  return (
                    <tr
                      key={tf.id}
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
                          <span style={{ color: "#94a3b8", direction: "ltr", display: "inline-block" }}>( &nbsp;&nbsp; )</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثاني : اختر الإجابة الصحيحة (٥ درجات)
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
              السؤال الثاني : اختر الإجابة الصحيحة فيما يلي :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٥</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
            {sciG8MCQs.map((q) => {
              const isRevealed = showAllAnswers || revealedItems[`mcq_${q.id}`];

              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`mcq_${q.id}`)}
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
                            padding: "8px 10px",
                            textAlign: "center",
                            borderRight: optIdx !== 0 ? "1px solid #cbd5e1" : "none",
                            backgroundColor: isHighlighted ? "#dcfce7" : "transparent",
                            color: isHighlighted ? "#15803d" : "#000000",
                            fontWeight: isHighlighted ? "bold" : "normal",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            direction: "rtl",
                            gap: "6px",
                            transition: "background-color 0.15s ease",
                          }}
                        >
                          <McqBadgeSVG
                            letter={["أ", "ب", "جـ", "د"][optIdx]}
                            isHighlighted={isHighlighted}
                            size={20}
                          />
                          <span style={{ verticalAlign: "baseline" }}>{opt}</span>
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
            السؤال الثالث : المزاوجة + العوامل المؤثرة في الذوبان (٥.٥ درجات)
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
              السؤال الثالث :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٥.٥</div>
            </div>
          </div>

          {/* Part A: Matching Table */}
          <div style={{ marginBottom: "16px" }}>
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "8px" }}>
              ( أ ) ضع رقم العبارة من العمود ( أ ) أمام ما يناسبها من العمود ( ب ) :
            </div>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  backgroundColor: "#ffffff",
                  border: "1.5px solid #000000",
                  textAlign: "center",
                }}
              >
                <thead>
                  <tr style={{ backgroundColor: "#f1f5f9" }}>
                    <th style={{ border: "1px solid #000", padding: "8px 12px", width: "42%", textAlign: "right" }}>العمود ( أ )</th>
                    <th style={{ border: "1px solid #000", padding: "8px", width: "12%" }}>الرقم</th>
                    <th style={{ border: "1px solid #000", padding: "8px 12px", width: "46%", textAlign: "right" }}>العمود ( ب )</th>
                  </tr>
                </thead>
                <tbody>
                  {sciG8Matching.map((item) => {
                    const isRevealed = showAllAnswers || revealedItems[`match_${item.id}`];

                    return (
                      <tr
                        key={item.id}
                        onClick={() => toggleItem(`match_${item.id}`)}
                        style={{ cursor: "pointer", transition: "background-color 0.15s ease" }}
                      >
                        <td style={{ border: "1px solid #000", padding: "8px 12px", textAlign: "right", fontWeight: "bold" }}>
                          {item.columnA}
                        </td>
                        <td
                          style={{
                            border: "1px solid #000",
                            padding: "8px",
                            textAlign: "center",
                            verticalAlign: "middle",
                            backgroundColor: isRevealed ? "#f0fdf4" : "transparent",
                            whiteSpace: "nowrap",
                          }}
                        >
                          <div
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              minWidth: "48px",
                              height: "32px",
                              borderRadius: "6px",
                              border: isRevealed ? "1.5px solid #16a34a" : "1.5px dashed #cbd5e1",
                              backgroundColor: isRevealed ? "#dcfce7" : "#f8fafc",
                              color: isRevealed ? "#15803d" : "#94a3b8",
                              fontWeight: "bold",
                              fontSize: "17px",
                              direction: "ltr",
                              unicodeBidi: "isolate",
                              whiteSpace: "nowrap",
                              margin: "0 auto",
                              transition: "all 0.15s ease",
                            }}
                          >
                            {isRevealed ? (item.correctNumber !== "-" ? `( ${item.correctNumber} )` : "( — )") : "(   )"}
                          </div>
                        </td>
                        <td style={{ border: "1px solid #000", padding: "8px 12px", textAlign: "right" }}>
                          {item.columnB}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Part B: Factors Affecting Solubility */}
          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "16px 20px",
              background: "#ffffff",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "12px", borderBottom: "1.5px solid #e2e8f0", paddingBottom: "6px" }}>
              ( ب ) عدد العوامل المؤثرة في سرعة الذوبان :
            </div>
            <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", flexWrap: "wrap", gap: "12px", fontSize: "16px" }}>
              {sciG8Factors.map((f) => {
                const isRevealed = showAllAnswers || revealedItems[`factor_${f.id}`];

                return (
                  <div
                    key={f.id}
                    onClick={() => toggleItem(`factor_${f.id}`)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      cursor: "pointer",
                      padding: "8px 16px",
                      borderRadius: "6px",
                      border: isRevealed ? "1.5px solid #16a34a" : "1.5px dashed #cbd5e1",
                      backgroundColor: isRevealed ? "#f0fdf4" : "#f8fafc",
                      transition: "all 0.15s ease",
                    }}
                    onMouseEnter={(e) => {
                      if (!isRevealed) e.currentTarget.style.borderColor = "#94a3b8";
                    }}
                    onMouseLeave={(e) => {
                      if (!isRevealed) e.currentTarget.style.borderColor = "#cbd5e1";
                    }}
                  >
                    <span style={{ fontWeight: "bold" }}>{f.id} -</span>
                    <span style={{ fontWeight: "bold", color: isRevealed ? "#15803d" : "#64748b" }}>
                      {isRevealed ? (
                        <span
                          style={{
                            background: "#dcfce7",
                            color: "#15803d",
                            padding: "3px 12px",
                            borderRadius: "4px",
                            border: "1px solid #86efac",
                          }}
                        >
                          {f.answer}
                        </span>
                      ) : (
                        <span style={{ color: "#94a3b8" }}>...................................</span>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الرابع : جداول المقارنة (٥.٥ درجات)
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
              السؤال الرابع : قارن بين كل مما يلي :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٥.٥</div>
            </div>
          </div>

          {/* Part A: Acid vs Base */}
          <div style={{ marginBottom: "18px" }}>
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "8px" }}>
              ( أ ) أكمل جدول المقارنة التالي : ( الحمض والقاعدة ) :
            </div>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  backgroundColor: "#ffffff",
                  border: "1.5px solid #000000",
                  textAlign: "center",
                }}
              >
                <thead>
                  <tr style={{ backgroundColor: "#f1f5f9" }}>
                    <th style={{ border: "1px solid #000", padding: "8px 12px", width: "30%" }}>وجه المقارنة</th>
                    <th style={{ border: "1px solid #000", padding: "8px 12px", width: "35%" }}>الحمض</th>
                    <th style={{ border: "1px solid #000", padding: "8px 12px", width: "35%" }}>القاعدة</th>
                  </tr>
                </thead>
                <tbody>
                  {sciG8AcidBaseComparison.map((row, idx) => {
                    const isRevealed = showAllAnswers || revealedItems[`acid_base_${idx}`];

                    return (
                      <tr
                        key={idx}
                        onClick={() => toggleItem(`acid_base_${idx}`)}
                        style={{
                          cursor: "pointer",
                          backgroundColor: isRevealed ? "#f0fdf4" : "transparent",
                          transition: "background-color 0.15s ease",
                        }}
                      >
                        <td style={{ border: "1px solid #000", padding: "10px 12px", fontWeight: "bold", background: "#f8fafc" }}>
                          {row.aspect}
                        </td>
                        <td
                          style={{
                            border: "1px solid #000",
                            padding: "10px 12px",
                            fontWeight: "bold",
                            color: isRevealed ? "#15803d" : "#64748b",
                          }}
                        >
                          {isRevealed ? (
                            <span style={{ background: "#dcfce7", padding: "4px 14px", borderRadius: "4px", border: "1px solid #86efac", color: "#15803d" }}>
                              {row.acid}
                            </span>
                          ) : (
                            <span style={{ color: "#94a3b8" }}>...................................</span>
                          )}
                        </td>
                        <td
                          style={{
                            border: "1px solid #000",
                            padding: "10px 12px",
                            fontWeight: "bold",
                            color: isRevealed ? "#15803d" : "#64748b",
                          }}
                        >
                          {isRevealed ? (
                            <span style={{ background: "#dcfce7", padding: "4px 14px", borderRadius: "4px", border: "1px solid #86efac", color: "#15803d" }}>
                              {row.base}
                            </span>
                          ) : (
                            <span style={{ color: "#94a3b8" }}>...................................</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Part B: Mixtures */}
          <div>
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "8px" }}>
              ( ب ) المخلوط المتجانس وغير المتجانس :
            </div>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  backgroundColor: "#ffffff",
                  border: "1.5px solid #000000",
                  textAlign: "center",
                }}
              >
                <thead>
                  <tr style={{ backgroundColor: "#f1f5f9" }}>
                    <th style={{ border: "1px solid #000", padding: "8px 12px", width: "24%" }}>وجه المقارنة</th>
                    <th style={{ border: "1px solid #000", padding: "8px 12px", width: "38%" }}>المخلوط المتجانس</th>
                    <th style={{ border: "1px solid #000", padding: "8px 12px", width: "38%" }}>المخلوط غير المتجانس</th>
                  </tr>
                </thead>
                <tbody>
                  {sciG8MixturesComparison.map((row, idx) => {
                    const isRevealed = showAllAnswers || revealedItems[`mix_${idx}`];

                    return (
                      <tr
                        key={idx}
                        onClick={() => toggleItem(`mix_${idx}`)}
                        style={{
                          cursor: "pointer",
                          backgroundColor: isRevealed ? "#f0fdf4" : "transparent",
                          transition: "background-color 0.15s ease",
                        }}
                      >
                        <td style={{ border: "1px solid #000", padding: "10px 12px", fontWeight: "bold", background: "#f8fafc" }}>
                          {row.aspect}
                        </td>
                        <td
                          style={{
                            border: "1px solid #000",
                            padding: "10px 12px",
                            fontWeight: "bold",
                            color: isRevealed ? "#15803d" : "#64748b",
                          }}
                        >
                          {isRevealed ? (
                            <span style={{ background: "#dcfce7", padding: "4px 12px", borderRadius: "4px", border: "1px solid #86efac", color: "#15803d" }}>
                              {row.homogeneous}
                            </span>
                          ) : (
                            <span style={{ color: "#94a3b8" }}>......................................................</span>
                          )}
                        </td>
                        <td
                          style={{
                            border: "1px solid #000",
                            padding: "10px 12px",
                            fontWeight: "bold",
                            color: isRevealed ? "#15803d" : "#64748b",
                          }}
                        >
                          {isRevealed ? (
                            <span style={{ background: "#dcfce7", padding: "4px 12px", borderRadius: "4px", border: "1px solid #86efac", color: "#15803d" }}>
                              {row.heterogeneous}
                            </span>
                          ) : (
                            <span style={{ color: "#94a3b8" }}>......................................................</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        {/* Footer Note */}
        <div
          style={{
            marginTop: "32px",
            paddingTop: "14px",
            borderTop: "1px dashed #cbd5e1",
            textAlign: "center",
            fontSize: "15px",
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
