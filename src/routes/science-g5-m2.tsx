import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/science-g5-m2")({
  head: () => ({
    meta: [
      { title: "اختبار علوم خامس ابتدائي الفترة الثانية 1448 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة العلوم للصف الخامس الابتدائي - الفترة الثانية - الفصل الدراسي الأول للعام الدراسي 1448 هـ",
      },
    ],
  }),
  component: ScienceG5M2Page,
});

/* =========================================================================
   1. HELPER COMPONENTS & SVG DIAGRAMS
   ========================================================================= */

const McqBadgeSVG = ({
  letter,
  isHighlighted = false,
  size = 20,
}: {
  letter: string;
  isHighlighted?: boolean;
  size?: number;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    style={{
      display: "inline-block",
      verticalAlign: "middle",
      flexShrink: 0,
      marginLeft: "4px",
    }}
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

// Q2 Diagram A: Nitrogen Cycle Image
const getNitrogenCycleSVG = (width = 270, height = 148) =>
  `<img src="/science_m2_assets/g5_q2a_nitrogen_cycle.png" alt="دورة النيتروجين" style="width: ${width}px; height: ${height}px; object-fit: contain; display: block; margin: 0 auto;" />`;

// Q2 Diagram B: Carbon Cycle Image
const getCarbonCycleSVG = (width = 270, height = 148) =>
  `<img src="/science_m2_assets/g5_q2b_carbon_cycle.png" alt="دورة الكربون" style="width: ${width}px; height: ${height}px; object-fit: contain; display: block; margin: 0 auto;" />`;

// Q4 Small Images for the 4 MCQs
const getQ4IconSVG = (type: "microbes" | "birds" | "rocks" | "ocean") => {
  const fileMap: Record<typeof type, { src: string; alt: string }> = {
    microbes: { src: "/science_m2_assets/g5_q4_1_microbes.png", alt: "البكتيريا والفطريات" },
    birds: { src: "/science_m2_assets/g5_q4_2_birds.png", alt: "طيور مهاجرة" },
    rocks: { src: "/science_m2_assets/g5_q4_3_rocks.png", alt: "صخور جرداء" },
    ocean: { src: "/science_m2_assets/g5_q4_4_ocean.png", alt: "قاع المحيط" },
  };
  const { src, alt } = fileMap[type];
  return `<img src="${src}" alt="${alt}" style="width: 72px; height: 48px; object-fit: contain; display: block; border-radius: 6px; border: 1px solid #cbd5e1; background: #ffffff;" />`;
};

// Q6 Tectonic Plates Diagrams (Divergent & Convergent)
const getDivergentPlatesSVG = (width = 250, height = 104) =>
  `<img src="/science_m2_assets/g5_q6_1_divergent.png" alt="تباعد الصفائح الأرضية" style="width: ${width}px; height: ${height}px; object-fit: contain; display: block; margin: 0 auto;" />`;

const getConvergentPlatesSVG = (width = 250, height = 104) =>
  `<img src="/science_m2_assets/g5_q6_2_convergent.png" alt="تقارب الصفائح الأرضية" style="width: ${width}px; height: ${height}px; object-fit: contain; display: block; margin: 0 auto;" />`;

/* =========================================================================
   2. EXAM DATA (GRADE 5 SCIENCE - PERIOD 2 - 1448 AH)
   Strict adherence to MASCULINE voice ONLY (أكمل، تأمّل، أجب، صِل، اختر، صنّف، حدّد، ضع)
   Strict adherence to NO theoretical explanations in Science
   ========================================================================= */

// Q1: Fill in the blanks (3 marks)
const q1WordBank = ["مجتمع الذروة", "الجماعة الحيوية", "الستار"];
const q1Blanks = [
  {
    id: 1,
    textBefore: "جميع أفراد نوع واحد من المخلوقات الحية في منطقة معينة تشكّل",
    answer: "الجماعة الحيوية",
  },
  {
    id: 2,
    textBefore: "طبقة لدنة من الصخور الحارة تقع تحت القشرة الأرضية تسمى",
    answer: "الستار",
  },
  {
    id: 3,
    textBefore: "المجتمع الحيوي المستقر الذي ينتج في المرحلة الأخيرة من التعاقب يسمى",
    answer: "مجتمع الذروة",
  },
];

// Q2: Cycles Questions (4 marks)
const q2Questions = [
  { id: 1, question: "يمثل الشكل (أ) دورة", answer: "النيتروجين", isBlankEnd: true },
  { id: 2, question: "يمثل الشكل (ب) دورة", answer: "الكربون", isBlankEnd: true },
  {
    id: 3,
    question: "ما المخلوقات الحية التي تساعد على تثبيت النيتروجين في التربة؟",
    answer: "البكتيريا",
    isBlankEnd: false,
  },
  {
    id: 4,
    question: "ما العملية التي يمتص النبات خلالها ثاني أكسيد الكربون من الهواء؟",
    answer: "البناء الضوئي",
    isBlankEnd: false,
  },
];

// Q3: Matching (3 marks)
const q3Matching = [
  {
    id: 1,
    num: "١",
    term: "الموطن",
    correctNum: "٣",
    def: "سلسلة جبلية طويلة تحت الماء.",
  },
  {
    id: 2,
    num: "٢",
    term: "التعايش",
    correctNum: "١",
    def: "المكان الذي يعيش فيه المخلوق الحي.",
  },
  {
    id: 3,
    num: "٣",
    term: "ظهر المحيط",
    correctNum: "٢",
    def: "علاقة يستفيد فيها أحد المخلوقين ولا يتضرر الآخر.",
  },
];

// Q4: MCQs with icons (4 marks)
const q4MCQs = [
  {
    id: 1,
    questionText: "١) أي مما يأتي يُعد من العوامل الحيوية في النظام البيئي؟",
    options: ["التربة", "البكتيريا", "الهواء", "الضوء"],
    correctIndex: 1, // ب) البكتيريا
    iconType: "microbes" as const,
  },
  {
    id: 2,
    questionText: "٢) أي التكيفات الآتية يُعد تكيفاً سلوكياً؟",
    options: [
      "وجود أشواك على النبات",
      "وجود أغشية بين أصابع الطيور",
      "وجود الزعانف في الأسماك",
      "هجرة الطيور في موسم الشتاء",
    ],
    correctIndex: 3, // د) هجرة الطيور في موسم الشتاء
    iconType: "birds" as const,
  },
  {
    id: 3,
    questionText: "٣) ما الذي يحدث في التعاقب الأولي؟",
    options: [
      "يبدأ على صخور جرداء خالية من التربة",
      "يحدث بعد حريق في الغابة مع بقاء التربة",
      "يستغرق وقتاً قصيراً",
      "لا يحتاج إلى الأنواع الرائدة",
    ],
    correctIndex: 0, // أ) يبدأ على صخور جرداء خالية من التربة
    iconType: "rocks" as const,
  },
  {
    id: 4,
    questionText: "٤) أي مما يأتي يُعد من معالم قاع المحيط؟",
    options: ["التل", "الكثبان الرملية", "الرصيف القاري", "الهضبة"],
    correctIndex: 2, // جـ) الرصيف القاري
    iconType: "ocean" as const,
  },
];

// Q5: Classify Factors (2 marks)
const q5FactorsList = ["الماء", "النبات", "درجة الحرارة", "الحيوان"];
const q5Biotic = ["النبات", "الحيوان"];
const q5Abiotic = ["الماء", "درجة الحرارة"];

// Q7: True / False (2 marks) - ONLY ( ✓ ) or ( ✗ )
const q7TrueFalse = [
  {
    id: 1,
    statement: "الأنواع المهددة بالانقراض هي أنواع قليلة العدد وتواجه خطر الاختفاء.",
    correctAnswer: true,
  },
  {
    id: 2,
    statement: "القشرة الأرضية هي أعمق طبقات الأرض وأكثرها حرارة.",
    correctAnswer: false,
  },
];

/* =========================================================================
   3. PDF GENERATION LOGIC (EXACT 2 BALANCED PAGES - 10mm MARGINS)
   ========================================================================= */

function generateScienceG5M2PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار.");
    return;
  }

  const titleSuffix = isAnswerKey ? "نموذج الإجابة" : "الأسئلة";

  const renderBadgeSVGHTML = (letter: string, highlight: boolean, size = 14) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" style="display: inline-block; vertical-align: middle; flex-shrink: 0; margin-left: 3px;">
      <circle cx="12" cy="12" r="10.5" fill="${highlight ? "#16a34a" : "#ffffff"}" stroke="${
        highlight ? "#16a34a" : "#000000"
      }" stroke-width="1.5" />
      <text x="12" y="12.8" text-anchor="middle" dominant-baseline="central" fill="${
        highlight ? "#ffffff" : "#000000"
      }" font-size="13" font-weight="bold" font-family="'Calibri', sans-serif">${letter}</text>
    </svg>
  `;

  const html = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>اختبار علوم خامس ابتدائي - الفترة الثانية - ${titleSuffix}</title>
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
      font-size: 12.2px;
      line-height: 1.32;
      color: #000000;
      background-color: #ffffff;
      direction: rtl;
    }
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
      display: inline-flex;
      border: 1.2px solid #000000;
      border-radius: 3px;
      overflow: hidden;
      font-size: 10.5px;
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
    .word-bank {
      display: flex;
      justify-content: center;
      gap: 16px;
      margin: 4px 0;
      border: 1.2px solid #7c3aed;
      border-radius: 999px;
      padding: 3px 16px;
      background: #faf5ff;
      font-weight: bold;
      font-size: 12px;
    }
    .prompt-box {
      border: 1px solid #000000;
      border-radius: 4px;
      background: #ffffff;
      margin-top: 3px;
      padding: 5px 8px;
      page-break-inside: avoid !important;
      break-inside: avoid !important;
    }
    .custom-table {
      width: 100%;
      border-collapse: collapse;
      margin: 3px 0;
      font-size: 11.5px;
    }
    .custom-table tr {
      page-break-inside: avoid !important;
      break-inside: avoid !important;
    }
    .custom-table th, .custom-table td {
      border: 1px solid #000000;
      padding: 3.5px 6px;
      text-align: center;
    }
    .custom-table th {
      background: #f1f5f9;
      font-weight: bold;
    }
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 4px;
      margin-bottom: 4px;
      page-break-inside: avoid !important;
      break-inside: avoid !important;
      overflow: hidden;
    }
    .mcq-question-bar {
      background: #f1f5f9;
      padding: 3px 8px;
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
      padding: 3px 4px;
      font-size: 11.2px;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      gap: 4px;
      text-align: center;
      direction: rtl;
    }
    .footer-bar {
      margin-top: 4px;
      padding-top: 3px;
      border-top: 1px dashed #64748b;
      display: flex;
      justify-content: space-between;
      font-size: 10.5px;
      color: #334155;
      font-weight: bold;
    }
  </style>
</head>
<body>

  <!-- ========================================================================= -->
  <!-- PAGE 1: HEADER + Q1 (BLANKS) + Q2 (CYCLES DIAGRAMS) + Q3 (MATCHING)       -->
  <!-- ========================================================================= -->
  <div class="page-container">
    <div class="page-content">

      <!-- Official Exam Header Table -->
      <table style="width: 100%; border-collapse: collapse; border: 1.5px solid #000000; font-family: 'Calibri', sans-serif; text-align: center; margin-bottom: 6px;">
        <tbody>
          <tr>
            <td style="width: 25%; border: 1.5px solid #000000; padding: 3px; vertical-align: middle; line-height: 1.25; font-size: 11.5px; font-weight: bold; text-align: center;" rowspan="3">
              <div>المملكة العربية السعودية</div>
              <div>وزارة التعليم</div>
              <div>إدارة تعليم .........</div>
              <div>مدرسة ....................</div>
            </td>
            <td style="width: 50%; border: 1.5px solid #000000; padding: 3px; vertical-align: middle; text-align: center;" rowspan="3">
              <img src="/loog.png" alt="Vision 2030" style="display: block; margin: 0 auto 2px auto; max-width: 80px; height: auto;" />
              <div style="text-decoration: underline; font-weight: bold; font-size: 13px;">
                اختبار مادة العلوم: <span style="color: red;">الفترة الثانية</span> العام الدراسي 1448 هـ
              </div>
              ${
                isAnswerKey
                  ? `<div style="display: inline-block; margin-top: 2px; padding: 1px 12px; border: 1px solid #16a34a; font-weight: bold; border-radius: 3px; background: #dcfce7; color: #15803d; font-size: 11px;">[ نموذج الإجابة ]</div>`
                  : ""
              }
            </td>
            <td style="width: 25%; border: 1.5px solid #000000; padding: 2px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 11.5px;">
              المادة: علوم
            </td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 2px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 11.5px;">
              الصف: الخامس الابتدائي
            </td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 2px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 11.5px;">
              الزمن: ......
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Q1: Fill blanks -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : أكمل الفراغات بالكلمات المناسبة من الصندوق :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      <div class="prompt-box">
        <div class="word-bank">${q1WordBank.join(" &nbsp;&nbsp;—&nbsp;&nbsp; ")}</div>
        <div style="font-size: 12px; line-height: 1.65;">
          ${q1Blanks
            .map(
              (b) => `
            <div>
              ${b.id}- ${b.textBefore}
              <span style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
                ${isAnswerKey ? b.answer : "........................."}
              </span> .
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <!-- Q2: Cycles Diagrams -->
      <div class="section-header" style="margin-top: 8px;">
        <h3 class="section-title">السؤال الثاني : تأمّل الشكلين التاليين، ثم أجب عن المطلوب :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      <div class="prompt-box">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; text-align: center; margin-bottom: 6px;">
          <div>
            ${getNitrogenCycleSVG(260, 142)}
            <div style="font-weight: bold; margin-top: 2px;">( أ )</div>
          </div>
          <div>
            ${getCarbonCycleSVG(260, 142)}
            <div style="font-weight: bold; margin-top: 2px;">( ب )</div>
          </div>
        </div>
        <div style="font-size: 12px; line-height: 1.65;">
          ${q2Questions
            .map(
              (q) => `
            <div>
              ${q.id}- ${q.question}
              <span style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
                ${isAnswerKey ? q.answer : "........................."}
              </span> ${q.isBlankEnd ? "." : ""}
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <!-- Q3: Matching -->
      <div class="section-header" style="margin-top: 8px;">
        <h3 class="section-title">السؤال الثالث : صِل المصطلح بالتعريف المناسب له :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      <table class="custom-table">
        <tr>
          <th style="width: 30%;">المصطلح</th>
          <th style="width: 12%;">الرقم</th>
          <th style="width: 58%;">التعريف</th>
        </tr>
        ${q3Matching
          .map(
            (m) => `
          <tr>
            <td style="text-align: right; font-weight: bold;">${m.num}- ${m.term}</td>
            <td style="font-weight: bold; font-size: 13px; color: ${
              isAnswerKey ? "#dc2626" : "#000"
            }; background: ${isAnswerKey ? "#fef2f2" : "#fff"};">
              ( ${isAnswerKey ? m.correctNum : "&nbsp;&nbsp;"} )
            </td>
            <td style="text-align: right;">${m.def}</td>
          </tr>
        `
          )
          .join("")}
      </table>

    </div>

    <div class="footer-bar">
      <span>اختبار مادة العلوم - الصف الخامس الابتدائي - الفصل الدراسي الأول</span>
      <span>الصفحة ( ١ ) من ( ٢ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: Q4 (MCQs) + Q5 (CLASSIFY) + Q6 (PLATES) + Q7 (T/F) + FOOTER       -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- Q4: MCQs with diagrams -->
      <div class="section-header" style="margin-top: 0;">
        <h3 class="section-title">السؤال الرابع : اختر الإجابة الصحيحة فيما يلي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      ${q4MCQs
        .map(
          (q) => `
        <div class="mcq-box">
          <div class="mcq-question-bar">
            <span>${q.questionText}</span>
            <div style="flex-shrink: 0;">${getQ4IconSVG(q.iconType)}</div>
          </div>
          <div class="mcq-options-grid" style="grid-template-columns: repeat(4, 1fr);">
            ${q.options
              .map((opt, idx) => {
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
                    ${renderBadgeSVGHTML(letter, optHighlight, 14)}
                    <span>${opt}</span>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `
        )
        .join("")}

      <!-- Q5: Classify Factors -->
      <div class="section-header" style="margin-top: 8px;">
        <h3 class="section-title">السؤال الخامس : صنّف العوامل التالية حسب نوعها :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <div class="prompt-box">
        <div class="word-bank">${q5FactorsList.join(" &nbsp;&nbsp;—&nbsp;&nbsp; ")}</div>
        <table class="custom-table" style="margin-top: 4px;">
          <tr>
            <th style="width: 50%;">عوامل حيوية</th>
            <th style="width: 50%;">عوامل لاحيوية</th>
          </tr>
          <tr>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"}; line-height: 1.65;">
              ${isAnswerKey ? q5Biotic.join("<br>") : "........................................<br>........................................"}
            </td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"}; line-height: 1.65;">
              ${isAnswerKey ? q5Abiotic.join("<br>") : "........................................<br>........................................"}
            </td>
          </tr>
        </table>
      </div>

      <!-- Q6: Plate Tectonics Diagrams -->
      <div class="section-header" style="margin-top: 8px;">
        <h3 class="section-title">السؤال السادس : تأمّل الشكلين التاليين، ثم حدّد نوع حركة الصفائح الأرضية :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <div class="prompt-box">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; text-align: center;">
          <div>
            ${getDivergentPlatesSVG(245, 102)}
            <div style="margin-top: 4px; font-weight: bold; font-size: 12px;">
              ( ١ ) <span style="color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
                ${isAnswerKey ? "تباعد الصفائح الأرضية" : "........................................"}
              </span>
            </div>
          </div>
          <div>
            ${getConvergentPlatesSVG(245, 102)}
            <div style="margin-top: 4px; font-weight: bold; font-size: 12px;">
              ( ٢ ) <span style="color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
                ${isAnswerKey ? "تقارب الصفائح الأرضية" : "........................................"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Q7: True / False -->
      <div class="section-header" style="margin-top: 8px;">
        <h3 class="section-title">السؤال السابع : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <table class="custom-table">
        <tr>
          <th style="width: 6%;">م</th>
          <th style="width: 80%;">العبارة</th>
          <th style="width: 14%;">العلامة</th>
        </tr>
        ${q7TrueFalse
          .map(
            (tf) => `
          <tr>
            <td>${tf.id}</td>
            <td style="text-align: right;">${tf.statement}</td>
            <td style="font-weight: bold; font-size: 13.5px; color: ${
              isAnswerKey ? (tf.correctAnswer ? "#15803d" : "#dc2626") : "#000"
            };">
              ${isAnswerKey ? `( ${tf.correctAnswer ? "✓" : "✗"} )` : "( &nbsp;&nbsp; )"}
            </td>
          </tr>
        `
          )
          .join("")}
      </table>

    </div>

    <!-- Mandatory Exam Ending Footer Note -->
    <div class="footer-bar">
      <span>${
        isAnswerKey
          ? "تم بحمد الله • نموذج الإجابة"
          : "انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح"
      }</span>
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

function ScienceG5M2Page() {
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
        onClick={() => generateScienceG5M2PDF(true)}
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
        onClick={() => generateScienceG5M2PDF(false)}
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

      {/* 4. Audio Player (bottom: 104px, right: 16px - minimized by default per AGENTS.md) */}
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
        {/* Official Exam Header */}
        <ExamHeader
          pageId="science-g5-m2"
          subject="علوم"
          grade="الخامس الابتدائي"
          time="......"
          defaultTitle="اختبار مادة العلوم: الفترة الثانية العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الثانية"
        />

        {/* Separator Line */}
        <div style={{ borderBottom: "2px solid #000000", margin: "20px 0" }} />

        {/* =================================================================
            السؤال الأول : أكمل الفراغات بالكلمات المناسبة من الصندوق (٣ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "14px",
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
              السؤال الأول : أكمل الفراغات بالكلمات المناسبة من الصندوق :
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
            {/* Word Bank Box */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: "18px",
                border: "1.5px solid #7c3aed",
                borderRadius: "999px",
                padding: "6px 24px",
                backgroundColor: "#faf5ff",
                fontWeight: "bold",
                marginBottom: "16px",
              }}
            >
              {q1WordBank.map((w, idx) => (
                <span key={idx}>
                  {w}
                  {idx < q1WordBank.length - 1 ? "   —" : ""}
                </span>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {q1Blanks.map((b) => {
                const isRevealed = showAllAnswers || revealedItems[`q1_${b.id}`];
                return (
                  <div
                    key={b.id}
                    onClick={() => toggleItem(`q1_${b.id}`)}
                    style={{
                      padding: "8px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      backgroundColor: isRevealed ? "#f0fdf4" : "#f8fafc",
                      border: isRevealed ? "1px solid #86efac" : "1px solid #e2e8f0",
                    }}
                  >
                    {b.id}- {b.textBefore}{" "}
                    <span
                      style={{
                        fontWeight: "bold",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                      }}
                    >
                      {isRevealed ? b.answer : "........................."}
                    </span>{" "}
                    .
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثاني : تأمّل الشكلين التاليين، ثم أجب عن المطلوب (٤ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "14px",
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
              السؤال الثاني : تأمّل الشكلين التاليين، ثم أجب عن المطلوب :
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
              <div style={{ padding: "4px 16px" }}>٤</div>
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
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
                textAlign: "center",
                marginBottom: "16px",
              }}
            >
              <div>
                <div dangerouslySetInnerHTML={{ __html: getNitrogenCycleSVG(310, 170) }} />
                <div style={{ fontWeight: "bold", marginTop: "6px" }}>( أ )</div>
              </div>
              <div>
                <div dangerouslySetInnerHTML={{ __html: getCarbonCycleSVG(310, 170) }} />
                <div style={{ fontWeight: "bold", marginTop: "6px" }}>( ب )</div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {q2Questions.map((q) => {
                const isRevealed = showAllAnswers || revealedItems[`q2_${q.id}`];
                return (
                  <div
                    key={q.id}
                    onClick={() => toggleItem(`q2_${q.id}`)}
                    style={{
                      padding: "8px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      backgroundColor: isRevealed ? "#f0fdf4" : "#f8fafc",
                      border: isRevealed ? "1px solid #86efac" : "1px solid #e2e8f0",
                    }}
                  >
                    {q.id}- {q.question}{" "}
                    <span
                      style={{
                        fontWeight: "bold",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                      }}
                    >
                      {isRevealed ? q.answer : "........................."}
                    </span>{" "}
                    {q.isBlankEnd ? "." : ""}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثالث : صِل المصطلح بالتعريف المناسب له (٣ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "14px",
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
              السؤال الثالث : صِل المصطلح بالتعريف المناسب له :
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
              <div style={{ padding: "4px 16px" }}>٣</div>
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
                  <th
                    style={{
                      border: "1px solid #000",
                      padding: "8px 14px",
                      width: "30%",
                      textAlign: "right",
                    }}
                  >
                    المصطلح
                  </th>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "12%" }}>الرقم</th>
                  <th
                    style={{
                      border: "1px solid #000",
                      padding: "8px 14px",
                      width: "58%",
                      textAlign: "right",
                    }}
                  >
                    التعريف
                  </th>
                </tr>
              </thead>
              <tbody>
                {q3Matching.map((m) => {
                  const isRevealed = showAllAnswers || revealedItems[`q3_${m.id}`];
                  return (
                    <tr
                      key={m.id}
                      onClick={() => toggleItem(`q3_${m.id}`)}
                      style={{ cursor: "pointer" }}
                    >
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "10px 14px",
                          textAlign: "right",
                          fontWeight: "bold",
                        }}
                      >
                        {m.num}- {m.term}
                      </td>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "8px",
                          fontWeight: "bold",
                          fontSize: "17px",
                          color: isRevealed ? "#dc2626" : "#94a3b8",
                          backgroundColor: isRevealed ? "#fef2f2" : "#ffffff",
                        }}
                      >
                        ( {isRevealed ? m.correctNum : "\u00A0\u00A0"} )
                      </td>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "10px 14px",
                          textAlign: "right",
                        }}
                      >
                        {m.def}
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
            السؤال الرابع : اختر الإجابة الصحيحة فيما يلي (٤ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "14px",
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
              السؤال الرابع : اختر الإجابة الصحيحة فيما يلي :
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
              <div style={{ padding: "4px 16px" }}>٤</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {q4MCQs.map((q) => {
              const isRevealed = showAllAnswers || revealedItems[`q4_${q.id}`];

              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`q4_${q.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "6px",
                    overflow: "hidden",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      background: "#f1f5f9",
                      padding: "8px 14px",
                      fontWeight: "bold",
                      fontSize: "15.5px",
                      borderBottom: "1px solid #cbd5e1",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <span>{q.questionText}</span>
                    <div
                      style={{ flexShrink: 0 }}
                      dangerouslySetInnerHTML={{ __html: getQ4IconSVG(q.iconType) }}
                    />
                  </div>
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
                          }}
                        >
                          <McqBadgeSVG
                            letter={["أ", "ب", "جـ", "د"][optIdx]}
                            isHighlighted={isHighlighted}
                            size={20}
                          />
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
            السؤال الخامس : صنّف العوامل التالية حسب نوعها (درجتان)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "14px",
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
              السؤال الخامس : صنّف العوامل التالية حسب نوعها :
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
            const isRevealed = showAllAnswers || revealedItems["q5_classify"];
            return (
              <div
                onClick={() => toggleItem("q5_classify")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px 20px",
                  background: "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    flexWrap: "wrap",
                    gap: "18px",
                    border: "1.5px solid #7c3aed",
                    borderRadius: "999px",
                    padding: "6px 24px",
                    backgroundColor: "#faf5ff",
                    fontWeight: "bold",
                    marginBottom: "14px",
                  }}
                >
                  {q5FactorsList.join("   —   ")}
                </div>

                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    border: "1.5px solid #000",
                    textAlign: "center",
                  }}
                >
                  <thead>
                    <tr style={{ backgroundColor: "#f1f5f9" }}>
                      <th style={{ border: "1px solid #000", padding: "10px", width: "50%" }}>
                        عوامل حيوية
                      </th>
                      <th style={{ border: "1px solid #000", padding: "10px", width: "50%" }}>
                        عوامل لاحيوية
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "12px",
                          fontWeight: "bold",
                          color: isRevealed ? "#dc2626" : "#94a3b8",
                          lineHeight: 1.9,
                        }}
                      >
                        {isRevealed ? (
                          <>
                            {q5Biotic[0]}
                            <br />
                            {q5Biotic[1]}
                          </>
                        ) : (
                          <>
                            ........................................
                            <br />
                            ........................................
                          </>
                        )}
                      </td>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "12px",
                          fontWeight: "bold",
                          color: isRevealed ? "#dc2626" : "#94a3b8",
                          lineHeight: 1.9,
                        }}
                      >
                        {isRevealed ? (
                          <>
                            {q5Abiotic[0]}
                            <br />
                            {q5Abiotic[1]}
                          </>
                        ) : (
                          <>
                            ........................................
                            <br />
                            ........................................
                          </>
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            );
          })()}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال السادس : تأمّل الشكلين التاليين، ثم حدّد نوع حركة الصفائح (درجتان)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "14px",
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
              السؤال السادس : تأمّل الشكلين التاليين، ثم حدّد نوع حركة الصفائح الأرضية :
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
            const isRevealed = showAllAnswers || revealedItems["q6_plates"];
            return (
              <div
                onClick={() => toggleItem("q6_plates")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px 20px",
                  background: "#ffffff",
                  cursor: "pointer",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "20px",
                  textAlign: "center",
                }}
              >
                <div>
                  <div dangerouslySetInnerHTML={{ __html: getDivergentPlatesSVG(310, 130) }} />
                  <div style={{ marginTop: "8px", fontWeight: "bold", fontSize: "16px" }}>
                    ( ١ ){" "}
                    <span style={{ color: isRevealed ? "#dc2626" : "#94a3b8" }}>
                      {isRevealed
                        ? "تباعد الصفائح الأرضية"
                        : "........................................"}
                    </span>
                  </div>
                </div>
                <div>
                  <div dangerouslySetInnerHTML={{ __html: getConvergentPlatesSVG(310, 130) }} />
                  <div style={{ marginTop: "8px", fontWeight: "bold", fontSize: "16px" }}>
                    ( ٢ ){" "}
                    <span style={{ color: isRevealed ? "#dc2626" : "#94a3b8" }}>
                      {isRevealed
                        ? "تقارب الصفائح الأرضية"
                        : "........................................"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال السابع : ضع علامة ( ✓ ) أو ( ✗ ) (درجتان)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "14px",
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
              السؤال السابع : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :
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
                  <th style={{ border: "1px solid #000", padding: "8px 14px", textAlign: "right" }}>
                    العبارة
                  </th>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "90px" }}>
                    العلامة
                  </th>
                </tr>
              </thead>
              <tbody>
                {q7TrueFalse.map((tf) => {
                  const isRevealed = showAllAnswers || revealedItems[`q7_${tf.id}`];
                  return (
                    <tr
                      key={tf.id}
                      onClick={() => toggleItem(`q7_${tf.id}`)}
                      style={{
                        cursor: "pointer",
                        backgroundColor: isRevealed
                          ? tf.correctAnswer
                            ? "#f0fdf4"
                            : "#fef2f2"
                          : "transparent",
                      }}
                    >
                      <td style={{ border: "1px solid #000", padding: "8px" }}>{tf.id}</td>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "8px 14px",
                          textAlign: "right",
                          fontWeight: "bold",
                        }}
                      >
                        {tf.statement}
                      </td>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "8px",
                          fontWeight: "bold",
                          fontSize: "17px",
                        }}
                      >
                        {isRevealed ? (
                          <span style={{ color: tf.correctAnswer ? "#16a34a" : "#dc2626" }}>
                            ( {tf.correctAnswer ? "✓" : "✗"} )
                          </span>
                        ) : (
                          <span style={{ color: "#94a3b8" }}>( &nbsp;&nbsp; )</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Note (AGENTS.md Rule 11 Mandatory Standard) */}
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

