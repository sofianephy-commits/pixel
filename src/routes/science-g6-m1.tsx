import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/science-g6-m1")({
  head: () => ({
    meta: [
      { title: "اختبار علوم سادس ابتدائي الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة العلوم للصف السادس الابتدائي - الفترة الأولى - الفصل الدراسي الأول للعام الدراسي 1448 هـ" },
    ],
  }),
  component: ScienceG6M1Page,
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
   2. EXAM DATA (GRADE 6 SCIENCE - PERIOD 1)
   ========================================================================= */

// Question 1: Matching Terms with Definitions (4 marks)
const sciG6Matching = [
  {
    id: 1,
    definitionNumber: "١",
    definition: "انتقال الصفات من الآباء إلى الأبناء .",
    term: "الجين",
    correctNumber: "٢",
  },
  {
    id: 2,
    definitionNumber: "٢",
    definition: "جزء من المادة الوراثية يتحكم في صفة محددة .",
    term: "الخاصية الأسموزية",
    correctNumber: "٤",
  },
  {
    id: 3,
    definitionNumber: "٣",
    definition: "عملية يحيط فيها غشاء الخلية بجسم كبير ويدخله إلى داخلها .",
    term: "الوراثة",
    correctNumber: "١",
  },
  {
    id: 4,
    definitionNumber: "٤",
    definition: "انتقال الماء عبر الغشاء من منطقة تركيز الماء المرتفع إلى المنخفض .",
    term: "البلعمة",
    correctNumber: "٣",
  },
];

// Question 2: Plant Cell vs Animal Cell Comparison (4 marks)
const sciG6CellComparison = [
  {
    aspect: "الجدار الخلوي",
    plantCell: "يوجد",
    animalCell: "لا يوجد",
  },
  {
    aspect: "البلاستيدات الخضراء",
    plantCell: "يوجد",
    animalCell: "لا يوجد",
  },
  {
    aspect: "الفجوات",
    plantCell: "فجوة كبيرة واحدة",
    animalCell: "فجوات صغيرة متعددة",
  },
  {
    aspect: "الشكل العام",
    plantCell: "منتظم (مستطيل)",
    animalCell: "غير منتظم (دائري)",
  },
];

// Question 3: Mitosis vs Meiosis Comparison (2 marks)
const sciG6DivisionComparison = [
  {
    aspect: "الخلايا الناتجة",
    mitosis: "خليتان متماثلتان (٢ خلايا متماثلة)",
    meiosis: "٤ خلايا غير متماثلة",
  },
  {
    aspect: "الأهمية",
    mitosis: "النمو وتعويض الخلايا التالفة",
    meiosis: "إنتاج الأمشاج (التكاثر)",
  },
];

// Question 4: MCQs (5 items - 5 marks)
const sciG6MCQs = [
  {
    id: 1,
    questionText: "١. فحصت طالبة خلية فوجدت فيها جدارًا خلويًا وبلاستيدات خضراء. ما نوع هذه الخلية ؟",
    options: ["عصبية", "نباتية", "عضلية", "جلدية"],
    correctAnswer: "نباتية",
    correctIndex: 1,
  },
  {
    id: 2,
    questionText: "٢. العالم الذي شاهد الخلية لأول مرة عند فحص شريحة الفلين هو العالم :",
    options: ["مندل", "شلايدن", "روبرت هوك", "شفان"],
    correctAnswer: "روبرت هوك",
    correctIndex: 2,
  },
  {
    id: 3,
    questionText: "٣. نقلت خلية مادة من منطقة منخفضة التركيز إلى منطقة مرتفعة التركيز مستخدمةً الطاقة. ما نوع النقل ؟",
    options: ["الانتشار", "الخاصية الأسموزية", "النقل السلبي", "النقل النشط"],
    correctAnswer: "النقل النشط",
    correctIndex: 3,
  },
  {
    id: 4,
    questionText: "٤. التأم جرح في الجلد نتيجة إنتاج خلايا جديدة مماثلة للخلايا الأصلية. ما العملية التي حدثت ؟",
    options: ["الانقسام المنصف", "الإخصاب", "الانقسام المتساوي", "النقل النشط"],
    correctAnswer: "الانقسام المتساوي",
    correctIndex: 2,
  },
  {
    id: 5,
    questionText: "٥. تحتوي الخلية الجسمية في أحد الحيوانات على ٣٢ كروموسومًا. كم كروموسومًا يوجد في خليته الجنسية ؟",
    options: ["٨", "١٦", "٣٢", "٦٤"],
    correctAnswer: "١٦",
    correctIndex: 1,
  },
];

// Question 5: True / False (3 items - 3 marks)
const sciG6TrueFalse = [
  {
    id: 1,
    statement: "الجين جزء من المادة الوراثية يتحكم في صفة محددة .",
    correctAnswer: true,
  },
  {
    id: 2,
    statement: "ينتج عن الانقسام المنصف أربع خلايا تحمل نصف عدد الكروموسومات .",
    correctAnswer: true,
  },
  {
    id: 3,
    statement: "ركوب الدراجة صفة موروثة تنتقل من الآباء إلى الأبناء .",
    correctAnswer: false,
  },
];

// Question 6: Fill-in-the-blank with scientific term (2 items - 2 marks)
const sciG6FillBlank = [
  {
    id: 1,
    statementBefore: "العملية التي تحرر الطاقة من الغذاء داخل الخلية تسمى :",
    answer: "التنفس الخلوي",
  },
  {
    id: 2,
    statementBefore: "اتحاد المشيج المذكر بالمشيج المؤنث يسمى :",
    answer: "الإخصاب",
  },
];

/* =========================================================================
   3. PDF GENERATION LOGIC (EXACT 2 BALANCED PAGES)
   ========================================================================= */

function generateScienceG6M1PDF(isAnswerKey: boolean) {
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
  <title>اختبار علوم سادس ابتدائي - الفترة الأولى - ${titleSuffix}</title>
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
      margin-bottom: 6px;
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
      margin: 5px 0 3px 0;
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
      margin-bottom: 5px;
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
      padding: 3px 6px;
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
      margin: 3px 0;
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
  <!-- PAGE 1: EXAM HEADER + QUESTION 1 (MATCHING) + Q2 (CELLS) + Q3 (DIVISIONS) -->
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
              الصف: السادس الابتدائي
            </td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 4px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 12.5px;">
              الزمن: ......
            </td>
          </tr>
        </tbody>
      </table>

      <!-- ================================================================= -->
      <!-- QUESTION 1: MATCHING (4 MARKS)                                    -->
      <!-- ================================================================= -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : صِل المصطلح بالتعريف المناسب :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      <table class="custom-table" style="margin-bottom: 6px;">
        <tr>
          <th style="width: 58%;">التعريف</th>
          <th style="width: 14%;">الرقم</th>
          <th style="width: 28%;">المصطلح</th>
        </tr>
        ${sciG6Matching.map((item) => `
          <tr>
            <td style="text-align: right; padding-right: 8px;">${item.definitionNumber}. ${item.definition}</td>
            <td style="font-weight: bold; font-size: 13px; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; white-space: nowrap; direction: ltr; text-align: center;">
              ${isAnswerKey ? `( ${item.correctNumber} )` : "( &nbsp;&nbsp;&nbsp; )"}
            </td>
            <td style="text-align: right; padding-right: 8px; font-weight: bold;">${item.term}</td>
          </tr>
        `).join("")}
      </table>

      <!-- ================================================================= -->
      <!-- QUESTION 2: PLANT VS ANIMAL CELL COMPARISON (4 MARKS)             -->
      <!-- ================================================================= -->
      <div class="section-header">
        <h3 class="section-title">السؤال الثاني : قارن بين الخلية النباتية والخلية الحيوانية :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      <table class="custom-table" style="margin-bottom: 6px;">
        <tr>
          <th style="width: 30%;">وجه المقارنة</th>
          <th style="width: 35%;">الخلية النباتية</th>
          <th style="width: 35%;">الخلية الحيوانية</th>
        </tr>
        ${sciG6CellComparison.map((row) => `
          <tr>
            <td style="font-weight: bold; background: #f8fafc;">${row.aspect}</td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#f0fdf4" : "transparent"};">
              ${isAnswerKey ? row.plantCell : "..................................."}
            </td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#f0fdf4" : "transparent"};">
              ${isAnswerKey ? row.animalCell : "..................................."}
            </td>
          </tr>
        `).join("")}
      </table>

      <!-- ================================================================= -->
      <!-- QUESTION 3: MITOSIS VS MEIOSIS COMPARISON (2 MARKS)               -->
      <!-- ================================================================= -->
      <div class="section-header">
        <h3 class="section-title">السؤال الثالث : قارن بين الانقسام المتساوي والانقسام المنصف :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <table class="custom-table" style="margin-bottom: 4px;">
        <tr>
          <th style="width: 26%;">وجه المقارنة</th>
          <th style="width: 37%;">الانقسام المتساوي</th>
          <th style="width: 37%;">الانقسام المنصف</th>
        </tr>
        ${sciG6DivisionComparison.map((row) => `
          <tr>
            <td style="font-weight: bold; background: #f8fafc;">${row.aspect}</td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#f0fdf4" : "transparent"};">
              ${isAnswerKey ? row.mitosis : "..................................."}
            </td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#f0fdf4" : "transparent"};">
              ${isAnswerKey ? row.meiosis : "..................................."}
            </td>
          </tr>
        `).join("")}
      </table>

    </div>

    <!-- Page 1 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة العلوم - الصف السادس الابتدائي - الفصل الدراسي الأول</span>
      <span>الصفحة ( ١ ) من ( ٢ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: Q4 (MCQs) + Q5 (TRUE/FALSE) + Q6 (FILL IN THE BLANK)              -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- ================================================================= -->
      <!-- QUESTION 4: MCQs (5 MARKS)                                        -->
      <!-- ================================================================= -->
      <div class="section-header">
        <h3 class="section-title">السؤال الرابع : اختر الإجابة الصحيحة فيما يلي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٥</span>
        </div>
      </div>

      ${sciG6MCQs.map((q) => `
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

      <!-- ================================================================= -->
      <!-- QUESTION 5: TRUE / FALSE (3 MARKS)                                -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 4px;">
        <h3 class="section-title">السؤال الخامس : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      <table class="custom-table" style="margin-bottom: 6px;">
        <tr>
          <th style="width: 6%;">م</th>
          <th style="width: 80%;">العبارة</th>
          <th style="width: 14%;">العلامة</th>
        </tr>
        ${sciG6TrueFalse.map((tf) => `
          <tr>
            <td>${tf.id}</td>
            <td style="text-align: right; padding-right: 8px;">${tf.statement}</td>
            <td style="font-weight: bold; font-size: 13.5px; color: ${isAnswerKey ? (tf.correctAnswer ? "#15803d" : "#dc2626") : "#000000"};">
              ${isAnswerKey ? (tf.correctAnswer ? "( ✓ )" : "( ✗ )") : "( &nbsp;&nbsp;&nbsp;&nbsp; )"}
            </td>
          </tr>
        `).join("")}
      </table>

      <!-- ================================================================= -->
      <!-- QUESTION 6: FILL IN THE BLANK (2 MARKS)                           -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 4px;">
        <h3 class="section-title">السؤال السادس : أكمل الفراغ بالمصطلح المناسب :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <div class="prompt-box" style="padding: 6px 12px; margin-bottom: 4px;">
        ${sciG6FillBlank.map((item) => `
          <div style="margin: 4px 0; font-size: 13px; display: flex; align-items: center; justify-content: space-between;">
            <span>${item.id}. ${item.statementBefore}</span>
            <span style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; border-bottom: 1.5px ${isAnswerKey ? "solid #16a34a" : "dashed #94a3b8"}; min-width: 140px; text-align: center; display: inline-block;">
              ${isAnswerKey ? item.answer : "&nbsp;"}
            </span>
          </div>
        `).join("")}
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

function ScienceG6M1Page() {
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
        onClick={() => generateScienceG6M1PDF(true)}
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
        onClick={() => generateScienceG6M1PDF(false)}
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
          pageId="science-g6-m1"
          subject="علوم"
          grade="السادس الابتدائي"
          time="......"
          defaultTitle="اختبار مادة العلوم: الفترة الأولى العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الأولى"
        />

        {/* Separator Line */}
        <div style={{ borderBottom: "2px solid #000000", margin: "20px 0" }} />

        {/* =================================================================
            السؤال الأول : صِل المصطلح بالتعريف المناسب (٤ درجات)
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
              السؤال الأول : صِل المصطلح بالتعريف المناسب :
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
                backgroundColor: "#ffffff",
                border: "1.5px solid #000000",
                textAlign: "center",
              }}
            >
              <thead>
                <tr style={{ backgroundColor: "#f1f5f9" }}>
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "54%", textAlign: "right" }}>التعريف</th>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "14%" }}>الرقم</th>
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "32%", textAlign: "right" }}>المصطلح</th>
                </tr>
              </thead>
              <tbody>
                {sciG6Matching.map((item) => {
                  const isRevealed = showAllAnswers || revealedItems[`match_${item.id}`];

                  return (
                    <tr
                      key={item.id}
                      onClick={() => toggleItem(`match_${item.id}`)}
                      style={{ cursor: "pointer", transition: "background-color 0.15s ease" }}
                    >
                      <td style={{ border: "1px solid #000", padding: "8px 12px", textAlign: "right" }}>
                        <span style={{ fontWeight: "bold", marginLeft: "6px" }}>{item.definitionNumber}.</span>
                        {item.definition}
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
                          {isRevealed ? `( ${item.correctNumber} )` : "(   )"}
                        </div>
                      </td>
                      <td style={{ border: "1px solid #000", padding: "8px 12px", textAlign: "right", fontWeight: "bold" }}>
                        {item.term}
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
            السؤال الثاني : مقارنة الخلية النباتية والحيوانية (٤ درجات)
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
              السؤال الثاني : قارن بين الخلية النباتية والخلية الحيوانية :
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
                backgroundColor: "#ffffff",
                border: "1.5px solid #000000",
                textAlign: "center",
              }}
            >
              <thead>
                <tr style={{ backgroundColor: "#f1f5f9" }}>
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "30%" }}>وجه المقارنة</th>
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "35%" }}>الخلية النباتية</th>
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "35%" }}>الخلية الحيوانية</th>
                </tr>
              </thead>
              <tbody>
                {sciG6CellComparison.map((row, idx) => {
                  const isRevealed = showAllAnswers || revealedItems[`cell_${idx}`];

                  return (
                    <tr
                      key={idx}
                      onClick={() => toggleItem(`cell_${idx}`)}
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
                            {row.plantCell}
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
                            {row.animalCell}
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

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثالث : مقارنة الانقسام المتساوي والمنصف (درجتان)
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
              السؤال الثالث : قارن بين الانقسام المتساوي والانقسام المنصف :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٢</div>
            </div>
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
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "26%" }}>وجه المقارنة</th>
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "37%" }}>الانقسام المتساوي</th>
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "37%" }}>الانقسام المنصف</th>
                </tr>
              </thead>
              <tbody>
                {sciG6DivisionComparison.map((row, idx) => {
                  const isRevealed = showAllAnswers || revealedItems[`div_${idx}`];

                  return (
                    <tr
                      key={idx}
                      onClick={() => toggleItem(`div_${idx}`)}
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
                            {row.mitosis}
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
                            {row.meiosis}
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

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الرابع : اختر الإجابة الصحيحة (٥ درجات)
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
              السؤال الرابع : اختر الإجابة الصحيحة :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٥</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
            {sciG6MCQs.map((q) => {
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
            السؤال الخامس : ضع علامة (صح) أو (خطأ) (٣ درجات)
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
              السؤال الخامس : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٣</div>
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
                  <th style={{ border: "1px solid #000", padding: "8px", width: "100px" }}>العلامة</th>
                </tr>
              </thead>
              <tbody>
                {sciG6TrueFalse.map((tf) => {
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
                      <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold", fontSize: "16px" }}>
                        {isRevealed ? (
                          <span style={{ color: tf.correctAnswer ? "#16a34a" : "#dc2626" }}>
                            {tf.correctAnswer ? "( ✓ )" : "( ✗ )"}
                          </span>
                        ) : (
                          <span style={{ color: "#94a3b8", direction: "ltr", display: "inline-block" }}>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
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
            السؤال السادس : أكمل الفراغ بالمصطلح المناسب (درجتان)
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
              السؤال السادس : أكمل الفراغ بالمصطلح المناسب :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٢</div>
            </div>
          </div>

          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "16px 20px",
              background: "#ffffff",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", fontSize: "16px" }}>
              {sciG6FillBlank.map((item) => {
                const isRevealed = showAllAnswers || revealedItems[`blank_${item.id}`];

                return (
                  <div
                    key={item.id}
                    onClick={() => toggleItem(`blank_${item.id}`)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: "10px",
                      padding: "10px 14px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      backgroundColor: isRevealed ? "#f0fdf4" : "transparent",
                      border: isRevealed ? "1px solid #86efac" : "1px solid #f1f5f9",
                      transition: "all 0.15s ease",
                    }}
                    onMouseEnter={(e) => {
                      if (!isRevealed) e.currentTarget.style.backgroundColor = "#f8fafc";
                    }}
                    onMouseLeave={(e) => {
                      if (!isRevealed) e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    <span>
                      <b style={{ marginLeft: "6px" }}>{item.id}.</b>
                      {item.statementBefore}
                    </span>
                    <span style={{ fontWeight: "bold", color: isRevealed ? "#15803d" : "#64748b" }}>
                      {isRevealed ? (
                        <span
                          style={{
                            background: "#dcfce7",
                            color: "#15803d",
                            padding: "4px 16px",
                            borderRadius: "4px",
                            border: "1.5px solid #16a34a",
                            fontWeight: "bold",
                            display: "inline-block",
                          }}
                        >
                          {item.answer}
                        </span>
                      ) : (
                        <span style={{ color: "#94a3b8", letterSpacing: "2px" }}>...................................</span>
                      )}
                    </span>
                  </div>
                );
              })}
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
