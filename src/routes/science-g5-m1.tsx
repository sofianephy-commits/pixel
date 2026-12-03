import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/science-g5-m1")({
  head: () => ({
    meta: [
      { title: "اختبار علوم خامس ابتدائي الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة العلوم للصف الخامس الابتدائي - الفترة الأولى - الفصل الدراسي الأول للعام الدراسي 1448 هـ" },
    ],
  }),
  component: ScienceG5M1Page,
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
   2. EXAM DATA (GRADE 5 SCIENCE - PERIOD 1)
   ========================================================================= */

// Question 1: True / False (5 items - 5 marks)
const sciG5TrueFalse = [
  {
    id: 1,
    statement: "تستخدم الصفات المشتركة بين المخلوقات الحية في تصنيفها .",
    correctAnswer: true,
  },
  {
    id: 2,
    statement: "ينتج عن التكاثر مخلوقات حية جديدة مما يساعد على استمرار النوع .",
    correctAnswer: true,
  },
  {
    id: 3,
    statement: "النباتات اللاوعائية لها أنابيب تنقل الماء والغذاء إلى جميع أجزائها .",
    correctAnswer: false,
  },
  {
    id: 4,
    statement: "أصغر مستوى في تصنيف المخلوقات الحية هو الطائفة .",
    correctAnswer: false,
  },
  {
    id: 5,
    statement: "يعتبر التبرعم من أمثلة التكاثر اللاجنسي .",
    correctAnswer: true,
  },
];

// Question 2: Vascular vs Nonvascular Plants Comparison (4 marks)
const sciG5PlantComparison = [
  {
    aspect: "وجود الأنابيب الناقلة",
    vascular: "يوجد",
    nonVascular: "لا يوجد",
  },
  {
    aspect: "مثال",
    vascular: "الأشجار",
    nonVascular: "الحزازيات",
  },
];

// Question 3: Butterfly Life Cycle Ordering & Metamorphosis Blanks (4 marks: 2 for order + 2 for blanks)
const sciG5OrderingItems = [
  { id: 1, label: "١", text: "بيضة" },
  { id: 2, label: "٢", text: "يرقة" },
  { id: 3, label: "٣", text: "عذراء" },
  { id: 4, label: "٤", text: "فراشة كاملة" },
];

const sciG5Metamorphosis = [
  {
    id: 1,
    prompt: "يحدث في الفراشة تحول :",
    answer: "كامل",
  },
  {
    id: 2,
    prompt: "يحدث في الجرادة تحول :",
    answer: "ناقص",
  },
];

// Question 4: MCQs (4 items - 4 marks)
const sciG5MCQs = [
  {
    id: 1,
    questionText: "١. خروج الماء على هيئة بخار من أجزاء النبات يسمى :",
    options: ["التبرعم", "التكاثر", "النتح", "التصنيف"],
    correctAnswer: "النتح",
    correctIndex: 2, // ( ج )
  },
  {
    id: 2,
    questionText: "٢. البدائيات والبكتيريا تتكاثر بواسطة :",
    options: ["البذور", "الانقسام", "التبرعم", "التكاثر الخضري"],
    correctAnswer: "الانقسام",
    correctIndex: 1, // ( ب )
  },
  {
    id: 3,
    questionText: "٣. أي من ممالك المخلوقات الحية تشبه خصائص النباتات أحياناً والحيوانات أحياناً أخرى :",
    options: ["الطلائعيات", "البكتيريا", "البدائيات", "الفطريات"],
    correctAnswer: "الطلائعيات",
    correctIndex: 0, // ( أ )
  },
  {
    id: 4,
    questionText: "٤. ما نوع التكاثر في الهيدرا :",
    options: ["انقسام", "تجدد", "تكاثر خضري", "تبرعم"],
    correctAnswer: "تبرعم",
    correctIndex: 3, // ( د )
  },
];

// Question 5: Fill in the Blanks (3 items - 3 marks)
const sciG5FillBlanks = [
  {
    id: 1,
    promptBefore: "انتقال حبوب اللقاح من السداة إلى الكربلة يسمى",
    answer1: "التلقيح",
    promptAfter: "",
    isDouble: false,
  },
  {
    id: 2,
    promptBefore: "من طرق التكاثر اللاجنسي",
    answer1: "التبرعم",
    promptAfter: "",
    isDouble: false,
  },
  {
    id: 3,
    promptBefore: "تنقسم النباتات الوعائية إلى قسمين",
    answer1: "البذرية",
    promptMiddle: "و",
    answer2: "اللابذرية",
    promptAfter: "",
    isDouble: true,
  },
];

/* =========================================================================
   3. PDF GENERATION LOGIC (EXACT 2 BALANCED PAGES)
   ========================================================================= */

function generateScienceG5M1PDF(isAnswerKey: boolean) {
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
  <title>اختبار علوم خامس ابتدائي - الفترة الأولى - ${titleSuffix}</title>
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
      margin-bottom: 7px;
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
  <!-- PAGE 1: EXAM HEADER + QUESTION 1 (TRUE/FALSE) + Q2 (COMPARISON) + Q3 (ORDER)-->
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
              الصف: الخامس الابتدائي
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
      <!-- QUESTION 1: TRUE / FALSE (5 MARKS)                                -->
      <!-- ================================================================= -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٥</span>
        </div>
      </div>

      <table class="custom-table" style="margin-bottom: 8px;">
        <tr>
          <th style="width: 8%;">م</th>
          <th style="width: 78%; text-align: right; padding-right: 10px;">العبارة</th>
          <th style="width: 14%;">العلامة</th>
        </tr>
        ${sciG5TrueFalse.map((item) => `
          <tr>
            <td>${item.id}</td>
            <td style="text-align: right; padding-right: 10px; font-weight: bold;">${item.statement}</td>
            <td style="font-weight: bold; font-size: 13.5px; color: ${isAnswerKey ? (item.correctAnswer ? "#15803d" : "#dc2626") : "#000000"}; background: ${isAnswerKey ? (item.correctAnswer ? "#dcfce7" : "#fee2e2") : "transparent"}; white-space: nowrap; direction: ltr; text-align: center;">
              ${isAnswerKey ? `( ${item.correctAnswer ? "✓" : "✗"} )` : "( &nbsp;&nbsp;&nbsp; )"}
            </td>
          </tr>
        `).join("")}
      </table>

      <!-- ================================================================= -->
      <!-- QUESTION 2: COMPARISON (4 MARKS)                                  -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 6px;">
        <h3 class="section-title">السؤال الثاني : قارن بين النباتات الوعائية واللاوعائية فيما يلي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      <table class="custom-table" style="margin-bottom: 8px;">
        <tr>
          <th style="width: 34%;">وجه المقارنة</th>
          <th style="width: 33%;">نباتات وعائية</th>
          <th style="width: 33%;">نباتات لا وعائية</th>
        </tr>
        ${sciG5PlantComparison.map((row) => `
          <tr>
            <td style="font-weight: bold; background: #f8fafc;">${row.aspect}</td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"};">
              ${isAnswerKey ? row.vascular : "..................................."}
            </td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"};">
              ${isAnswerKey ? row.nonVascular : "..................................."}
            </td>
          </tr>
        `).join("")}
      </table>

      <!-- ================================================================= -->
      <!-- QUESTION 3: ORDERING & METAMORPHOSIS BLANKS (2 MARKS)             -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 6px;">
        <h3 class="section-title">السؤال الثالث : رتّب دورة حياة الفراشة ثم أكمل الفراغات :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <!-- Word Bank -->
      <div style="text-align: center; font-weight: bold; font-size: 13px; color: #1e3a8a; margin: 4px 0 6px 0; background: #eff6ff; border: 1px dashed #3b82f6; border-radius: 4px; padding: 4px 8px;">
        (( يرقة &nbsp; _ &nbsp; فراشة كاملة &nbsp; _ &nbsp; بيضة &nbsp; _ &nbsp; عذراء ))
      </div>

      <!-- Ordering 4 boxes -->
      <table class="custom-table" style="margin-bottom: 6px;">
        <tr>
          <th style="width: 25%;">١ - ...............</th>
          <th style="width: 25%;">٢ - ...............</th>
          <th style="width: 25%;">٣ - ...............</th>
          <th style="width: 25%;">٤ - ...............</th>
        </tr>
        <tr>
          <td style="font-weight: bold; font-size: 13px; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; padding: 6px;">
            ${isAnswerKey ? "١ - بيضة" : "١ - ........................"}
          </td>
          <td style="font-weight: bold; font-size: 13px; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; padding: 6px;">
            ${isAnswerKey ? "٢ - يرقة" : "٢ - ........................"}
          </td>
          <td style="font-weight: bold; font-size: 13px; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; padding: 6px;">
            ${isAnswerKey ? "٣ - عذراء" : "٣ - ........................"}
          </td>
          <td style="font-weight: bold; font-size: 13px; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; padding: 6px;">
            ${isAnswerKey ? "٤ - فراشة كاملة" : "٤ - ........................"}
          </td>
        </tr>
      </table>

      <!-- Metamorphosis blanks -->
      <table class="custom-table" style="margin-top: 4px;">
        ${sciG5Metamorphosis.map((item) => `
          <tr>
            <td style="width: 45%; text-align: right; padding-right: 12px; font-weight: bold; background: #f8fafc;">${item.prompt}</td>
            <td style="width: 55%; font-weight: bold; font-size: 13px; text-align: center; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"};">
              ${isAnswerKey ? item.answer : "..................................................."}
            </td>
          </tr>
        `).join("")}
      </table>

    </div>

    <!-- Page 1 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة العلوم - الصف الخامس الابتدائي</span>
      <span>${isAnswerKey ? "نموذج الإجابة" : "الصفحة (١) من (٢)"}</span>
      <span>الفصل الدراسي الأول - الفترة الأولى ١٤٤٨ هـ</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: QUESTION 4 (MCQS) + QUESTION 5 (FILL IN BLANKS)                   -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- ================================================================= -->
      <!-- QUESTION 4: MCQs (4 MARKS)                                        -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 0;">
        <h3 class="section-title">السؤال الرابع : اختر الإجابة الصحيحة علمياً لكل من العبارات التالية :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 7px; margin-top: 4px; margin-bottom: 8px;">
        ${sciG5MCQs.map((q) => {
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
                      ${renderBadgeSVGHTML(letterCodes[oIdx], isCorrect, 15)}
                      <span style="font-size: 12px;">${opt}</span>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <!-- ================================================================= -->
      <!-- QUESTION 5: FILL IN THE BLANKS (3 MARKS)                          -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 6px;">
        <h3 class="section-title">السؤال الخامس : أكمل الفراغات بما يناسبها علمياً :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      <table class="custom-table" style="margin-top: 6px;">
        <tr>
          <th style="width: 8%;">م</th>
          <th style="width: 92%; text-align: right; padding-right: 10px;">العبارة وإكمال الفراغ</th>
        </tr>
        ${sciG5FillBlanks.map((item) => `
          <tr>
            <td style="font-weight: bold;">${item.id}</td>
            <td style="text-align: right; padding: 8px 12px; font-size: 13px; line-height: 1.6;">
              ${!item.isDouble ? `
                <span>${item.promptBefore} : &nbsp;</span>
                <span style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; padding: 2px 10px; border-radius: 3px; border-bottom: 1.5px ${isAnswerKey ? "solid #16a34a" : "dotted #64748b"};">
                  ${isAnswerKey ? item.answer1 : "..................................."}
                </span>
              ` : `
                <span>${item.promptBefore} : &nbsp;</span>
                <span style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; padding: 2px 10px; border-radius: 3px; border-bottom: 1.5px ${isAnswerKey ? "solid #16a34a" : "dotted #64748b"};">
                  ${isAnswerKey ? item.answer1 : "..................................."}
                </span>
                <span> &nbsp; ${item.promptMiddle} &nbsp; </span>
                <span style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; padding: 2px 10px; border-radius: 3px; border-bottom: 1.5px ${isAnswerKey ? "solid #16a34a" : "dotted #64748b"};">
                  ${isAnswerKey ? item.answer2 : "..................................."}
                </span>
              `}
            </td>
          </tr>
        `).join("")}
      </table>

    </div>

    <!-- Page 2 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة العلوم - الصف الخامس الابتدائي</span>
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

function ScienceG5M1Page() {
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
        onClick={() => generateScienceG5M1PDF(true)}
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
        onClick={() => generateScienceG5M1PDF(false)}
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
        {/* Exam Official Header */}
        <ExamHeader
          pageId="science-g5-m1"
          subject="علوم"
          grade="الخامس الابتدائي"
          time="......"
          defaultTitle="اختبار مادة العلوم: الفترة الأولى العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الأولى"
        />

        {/* Separator Line */}
        <div style={{ borderBottom: "2px solid #000000", margin: "20px 0" }} />

        {/* =================================================================
            السؤال الأول : ضع علامة صح أو خطأ (٥ درجات)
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
              السؤال الأول : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٥</div>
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
                  <th style={{ border: "1px solid #000", padding: "8px", width: "48px" }}>م</th>
                  <th style={{ border: "1px solid #000", padding: "8px 14px", textAlign: "right" }}>العبارة</th>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "110px" }}>العلامة</th>
                </tr>
              </thead>
              <tbody>
                {sciG5TrueFalse.map((tf) => {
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
            السؤال الثاني : مقارنة النباتات الوعائية واللاوعائية (٤ درجات)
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
              السؤال الثاني : قارن بين النباتات الوعائية واللاوعائية فيما يلي :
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
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "34%" }}>وجه المقارنة</th>
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "33%" }}>نباتات وعائية</th>
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "33%" }}>نباتات لا وعائية</th>
                </tr>
              </thead>
              <tbody>
                {sciG5PlantComparison.map((row, idx) => {
                  const isRevealed = showAllAnswers || revealedItems[`plant_${idx}`];

                  return (
                    <tr
                      key={idx}
                      onClick={() => toggleItem(`plant_${idx}`)}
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
                            {row.vascular}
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
                            {row.nonVascular}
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
            السؤال الثالث : ترتيب دورة حياة الفراشة والفراغات (درجتان)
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
              السؤال الثالث : رتّب دورة حياة الفراشة ثم أكمل الفراغات :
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
            (( يرقة &nbsp; _ &nbsp; فراشة كاملة &nbsp; _ &nbsp; بيضة &nbsp; _ &nbsp; عذراء ))
          </div>

          {/* Ordering row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginBottom: "16px" }}>
            {sciG5OrderingItems.map((item) => {
              const isRevealed = showAllAnswers || revealedItems[`order_${item.id}`];
              return (
                <div
                  key={item.id}
                  onClick={() => toggleItem(`order_${item.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "6px",
                    padding: "10px",
                    textAlign: "center",
                    cursor: "pointer",
                    backgroundColor: isRevealed ? "#f0fdf4" : "#ffffff",
                    borderColor: isRevealed ? "#16a34a" : "#000000",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div style={{ fontSize: "14px", color: "#64748b", marginBottom: "4px", fontWeight: "bold" }}>
                    المرحلة {item.label}
                  </div>
                  <div style={{ fontWeight: "bold", fontSize: "16px", color: isRevealed ? "#15803d" : "#94a3b8" }}>
                    {isRevealed ? `${item.label} - ${item.text}` : `${item.label} - ............`}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Metamorphosis blanks */}
          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "14px 18px",
              background: "#ffffff",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {sciG5Metamorphosis.map((item) => {
              const isRevealed = showAllAnswers || revealedItems[`meta_${item.id}`];
              return (
                <div
                  key={item.id}
                  onClick={() => toggleItem(`meta_${item.id}`)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "8px 12px",
                    borderRadius: "4px",
                    cursor: "pointer",
                    backgroundColor: isRevealed ? "#f0fdf4" : "transparent",
                    transition: "all 0.15s ease",
                  }}
                >
                  <span style={{ fontWeight: "bold", fontSize: "16px" }}>{item.prompt}</span>
                  <span style={{ fontWeight: "bold", fontSize: "16px", color: isRevealed ? "#15803d" : "#64748b" }}>
                    {isRevealed ? (
                      <span
                        style={{
                          background: "#dcfce7",
                          color: "#15803d",
                          padding: "3px 18px",
                          borderRadius: "4px",
                          border: "1.5px solid #16a34a",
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

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الرابع : اختر الإجابة الصحيحة (٤ درجات)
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
              السؤال الرابع : اختر الإجابة الصحيحة علمياً لكل من العبارات التالية :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٤</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {sciG5MCQs.map((q) => {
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
            السؤال الخامس : أكمل الفراغات بما يناسبها (٣ درجات)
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
              السؤال الخامس : أكمل الفراغات بما يناسبها علمياً :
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
              {sciG5FillBlanks.map((item) => {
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
                      {item.promptBefore} :
                    </span>
                    <span style={{ fontWeight: "bold", color: isRevealed ? "#15803d" : "#64748b" }}>
                      {!item.isDouble ? (
                        isRevealed ? (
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
                            {item.answer1}
                          </span>
                        ) : (
                          <span style={{ color: "#94a3b8", letterSpacing: "2px" }}>...................................</span>
                        )
                      ) : (
                        isRevealed ? (
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                            <span
                              style={{
                                background: "#dcfce7",
                                color: "#15803d",
                                padding: "4px 16px",
                                borderRadius: "4px",
                                border: "1.5px solid #16a34a",
                                fontWeight: "bold",
                              }}
                            >
                              {item.answer1}
                            </span>
                            <span>{item.promptMiddle}</span>
                            <span
                              style={{
                                background: "#dcfce7",
                                color: "#15803d",
                                padding: "4px 16px",
                                borderRadius: "4px",
                                border: "1.5px solid #16a34a",
                                fontWeight: "bold",
                              }}
                            >
                              {item.answer2}
                            </span>
                          </span>
                        ) : (
                          <span style={{ color: "#94a3b8", letterSpacing: "2px" }}>
                            ..................... و .....................
                          </span>
                        )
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
