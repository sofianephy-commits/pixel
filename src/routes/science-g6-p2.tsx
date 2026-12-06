import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/science-g6-p2")({
  head: () => ({
    meta: [
      { title: "اختبار علوم سادس ابتدائي الفترة الثانية 1448 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة العلوم للصف السادس الابتدائي - الفترة الثانية - الفصل الدراسي الأول للعام الدراسي 1448 هـ",
      },
    ],
  }),
  component: ScienceG6P2Page,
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

// Q4 Digestive System Image Diagram
const getDigestiveSystemSVG = (width = 270, height = 185) =>
  `<img src="/science_m2_assets/g6_q4_digestive_system.png" alt="الجهاز الهضمي" style="width: ${width}px; height: ${height}px; object-fit: contain; display: block; margin: 0 auto;" />`;

// Q5 Energy Pyramid & Food Chain Image Diagram
const getFoodChainAndPyramidSVGExact = (width = 620, height = 104) =>
  `<img src="/science_m2_assets/g6_q5_food_pyramid.png" alt="هرم الطاقة والسلسلة الغذائية" style="width: 100%; max-width: ${width}px; height: auto; max-height: ${height + 16}px; object-fit: contain; display: block; margin: 0 auto;" />`;

/* =========================================================================
   2. EXAM DATA (GRADE 6 SCIENCE - PERIOD 2 - 1448 AH)
   Strict adherence to MASCULINE voice ONLY (أكمل، صِل، ضع، اكتب، أجب، اختر، قارن)
   Strict adherence to NO theoretical explanations in Science
   ========================================================================= */

// Question 1: Fill in the blanks (4 marks)
const q1WordBank = ["الأربطة", "التلقيح الخلطي", "الهرمونات", "الشعيرات الجذرية"];
const q1Blanks = [
  {
    id: 1,
    textBefore: "انتقال حبوب اللقاح من متك زهرة إلى ميسم زهرة أخرى من النوع نفسه يسمى",
    answer: "التلقيح الخلطي",
  },
  {
    id: 2,
    textBefore: "تراكيب تزيد من مساحة سطح الجذر لامتصاص الماء والأملاح المعدنية تسمى",
    answer: "الشعيرات الجذرية",
  },
  {
    id: 3,
    textBefore: "ترتبط العظام بعضها ببعض بواسطة",
    answer: "الأربطة",
  },
  {
    id: 4,
    textBefore: "المواد الكيميائية التي تفرزها الغدد الصماء تسمى",
    answer: "الهرمونات",
  },
];

// Question 2: Matching Body System to Function (2 marks)
const q2Matching = [
  {
    id: 1,
    system: "١- الجهاز الهضمي",
    correctNum: "٢",
    func: "تبادل الغازات.",
  },
  {
    id: 2,
    system: "٢- الجهاز التنفسي",
    correctNum: "٤",
    func: "التخلص من الفضلات.",
  },
  {
    id: 3,
    system: "٣- جهاز الدوران",
    correctNum: "١",
    func: "تفتيت الغذاء إلى أجزاء صغيرة يمكن امتصاصها.",
  },
  {
    id: 4,
    system: "٤- الجهاز الإخراجي",
    correctNum: "٣",
    func: "نقل الأكسجين والمواد الغذائية.",
  },
];

// Question 3: True / False (2 marks) - ONLY ( ✓ ) or ( ✗ )
const q3TrueFalse = [
  {
    id: 1,
    statement: "جميع المخلوقات الحية الدقيقة ضارة بالإنسان.",
    correctAnswer: false,
  },
  {
    id: 2,
    statement: "يعد الصنوبر من النباتات معراة البذور.",
    correctAnswer: true,
  },
  {
    id: 3,
    statement: "تستخدم بعض أنواع البكتيريا في صناعة اللبن.",
    correctAnswer: true,
  },
  {
    id: 4,
    statement: "جميع الفطريات وحيدة الخلية.",
    correctAnswer: false,
  },
];

// Question 4: Digestive System Labels (2 marks)
const q4Labels = [
  { id: 1, arabicNum: "١", answer: "المريء" },
  { id: 2, arabicNum: "٢", answer: "المعدة" },
  { id: 3, arabicNum: "٣", answer: "الأمعاء الدقيقة" },
  { id: 4, arabicNum: "٤", answer: "الأمعاء الغليظة" },
];

// Question 5: Food Chain + Energy Pyramid (3 marks)
const q5Blanks = [
  {
    id: 1,
    before: "تداخل مجموعة من السلاسل الغذائية يسمى",
    answer: "الشبكة الغذائية",
    after: ".",
  },
  {
    id: 2,
    before: "كلما اتجهنا إلى أعلى الهرم",
    answer: "تقل",
    after: "كمية الطاقة.",
  },
  {
    id: 3,
    before: "توجد معظم الطاقة في",
    answer: "قاعدة",
    after: "الهرم.",
  },
];

// Question 6: MCQs (3 marks - 3 items)
const q6MCQs = [
  {
    id: 1,
    questionText: "١) أي النباتات الآتية يخزن غذاءً في جذوره؟",
    options: ["القمح", "العنب", "التفاح", "الجزر"],
    correctIndex: 3, // د) الجزر
  },
  {
    id: 2,
    questionText: "٢) أي الأجهزة الآتية ينقل الأكسجين إلى جميع أجزاء الجسم؟",
    options: ["الجهاز الهضمي", "الجهاز التنفسي", "جهاز الدوران", "الجهاز الإخراجي"],
    correctIndex: 2, // جـ) جهاز الدوران
  },
  {
    id: 3,
    questionText: "٣) أي المخلوقات الحية الدقيقة الآتية يسبب مرض القدم الرياضي؟",
    options: ["الفطريات", "الفيروسات", "الطلائعيات", "البكتيريا"],
    correctIndex: 0, // أ) الفطريات
  },
];

// Question 7: Fish vs Rabbit Comparison (2 marks)
const q7ComparisonRows = [
  {
    aspect: "طريقة التكاثر",
    fish: "وضع البيض",
    rabbit: "الولادة",
  },
  {
    aspect: "طريقة التنفس",
    fish: "الخياشيم",
    rabbit: "الرئتين",
  },
];

// Question 8: Fill in the blanks (2 marks)
const q8WordBank = ["اللحاء", "الانشطار الثنائي", "الأعصاب", "الدوران المفتوح"];
const q8Blanks = [
  {
    id: 1,
    before: "جهاز الدوران الذي يدفع الدم مباشرة في تجاويف الجسم يسمى",
    answer: "الدوران المفتوح",
    after: ".",
  },
  {
    id: 2,
    before: "تتكاثر البكتيريا بطريقة",
    answer: "الانشطار الثنائي",
    after: ".",
  },
  {
    id: 3,
    before: "يتكون الجهاز العصبي من الدماغ والحبل الشوكي و",
    answer: "الأعصاب",
    after: ".",
  },
  {
    id: 4,
    before: "النسيج الذي ينقل الغذاء من الأوراق إلى باقي أجزاء النبات يسمى",
    answer: "اللحاء",
    after: ".",
  },
];

/* =========================================================================
   3. PDF GENERATION LOGIC (EXACT 2 BALANCED PAGES - 10mm MARGINS)
   ========================================================================= */

function generateScienceG6P2PDF(isAnswerKey: boolean) {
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
  <title>اختبار علوم سادس ابتدائي - الفترة الثانية - ${titleSuffix}</title>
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
      justify-content: space-around;
      gap: 6px;
      margin: 4px 0;
    }
    .word-pill {
      border: 1.3px solid #0d9488;
      border-radius: 999px;
      padding: 1px 12px;
      font-weight: bold;
      font-size: 11.5px;
      background: #f0fdfa;
    }
    .prompt-box {
      border: 1px solid #000000;
      border-radius: 4px;
      background: #ffffff;
      margin-top: 3px;
      padding: 4px 8px;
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
      padding: 3px 6px;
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
      padding: 3px 7px;
      font-weight: bold;
      font-size: 12px;
      border-bottom: 1px solid #cbd5e1;
    }
    .mcq-options-grid {
      display: grid;
      width: 100%;
      background: #ffffff;
      direction: rtl;
    }
    .mcq-option {
      padding: 3px 4px;
      font-size: 11.5px;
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
  <!-- PAGE 1: HEADER + Q1 (BLANKS) + Q2 (MATCH) + Q3 (T/F) + Q4 (DIGESTIVE)     -->
  <!-- ========================================================================= -->
  <div class="page-container">
    <div class="page-content">

      <!-- Official Exam Header Table -->
      <table style="width: 100%; border-collapse: collapse; border: 1.5px solid #000000; font-family: 'Calibri', sans-serif; text-align: center; margin-bottom: 5px;">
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
              الصف: السادس الابتدائي
            </td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 2px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 11.5px;">
              الزمن: ......
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Q1: Fill in the blanks -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : أكمل الفراغات الآتية بما يناسبها :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      <div class="prompt-box">
        <div class="word-bank">
          ${q1WordBank.map((w) => `<span class="word-pill">${w}</span>`).join("")}
        </div>
        <div style="font-size: 11.8px; line-height: 1.55;">
          ${q1Blanks
            .map(
              (b) => `
            <div>
              ${b.id}. ${b.textBefore}
              <span style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
                ${isAnswerKey ? b.answer : "........................."}
              </span> .
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <!-- Q2: Matching -->
      <div class="section-header">
        <h3 class="section-title">السؤال الثاني : صِل الجهاز بوظيفته المناسبة :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <table class="custom-table">
        <tr>
          <th style="width: 34%;">الجهاز</th>
          <th style="width: 12%;">الرقم</th>
          <th style="width: 54%;">الوظيفة</th>
        </tr>
        ${q2Matching
          .map(
            (m) => `
          <tr>
            <td style="text-align: right; font-weight: bold;">${m.system}</td>
            <td style="font-weight: bold; font-size: 13px; color: ${
              isAnswerKey ? "#dc2626" : "#000"
            }; background: ${isAnswerKey ? "#fef2f2" : "#fff"};">
              ( ${isAnswerKey ? m.correctNum : "&nbsp;&nbsp;"} )
            </td>
            <td style="text-align: right;">${m.func}</td>
          </tr>
        `
          )
          .join("")}
      </table>

      <!-- Q3: True/False -->
      <div class="section-header">
        <h3 class="section-title">السؤال الثالث : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :</h3>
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
        ${q3TrueFalse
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

      <!-- Q4: Digestive System Labels -->
      <div class="section-header">
        <h3 class="section-title">السؤال الرابع : اكتب البيانات على الرسم الآتي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <div class="prompt-box">
        <div style="display: flex; align-items: center; gap: 14px;">
          <div style="flex: 1;">
            <table class="custom-table" style="margin: 0;">
              ${q4Labels
                .map(
                  (lbl) => `
                <tr>
                  <td style="width: 22%; font-weight: bold; background: #f8fafc;">${lbl.arabicNum} -</td>
                  <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
                    ${isAnswerKey ? lbl.answer : ".............................."}
                  </td>
                </tr>
              `
                )
                .join("")}
            </table>
          </div>
          <div style="flex-shrink: 0;">
            ${getDigestiveSystemSVG(245, 168)}
          </div>
        </div>
      </div>

    </div>

    <div class="footer-bar">
      <span>اختبار مادة العلوم - الصف السادس الابتدائي - الفصل الدراسي الأول</span>
      <span>الصفحة ( ١ ) من ( ٢ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: Q5 (ECOLOGY) + Q6 (MCQs) + Q7 (COMPARISON) + Q8 (BLANKS)          -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- Q5: Food Chain & Pyramid -->
      <div class="section-header" style="margin-top: 0;">
        <h3 class="section-title">السؤال الخامس : أجب عما يأتي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      <div class="prompt-box">
        ${getFoodChainAndPyramidSVGExact(620, 102)}
        <div style="font-weight: bold; font-size: 11.8px; margin: 4px 0 2px 0; text-decoration: underline;">
          أ- أكمل الجدول من الشكل السابق : ( ١,٥ درجة )
        </div>
        <table class="custom-table">
          <tr>
            <th style="width: 25%;">المنتجات</th>
            <th style="width: 50%;">المستهلكات</th>
            <th style="width: 25%;">المحللات</th>
          </tr>
          <tr>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
              ${isAnswerKey ? "أعشاب" : "...................."}
            </td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
              ${isAnswerKey ? "جرادة - ضفدع - أفعى - صقر" : "........................................"}
            </td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
              ${isAnswerKey ? "فطريات" : "...................."}
            </td>
          </tr>
        </table>

        <div style="font-weight: bold; font-size: 11.8px; margin: 5px 0 2px 0; text-decoration: underline;">
          ب- أكمل الفراغات الآتية : ( ١,٥ درجة )
        </div>
        <div style="font-size: 11.8px; line-height: 1.5;">
          ${q5Blanks
            .map(
              (b) => `
            <div>
              ${b.id}- ${b.before}
              <span style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
                ${isAnswerKey ? b.answer : "........................"}
              </span> ${b.after}
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <!-- Q6: MCQs -->
      <div class="section-header" style="margin-top: 8px;">
        <h3 class="section-title">السؤال السادس : اختر الإجابة الصحيحة مما يلي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      ${q6MCQs
        .map(
          (q) => `
        <div class="mcq-box">
          <div class="mcq-question-bar">${q.questionText}</div>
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

      <!-- Q7: Comparison Fish vs Rabbit -->
      <div class="section-header" style="margin-top: 8px;">
        <h3 class="section-title">السؤال السابع : قارن بين الحيوانين الآتيين من حيث طريقة التكاثر وطريقة التنفس :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <table class="custom-table">
        <tr>
          <th style="width: 26%;">وجه المقارنة</th>
          <th style="width: 37%;">
            <div style="display: flex; align-items: center; justify-content: center; gap: 6px;">
              <span>السمكة</span>
              <img src="/science_m2_assets/g6_q7_fish.png" alt="السمكة" style="height: 28px; width: auto; object-fit: contain; mix-blend-mode: multiply;" />
            </div>
          </th>
          <th style="width: 37%;">
            <div style="display: flex; align-items: center; justify-content: center; gap: 6px;">
              <span>الأرنب</span>
              <img src="/science_m2_assets/g6_q7_rabbit.png" alt="الأرنب" style="height: 28px; width: auto; object-fit: contain; mix-blend-mode: multiply;" />
            </div>
          </th>
        </tr>
        ${q7ComparisonRows
          .map(
            (r) => `
          <tr>
            <td style="font-weight: bold; background: #f8fafc;">${r.aspect}</td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
              ${isAnswerKey ? r.fish : "...................."}
            </td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
              ${isAnswerKey ? r.rabbit : "...................."}
            </td>
          </tr>
        `
          )
          .join("")}
      </table>

      <!-- Q8: Fill in the blanks -->
      <div class="section-header" style="margin-top: 8px;">
        <h3 class="section-title">السؤال الثامن : أكمل الفراغات الآتية بما يناسبها :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <div class="prompt-box">
        <div class="word-bank">
          ${q8WordBank.map((w) => `<span class="word-pill">${w}</span>`).join("")}
        </div>
        <div style="font-size: 11.8px; line-height: 1.55;">
          ${q8Blanks
            .map(
              (b) => `
            <div>
              ${b.id}. ${b.before}
              <span style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
                ${isAnswerKey ? b.answer : "........................."}
              </span> ${b.after}
            </div>
          `
            )
            .join("")}
        </div>
      </div>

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

function ScienceG6P2Page() {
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
        onClick={() => generateScienceG6P2PDF(true)}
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
        onClick={() => generateScienceG6P2PDF(false)}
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
          pageId="science-g6-p2"
          subject="علوم"
          grade="السادس الابتدائي"
          time="......"
          defaultTitle="اختبار مادة العلوم: الفترة الثانية العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الثانية"
        />

        {/* Separator Line */}
        <div style={{ borderBottom: "2px solid #000000", margin: "20px 0" }} />

        {/* =================================================================
            السؤال الأول : أكمل الفراغات الآتية بما يناسبها (٤ درجات)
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
              السؤال الأول : أكمل الفراغات الآتية بما يناسبها :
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
            {/* Word Bank */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-around",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: "16px",
              }}
            >
              {q1WordBank.map((w, idx) => (
                <span
                  key={idx}
                  style={{
                    border: "1.5px solid #0d9488",
                    borderRadius: "999px",
                    padding: "3px 18px",
                    fontWeight: "bold",
                    backgroundColor: "#f0fdfa",
                  }}
                >
                  {w}
                </span>
              ))}
            </div>

            {/* Blanks List */}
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
                    {b.id}. {b.textBefore}{" "}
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
            السؤال الثاني : صِل الجهاز بوظيفته المناسبة (درجتان)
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
              السؤال الثاني : صِل الجهاز بوظيفته المناسبة :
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
                backgroundColor: "#ffffff",
                border: "1.5px solid #000000",
                textAlign: "center",
              }}
            >
              <thead>
                <tr style={{ backgroundColor: "#f1f5f9" }}>
                  <th style={{ border: "1px solid #000", padding: "8px 14px", width: "34%", textAlign: "right" }}>
                    الجهاز
                  </th>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "12%" }}>الرقم</th>
                  <th style={{ border: "1px solid #000", padding: "8px 14px", width: "54%", textAlign: "right" }}>
                    الوظيفة
                  </th>
                </tr>
              </thead>
              <tbody>
                {q2Matching.map((m) => {
                  const isRevealed = showAllAnswers || revealedItems[`q2_${m.id}`];
                  return (
                    <tr
                      key={m.id}
                      onClick={() => toggleItem(`q2_${m.id}`)}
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
                        {m.system}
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
                      <td style={{ border: "1px solid #000", padding: "10px 14px", textAlign: "right" }}>
                        {m.func}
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
            السؤال الثالث : ضع علامة ( ✓ ) أو ( ✗ ) (درجتان)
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
              السؤال الثالث : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :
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
                {q3TrueFalse.map((tf) => {
                  const isRevealed = showAllAnswers || revealedItems[`q3_${tf.id}`];
                  return (
                    <tr
                      key={tf.id}
                      onClick={() => toggleItem(`q3_${tf.id}`)}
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

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الرابع : اكتب البيانات على الرسم الآتي (درجتان)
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
              السؤال الرابع : اكتب البيانات على الرسم الآتي :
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
            const isRevealed = showAllAnswers || revealedItems["q4_digestive"];
            return (
              <div
                onClick={() => toggleItem("q4_digestive")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px 20px",
                  background: "#ffffff",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "20px",
                }}
              >
                <div style={{ flex: 1, minWidth: "240px" }}>
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      border: "1.5px solid #000",
                      textAlign: "center",
                    }}
                  >
                    <tbody>
                      {q4Labels.map((lbl) => (
                        <tr key={lbl.id}>
                          <td
                            style={{
                              border: "1px solid #000",
                              padding: "10px",
                              width: "24%",
                              fontWeight: "bold",
                              backgroundColor: "#f8fafc",
                            }}
                          >
                            {lbl.arabicNum} -
                          </td>
                          <td
                            style={{
                              border: "1px solid #000",
                              padding: "10px",
                              fontWeight: "bold",
                              color: isRevealed ? "#dc2626" : "#94a3b8",
                              backgroundColor: isRevealed ? "#fef2f2" : "#ffffff",
                            }}
                          >
                            {isRevealed ? lbl.answer : ".............................."}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div
                  style={{ flexShrink: 0, margin: "0 auto" }}
                  dangerouslySetInnerHTML={{ __html: getDigestiveSystemSVG(290, 200) }}
                />
              </div>
            );
          })()}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الخامس : أجب عما يأتي (٣ درجات)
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
              السؤال الخامس : أجب عما يأتي :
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
            {/* Food Chain + Energy Pyramid Diagram */}
            <div
              style={{ marginBottom: "16px" }}
              dangerouslySetInnerHTML={{
                __html: getFoodChainAndPyramidSVGExact(760, 126),
              }}
            />

            {/* Part A */}
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
              أ- أكمل الجدول من الشكل السابق: ( ١,٥ درجة )
            </div>
            {(() => {
              const isRevealed = showAllAnswers || revealedItems["q5_table"];
              return (
                <table
                  onClick={() => toggleItem("q5_table")}
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    border: "1.5px solid #000",
                    textAlign: "center",
                    marginBottom: "18px",
                    cursor: "pointer",
                  }}
                >
                  <thead>
                    <tr style={{ backgroundColor: "#f1f5f9" }}>
                      <th style={{ border: "1px solid #000", padding: "8px", width: "25%" }}>
                        المنتجات
                      </th>
                      <th style={{ border: "1px solid #000", padding: "8px", width: "50%" }}>
                        المستهلكات
                      </th>
                      <th style={{ border: "1px solid #000", padding: "8px", width: "25%" }}>
                        المحللات
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "10px",
                          fontWeight: "bold",
                          color: isRevealed ? "#dc2626" : "#94a3b8",
                        }}
                      >
                        {isRevealed ? "أعشاب" : "...................."}
                      </td>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "10px",
                          fontWeight: "bold",
                          color: isRevealed ? "#dc2626" : "#94a3b8",
                        }}
                      >
                        {isRevealed
                          ? "جرادة - ضفدع - أفعى - صقر"
                          : "........................................"}
                      </td>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "10px",
                          fontWeight: "bold",
                          color: isRevealed ? "#dc2626" : "#94a3b8",
                        }}
                      >
                        {isRevealed ? "فطريات" : "...................."}
                      </td>
                    </tr>
                  </tbody>
                </table>
              );
            })()}

            {/* Part B */}
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
              ب- أكمل الفراغات الآتية: ( ١,٥ درجة )
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {q5Blanks.map((b) => {
                const isRevealed = showAllAnswers || revealedItems[`q5_b_${b.id}`];
                return (
                  <div
                    key={b.id}
                    onClick={() => toggleItem(`q5_b_${b.id}`)}
                    style={{
                      padding: "8px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      backgroundColor: isRevealed ? "#f0fdf4" : "#f8fafc",
                      border: isRevealed ? "1px solid #86efac" : "1px solid #e2e8f0",
                    }}
                  >
                    {b.id}- {b.before}{" "}
                    <span
                      style={{
                        fontWeight: "bold",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                      }}
                    >
                      {isRevealed ? b.answer : "........................"}
                    </span>{" "}
                    {b.after}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال السادس : اختر الإجابة الصحيحة مما يلي (٣ درجات)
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
              السؤال السادس : اختر الإجابة الصحيحة مما يلي :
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

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {q6MCQs.map((q) => {
              const isRevealed = showAllAnswers || revealedItems[`q6_${q.id}`];

              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`q6_${q.id}`)}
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
                    }}
                  >
                    {q.questionText}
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
            السؤال السابع : قارن بين السمكة والأرنب (درجتان)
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
              السؤال السابع : قارن بين الحيوانين الآتيين من حيث طريقة التكاثر وطريقة التنفس :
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
                <th style={{ border: "1px solid #000", padding: "10px", width: "26%" }}>
                  وجه المقارنة
                </th>
                <th style={{ border: "1px solid #000", padding: "8px 10px", width: "37%" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                    <span>السمكة</span>
                    <img
                      src="/science_m2_assets/g6_q7_fish.png"
                      alt="السمكة"
                      style={{ height: "34px", width: "auto", objectFit: "contain", mixBlendMode: "multiply" }}
                    />
                  </div>
                </th>
                <th style={{ border: "1px solid #000", padding: "8px 10px", width: "37%" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                    <span>الأرنب</span>
                    <img
                      src="/science_m2_assets/g6_q7_rabbit.png"
                      alt="الأرنب"
                      style={{ height: "34px", width: "auto", objectFit: "contain", mixBlendMode: "multiply" }}
                    />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {q7ComparisonRows.map((row, idx) => {
                const isRevealed = showAllAnswers || revealedItems[`q7_${idx}`];
                return (
                  <tr
                    key={idx}
                    onClick={() => toggleItem(`q7_${idx}`)}
                    style={{ cursor: "pointer" }}
                  >
                    <td
                      style={{
                        border: "1px solid #000",
                        padding: "10px",
                        fontWeight: "bold",
                        backgroundColor: "#f8fafc",
                      }}
                    >
                      {row.aspect}
                    </td>
                    <td
                      style={{
                        border: "1px solid #000",
                        padding: "10px",
                        fontWeight: "bold",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                        backgroundColor: isRevealed ? "#fef2f2" : "#ffffff",
                      }}
                    >
                      {isRevealed ? row.fish : "...................."}
                    </td>
                    <td
                      style={{
                        border: "1px solid #000",
                        padding: "10px",
                        fontWeight: "bold",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                        backgroundColor: isRevealed ? "#fef2f2" : "#ffffff",
                      }}
                    >
                      {isRevealed ? row.rabbit : "...................."}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثامن : أكمل الفراغات الآتية بما يناسبها (درجتان)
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
              السؤال الثامن : أكمل الفراغات الآتية بما يناسبها :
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

          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "16px 20px",
              background: "#ffffff",
            }}
          >
            {/* Word Bank */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-around",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: "16px",
              }}
            >
              {q8WordBank.map((w, idx) => (
                <span
                  key={idx}
                  style={{
                    border: "1.5px solid #0d9488",
                    borderRadius: "999px",
                    padding: "3px 18px",
                    fontWeight: "bold",
                    backgroundColor: "#f0fdfa",
                  }}
                >
                  {w}
                </span>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {q8Blanks.map((b) => {
                const isRevealed = showAllAnswers || revealedItems[`q8_${b.id}`];
                return (
                  <div
                    key={b.id}
                    onClick={() => toggleItem(`q8_${b.id}`)}
                    style={{
                      padding: "8px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      backgroundColor: isRevealed ? "#f0fdf4" : "#f8fafc",
                      border: isRevealed ? "1px solid #86efac" : "1px solid #e2e8f0",
                    }}
                  >
                    {b.id}. {b.before}{" "}
                    <span
                      style={{
                        fontWeight: "bold",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                      }}
                    >
                      {isRevealed ? b.answer : "........................."}
                    </span>{" "}
                    {b.after}
                  </div>
                );
              })}
            </div>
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

