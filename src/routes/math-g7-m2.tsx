import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g7-m2")({
  head: () => ({
    meta: [
      { title: "اختبار رياضيات أول متوسط الفترة الثانية 1448 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة الرياضيات للصف الأول المتوسط - الفترة الثانية - الفصل الدراسي الأول للعام 1448 هـ - المعادلات الجبرية، الدوال والخطوات، النسبة والمعدل، والتحويل بين الوحدات مع الشرح والحلول النموذجية",
      },
    ],
  }),
  component: MathG7M2Page,
});

/* =========================================================================
   1. DATA & HELPER FUNCTIONS
   ========================================================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// Component for horizontal fractions in Math (Rule requirement: خط كسر أفقي دائماً)
const MathFraction = ({
  num,
  den,
}: {
  num: React.ReactNode;
  den: React.ReactNode;
}) => (
  <span
    style={{
      display: "inline-flex",
      flexDirection: "column",
      verticalAlign: "middle",
      textAlign: "center",
      padding: "0 4px",
      fontSize: "0.95em",
      lineHeight: "1.1",
    }}
  >
    <span
      style={{
        borderBottom: "1.5px solid currentColor",
        paddingBottom: "1px",
        display: "block",
      }}
    >
      {num}
    </span>
    <span style={{ paddingTop: "1px", display: "block" }}>{den}</span>
  </span>
);

/* =========================================================================
   2. EXAM QUESTIONS & EXPLANATIONS (Scope: Math includes explanations)
   ========================================================================= */

// Question 1: MCQs (8 questions - 8 marks)
const mathMCQs = [
  {
    id: 1,
    questionText:
      "١- تُكتب العبارة (عمر ليلى مقسوماً على ٢) على صورة عبارة جبرية:",
    options: [
      <span><MathFraction num="٢" den="س" /></span>,
      <span><MathFraction num="س" den="٢" /></span>,
      "س × ٢",
      "٢س + ٢",
    ],
    correctAnswerIdx: 1, // س / 2
    explanation: (
      <span>
        بفرض أن عمر ليلى هو المتغير (س)، فإن قسمة عمرها على ٢ تُكتب جبرياً
        بصورة كسر: <MathFraction num="س" den="٢" />.
      </span>
    ),
  },
  {
    id: 2,
    questionText:
      "٢- تُكتب العبارة (مجموع عدد وأربعة يساوي -٨) على صورة معادلة:",
    options: [
      "س + ٤ = -٨",
      "س - ٨ = ٤",
      "س - ٤ = ٨",
      "٤ + ٨ = س",
    ],
    correctAnswerIdx: 0, // س + 4 = -8
    explanation:
      "مجموع عدد وأربعة يعني (س + ٤)، وكلمة «يساوي» تدل على إشارة المساواة (=)، إذن المعادلة هي: س + ٤ = -٨.",
  },
  {
    id: 3,
    questionText: "٣- حل المعادلة ن - ٤ = ٦ هو:",
    options: ["١٠", "٩", "٦", "٧"],
    correctAnswerIdx: 0, // 10
    explanation:
      "لحل المعادلة، نضيف ٤ إلى طرفي المعادلة: ن = ٦ + ٤ ← ن = ١٠.",
  },
  {
    id: 4,
    questionText: "٤- مساحة غرفة مستطيلة طولها ٦ م وعرضها ٤ م تساوي:",
    options: ["٢٤ م²", "١٠ م²", "٢٠ م²", "١٦ م²"],
    correctAnswerIdx: 0, // 24
    explanation:
      "مساحة المستطيل = الطول × العرض = ٦ م × ٤ م = ٢٤ م².",
  },
  {
    id: 5,
    questionText:
      "٥- استعمل البيانات في الجدول لكتابة نسبة الفوز إلى الخسارة في أبسط صورة:",
    hasTable: true,
    tableData: { win: "١٢", loss: "١٠", draw: "٨" },
    options: [
      <span><MathFraction num="٨" den="٥" /></span>,
      <span><MathFraction num="٦" den="٥" /></span>,
      <span><MathFraction num="٦" den="٤" /></span>,
      <span><MathFraction num="٥" den="٦" /></span>,
    ],
    correctAnswerIdx: 1, // 6 / 5
    explanation: (
      <span>
        نسبة الفوز إلى الخسارة ={" "}
        <MathFraction num="عدد مباريات الفوز" den="عدد مباريات الخسارة" /> ={" "}
        <MathFraction num="١٢" den="١٠" />. بقسمة البسط والمقام على ٢ (القاسم
        المشترك الأكبر): <MathFraction num="٦" den="٥" />.
      </span>
    ),
  },
  {
    id: 6,
    questionText:
      "٦- عند تبسيط المعدل بحيث يصبح مقامه مساوياً لـ ١ فإنه يسمى:",
    options: [
      "معدل الوحدة",
      "معدل النسبة",
      "معدل التناسب",
      "معدل التغير",
    ],
    correctAnswerIdx: 0, // معدل الوحدة
    explanation:
      "معدل الوحدة هو المعدل الذي يتم تبسيطه بحيث يكون مقامه مساوياً للواحد (مثل: ٦٠ كلم / ١ ساعة).",
  },
  {
    id: 7,
    questionText: "٧- التحويل بين الوحدات: ١ م = ...... كلم:",
    options: ["٠٫٠٠١", "٠٫٠١", "١٠٠٠", "١٠٠"],
    correctAnswerIdx: 0, // 0.001
    explanation:
      "بما أن ١ كلم = ١٠٠٠ م، فإن التحويل من وحدة صغيرة (متر) إلى وحدة كبيرة (كيلومتر) يتم بالقسمة على ١٠٠٠: ١ ÷ ١٠٠٠ = ٠٫٠٠١ كلم.",
  },
  {
    id: 8,
    questionText: "٨- ٥ طن = ...... رطل (علماً بأن ١ طن = ٢٠٠٠ رطل):",
    options: ["١٥٠٠", "٢٥٠٠", "٥٠٠٠", "١٠٠٠٠"],
    correctAnswerIdx: 3, // 10000
    explanation:
      "للتحويل من طن إلى رطل نضرب في ٢٠٠٠: ٥ × ٢٠٠٠ = ١٠٠٠٠ رطل.",
  },
];

// Question 2: True/False Questions (6 items - 6 marks)
const mathTrueFalse = [
  {
    id: 1,
    statement: "المعادلات ذات الخطوتين تحتوي على عمليتين مختلفتين.",
    isCorrect: true, // ( ✓ )
    explanation:
      "صحيحة ( ✓ )؛ لأن المعادلة ذات الخطوتين تتضمن عمليتين مختلفتين مثل الضرب والجمع (مثال: ٢س + ٣ = ٧).",
  },
  {
    id: 2,
    statement: "النسبة هي مقارنة بين كميتين باستعمال الضرب.",
    isCorrect: false, // ( ✗ )
    explanation:
      "خاطئة ( ✗ )؛ فالنسبة هي مقارنة بين كميتين باستعمال القسمة وليس الضرب.",
  },
  {
    id: 3,
    statement: "المسافة حول شكل هندسي تسمى المحيط.",
    isCorrect: true, // ( ✓ )
    explanation:
      "صحيحة ( ✓ )؛ تعريف محيط أي مضلع أو شكل هندسي هو طول الإطار أو المسافة المحيطة به.",
  },
  {
    id: 4,
    statement: "اللتر (ل) هو الوحدة الأساسية لقياس الطول.",
    isCorrect: false, // ( ✗ )
    explanation:
      "خاطئة ( ✗ )؛ اللتر هو الوحدة الأساسية لقياس السعة في النظام المتري، بينما الوحدة الأساسية لقياس الطول هي المتر.",
  },
  {
    id: 5,
    statement: "١ سم = ١٠٠ م.",
    isCorrect: false, // ( ✗ )
    explanation:
      "خاطئة ( ✗ )؛ العكس هو الصحيح: ١ م = ١٠٠ سم، أو ١ سم = ٠٫٠١ م.",
  },
  {
    id: 6,
    statement: "المعادلة الخطية تُمثل بيانياً بخط مستقيم.",
    isCorrect: true, // ( ✓ )
    explanation:
      "صحيحة ( ✓ )؛ سميت المعادلة خطية لأن جميع حلولها تقع على خط مستقيم واحد في المستوى الإحداثي.",
  },
];

/* =========================================================================
   3. HIGH-PRECISION PDF EXPORT (2 BALANCED A4 PAGES)
   ========================================================================= */

function generateMathG7M2PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  // Dynamic header lookup: reads active edits from DOM and localStorage for math-g7-m2
  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-math-g7-m2-${id}`;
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
  const l2 = getHeaderVal("l2", "الصف: الأول المتوسط");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة الرياضيات - الفترة الثانية - أول متوسط 1448</title>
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
      line-height: 1.32;
      color: #000;
      background: #fff;
      direction: rtl;
    }
    .page-container {
      width: 100%;
      min-height: 297mm;
      padding: 10mm;
      box-sizing: border-box;
      position: relative;
    }
    .page-break {
      page-break-before: always;
      break-before: page;
    }

    /* Official Exam Header Table */
    .header-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 6px;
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
      line-height: 1.25;
    }
    .header-center {
      width: 40%;
      text-align: center;
      line-height: 1.25;
    }
    .header-left {
      width: 30%;
      text-align: right;
      line-height: 1.25;
    }
    .header-logo {
      height: 44px;
      max-width: 120px;
      object-fit: contain;
      margin: 0 auto 2px auto;
      display: block;
    }
    .exam-title-box {
      font-size: 10.5pt;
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

    /* Student Info Bar */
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

    /* Section Container & Badges */
    .section-title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 5px;
      border-bottom: 1.5px solid #000;
      padding-bottom: 2px;
    }
    .section-heading {
      font-size: 11pt;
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
      border: 1px solid #94a3b8;
      border-radius: 4px;
      margin-bottom: 4px;
      background: #ffffff;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .mcq-q {
      padding: 3px 8px;
      font-weight: bold;
      font-size: 10pt;
      border-bottom: 1px solid #e2e8f0;
      background: #f8fafc;
    }
    .mcq-opts {
      display: flex;
      flex-direction: row-reverse;
      width: 100%;
    }
    .mcq-opt {
      flex: 1;
      padding: 3px 5px;
      font-size: 9.5pt;
      display: flex;
      align-items: center;
      gap: 4px;
      border-right: 1px solid #cbd5e1;
      box-sizing: border-box;
    }
    .mcq-opt:last-child {
      border-right: none;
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

    /* Fractions */
    .frac {
      display: inline-flex;
      flex-direction: column;
      vertical-align: middle;
      text-align: center;
      padding: 0 3px;
      font-size: 0.9em;
      line-height: 1;
    }
    .frac-top {
      border-bottom: 1.2px solid currentColor;
      padding-bottom: 1px;
    }
    .frac-bot {
      padding-top: 1px;
    }

    /* Tables */
    .math-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 6px;
      font-size: 9.5pt;
    }
    .math-table th, .math-table td {
      border: 1.5px solid #000;
      padding: 4px 6px;
      text-align: right;
    }
    .math-table th {
      background: #f1f5f9;
      text-align: center;
      font-weight: bold;
    }

    /* Step Box */
    .step-box {
      border: 1px solid #94a3b8;
      border-radius: 4px;
      padding: 6px 10px;
      margin-bottom: 6px;
      background: #ffffff;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
      font-size: 10pt;
    }

    .ans-tag {
      display: inline-block;
      padding: 1px 6px;
      font-weight: bold;
      color: #15803d;
      background: #dcfce7;
      border-radius: 3px;
      margin: 1px 2px;
    }

    .exp-box {
      background: #f0fdf4;
      border-top: 1px dashed #86efac;
      padding: 2px 8px;
      font-size: 8.5pt;
      color: #166534;
      line-height: 1.25;
    }

    /* Page Footer Note */
    .exam-footer-note {
      text-align: center;
      font-size: 9.5pt;
      font-weight: bold;
      color: #475569;
      border-top: 1px dashed #cbd5e1;
      padding-top: 4px;
      margin-top: 8px;
    }
  </style>
</head>
<body>

  <!-- =====================================================================
       PAGE 1: Official Header + Q1 (8 MCQs - 8 marks) + Q2 (T/F - 6 marks)
       ===================================================================== -->
  <div class="page-container">
    
    <!-- Official Header Table -->
    <table class="header-table">
      <tr>
        <td class="header-right">
          <div>${r1}</div>
          <div>${r2}</div>
          <div>${r3}</div>
          <div>${r4}</div>
        </td>
        <td class="header-center">
          <img src="/loog.png" class="header-logo" alt="وزارة التعليم - رؤية 2030" />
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

    <!-- Student Info Bar -->
    <table class="student-bar">
      <tr>
        <td style="width: 70%;"><strong>اسم الطالب:</strong> ...................................................................................</td>
        <td style="width: 30%;"><strong>رقم الجلوس:</strong> ......................</td>
      </tr>
    </table>

    <!-- السؤال الأول: الاختيار من متعدد (٨ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الأول : اختر الإجابة الصحيحة فيما يأتي بتظليل الحرف المناسب:</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٨</span>
      </div>
    </div>

    <!-- 8 MCQs -->
    ${mathMCQs
      .map((q) => {
        let qText = q.questionText;
        let opt0 = q.options[0];
        let opt1 = q.options[1];
        let opt2 = q.options[2];
        let opt3 = q.options[3];

        if (q.id === 1) {
          opt0 = '<span class="frac"><span class="frac-top">٢</span><span class="frac-bot">س</span></span>';
          opt1 = '<span class="frac"><span class="frac-top">س</span><span class="frac-bot">٢</span></span>';
        } else if (q.id === 5) {
          opt0 = '<span class="frac"><span class="frac-top">٨</span><span class="frac-bot">٥</span></span>';
          opt1 = '<span class="frac"><span class="frac-top">٦</span><span class="frac-bot">٥</span></span>';
          opt2 = '<span class="frac"><span class="frac-top">٦</span><span class="frac-bot">٤</span></span>';
          opt3 = '<span class="frac"><span class="frac-top">٥</span><span class="frac-bot">٦</span></span>';
        }

        const renderedOpts = [opt0, opt1, opt2, opt3];

        return `
        <div class="mcq-box">
          <div class="mcq-q">
            ${qText}
            ${
              q.hasTable
                ? `
              <table style="display: inline-table; vertical-align: middle; margin-right: 8px; border-collapse: collapse; font-size: 8.5pt;">
                <tr style="background: #f1f5f9;">
                  <td style="border: 1px solid #000; padding: 1px 6px;">الفريق</td>
                  <td style="border: 1px solid #000; padding: 1px 6px;">الفوز</td>
                  <td style="border: 1px solid #000; padding: 1px 6px;">الخسارة</td>
                  <td style="border: 1px solid #000; padding: 1px 6px;">التعادل</td>
                </tr>
                <tr>
                  <td style="border: 1px solid #000; padding: 1px 6px;">عدد المباريات</td>
                  <td style="border: 1px solid #000; padding: 1px 6px; text-align: center; font-weight: bold;">١٢</td>
                  <td style="border: 1px solid #000; padding: 1px 6px; text-align: center; font-weight: bold;">١٠</td>
                  <td style="border: 1px solid #000; padding: 1px 6px; text-align: center; font-weight: bold;">٨</td>
                </tr>
              </table>
            `
                : ""
            }
          </div>
          <div class="mcq-opts">
            ${renderedOpts
              .map((opt, i) => {
                const letter = ["أ", "ب", "جـ", "د"][i];
                const isCorrect = isAnswerKey && i === q.correctAnswerIdx;
                return `
                <div class="mcq-opt ${isCorrect ? "correct" : ""}">
                  <span class="opt-badge">${letter}</span>
                  <span>${opt}</span>
                </div>
              `;
              })
              .reverse()
              .join("")}
          </div>
          ${
            isAnswerKey
              ? `
            <div class="exp-box">
              <strong>الشرح والتوضيح:</strong> 
              ${
                q.id === 1
                  ? "قسمة عمر ليلى (س) على ٢ تكتب جبرياً: س ÷ ٢ أو س / ٢."
                  : q.id === 2
                  ? "مجموع عدد وأربعة يعني (س + ٤) ويساوي -٨ ← س + ٤ = -٨."
                  : q.id === 3
                  ? "بإضافة ٤ للطرفين: ن = ٦ + ٤ = ١٠."
                  : q.id === 4
                  ? "مساحة المستطيل = الطول × العرض = ٦ × ٤ = ٢٤ م²."
                  : q.id === 5
                  ? "نسبة الفوز إلى الخسارة = ١٢ / ١٠ = ٦ / ٥ (في أبسط صورة)."
                  : q.id === 6
                  ? "معدل الوحدة هو معدل مبسط يكون مقامه مساوياً لـ ١."
                  : q.id === 7
                  ? "التحويل من متر إلى كيلومتر بالقسمة على ١٠٠٠: ١ ÷ ١٠٠٠ = ٠٫٠٠١ كلم."
                  : q.id === 8
                  ? "٥ × ٢٠٠٠ = ١٠٠٠٠ رطل."
                  : ""
              }
            </div>
          `
              : ""
          }
        </div>
      `;
      })
      .join("")}

    <div style="border-bottom: 1.5px dotted #94a3b8; margin: 5px 0;"></div>

    <!-- السؤال الثاني: صح أو خطأ (٦ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الثاني : ضع إشارة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة:</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٦</span>
      </div>
    </div>

    <table class="math-table">
      <thead>
        <tr>
          <th style="width: 8%;">الفقرة</th>
          <th style="width: 77%;">العبــــــــــــــــــــــــــــــــــــــــارة</th>
          <th style="width: 15%;">الإجابة</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="text-align: center; font-weight: bold;">١</td>
          <td>المعادلات ذات الخطوتين تحتوي على عمليتين مختلفتين.</td>
          <td style="text-align: center; font-weight: bold; font-size: 13pt; color: #15803d;">
            ${isAnswerKey ? "( ✓ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٢</td>
          <td>النسبة هي مقارنة بين كميتين باستعمال الضرب.</td>
          <td style="text-align: center; font-weight: bold; font-size: 13pt; color: #dc2626;">
            ${isAnswerKey ? "( ✗ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٣</td>
          <td>المسافة حول شكل هندسي تسمى المحيط.</td>
          <td style="text-align: center; font-weight: bold; font-size: 13pt; color: #15803d;">
            ${isAnswerKey ? "( ✓ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٤</td>
          <td>اللتر (ل) هو الوحدة الأساسية لقياس الطول.</td>
          <td style="text-align: center; font-weight: bold; font-size: 13pt; color: #dc2626;">
            ${isAnswerKey ? "( ✗ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٥</td>
          <td>١ سم = ١٠٠ م.</td>
          <td style="text-align: center; font-weight: bold; font-size: 13pt; color: #dc2626;">
            ${isAnswerKey ? "( ✗ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٦</td>
          <td>المعادلة الخطية تُمثل بيانياً بخط مستقيم.</td>
          <td style="text-align: center; font-weight: bold; font-size: 13pt; color: #15803d;">
            ${isAnswerKey ? "( ✓ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
      </tbody>
    </table>

    ${
      isAnswerKey
        ? `
      <div style="background: #f0fdf4; border: 1px dashed #86efac; border-radius: 4px; padding: 3px 8px; font-size: 8.5pt; color: #166534; margin-top: 3px;">
        <strong>توضيح حلول الصح والخطأ:</strong><br>
        • (١) صحيحة ( ✓ )، المعادلة ذات الخطوتين تتضمن عمليتين مثل الضرب والجمع.<br>
        • (٢) خاطئة ( ✗ )، النسبة مقارنة باستعمال القسمة وليس الضرب.<br>
        • (٣) صحيحة ( ✓ )، المحيط هو طول المسافة حول الشكل الهندسي المغلق.<br>
        • (٤) خاطئة ( ✗ )، اللتر لقياس السعة، والمتر لقياس الطول.<br>
        • (٥) خاطئة ( ✗ )، ١ م = ١٠٠ سم، أو ١ سم = ٠٫٠١ م.<br>
        • (٦) صحيحة ( ✓ )، جميع حلول المعادلة الخطية تشكل خطاً مستقيماً.
      </div>
    `
        : ""
    }

  </div>

  <!-- =====================================================================
       PAGE 2: Q3 (Applied Multi-step - 6 marks) + Footer
       ===================================================================== -->
  <div class="page-container page-break">

    <!-- السؤال الثالث: الأسئلة المقالية والتطبيقية (٦ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الثالث : أجب عن الأسئلة التالية موضحاً خطوات الحل:</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٦</span>
      </div>
    </div>

    <!-- فقرة أ: حل المعادلة ذات الخطوتين -->
    <div class="step-box" style="margin-bottom: 12px;">
      <div style="font-weight: bold; font-size: 10.5pt;">( أ ) - أوجد حل المعادلة التالية موضحاً خطوات الحل: &nbsp;&nbsp; ٣ ص + ٢ = ٢٠</div>
      <div style="margin-top: 4px;">
        ${
          isAnswerKey
            ? `
          <div><strong>خطوات الحل التفصيلية:</strong></div>
          <div>• نطرح العدد ٢ من طرفي المعادلة: ٣ ص = ٢٠ - ٢ &lArr; ٣ ص = ١٨</div>
          <div>• نقسم طرفي المعادلة على معامل ص (العدد ٣): ص = ١٨ &divide; ٣ &lArr; <span class="ans-tag">ص = ٦</span></div>
          <div style="font-size: 9pt; color: #166534; margin-top: 2px;">التحقق: ٣(٦) + ٢ = ١٨ + ٢ = ٢٠ (حل صحيح).</div>
        `
            : `
          <div style="height: 60px; border-bottom: 1px dashed #cbd5e1;"></div>
        `
        }
      </div>
    </div>

    <!-- فقرة ب: معدل الوحدة -->
    <div class="step-box" style="margin-bottom: 12px;">
      <div style="font-weight: bold; font-size: 10.5pt;">( ب ) - أوجد معدل الوحدة لما يلي: &nbsp;&nbsp; ١٥ شخصاً لكل ٥ صفوف</div>
      <div style="margin-top: 4px;">
        ${
          isAnswerKey
            ? `
          <div><strong>خطوات الحل التفصيلية:</strong></div>
          <div>• نكتب المعدل في صورة كسر: <span class="frac"><span class="frac-top">١٥ شخصاً</span><span class="frac-bot">٥ صفوف</span></span></div>
          <div>• نقسم كلاً من البسط والمقام على ٥ لجعل المقام مساوياً ١:</div>
          <div>معدل الوحدة = <span class="frac"><span class="frac-top">١٥ &divide; ٥</span><span class="frac-bot">٥ &divide; ٥</span></span> = <span class="frac"><span class="frac-top">٣</span><span class="frac-bot">١</span></span> = <span class="ans-tag">٣ أشخاص لكل صف واحد</span></div>
        `
            : `
          <div style="height: 60px; border-bottom: 1px dashed #cbd5e1;"></div>
        `
        }
      </div>
    </div>

    <!-- فقرة جـ: حل التناسب -->
    <div class="step-box" style="margin-bottom: 12px;">
      <div style="font-weight: bold; font-size: 10.5pt;">
        ( جـ ) - حل التناسب التالي: &nbsp;&nbsp; 
        <span class="frac"><span class="frac-top">ف</span><span class="frac-bot">٤</span></span> = 
        <span class="frac"><span class="frac-top">٥</span><span class="frac-bot">٢</span></span>
      </div>
      <div style="margin-top: 4px;">
        ${
          isAnswerKey
            ? `
          <div><strong>خطوات الحل التفصيلية:</strong></div>
          <div>• نستعمل الضرب التبادلي لضرب طرفي التناسب ووسطيه:</div>
          <div>٢ &times; ف = ٤ &times; ٥ &lArr; ٢ ف = ٢٠</div>
          <div>• نقسم الطرفين على ٢: ف = ٢٠ &divide; ٢ &lArr; <span class="ans-tag">ف = ١٠</span></div>
          <div style="font-size: 9pt; color: #166534; margin-top: 2px;">التحقق: <span class="frac"><span class="frac-top">١٠</span><span class="frac-bot">٤</span></span> = <span class="frac"><span class="frac-top">٥</span><span class="frac-bot">٢</span></span> (كسران متكافئان).</div>
        `
            : `
          <div style="height: 60px; border-bottom: 1px dashed #cbd5e1;"></div>
        `
        }
      </div>
    </div>

    <!-- Mandatory Page Footer Note (Rule 11) -->
    <div class="exam-footer-note" style="margin-top: 30px;">
      ${
        isAnswerKey
          ? "تم بحمد الله • نموذج الإجابة"
          : "انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح"
      }
    </div>

  </div>

</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();

  // Print automatically after content is loaded
  printWindow.onload = () => {
    printWindow.focus();
    printWindow.print();
  };
}

/* =========================================================================
   4. REACT INTERACTIVE SCREEN VIEW COMPONENT
   ========================================================================= */

function MathG7M2Page() {
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [revealedItems, setRevealedItems] = useState<{
    [key: string]: boolean;
  }>({});

  const toggleAllAnswers = () => {
    setShowAllAnswers(!showAllAnswers);
  };

  const toggleItem = (key: string) => {
    setRevealedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div
      style={{
        direction: "rtl",
        backgroundColor: "#f8fafc",
        minHeight: "100vh",
        padding: "24px 16px",
        fontFamily: "Calibri, sans-serif",
        fontSize: "15.5px",
        color: "#0f172a",
      }}
    >
      {/* ===================================================================
          FLOATING ACTION BUTTONS STACK (RULE 2)
          =================================================================== */}

      {/* 1. Green button: Download Answer Key PDF (bottom: 288px) */}
      <button
        onClick={() => generateMathG7M2PDF(true)}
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
        onClick={() => generateMathG7M2PDF(false)}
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
        title={
          showAllAnswers
            ? "إخفاء جميع الإجابات والحلول"
            : "إظهار جميع الإجابات والحلول"
        }
        style={{
          position: "fixed",
          bottom: "168px",
          right: "16px",
          width: "46px",
          height: "46px",
          backgroundColor: showAllAnswers ? "#eab308" : "#fef08a",
          border: "2px solid #000000",
          borderRadius: "6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 9999,
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          fontSize: "20px",
          transition: "transform 0.15s ease-in-out",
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

      {/* 4. Audio Player button (bottom: 104px) - Minimized by default */}
      <AudioPlayer isMinimizedByDefault={true} />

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
        {/* Official Three-Column Editable Exam Header */}
        <ExamHeader
          pageId="math-g7-m2"
          grade="الصف الأول المتوسط"
          subject="الرياضيات"
          defaultTitle='اختبار مادة الرياضيات: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
          coloredTitlePart="الفترة الثانية"
        />

        {/* Student Name and Seating Info */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 220px",
            border: "1.5px solid #000",
            borderRadius: "6px",
            marginBottom: "24px",
            fontSize: "15px",
            fontWeight: "bold",
          }}
        >
          <div style={{ padding: "8px 12px", borderLeft: "1.5px solid #000" }}>
            اسم الطالب: ............................................................................................
          </div>
          <div style={{ padding: "8px 12px" }}>
            رقم الجلوس: ..............................
          </div>
        </div>

        {/* =================================================================
            السؤال الأول : الاختيار من متعدد (٨ درجات)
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
              السؤال الأول : اختر الإجابة الصحيحة فيما يأتي بتظليل الحرف المناسب:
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
              <div style={{ padding: "4px 16px" }}>٨</div>
            </div>
          </div>

          {/* 8 MCQ Items */}
          {mathMCQs.map((q) => {
            const isRevealed =
              showAllAnswers || revealedItems[`mcq-${q.id}`];

            return (
              <div
                key={q.id}
                onClick={() => toggleItem(`mcq-${q.id}`)}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  marginBottom: "10px",
                  overflow: "hidden",
                  cursor: "pointer",
                  backgroundColor: "#ffffff",
                  transition: "all 0.15s",
                }}
              >
                {/* Question Text */}
                <div
                  style={{
                    backgroundColor: "#f8fafc",
                    padding: "10px 14px",
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    borderBottom: "1px solid #cbd5e1",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>{q.questionText}</span>
                  {q.hasTable && (
                    <table
                      style={{
                        display: "inline-table",
                        borderCollapse: "collapse",
                        fontSize: "13px",
                      }}
                    >
                      <tbody>
                        <tr style={{ backgroundColor: "#e2e8f0" }}>
                          <td style={{ border: "1px solid #000", padding: "2px 8px" }}>
                            الفريق
                          </td>
                          <td style={{ border: "1px solid #000", padding: "2px 8px" }}>
                            الفوز
                          </td>
                          <td style={{ border: "1px solid #000", padding: "2px 8px" }}>
                            الخسارة
                          </td>
                          <td style={{ border: "1px solid #000", padding: "2px 8px" }}>
                            التعادل
                          </td>
                        </tr>
                        <tr>
                          <td style={{ border: "1px solid #000", padding: "2px 8px" }}>
                            عدد المباريات
                          </td>
                          <td
                            style={{
                              border: "1px solid #000",
                              padding: "2px 8px",
                              textAlign: "center",
                              fontWeight: "bold",
                            }}
                          >
                            ١٢
                          </td>
                          <td
                            style={{
                              border: "1px solid #000",
                              padding: "2px 8px",
                              textAlign: "center",
                              fontWeight: "bold",
                            }}
                          >
                            ١٠
                          </td>
                          <td
                            style={{
                              border: "1px solid #000",
                              padding: "2px 8px",
                              textAlign: "center",
                              fontWeight: "bold",
                            }}
                          >
                            ٨
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  )}
                </div>

                {/* Options Row (RTL) */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row-reverse",
                    width: "100%",
                  }}
                >
                  {q.options
                    .map((option, idx) => {
                      const letter = ["أ", "ب", "جـ", "د"][idx];
                      const isCorrect =
                        isRevealed && idx === q.correctAnswerIdx;

                      return (
                        <div
                          key={idx}
                          style={{
                            flex: 1,
                            padding: "10px 12px",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            fontSize: "15px",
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
                            {letter}
                          </span>
                          <span>{option}</span>
                        </div>
                      );
                    })
                    .reverse()}
                </div>

                {/* Explanation */}
                {isRevealed && (
                  <div
                    style={{
                      backgroundColor: "#f0fdf4",
                      padding: "8px 14px",
                      borderTop: "1px dashed #86efac",
                      fontSize: "14px",
                      color: "#166534",
                      lineHeight: "1.5",
                    }}
                  >
                    <strong>الشرح والتوضيح: </strong>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Separator Line */}
        <div
          style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }}
        />

        {/* =================================================================
            السؤال الثاني : ضع إشارة ( ✓ ) أو ( ✗ ) (٦ درجات)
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
              السؤال الثاني : ضع إشارة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة:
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
              <div style={{ padding: "4px 16px" }}>٦</div>
            </div>
          </div>

          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              overflow: "hidden",
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                textAlign: "right",
              }}
            >
              <thead>
                <tr style={{ backgroundColor: "#f1f5f9", fontWeight: "bold" }}>
                  <th
                    style={{
                      border: "1px solid #cbd5e1",
                      padding: "8px 12px",
                      width: "8%",
                      textAlign: "center",
                    }}
                  >
                    الفقرة
                  </th>
                  <th
                    style={{
                      border: "1px solid #cbd5e1",
                      padding: "8px 12px",
                      width: "74%",
                    }}
                  >
                    العبــــــــــــــــــــــــــــــــــــــــارة
                  </th>
                  <th
                    style={{
                      border: "1px solid #cbd5e1",
                      padding: "8px 12px",
                      width: "18%",
                      textAlign: "center",
                    }}
                  >
                    الإجابة
                  </th>
                </tr>
              </thead>
              <tbody>
                {mathTrueFalse.map((item) => {
                  const isRevealed =
                    showAllAnswers || revealedItems[`tf-${item.id}`];

                  return (
                    <React.Fragment key={item.id}>
                      <tr
                        onClick={() => toggleItem(`tf-${item.id}`)}
                        style={{
                          cursor: "pointer",
                          backgroundColor:
                            item.id % 2 === 0 ? "#f8fafc" : "#ffffff",
                          transition: "background 0.15s",
                        }}
                      >
                        <td
                          style={{
                            border: "1px solid #cbd5e1",
                            padding: "10px 12px",
                            textAlign: "center",
                            fontWeight: "bold",
                          }}
                        >
                          {toArabicDigits(item.id)}
                        </td>
                        <td
                          style={{
                            border: "1px solid #cbd5e1",
                            padding: "10px 12px",
                            fontWeight: "500",
                          }}
                        >
                          {item.statement}
                        </td>
                        <td
                          style={{
                            border: "1px solid #cbd5e1",
                            padding: "10px 12px",
                            textAlign: "center",
                            fontWeight: "bold",
                            fontSize: "17px",
                            color: item.isCorrect ? "#15803d" : "#dc2626",
                          }}
                        >
                          {isRevealed ? (
                            <span>{item.isCorrect ? "( ✓ )" : "( ✗ )"}</span>
                          ) : (
                            <span style={{ color: "#94a3b8" }}>
                              ( &nbsp;&nbsp;&nbsp; )
                            </span>
                          )}
                        </td>
                      </tr>
                      {isRevealed && (
                        <tr>
                          <td
                            colSpan={3}
                            style={{
                              backgroundColor: "#f0fdf4",
                              border: "1px solid #cbd5e1",
                              padding: "6px 14px",
                              fontSize: "13.5px",
                              color: "#166534",
                              lineHeight: "1.4",
                            }}
                          >
                            <strong>توضيح: </strong> {item.explanation}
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
        <div
          style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }}
        />

        {/* =================================================================
            السؤال الثالث : الأسئلة التطبيقية والمقالية (٦ درجات)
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
              السؤال الثالث : أجب عن الأسئلة التالية موضحاً خطوات الحل:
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
              <div style={{ padding: "4px 16px" }}>٦</div>
            </div>
          </div>

          {/* فقرة أ: حل المعادلة ذات الخطوتين */}
          {(() => {
            const isRevealed =
              showAllAnswers || revealedItems["app-step1"];

            return (
              <div
                onClick={() => toggleItem("app-step1")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px 18px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                  marginBottom: "14px",
                  transition: "all 0.15s",
                }}
              >
                <div
                  style={{
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    marginBottom: "8px",
                  }}
                >
                  ( أ ) - أوجد حل المعادلة التالية موضحاً خطوات الحل: &nbsp;&nbsp;
                  ٣ ص + ٢ = ٢٠
                </div>

                {isRevealed ? (
                  <div
                    style={{
                      backgroundColor: "#f0fdf4",
                      padding: "12px 14px",
                      borderRadius: "6px",
                      border: "1px dashed #86efac",
                      color: "#166534",
                      lineHeight: "1.7",
                    }}
                  >
                    <div>
                      <strong>خطوات الحل:</strong>
                    </div>
                    <div>• نطرح العدد ٢ من طرفي المعادلة: ٣ ص = ٢٠ - ٢ ⇐ ٣ ص = ١٨</div>
                    <div>
                      • نقسم طرفي المعادلة على ٣: ص = ١٨ ÷ ٣ ⇐{" "}
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontWeight: "bold",
                        }}
                      >
                        ص = ٦
                      </span>
                    </div>
                    <div style={{ fontSize: "13.5px", color: "#475569", marginTop: "4px" }}>
                      التحقق: ٣(٦) + ٢ = ١٨ + ٢ = ٢٠ (طرفان متساويان).
                    </div>
                  </div>
                ) : (
                  <div
                    style={{
                      height: "50px",
                      borderBottom: "1px dashed #cbd5e1",
                    }}
                  />
                )}
              </div>
            );
          })()}

          {/* فقرة ب: معدل الوحدة */}
          {(() => {
            const isRevealed =
              showAllAnswers || revealedItems["app-step2"];

            return (
              <div
                onClick={() => toggleItem("app-step2")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px 18px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                  marginBottom: "14px",
                  transition: "all 0.15s",
                }}
              >
                <div
                  style={{
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    marginBottom: "8px",
                  }}
                >
                  ( ب ) - أوجد معدل الوحدة لما يلي: &nbsp;&nbsp; ١٥ شخصاً لكل ٥
                  صفوف
                </div>

                {isRevealed ? (
                  <div
                    style={{
                      backgroundColor: "#f0fdf4",
                      padding: "12px 14px",
                      borderRadius: "6px",
                      border: "1px dashed #86efac",
                      color: "#166534",
                      lineHeight: "1.7",
                    }}
                  >
                    <div>
                      <strong>خطوات الحل:</strong>
                    </div>
                    <div>
                      نكتب المعدل: <MathFraction num="١٥ شخصاً" den="٥ صفوف" />
                    </div>
                    <div>
                      بقسمة البسط والمقام على ٥ للحصول على المقام ١:{" "}
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontWeight: "bold",
                        }}
                      >
                        ٣ أشخاص لكل صف واحد
                      </span>
                    </div>
                  </div>
                ) : (
                  <div
                    style={{
                      height: "50px",
                      borderBottom: "1px dashed #cbd5e1",
                    }}
                  />
                )}
              </div>
            );
          })()}

          {/* فقرة جـ: حل التناسب */}
          {(() => {
            const isRevealed =
              showAllAnswers || revealedItems["app-step3"];

            return (
              <div
                onClick={() => toggleItem("app-step3")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px 18px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <div
                  style={{
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    marginBottom: "8px",
                  }}
                >
                  ( جـ ) - حل التناسب التالي: &nbsp;&nbsp;
                  <MathFraction num="ف" den="٤" /> ={" "}
                  <MathFraction num="٥" den="٢" />
                </div>

                {isRevealed ? (
                  <div
                    style={{
                      backgroundColor: "#f0fdf4",
                      padding: "12px 14px",
                      borderRadius: "6px",
                      border: "1px dashed #86efac",
                      color: "#166534",
                      lineHeight: "1.7",
                    }}
                  >
                    <div>
                      <strong>خطوات الحل:</strong>
                    </div>
                    <div>
                      باستعمال الضرب التبادلي: ٢ × ف = ٤ × ٥ ⇐ ٢ ف = ٢٠
                    </div>
                    <div>
                      نقسم الطرفين على ٢: ف = ٢٠ ÷ ٢ ⇐{" "}
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontWeight: "bold",
                        }}
                      >
                        ف = ١٠
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: "13.5px",
                        color: "#475569",
                        marginTop: "4px",
                      }}
                    >
                      التحقق: <MathFraction num="١٠" den="٤" /> ={" "}
                      <MathFraction num="٥" den="٢" /> (كسران متكافئان).
                    </div>
                  </div>
                ) : (
                  <div
                    style={{
                      height: "50px",
                      borderBottom: "1px dashed #cbd5e1",
                    }}
                  />
                )}
              </div>
            );
          })()}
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

