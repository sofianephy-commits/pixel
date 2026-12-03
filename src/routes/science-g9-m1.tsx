import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/science-g9-m1")({
  head: () => ({
    meta: [
      { title: "اختبار علوم ثالث متوسط الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة العلوم للصف الثالث المتوسط - الفترة الأولى - الفصل الدراسي الأول للعام الدراسي 1448 هـ" },
    ],
  }),
  component: ScienceG9M1Page,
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
   2. EXAM DATA (GRADE 9 SCIENCE - PERIOD 1)
   ========================================================================= */

// Question 1: True / False (6 items)
const sciG9TrueFalse = [
  {
    id: 1,
    statement: "يسترشد العلماء عادة بمعرفتهم السابقة لتوقع نتائج تجاربهم .",
    correctAnswer: true,
  },
  {
    id: 2,
    statement: "يُعدّ العلماء إعادة التجربة ضياعاً للوقت .",
    correctAnswer: false,
  },
  {
    id: 3,
    statement: "التسونامي هي موجات بحرية ذات طاقة هائلة قد تتكون نتيجة وقوع زلزال في البحر .",
    correctAnswer: true,
  },
  {
    id: 4,
    statement: "اللابة عبارة عن صهارة ساكنة في باطن الأرض .",
    correctAnswer: false,
  },
  {
    id: 5,
    statement: "تتولد الموجات الزلزالية الأولية في (المركز السطحي للزلازل) .",
    correctAnswer: false,
  },
  {
    id: 6,
    statement: "تُنتج عملية البناء الضوئي الأكسجين والسكر .",
    correctAnswer: true,
  },
];

// Question 2: Multiple Choice Questions (13 items)
interface MCQItem {
  id: number;
  questionText: string;
  options: string[];
  correctAnswer: string;
  correctIndex: number;
}

const sciG9MCQs: MCQItem[] = [
  {
    id: 1,
    questionText: "١/ أي مما يأتي يصف العامل الذي لا يتغير في التجربة ؟",
    options: ["الفرضية", "الثابت", "التابع", "المستقبل"],
    correctAnswer: "الثابت",
    correctIndex: 1,
  },
  {
    id: 2,
    questionText: "٢/ ما سبب تكون براكين جزر هاواي ؟",
    options: ["منطقة الانهدام", "البقعة الساخنة", "حدود الصفائح المتباعدة", "حدود الصفائح المتقاربة"],
    correctAnswer: "البقعة الساخنة",
    correctIndex: 1,
  },
  {
    id: 3,
    questionText: "٣/ أي أنواع اللابة الآتية تنساب بسهولة :",
    options: ["الغنية بالسيليكا", "البازلتية", "المركبة", "الناعمة"],
    correctAnswer: "البازلتية",
    correctIndex: 1,
  },
  {
    id: 4,
    questionText: "٤/ أي مما يأتي موجات مائية تكونت بفعل حدوث زلزال تحت المحيط ؟",
    options: ["الموجات الأولية", "الموجات الثانوية", "الموجات السطحية", "تسونامي"],
    correctAnswer: "تسونامي",
    correctIndex: 3,
  },
  {
    id: 5,
    questionText: "٥/ ما نوع البحث الذي يجيب عن الأسئلة العلمية باختبار الفرضية ؟",
    options: ["البحث الوصفي", "البحث التحليلي", "البحث التجريبي", "البحث التقني"],
    correctAnswer: "البحث التجريبي",
    correctIndex: 2,
  },
  {
    id: 6,
    questionText: "٦/ تسمى الموجات التي يولدها الزلزال وتمر بباطن الأرض وعلى السطح :",
    options: ["موجات الصوت", "موجات الضوء", "موجات الماء", "موجات زلزالية"],
    correctAnswer: "موجات زلزالية",
    correctIndex: 3,
  },
  {
    id: 7,
    questionText: "٧/ ما اسم العملية التي تستعمل فيها الخلية الطاقة لنقل المواد ؟",
    options: ["النقل النشط", "الانتشار", "الخاصية الأسموزية", "النقل السلبي"],
    correctAnswer: "النقل النشط",
    correctIndex: 0,
  },
  {
    id: 8,
    questionText: "٨/ ما الخطوة الأولى التي يجب أن يقوم بها الباحث قبل البدء باستقصائه حول مشكلة ما ؟",
    options: ["جمع المعلومات", "تحليل البيانات", "التحكم بالمتغيرات", "التوصل إلى الاستنتاج"],
    correctAnswer: "جمع المعلومات",
    correctIndex: 0,
  },
  {
    id: 9,
    questionText: "٩/ قام باحث بجمع المعلومات وتسجيلها حول نمو بعض النباتات في الضوء. ما الخطوة التالية التي سيقوم بها الباحث ؟",
    options: ["إجراء التجارب", "صياغة الفرضية", "الاستنتاج", "اختبار الفرضية"],
    correctAnswer: "صياغة الفرضية",
    correctIndex: 1,
  },
  {
    id: 10,
    questionText: "١٠/ أي الموجات الزلزالية الآتية ينتقل في باطن الأرض بسرعة أكبر ؟",
    options: ["الموجات السطحية", "الموجات الثانوية", "الموجات الأولية", "تسونامي"],
    correctAnswer: "الموجات الأولية",
    correctIndex: 2,
  },
  {
    id: 11,
    questionText: "١١/ عند حدوث زلزال وأنت داخل مبنى، ما التصرف الأكثر أماناً ؟",
    options: ["الابتعاد عن النوافذ أو الأشياء القابلة للسقوط", "الوقوف قرب النوافذ لمعرفة ما يحدث", "الركض إلى الخارج بسرعة", "استخدام المصعد للخروج"],
    correctAnswer: "الابتعاد عن النوافذ أو الأشياء القابلة للسقوط",
    correctIndex: 0,
  },
  {
    id: 12,
    questionText: "١٢/ ماذا تسمى المخلوقات القادرة على صنع غذائها بنفسها ؟",
    options: ["المنتجات", "المحللات", "المستهلكات", "آكلات الأعشاب"],
    correctAnswer: "المنتجات",
    correctIndex: 0,
  },
  {
    id: 13,
    questionText: "١٣/ الصدع العادي يحدث بسبب التعرض لقوى :",
    options: ["الضغط", "الشد", "القص", "الدفع"],
    correctAnswer: "الشد",
    correctIndex: 1,
  },
];

// Question 3: Matching Data
const sciG9Matching = [
  {
    id: 1,
    columnA: "١ ) الصدع العادي",
    columnB: "حجمه كبير وله جوانب قليلة الانحدار .",
    correctNumber: "٥",
  },
  {
    id: 2,
    columnA: "٢ ) الصدع الجانبي",
    columnB: "يحدث عندما تتعرض الصخور لإجهادات قص .",
    correctNumber: "٢",
  },
  {
    id: 3,
    columnA: "٣ ) الصدع العكسي",
    columnB: "حجمه متوسط على شكل جبال حادة الجوانب شديدة الانحدار .",
    correctNumber: "٤",
  },
  {
    id: 4,
    columnA: "٤ ) البركان المركب",
    columnB: "يحدث عندما تتعرض الصخور لإجهادات ضغط .",
    correctNumber: "٣",
  },
  {
    id: 5,
    columnA: "٥ ) البركان الدرعي",
    columnB: "يحدث عندما تسحب الصخور من الجانبين تحت تأثير إجهادات الشد .",
    correctNumber: "١",
  },
];

// Question 4: Corrections, Skills, and Scientific Terms
const sciG9Corrections = [
  { id: 1, textBefore: "ينتج الصدع الانزلاقي من تعرض الصخور لإجهاد", wrongWord: "ضغط", correctWord: "قص" },
  { id: 2, textBefore: "تتكاثر البكتريا لا جنسيا", wrongWord: "بالتبرعم", correctWord: "الانشطار الثنائي" },
  { id: 3, textBefore: "تحدث معظم الزلازل والبراكين عند حدود", wrongWord: "الاستواء", correctWord: "الصفائح" },
];

const sciG9Skills = ["الملاحظة", "القياس", "المقارنة"];

const sciG9Terms = [
  { id: 1, definition: "تطبيق العلم لصناعة منتجات أو أدوات يمكن أن يستخدمها الناس .", term: "التقنية" },
  { id: 2, definition: "النقطة داخل الأرض التي تبدأ الحركة عندها وتتحرر الطاقة .", term: "بؤرة الزلزال" },
  { id: 3, definition: "عملية يتم من خلالها الحصول على بعض الطاقة المختزنة في جزيئات السكر دون وجود الأكسجين .", term: "التخمر" },
];

// Question 5: Comparison Tables (3 tables)
const sciG9Comparisons = [
  {
    id: 1,
    aspect: "يجيب عن الأسئلة العلمية من خلال",
    col1Header: "البحث الوصفي",
    col1Answer: "الملاحظة",
    col2Header: "البحث الإجرائي (التجريبي)",
    col2Answer: "التجربة",
  },
  {
    id: 2,
    aspect: "نوع الموجات",
    col1Header: "الموجات الأولية في الزلازل",
    col1Answer: "موجات طولية",
    col2Header: "الموجات الثانوية في الزلازل",
    col2Answer: "موجات مستعرضة",
  },
  {
    id: 3,
    aspect: "نوع حدود الصفائح",
    col1Header: "البراكين الدرعية",
    col1Answer: "حدود تباعد",
    col2Header: "البراكين المركبة",
    col2Answer: "حدود تقارب",
  },
];

/* =========================================================================
   3. PDF GENERATION LOGIC (EXACT 2 BALANCED PAGES)
   ========================================================================= */

function generateScienceG9M1PDF(isAnswerKey: boolean) {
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
  <title>اختبار علوم ثالث متوسط - الفترة الأولى - ${titleSuffix}</title>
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
      font-size: 13px;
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

    /* Header Table */
    .exam-header-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 4px;
      font-size: 11px;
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
      margin-top: 3px;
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
      padding: 1px 5px;
      border-left: 1.2px solid #000000;
    }
    .grade-value {
      padding: 1px 6px;
    }

    /* MCQ Question Box */
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 4px;
      margin-bottom: 3px;
      page-break-inside: avoid;
      break-inside: avoid;
      overflow: hidden;
    }
    .mcq-question-bar {
      background: #f1f5f9;
      padding: 2.5px 6px;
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
      padding: 2.5px 3px;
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
      font-size: 11.5px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .custom-table th, .custom-table td {
      border: 1px solid #000000;
      padding: 3px 5px;
      text-align: center;
    }
    .custom-table th {
      background: #f1f5f9;
      font-weight: bold;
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
      border: 1px solid #000000;
      border-radius: 4px;
      background: #ffffff;
      margin-top: 3px;
      padding: 4px 6px;
    }
  </style>
</head>
<body>

  <!-- ========================================================================= -->
  <!-- PAGE 1: EXAM HEADER + QUESTION 1 (TRUE/FALSE) + QUESTION 2 (MCQ 1 TO 7)   -->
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
              الصف: الثالث المتوسط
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
          <span class="grade-value">٣</span>
        </div>
      </div>

      <!-- Question 1 Table -->
      <table class="custom-table" style="margin-bottom: 5px;">
        <tr>
          <th style="width: 5%;">م</th>
          <th style="width: 83%;">العبارة</th>
          <th style="width: 12%;">العلامة</th>
        </tr>
        ${sciG9TrueFalse.map((tf) => `
          <tr>
            <td>${tf.id}</td>
            <td style="text-align: right; padding-right: 6px;">${tf.statement}</td>
            <td style="font-weight: bold; font-size: 13px; color: ${isAnswerKey ? (tf.correctAnswer ? "#15803d" : "#dc2626") : "#000000"};">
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
          <span class="grade-value">٦.٥</span>
        </div>
      </div>

      <!-- MCQs 1 to 7 -->
      ${sciG9MCQs.slice(0, 7).map((q) => `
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
                  ${renderBadgeSVGHTML(letter, optHighlight, 15)}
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
      <span>اختبار مادة العلوم - الصف الثالث المتوسط - الفصل الدراسي الأول</span>
      <span>الصفحة ( ١ ) من ( ٢ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: MCQs 8-13 + Q3 (MATCHING) + Q4 (A, B, C) + Q5 (COMPARISON TABLES) -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- Question 2 Continued: Items 8 to 13 -->
      <div style="font-weight: bold; font-size: 11.5px; margin-bottom: 2px; border-bottom: 1px dashed #94a3b8; padding-bottom: 1px;">
        تكملة السؤال الثاني :
      </div>

      ${sciG9MCQs.slice(7, 13).map((q) => `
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
                  ${renderBadgeSVGHTML(letter, optHighlight, 15)}
                  <span>${opt}</span>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `).join("")}

      <!-- ================================================================= -->
      <!-- QUESTION 3: MATCHING (2.5 MARKS)                                  -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 3px;">
        <h3 class="section-title">السؤال الثالث : ضع الرقم المناسب من العمود ( أ ) لما يناسبه من العمود ( ب ) :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢.٥</span>
        </div>
      </div>

      <table class="custom-table" style="margin-bottom: 3px;">
        <tr>
          <th style="width: 44%;">العمود ( أ )</th>
          <th style="width: 12%;">الرقم</th>
          <th style="width: 44%;">العمود ( ب )</th>
        </tr>
        ${sciG9Matching.map((item) => `
          <tr>
            <td style="text-align: right; padding-right: 6px; font-weight: bold;">${item.columnA}</td>
            <td style="font-weight: bold; font-size: 13px; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; white-space: nowrap; direction: ltr; text-align: center;">
              ${isAnswerKey ? `( ${item.correctNumber} )` : "( &nbsp;&nbsp;&nbsp; )"}
            </td>
            <td style="text-align: right; padding-right: 6px;">${item.columnB}</td>
          </tr>
        `).join("")}
      </table>

      <!-- ================================================================= -->
      <!-- QUESTION 4: CORRECTIONS, SKILLS, TERMS (5 MARKS)                  -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 3px;">
        <h3 class="section-title">السؤال الرابع :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٥</span>
        </div>
      </div>

      <div class="prompt-box" style="margin-top: 1px; padding: 3px 6px;">
        <!-- Part A -->
        <div style="font-weight: bold; font-size: 12px; margin-bottom: 2px;">أ) صوب الخطأ فيما تحته خط :</div>
        <div style="font-size: 11.5px; line-height: 1.4; margin-bottom: 3px;">
          ${sciG9Corrections.map((c) => `
            <div>
              ${c.id}- ${c.textBefore} <u>${c.wrongWord}</u> .
              &nbsp;←&nbsp; التصويب : <b style="color: ${isAnswerKey ? "#15803d" : "#000000"};">${isAnswerKey ? c.correctWord : "...................."}</b>
            </div>
          `).join("")}
        </div>

        <!-- Part B -->
        <div style="font-weight: bold; font-size: 12px; margin-top: 2px; margin-bottom: 2px;">ب) ما المهارات الثلاث الأكثر استخداماً في العلوم ؟</div>
        <div style="display: flex; justify-content: space-around; font-size: 11.5px; margin-bottom: 3px;">
          ${sciG9Skills.map((s, idx) => `
            <div>
              ${idx + 1}- <b style="color: ${isAnswerKey ? "#15803d" : "#000000"};">${isAnswerKey ? s : "...................."}</b>
            </div>
          `).join("")}
        </div>

        <!-- Part C -->
        <div style="font-weight: bold; font-size: 12px; margin-top: 2px; margin-bottom: 2px;">ج) اكتب المصطلح العلمي :</div>
        <div style="font-size: 11.5px; line-height: 1.4;">
          ${sciG9Terms.map((t) => `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1px;">
              <span>${t.id}- ${t.definition}</span>
              <span style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; white-space: nowrap; margin-right: 6px;">
                ( ${isAnswerKey ? t.term : "...................."} )
              </span>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- ================================================================= -->
      <!-- QUESTION 5: COMPARISON TABLES (3 MARKS)                           -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 3px;">
        <h3 class="section-title">السؤال الخامس : قارن بين كل مما يلي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 3px;">
        ${sciG9Comparisons.map((comp) => `
          <table class="custom-table" style="margin: 1px 0;">
            <tr>
              <th style="width: 34%;">${comp.col1Header}</th>
              <th style="width: 32%; background: #e2e8f0;">${comp.aspect}</th>
              <th style="width: 34%;">${comp.col2Header}</th>
            </tr>
            <tr>
              <td style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"};">
                ${isAnswerKey ? comp.col1Answer : "...................."}
              </td>
              <td style="background: #f8fafc; font-weight: bold; font-size: 11px;">وجه المقارنة</td>
              <td style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"};">
                ${isAnswerKey ? comp.col2Answer : "...................."}
              </td>
            </tr>
          </table>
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

function ScienceG9M1Page() {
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
        onClick={() => generateScienceG9M1PDF(true)}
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
        onClick={() => generateScienceG9M1PDF(false)}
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
          pageId="science-g9-m1"
          subject="علوم"
          grade="الثالث المتوسط"
          time="......"
          defaultTitle="اختبار مادة العلوم: الفترة الأولى العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الأولى"
        />

        {/* Separator Line */}
        <div style={{ borderBottom: "2px solid #000000", margin: "20px 0" }} />

        {/* =================================================================
            السؤال الأول : ضع علامة ( ✓ ) أو ( ✗ ) (٣ درجات)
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
                  <th style={{ border: "1px solid #000", padding: "8px", width: "90px" }}>العلامة</th>
                </tr>
              </thead>
              <tbody>
                {sciG9TrueFalse.map((tf) => {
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
            السؤال الثاني : اختر الإجابة الصحيحة (٦.٥ درجات)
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
              <div style={{ padding: "4px 16px" }}>٦.٥</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
            {sciG9MCQs.map((q) => {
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
            السؤال الثالث : المزاوجة (٢.٥ درجات)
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
              السؤال الثالث : ضع الرقم المناسب من العمود ( أ ) لما يناسبه من العمود ( ب ) :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٢.٥</div>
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
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "42%", textAlign: "right" }}>العمود ( أ )</th>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "12%" }}>الرقم</th>
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "46%", textAlign: "right" }}>العمود ( ب )</th>
                </tr>
              </thead>
              <tbody>
                {sciG9Matching.map((item) => {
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
                          {isRevealed ? `( ${item.correctNumber} )` : "(   )"}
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

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الرابع : التصويب والمهارات والمصطلح العلمي (٥ درجات)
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
              السؤال الرابع :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٥</div>
            </div>
          </div>

          {/* فقرة أ : التصويب */}
          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "16px 20px",
              background: "#ffffff",
              marginBottom: "16px",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "12px", borderBottom: "1.5px solid #e2e8f0", paddingBottom: "6px" }}>
              أ) صوب الخطأ فيما تحته خط :
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
              {sciG9Corrections.map((c) => {
                const isRevealed = showAllAnswers || revealedItems[`q4_a_${c.id}`];

                return (
                  <div
                    key={c.id}
                    onClick={() => toggleItem(`q4_a_${c.id}`)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: "8px",
                      padding: "8px 12px",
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
                      {c.id}- {c.textBefore} <u style={{ textUnderlineOffset: "4px" }}>{c.wrongWord}</u> .
                    </span>
                    <span style={{ fontWeight: "bold", color: isRevealed ? "#15803d" : "#64748b" }}>
                      التصويب :{" "}
                      {isRevealed ? (
                        <span
                          style={{
                            background: "#dcfce7",
                            color: "#15803d",
                            padding: "3px 12px",
                            borderRadius: "4px",
                            border: "1.5px solid #16a34a",
                            fontWeight: "bold",
                            display: "inline-block",
                          }}
                        >
                          {c.correctWord}
                        </span>
                      ) : (
                        <span style={{ color: "#94a3b8", letterSpacing: "1px" }}>........................</span>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* فقرة ب : المهارات الثلاث */}
          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "16px 20px",
              background: "#ffffff",
              marginBottom: "16px",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "12px", borderBottom: "1.5px solid #e2e8f0", paddingBottom: "6px" }}>
              ب) ما المهارات الثلاث الأكثر استخداماً في العلوم ؟
            </div>
            <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", flexWrap: "wrap", gap: "12px", fontSize: "16px" }}>
              {sciG9Skills.map((s, idx) => {
                const isRevealed = showAllAnswers || revealedItems[`q4_b_${idx + 1}`];

                return (
                  <div
                    key={idx}
                    onClick={() => toggleItem(`q4_b_${idx + 1}`)}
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
                    <span style={{ fontWeight: "bold" }}>{idx + 1}-</span>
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
                          {s}
                        </span>
                      ) : (
                        <span style={{ color: "#94a3b8" }}>........................</span>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* فقرة ج : المصطلح العلمي */}
          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "16px 20px",
              background: "#ffffff",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "12px", borderBottom: "1.5px solid #e2e8f0", paddingBottom: "6px" }}>
              ج) اكتب المصطلح العلمي الدال على كل عبارة :
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
              {sciG9Terms.map((t) => {
                const isRevealed = showAllAnswers || revealedItems[`q4_c_${t.id}`];

                return (
                  <div
                    key={t.id}
                    onClick={() => toggleItem(`q4_c_${t.id}`)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: "8px",
                      padding: "8px 12px",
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
                      {t.id}- {t.definition}
                    </span>
                    <span
                      style={{
                        fontWeight: "bold",
                        whiteSpace: "nowrap",
                        direction: "ltr",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <span style={{ color: "#64748b" }}>(</span>
                      {isRevealed ? (
                        <span
                          style={{
                            background: "#dcfce7",
                            color: "#15803d",
                            padding: "3px 14px",
                            borderRadius: "4px",
                            border: "1.5px solid #16a34a",
                            direction: "rtl",
                          }}
                        >
                          {t.term}
                        </span>
                      ) : (
                        <span style={{ color: "#94a3b8", letterSpacing: "1px", direction: "rtl" }}>
                          ........................
                        </span>
                      )}
                      <span style={{ color: "#64748b" }}>)</span>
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
            السؤال الخامس : جداول المقارنة (٣ درجات)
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
              السؤال الخامس : قارن بين كل مما يلي :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٣</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {sciG9Comparisons.map((comp) => {
              const isRevealed = showAllAnswers || revealedItems[`comp_${comp.id}`];

              return (
                <div
                  key={comp.id}
                  onClick={() => toggleItem(`comp_${comp.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "6px",
                    overflow: "hidden",
                    cursor: "pointer",
                  }}
                >
                  <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "center", fontSize: "15px" }}>
                    <thead>
                      <tr style={{ background: "#f1f5f9" }}>
                        <th style={{ border: "1px solid #000", padding: "8px", width: "35%" }}>{comp.col1Header}</th>
                        <th style={{ border: "1px solid #000", padding: "8px", width: "30%", background: "#e2e8f0" }}>{comp.aspect}</th>
                        <th style={{ border: "1px solid #000", padding: "8px", width: "35%" }}>{comp.col2Header}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ border: "1px solid #000", padding: "10px", fontWeight: "bold", color: isRevealed ? "#15803d" : "#64748b", background: isRevealed ? "#f0fdf4" : "#ffffff" }}>
                          {isRevealed ? comp.col1Answer : "...................."}
                        </td>
                        <td style={{ border: "1px solid #000", padding: "10px", background: "#f8fafc", fontWeight: "bold" }}>
                          وجه المقارنة
                        </td>
                        <td style={{ border: "1px solid #000", padding: "10px", fontWeight: "bold", color: isRevealed ? "#15803d" : "#64748b", background: isRevealed ? "#f0fdf4" : "#ffffff" }}>
                          {isRevealed ? comp.col2Answer : "...................."}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              );
            })}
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
