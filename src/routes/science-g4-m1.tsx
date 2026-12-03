import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/science-g4-m1")({
  head: () => ({
    meta: [
      { title: "اختبار علوم رابع ابتدائي الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة العلوم للصف الرابع الابتدائي - الفترة الأولى - الفصل الدراسي الأول للعام الدراسي 1448 هـ" },
    ],
  }),
  component: ScienceG4M1Page,
});

/* =========================================================================
   1. HELPER COMPONENTS
   ========================================================================= */

// High-precision SVG MCQ Badge
const McqBadgeSVG = ({ letter, isHighlighted = false, size = 20 }: { letter: string; isHighlighted?: boolean; size?: number }) => (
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
   2. EXAM DATA (GRADE 4 SCIENCE - PERIOD 1)
   ========================================================================= */

// Question 1: MCQs (5 items - 5 marks)
const sciG4MCQs = [
  {
    id: 1,
    questionText: "١. الحيوانات التي لها عمود فقري تسمى ؟",
    options: ["الرخويات", "الفقاريات", "المفصليات", "اللافقاريات"],
    correctAnswer: "الفقاريات",
    correctIndex: 1, // ( ب )
  },
  {
    id: 2,
    questionText: "٢. أصغر مجموعة في تصنيف المخلوقات الحية هي :",
    options: ["الفصيلة", "المملكة", "النوع", "الشعبة"],
    correctAnswer: "النوع",
    correctIndex: 2, // ( ج )
  },
  {
    id: 3,
    questionText: "٣. تعتبر النحلة من مجموعة ؟",
    options: ["المفصليات", "الرخويات", "اللاسعات", "شوكيات الجلد"],
    correctAnswer: "المفصليات",
    correctIndex: 0, // ( أ )
  },
  {
    id: 4,
    questionText: "٤. من الحيوانات التي تقضي حياتها بين اليابسة والماء :",
    options: ["السمكة", "العصفور", "الجمل", "الضفدع"],
    correctAnswer: "الضفدع",
    correctIndex: 3, // ( د )
  },
  {
    id: 5,
    questionText: "٥. الجهاز المسئول عن نقل الأكسجين والغذاء إلى أجزاء الجسم :",
    options: ["الجهاز الدوراني", "الجهاز الهضمي", "الجهاز العصبي", "الجهاز الإخراجي"],
    correctAnswer: "الجهاز الدوراني",
    correctIndex: 0, // ( أ )
  },
];

// Question 2: Plant Cell Diagram Labels (4 items - 4 marks)
const sciG4CellLabels = [
  { id: 1, key: "vacuole", name: "الفجوة", position: "top-left", desc: "الفجوة العصارية" },
  { id: 2, key: "nucleus", name: "النواة", position: "top-right", desc: "النواة" },
  { id: 3, key: "mitochondria", name: "الميتوكوندريا", position: "bottom-left", desc: "الميتوكوندريا" },
  { id: 4, key: "cell_wall", name: "الجدار الخلوي", position: "bottom-right", desc: "الجدار الخلوي" },
];

// Question 3: Plant Cell vs Animal Cell Comparison (4 marks)
const sciG4CellComparison = [
  {
    aspect: "الغشاء الخلوي",
    plantCell: "يوجد",
    animalCell: "يوجد",
  },
  {
    aspect: "البلاستيدات الخضراء",
    plantCell: "يوجد",
    animalCell: "لا يوجد",
  },
  {
    aspect: "النواة",
    plantCell: "يوجد",
    animalCell: "يوجد",
  },
  {
    aspect: "الجدار الخلوي",
    plantCell: "يوجد",
    animalCell: "لا يوجد",
  },
];

// Question 4: Classifying Traits (2 marks)
const sciG4Traits = [
  {
    id: 1,
    type: "صفة موروثة",
    answer: "لون العينين",
  },
  {
    id: 2,
    type: "صفة مكتسبة",
    answer: "لعب الدلافين بالكرة",
    altAnswer: "السباحة",
  },
  {
    id: 3,
    type: "غريزة",
    answer: "بناء الطائر عشه",
  },
];

// Question 5: Levels of Biological Organization (2 marks)
const sciG4Organization = [
  { step: "١", name: "الخلية" },
  { step: "٢", name: "النسيج" },
  { step: "٣", name: "العضو" },
  { step: "٤", name: "الجهاز" },
  { step: "٥", name: "المخلوق الحي" },
];

// Question 6: Fill-in Blanks (3 items - 3 marks)
const sciG4Blanks = [
  {
    id: 1,
    prompt: "تضم مجموعة اللافقاريات :",
    answers: ["الإسفنجيات", "اللاسعات", "الديدان", "المفصليات"],
  },
  {
    id: 2,
    prompt: "تضم مجموعة الفقاريات :",
    answers: ["الأسماك", "البرمائيات", "الزواحف", "الطيور"],
  },
  {
    id: 3,
    prompt: "الجهاز المسئول عن تفكيك الطعام إلى مواد بسيطة هو :",
    answers: ["الجهاز الهضمي"],
  },
];

/* =========================================================================
   3. PDF GENERATION LOGIC (EXACT 2 BALANCED PAGES)
   ========================================================================= */

function generateScienceG4M1PDF(isAnswerKey: boolean) {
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
  <title>اختبار علوم رابع ابتدائي - الفترة الأولى - ${titleSuffix}</title>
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
      line-height: 1.35;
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
      font-size: 13px;
      color: #000000;
      margin: 0;
    }
    .grade-badge {
      display: flex;
      border: 1px solid #000000;
      border-radius: 3px;
      overflow: hidden;
      font-size: 11px;
      font-weight: bold;
    }
    .grade-label {
      background: #f1f5f9;
      padding: 1px 5px;
      border-left: 1px solid #000000;
    }
    .grade-value {
      padding: 1px 5px;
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
      padding: 2.5px 8px;
      font-weight: bold;
      font-size: 12px;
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
      padding: 2.5px 6px;
      font-size: 11.5px;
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
      margin: 3px 0;
      font-size: 12px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .custom-table th, .custom-table td {
      border: 1px solid #000000;
      padding: 3.5px 5px;
      text-align: center;
    }
    .custom-table th {
      background: #f1f5f9;
      font-weight: bold;
    }

    /* Footer Bar */
    .footer-bar {
      margin-top: 4px;
      padding-top: 3px;
      border-top: 1px dashed #64748b;
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      color: #334155;
      font-weight: bold;
    }
  </style>
</head>
<body>

  <!-- ========================================================================= -->
  <!-- PAGE 1: EXAM HEADER + QUESTION 1 (MCQS 1-5) + QUESTION 2 (DIAGRAM)        -->
  <!-- ========================================================================= -->
  <div class="page-container">
    <div class="page-content">

      <!-- Official Exam Header Table (Matching AGENTS.md Rule 9) -->
      <table style="width: 100%; border-collapse: collapse; border: 1.5px solid #000000; font-family: 'Calibri', sans-serif; text-align: center; margin-bottom: 6px;">
        <tbody>
          <tr>
            <td style="width: 25%; border: 1.5px solid #000000; padding: 4px; vertical-align: middle; line-height: 1.35; font-size: 12px; font-weight: bold; text-align: center;" rowspan="3">
              <div>المملكة العربية السعودية</div>
              <div>وزارة التعليم</div>
              <div>إدارة تعليم .........</div>
              <div>مدرسة ....................</div>
            </td>
            <td style="width: 50%; border: 1.5px solid #000000; padding: 4px; vertical-align: middle; text-align: center;" rowspan="3">
              <img src="/loog.png" alt="Vision 2030" style="display: block; margin: 0 auto 2px auto; max-width: 85px; height: auto;" />
              <div style="text-decoration: underline; font-weight: bold; font-size: 13px;">
                اختبار مادة العلوم: <span style="color: red;">الفترة الأولى</span> العام الدراسي 1448 هـ
              </div>
              ${isAnswerKey ? `
                <div style="display: inline-block; margin-top: 3px; padding: 1px 12px; border: 1px solid #16a34a; font-weight: bold; border-radius: 3px; background: #dcfce7; color: #15803d; font-size: 11px;">
                  [ نموذج الإجابة ]
                </div>
              ` : ""}
            </td>
            <td style="width: 25%; border: 1.5px solid #000000; padding: 3px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 12px;">
              المادة: علوم
            </td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 3px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 12px;">
              الصف: الرابع الابتدائي
            </td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 3px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 12px;">
              الزمن: ......
            </td>
          </tr>
        </tbody>
      </table>

      <!-- ================================================================= -->
      <!-- QUESTION 1: MCQs (5 ITEMS - 5 MARKS)                              -->
      <!-- ================================================================= -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : اختر الإجابة الصحيحة علمياً لكل من العبارات التالية :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٥</span>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 4px; margin-bottom: 6px;">
        ${sciG4MCQs.map((q) => {
          const letterCodes = ["أ", "ب", "ج", "د"];
          return `
            <div class="mcq-box">
              <div class="mcq-question-bar">
                <span>${q.questionText}</span>
              </div>
              <div class="mcq-options-grid" style="grid-template-columns: repeat(4, 1fr);">
                ${q.options.map((opt, oIdx) => {
                  const isCorrect = isAnswerKey && oIdx === q.correctIndex;
                  const borderRight = oIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
                  const bg = isCorrect ? "background-color: #dcfce7; font-weight: bold; color: #15803d;" : "";
                  return `
                    <div class="mcq-option" style="${borderRight} ${bg}">
                      ${renderBadgeSVGHTML(letterCodes[oIdx], isCorrect, 14)}
                      <span style="font-size: 11.5px;">${opt}</span>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <!-- ================================================================= -->
      <!-- QUESTION 2: PLANT CELL DIAGRAM LABELS (4 MARKS)                   -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 4px;">
        <h3 class="section-title">السؤال الثاني : أكمل البيانات على الرسم :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      <!-- Word Bank -->
      <div style="text-align: center; font-weight: bold; font-size: 12.5px; color: #1e3a8a; margin: 2px 0 4px 0; background: #eff6ff; border: 1px dashed #3b82f6; border-radius: 4px; padding: 3px 6px;">
        (( الميتوكوندريا &nbsp; _ &nbsp; الفجوة &nbsp; _ &nbsp; الجدار الخلوي &nbsp; _ &nbsp; النواة ))
      </div>

      <!-- Compact Diagram with Exact Arrows Drawn (Scaled Down Size: max-width 310px) -->
      <div style="text-align: center; margin: 3px 0 5px 0;">
        <img 
          src="${isAnswerKey ? '/plant_cell_answered_labeled.png' : '/plant_cell_blank_labeled.png'}" 
          alt="رسم الخلية النباتية مع الأسهم والبيانات" 
          style="width: 100%; max-width: 310px; height: auto; display: inline-block; border-radius: 4px;"
        />
      </div>

    </div>

    <!-- Page 1 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة العلوم - الصف الرابع الابتدائي</span>
      <span>${isAnswerKey ? "نموذج الإجابة" : "الصفحة (١) من (٢)"}</span>
      <span>الفصل الدراسي الأول - الفترة الأولى ١٤٤٨ هـ</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: Q3 (COMPARISON) + Q4 (TRAITS) + Q5 (ORGANIZATION) + Q6 (BLANKS)    -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- ================================================================= -->
      <!-- QUESTION 3: COMPARISON (4 MARKS)                                  -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 0;">
        <h3 class="section-title">السؤال الثالث : قارن بين الخلية النباتية والخلية الحيوانية فيما يلي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      <table class="custom-table" style="margin-bottom: 8px;">
        <tr>
          <th style="width: 34%;">المكون</th>
          <th style="width: 33%;">خلية نباتية</th>
          <th style="width: 33%;">خلية حيوانية</th>
        </tr>
        ${sciG4CellComparison.map((row) => `
          <tr>
            <td style="font-weight: bold; background: #f8fafc;">${row.aspect}</td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"};">
              ${isAnswerKey ? row.plantCell : "..................................."}
            </td>
            <td style="font-weight: bold; color: ${isAnswerKey ? (row.animalCell === "يوجد" ? "#15803d" : "#dc2626") : "#000000"}; background: ${isAnswerKey ? (row.animalCell === "يوجد" ? "#dcfce7" : "#fee2e2") : "transparent"};">
              ${isAnswerKey ? row.animalCell : "..................................."}
            </td>
          </tr>
        `).join("")}
      </table>

      <!-- ================================================================= -->
      <!-- QUESTION 4: CLASSIFYING TRAITS (2 MARKS)                          -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 6px;">
        <h3 class="section-title">السؤال الرابع : صنّف الصفات التالية :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <!-- Word Bank -->
      <div style="text-align: center; font-weight: bold; font-size: 12.5px; color: #1e3a8a; margin: 2px 0 4px 0; background: #eff6ff; border: 1px dashed #3b82f6; border-radius: 4px; padding: 3px 6px;">
        (( لعب الدلفين بالكرة &nbsp; _ &nbsp; السباحة &nbsp; _ &nbsp; بناء الطائر عشه &nbsp; _ &nbsp; لون العينين ))
      </div>

      <table class="custom-table" style="margin-bottom: 8px;">
        <tr>
          <th style="width: 8%;">م</th>
          <th style="width: 32%;">النوع</th>
          <th style="width: 60%;">الصفة المناسبة</th>
        </tr>
        ${sciG4Traits.map((t) => `
          <tr>
            <td style="font-weight: bold;">${t.id}</td>
            <td style="font-weight: bold; background: #f8fafc;">${t.type}</td>
            <td style="font-weight: bold; font-size: 13px; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"};">
              ${isAnswerKey ? t.answer : "..................................................."}
            </td>
          </tr>
        `).join("")}
      </table>

      <!-- ================================================================= -->
      <!-- QUESTION 5: LEVELS OF ORGANIZATION (2 MARKS)                      -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 6px;">
        <h3 class="section-title">السؤال الخامس : رتّب مستويات التنظيم في المخلوقات الحية :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <!-- Word Bank -->
      <div style="text-align: center; font-weight: bold; font-size: 12.5px; color: #1e3a8a; margin: 2px 0 4px 0; background: #eff6ff; border: 1px dashed #3b82f6; border-radius: 4px; padding: 3px 6px;">
        (( العضو &nbsp; _ &nbsp; الخلية &nbsp; _ &nbsp; الجهاز &nbsp; _ &nbsp; المخلوق الحي &nbsp; _ &nbsp; النسيج ))
      </div>

      <table class="custom-table" style="margin-bottom: 8px;">
        <tr>
          <th style="width: 20%;">١</th>
          <th style="width: 20%;">٢</th>
          <th style="width: 20%;">٣</th>
          <th style="width: 20%;">٤</th>
          <th style="width: 20%;">٥</th>
        </tr>
        <tr>
          ${sciG4Organization.map((o) => `
            <td style="font-weight: bold; font-size: 12.5px; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; padding: 6px;">
              ${isAnswerKey ? o.name : "...................."}
            </td>
          `).join("")}
        </tr>
      </table>

      <!-- ================================================================= -->
      <!-- QUESTION 6: FILL IN THE BLANKS (3 MARKS)                          -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 6px;">
        <h3 class="section-title">السؤال السادس : أكمل الفراغات بما يناسبها علمياً :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      <table class="custom-table" style="margin-top: 4px;">
        <tr>
          <th style="width: 8%;">م</th>
          <th style="width: 92%; text-align: right; padding-right: 8px;">العبارة وإكمال الفراغ</th>
        </tr>
        ${sciG4Blanks.map((b) => `
          <tr>
            <td style="font-weight: bold;">${b.id}</td>
            <td style="text-align: right; padding: 6px 10px; font-size: 12.5px; line-height: 1.6;">
              <span>${b.prompt} &nbsp;</span>
              ${b.answers.map((ans, aIdx) => `
                <span style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; padding: 1px 8px; border-radius: 3px; border-bottom: 1.5px ${isAnswerKey ? "solid #16a34a" : "dotted #64748b"};">
                  ${isAnswerKey ? ans : "...................."}
                </span>
                ${aIdx < b.answers.length - 1 ? " &nbsp; و &nbsp; " : ""}
              `).join("")}
            </td>
          </tr>
        `).join("")}
      </table>

    </div>

    <!-- Page 2 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة العلوم - الصف الرابع الابتدائي</span>
      <span>${isAnswerKey ? "تم بحمد الله • نموذج الإجابة" : "انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح"}</span>
      <span>الصفحة (٢) من (٢)</span>
    </div>
  </div>

  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 350);
    };
  </script>
</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}

/* =========================================================================
   4. REACT INTERACTIVE SCREEN VIEW COMPONENT
   ========================================================================= */

function ScienceG4M1Page() {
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

  const letterBadges = ["أ", "ب", "ج", "د"];

  return (
    <div
      dir="rtl"
      style={{
        backgroundColor: "#f8fafc",
        minHeight: "100vh",
        padding: "24px 16px 80px 16px",
        fontFamily: "'Calibri', 'Segoe UI', Tahoma, sans-serif",
        fontSize: "15.5px",
        color: "#000000",
      }}
    >
      {/* ===================================================================
          FLOATING ACTION BUTTONS STACK (UNIFIED SPECIFICATION)
          =================================================================== */}

      {/* 1. Green button: Download Answer Key PDF (bottom: 288px) */}
      <button
        onClick={() => generateScienceG4M1PDF(true)}
        title="تحميل نموذج الإجابة PDF"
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
        onClick={() => generateScienceG4M1PDF(false)}
        title="تحميل نموذج الأسئلة فقط PDF"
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
        {/* Exam Official Header (Matching Rule 9) */}
        <ExamHeader
          pageId="science-g4-m1"
          subject="علوم"
          grade="الرابع الابتدائي"
          time="......"
          defaultTitle="اختبار مادة العلوم: الفترة الأولى العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الأولى"
        />

        {/* Separator Line */}
        <div style={{ borderBottom: "2px solid #000000", margin: "20px 0" }} />

        {/* =================================================================
            السؤال الأول : اختر الإجابة الصحيحة (٥ درجات)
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
              السؤال الأول : اختر الإجابة الصحيحة علمياً لكل من العبارات التالية :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٥</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {sciG4MCQs.map((q) => {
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
                  {/* Question Prompt Bar */}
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
                    {q.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === q.correctIndex;
                      const isHighlighted = isRevealed && isCorrect;
                      const borderRight = oIdx !== 0 ? "1px solid #cbd5e1" : "none";

                      return (
                        <div
                          key={oIdx}
                          style={{
                            padding: "8px 10px",
                            textAlign: "center",
                            borderRight: borderRight,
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
                            letter={letterBadges[oIdx]}
                            isHighlighted={isHighlighted}
                            size={20}
                          />
                          <span style={{ fontSize: "14.5px" }}>{opt}</span>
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
            السؤال الثاني : أكمل البيانات على الرسم (٤ درجات)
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
              السؤال الثاني : أكمل البيانات على الرسم :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٤</div>
            </div>
          </div>

          {/* Word Bank */}
          <div
            style={{
              textAlign: "center",
              fontWeight: "bold",
              fontSize: "16px",
              color: "#1e3a8a",
              marginBottom: "14px",
              background: "#eff6ff",
              border: "1.5px dashed #3b82f6",
              borderRadius: "6px",
              padding: "10px 16px",
            }}
          >
            (( الميتوكوندريا &nbsp; _ &nbsp; الفجوة &nbsp; _ &nbsp; الجدار الخلوي &nbsp; _ &nbsp; النواة ))
          </div>

          {/* Plant Cell Diagram Interactive Canvas - Compact Scaled-Down Size (maxWidth: 460) */}
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: 460,
              margin: "0 auto",
              border: "1.5px solid #000000",
              borderRadius: "8px",
              padding: "10px",
              background: "#ffffff",
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            }}
          >
            <div style={{ position: "relative", width: "100%" }}>
              <img
                src={showAllAnswers ? "/plant_cell_answered_labeled.png" : "/plant_cell_blank_labeled.png"}
                alt="رسم الخلية النباتية مع الأسهم والبيانات"
                style={{ width: "100%", height: "auto", display: "block", borderRadius: "4px" }}
              />

              {/* Interactive Clickable Hotspots for the 4 Boxes */}
              {/* 1. الفجوة (Top-Left) */}
              <div
                onClick={() => toggleItem("diag_vacuole")}
                title="انقر لإظهار / إخفاء الإجابة"
                style={{
                  position: "absolute",
                  left: "2.9%",
                  top: "6.2%",
                  width: "17.7%",
                  height: "17.6%",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "2px",
                  backgroundColor: (showAllAnswers || revealedItems["diag_vacuole"]) ? "rgba(255, 255, 255, 0.95)" : "transparent",
                  color: "#dc2626",
                  fontWeight: "bold",
                  fontSize: "13.5px",
                  transition: "all 0.15s ease",
                }}
              >
                {(showAllAnswers || revealedItems["diag_vacuole"]) ? (
                  <span style={{ color: "#dc2626", fontWeight: "bold" }}>الفجوة</span>
                ) : (
                  <span style={{ fontSize: "10.5px", color: "#94a3b8", opacity: 0.6 }}>١</span>
                )}
              </div>

              {/* 2. النواة (Top-Right) */}
              <div
                onClick={() => toggleItem("diag_nucleus")}
                title="انقر لإظهار / إخفاء الإجابة"
                style={{
                  position: "absolute",
                  left: "79.5%",
                  top: "3.9%",
                  width: "15.5%",
                  height: "15.6%",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "2px",
                  backgroundColor: (showAllAnswers || revealedItems["diag_nucleus"]) ? "rgba(255, 255, 255, 0.95)" : "transparent",
                  color: "#dc2626",
                  fontWeight: "bold",
                  fontSize: "13.5px",
                  transition: "all 0.15s ease",
                }}
              >
                {(showAllAnswers || revealedItems["diag_nucleus"]) ? (
                  <span style={{ color: "#dc2626", fontWeight: "bold" }}>النواة</span>
                ) : (
                  <span style={{ fontSize: "10.5px", color: "#94a3b8", opacity: 0.6 }}>٢</span>
                )}
              </div>

              {/* 3. المتوكوندريا (Bottom-Left) */}
              <div
                onClick={() => toggleItem("diag_mitochondria")}
                title="انقر لإظهار / إخفاء الإجابة"
                style={{
                  position: "absolute",
                  left: "1.4%",
                  top: "75.4%",
                  width: "19.3%",
                  height: "18.4%",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "2px",
                  backgroundColor: (showAllAnswers || revealedItems["diag_mitochondria"]) ? "rgba(255, 255, 255, 0.95)" : "transparent",
                  color: "#dc2626",
                  fontWeight: "bold",
                  fontSize: "12.5px",
                  transition: "all 0.15s ease",
                }}
              >
                {(showAllAnswers || revealedItems["diag_mitochondria"]) ? (
                  <span style={{ color: "#dc2626", fontWeight: "bold" }}>المتوكوندريا</span>
                ) : (
                  <span style={{ fontSize: "10.5px", color: "#94a3b8", opacity: 0.6 }}>٣</span>
                )}
              </div>

              {/* 4. الجدار الخلوي (Bottom-Right) */}
              <div
                onClick={() => toggleItem("diag_cell_wall")}
                title="انقر لإظهار / إخفاء الإجابة"
                style={{
                  position: "absolute",
                  left: "81.4%",
                  top: "76.9%",
                  width: "17.1%",
                  height: "17.6%",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "2px",
                  backgroundColor: (showAllAnswers || revealedItems["diag_cell_wall"]) ? "rgba(255, 255, 255, 0.95)" : "transparent",
                  color: "#dc2626",
                  fontWeight: "bold",
                  fontSize: "12.5px",
                  transition: "all 0.15s ease",
                }}
              >
                {(showAllAnswers || revealedItems["diag_cell_wall"]) ? (
                  <span style={{ color: "#dc2626", fontWeight: "bold" }}>الجدار الخلوي</span>
                ) : (
                  <span style={{ fontSize: "10.5px", color: "#94a3b8", opacity: 0.6 }}>٤</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثالث : مقارنة الخلية النباتية والحيوانية (٤ درجات)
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
              السؤال الثالث : قارن بين الخلية النباتية والخلية الحيوانية فيما يلي :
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
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "34%" }}>المكون</th>
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "33%" }}>خلية نباتية</th>
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "33%" }}>خلية حيوانية</th>
                </tr>
              </thead>
              <tbody>
                {sciG4CellComparison.map((row, idx) => {
                  const isRevealed = showAllAnswers || revealedItems[`cell_comp_${idx}`];

                  return (
                    <tr
                      key={idx}
                      onClick={() => toggleItem(`cell_comp_${idx}`)}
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
                          color: isRevealed ? (row.animalCell === "يوجد" ? "#15803d" : "#dc2626") : "#64748b",
                        }}
                      >
                        {isRevealed ? (
                          <span
                            style={{
                              background: row.animalCell === "يوجد" ? "#dcfce7" : "#fee2e2",
                              padding: "4px 14px",
                              borderRadius: "4px",
                              border: `1px solid ${row.animalCell === "يوجد" ? "#86efac" : "#fca5a5"}`,
                              color: row.animalCell === "يوجد" ? "#15803d" : "#dc2626",
                            }}
                          >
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
            السؤال الرابع : تصنيف الصفات (درجتان)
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
              السؤال الرابع : صنّف الصفات التالية :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٢</div>
            </div>
          </div>

          {/* Word Bank */}
          <div
            style={{
              textAlign: "center",
              fontWeight: "bold",
              fontSize: "16px",
              color: "#1e3a8a",
              marginBottom: "14px",
              background: "#eff6ff",
              border: "1.5px dashed #3b82f6",
              borderRadius: "6px",
              padding: "10px 16px",
            }}
          >
            (( لعب الدلفين بالكرة &nbsp; _ &nbsp; السباحة &nbsp; _ &nbsp; بناء الطائر عشه &nbsp; _ &nbsp; لون العينين ))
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
                  <th style={{ border: "1px solid #000", padding: "8px", width: "48px" }}>م</th>
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "35%" }}>النوع</th>
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "55%" }}>الصفة المناسبة</th>
                </tr>
              </thead>
              <tbody>
                {sciG4Traits.map((t) => {
                  const isRevealed = showAllAnswers || revealedItems[`trait_${t.id}`];

                  return (
                    <tr
                      key={t.id}
                      onClick={() => toggleItem(`trait_${t.id}`)}
                      style={{
                        cursor: "pointer",
                        backgroundColor: isRevealed ? "#f0fdf4" : "transparent",
                        transition: "background-color 0.15s ease",
                      }}
                    >
                      <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }}>{t.id}</td>
                      <td style={{ border: "1px solid #000", padding: "8px 14px", fontWeight: "bold", background: "#f8fafc" }}>
                        {t.type}
                      </td>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "8px 14px",
                          fontWeight: "bold",
                          color: isRevealed ? "#15803d" : "#64748b",
                        }}
                      >
                        {isRevealed ? (
                          <span style={{ background: "#dcfce7", padding: "4px 18px", borderRadius: "4px", border: "1px solid #86efac", color: "#15803d" }}>
                            {t.answer}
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
            السؤال الخامس : ترتيب مستويات التنظيم (درجتان)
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
              السؤال الخامس : رتّب مستويات التنظيم في المخلوقات الحية :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٢</div>
            </div>
          </div>

          {/* Word Bank */}
          <div
            style={{
              textAlign: "center",
              fontWeight: "bold",
              fontSize: "16px",
              color: "#1e3a8a",
              marginBottom: "14px",
              background: "#eff6ff",
              border: "1.5px dashed #3b82f6",
              borderRadius: "6px",
              padding: "10px 16px",
            }}
          >
            (( العضو &nbsp; _ &nbsp; الخلية &nbsp; _ &nbsp; الجهاز &nbsp; _ &nbsp; المخلوق الحي &nbsp; _ &nbsp; النسيج ))
          </div>

          {/* Ordering Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "10px" }}>
            {sciG4Organization.map((item) => {
              const isRevealed = showAllAnswers || revealedItems[`org_${item.step}`];

              return (
                <div
                  key={item.step}
                  onClick={() => toggleItem(`org_${item.step}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "6px",
                    padding: "10px 6px",
                    textAlign: "center",
                    cursor: "pointer",
                    backgroundColor: isRevealed ? "#f0fdf4" : "#ffffff",
                    borderColor: isRevealed ? "#16a34a" : "#000000",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div style={{ fontSize: "14px", color: "#64748b", marginBottom: "4px", fontWeight: "bold" }}>
                    المستوى {item.step}
                  </div>
                  <div style={{ fontWeight: "bold", fontSize: "16px", color: isRevealed ? "#15803d" : "#94a3b8" }}>
                    {isRevealed ? item.name : "............"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال السادس : أكمل الفراغات (٣ درجات)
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
              السؤال السادس : أكمل الفراغات بما يناسبها علمياً :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٣</div>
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
              {sciG4Blanks.map((item) => {
                const isRevealed = showAllAnswers || revealedItems[`g4blank_${item.id}`];

                return (
                  <div
                    key={item.id}
                    onClick={() => toggleItem(`g4blank_${item.id}`)}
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
                      {item.prompt}
                    </span>
                    <span style={{ fontWeight: "bold", color: isRevealed ? "#15803d" : "#64748b" }}>
                      {isRevealed ? (
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                          {item.answers.map((ans, aIdx) => (
                            <React.Fragment key={aIdx}>
                              <span
                                style={{
                                  background: "#dcfce7",
                                  color: "#15803d",
                                  padding: "3px 12px",
                                  borderRadius: "4px",
                                  border: "1.5px solid #16a34a",
                                  fontWeight: "bold",
                                }}
                              >
                                {ans}
                              </span>
                              {aIdx < item.answers.length - 1 && <span>و</span>}
                            </React.Fragment>
                          ))}
                        </span>
                      ) : (
                        <span style={{ color: "#94a3b8", letterSpacing: "2px" }}>
                          {item.answers.length > 1
                            ? item.answers.map((_, i) => (i < item.answers.length - 1 ? "............... و " : "...............")).join("")
                            : "..................................."}
                        </span>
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
