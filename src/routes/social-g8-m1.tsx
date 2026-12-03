import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/social-g8-m1")({
  head: () => ({
    meta: [
      { title: "اختبار اجتماعيات ثاني متوسط الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة الدراسات الاجتماعية للصف الثاني المتوسط - الفترة الأولى - الفصل الدراسي الأول للعام الدراسي 1448 هـ" },
    ],
  }),
  component: SocialG8M1Page,
});

/* =========================================================================
   1. HELPER BADGE
   ========================================================================= */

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
   2. EXAM DATA (GRADE 8 SOCIAL STUDIES - PERIOD 1)
   ========================================================================= */

// Question 1: MCQs (11 items)
const socG8MCQs = [
  {
    id: 1,
    questionText: "١. وصل الإسلام إلى حدود الصين شرقاً والأندلس غرباً في عهد الخليفة :",
    options: ["معاوية بن أبي سفيان", "الوليد بن عبدالملك", "عبدالملك بن مروان", "عمر بن عبدالعزيز"],
    correctAnswer: "الوليد بن عبدالملك",
    correctIndex: 1, // ( ب )
  },
  {
    id: 2,
    questionText: "٢. يرتبط نسب عمر بن عبدالعزيز من جهة أمه بالخليفة :",
    options: ["أبي بكر الصديق", "عمر بن الخطاب", "عثمان بن عفان", "علي بن أبي طالب"],
    correctAnswer: "عمر بن الخطاب",
    correctIndex: 1, // ( ب )
  },
  {
    id: 3,
    questionText: "٣. القائد المسلم الذي فتح مدينة الدَّيْبُل هو :",
    options: ["طارق بن زياد", "قتيبة بن مسلم الباهلي", "محمد بن القاسم", "أبو مسلم الخراساني"],
    correctAnswer: "محمد بن القاسم",
    correctIndex: 2, // ( ج )
  },
  {
    id: 4,
    questionText: "٤. في عام ٤١ هـ تنازل عن الخلافة ، حقناً لدماء المسلمين وتوحيداً لكلمتهم :",
    options: ["الحسين بن علي", "الحسن بن علي", "عبدالله بن الزبير", "عبدالله بن عباس"],
    correctAnswer: "الحسن بن علي",
    correctIndex: 1, // ( ب )
  },
  {
    id: 5,
    questionText: "٥. دُوّنت السُّنّة النبوية في عهد الخلافة الأموية في عهد الخليفة :",
    options: ["معاوية بن أبي سفيان", "عبدالملك بن مروان", "عمر بن عبدالعزيز", "الوليد بن عبدالملك"],
    correctAnswer: "عمر بن عبدالعزيز",
    correctIndex: 2, // ( ج )
  },
  {
    id: 6,
    questionText: "٦. بلغت الدولة الأموية أقصى اتساع لها في عهد الخليفة :",
    options: ["معاوية بن أبي سفيان", "عبدالملك بن مروان", "الوليد بن عبدالملك", "عمر بن عبدالعزيز"],
    correctAnswer: "الوليد بن عبدالملك",
    correctIndex: 2, // ( ج )
  },
  {
    id: 7,
    questionText: "٧. أنشأ أول قاعدة بحرية للسفن :",
    options: ["معاوية بن أبي سفيان", "عبدالملك بن مروان", "عمر بن عبدالعزيز", "الوليد بن عبدالملك"],
    correctAnswer: "معاوية بن أبي سفيان",
    correctIndex: 0, // ( أ )
  },
  {
    id: 8,
    questionText: "٨. المؤسس الحقيقي للدولة الأموية :",
    options: ["معاوية بن أبي سفيان", "عبدالملك بن مروان", "الوليد بن عبدالملك", "عمر بن عبدالعزيز"],
    correctAnswer: "معاوية بن أبي سفيان",
    correctIndex: 0, // ( أ )
  },
  {
    id: 9,
    questionText: "٩. يبلغ عدد خلفاء الدولة الأموية :",
    options: ["١٤ خليفة", "١٦ خليفة", "١٨ خليفة", "٢٤ خليفة"],
    correctAnswer: "١٤ خليفة",
    correctIndex: 0, // ( أ )
  },
  {
    id: 10,
    questionText: "١٠. يقع مسجد قبة الصخرة حالياً في دولة :",
    options: ["سوريا", "الأردن", "فلسطين", "مصر"],
    correctAnswer: "فلسطين",
    correctIndex: 2, // ( ج )
  },
  {
    id: 11,
    questionText: "١١. بنى مدينة القيروان لتكون قاعدة حربية ثابتة للجيش :",
    options: ["محمد بن القاسم", "طارق بن زياد", "عقبة بن نافع", "موسى بن نصير"],
    correctAnswer: "عقبة بن نافع",
    correctIndex: 2, // ( ج )
  },
];

// Question 2: True/False (10 items - 10 marks)
const socG8TrueFalse = [
  {
    id: 1,
    statement: "استمر عصر الدولة الأموية خمسين سنة.",
    isCorrect: false,
    symbol: "( ✗ )",
  },
  {
    id: 2,
    statement: "مدة حكم عمر بن عبدالعزيز سنتين وخمسة أشهر.",
    isCorrect: true,
    symbol: "( ✓ )",
  },
  {
    id: 3,
    statement: "من الجزر التي فُتحت في عهد الدولة الأموية جزيرة مالطة.",
    isCorrect: false,
    symbol: "( ✗ )",
  },
  {
    id: 4,
    statement: "بنى المسجد الأموي في دمشق عبدالملك بن مروان.",
    isCorrect: false,
    symbol: "( ✗ )",
  },
  {
    id: 5,
    statement: "عاصمة الدولة الأموية بغداد.",
    isCorrect: false,
    symbol: "( ✗ )",
  },
  {
    id: 6,
    statement: "من أسباب نهاية الدولة الأموية \"العصبية القبلية\".",
    isCorrect: true,
    symbol: "( ✓ )",
  },
  {
    id: 7,
    statement: "تسمية عام ٤١ هـ بعام الجماعة لاجتماع المسلمين فيه.",
    isCorrect: true,
    symbol: "( ✓ )",
  },
  {
    id: 8,
    statement: "سقطت الدولة الأموية عام ١٣٢ هـ.",
    isCorrect: true,
    symbol: "( ✓ )",
  },
  {
    id: 9,
    statement: "نظم معاوية بن أبي سفيان البريد وأنشأ ديواناً لختم رسائل الخليفة.",
    isCorrect: true,
    symbol: "( ✓ )",
  },
  {
    id: 10,
    statement: "اهتم الوليد بن عبدالملك بالمسجد المكي والنبوي والمسجد الأقصى.",
    isCorrect: true,
    symbol: "( ✓ )",
  },
];

/* =========================================================================
   3. HIGH-PRECISION PDF EXPORT GENERATOR
   ========================================================================= */

function generateSocialG8M1PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  const optionLetters = ["أ", "ب", "ج", "د"];
  const page1MCQs = socG8MCQs.slice(0, 6);
  const page2MCQs = socG8MCQs.slice(6);

  const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج الإجابة - اجتماعيات ثاني متوسط" : "اختبار اجتماعيات ثاني متوسط - الفترة الأولى"}</title>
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
      background: #ffffff;
      font-family: 'Calibri', 'Segoe UI', Tahoma, sans-serif;
      font-size: 15.5px;
      line-height: 1.35;
      color: #000000;
      direction: rtl;
    }
    .page-container {
      width: 100%;
      min-height: 297mm;
      padding: 10mm;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-after: always;
      position: relative;
    }
    .page-container:last-child {
      page-break-after: auto;
    }
    .page-content {
      flex: 1;
    }

    /* OFFICIAL 3-COLUMN TABLE HEADER */
    .header-table {
      width: 100%;
      border-collapse: collapse;
      border: 1.5px solid #000000;
      margin-bottom: 8px;
    }
    .header-table td {
      border: 1.5px solid #000000;
      padding: 4px 8px;
      vertical-align: middle;
      font-size: 13.5px;
    }
    .header-right {
      width: 32%;
      line-height: 1.4;
      font-weight: bold;
    }
    .header-center {
      width: 36%;
      text-align: center;
    }
    .header-left {
      width: 32%;
      line-height: 1.4;
      font-weight: bold;
    }

    /* SECTION HEADER & BADGE */
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 6px;
      margin-bottom: 6px;
      border-bottom: 1.5px solid #000000;
      padding-bottom: 3px;
    }
    .section-title {
      font-size: 15.5px;
      font-weight: bold;
      color: #000000;
      margin: 0;
    }
    .grade-badge {
      display: inline-flex;
      border: 1.5px solid #000000;
      border-radius: 4px;
      overflow: hidden;
      font-size: 13px;
      font-weight: bold;
    }
    .grade-label {
      background: #f1f5f9;
      padding: 2px 10px;
      border-left: 1.5px solid #000000;
    }
    .grade-value {
      padding: 2px 12px;
      background: #ffffff;
    }

    /* MCQ BOXES */
    .mcq-box {
      border: 1.5px solid #000000;
      border-radius: 4px;
      margin-bottom: 5px;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
      overflow: hidden;
    }
    .mcq-question {
      background: #f8fafc;
      padding: 4px 8px;
      font-weight: bold;
      font-size: 14.5px;
      border-bottom: 1px solid #cbd5e1;
    }
    .mcq-options {
      display: flex;
      width: 100%;
    }
    .mcq-option {
      flex: 1;
      padding: 4px 6px;
      display: flex;
      align-items: center;
      font-size: 14px;
      border-right: 1px solid #cbd5e1;
    }
    .mcq-option:first-child {
      border-right: none;
    }
    .mcq-option.correct {
      background-color: #dcfce7 !important;
      font-weight: bold;
      color: #15803d;
    }

    /* TABLES */
    .custom-table {
      width: 100%;
      border-collapse: collapse;
      border: 1.5px solid #000000;
      margin-top: 4px;
      font-size: 13.5px;
    }
    .custom-table th, .custom-table td {
      border: 1.5px solid #000000;
      padding: 4px 6px;
      text-align: center;
    }
    .custom-table th {
      background: #f1f5f9;
      font-weight: bold;
    }

    /* FOOTER */
    .footer-bar {
      margin-top: 8px;
      padding-top: 6px;
      border-top: 1px dashed #cbd5e1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12.5px;
      font-weight: bold;
      color: #64748b;
    }
  </style>
</head>
<body>

  <!-- ==================== PAGE 1 ==================== -->
  <div class="page-container">
    <div class="page-content">
      
      <!-- HEADER TABLE -->
      <table class="header-table">
        <tr>
          <td class="header-right">
            المملكة العربية السعودية<br>
            وزارة التعليم<br>
            إدارة تعليم : ....................<br>
            مدرسة : ..........................
          </td>
          <td class="header-center">
            <img src="/loog.png" alt="وزارة التعليم" style="height: 48px; object-fit: contain; margin-bottom: 2px;" /><br>
            <strong style="font-size: 15px;">اختبار مادة الدراسات الاجتماعية</strong><br>
            <span style="font-size: 13.5px; color: #dc2626; font-weight: bold; text-decoration: underline;">الفترة الأولى</span>
            <span style="font-size: 13px;"> - العام الدراسي 1448 هـ</span>
            ${isAnswerKey ? '<br><span style="display: inline-block; background: #16a34a; color: #ffffff; padding: 1px 8px; border-radius: 4px; font-size: 12px; margin-top: 2px;">[ نموذج الإجابة ]</span>' : ''}
          </td>
          <td class="header-left">
            المادة : دراسات اجتماعية<br>
            الصف : الثاني المتوسط<br>
            الزمن : ٤٥ دقيقة<br>
            الدرجة الكلية : ( ٢٠ درجة )
          </td>
        </tr>
      </table>

      <!-- STUDENT INFO BAR -->
      <table style="width: 100%; border-collapse: collapse; border: 1.5px solid #000000; margin-bottom: 6px; font-size: 13.5px; font-weight: bold;">
        <tr style="background: #f8fafc;">
          <td style="padding: 4px 8px; width: 65%; border-left: 1.5px solid #000000;">
            اسم الطالب : ....................................................................................
          </td>
          <td style="padding: 4px 8px; width: 35%;">
            الفصل : ......... / ٢
          </td>
        </tr>
      </table>

      <!-- QUESTION 1: MCQs (Page 1: items 1-6) -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : اختر الإجابة الصحيحة فيما يلي بوضع دائرة عليها :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">١٠</span>
        </div>
      </div>

      ${page1MCQs.map((q) => `
        <div class="mcq-box">
          <div class="mcq-question">${q.questionText}</div>
          <div class="mcq-options">
            ${q.options.map((opt, oIdx) => {
              const isCorrectOpt = isAnswerKey && oIdx === q.correctIndex;
              return `
                <div class="mcq-option ${isCorrectOpt ? "correct" : ""}">
                  <span style="display: inline-block; width: 18px; height: 18px; line-height: 16px; border: 1px solid ${isCorrectOpt ? "#16a34a" : "#000000"}; border-radius: 50%; text-align: center; margin-left: 5px; font-size: 11px; background: ${isCorrectOpt ? "#16a34a" : "#ffffff"}; color: ${isCorrectOpt ? "#ffffff" : "#000000"}; font-weight: bold;">${optionLetters[oIdx]}</span>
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
      <span>اختبار مادة الدراسات الاجتماعية - الصف الثاني المتوسط</span>
      <span>${isAnswerKey ? "نموذج الإجابة" : "يتبع الصفحة التالية"}</span>
      <span>الصفحة (١) من (٢)</span>
    </div>
  </div>

  <!-- ==================== PAGE 2 ==================== -->
  <div class="page-container">
    <div class="page-content">

      <!-- QUESTION 1 (Continued: items 7-11) -->
      ${page2MCQs.map((q) => `
        <div class="mcq-box">
          <div class="mcq-question">${q.questionText}</div>
          <div class="mcq-options">
            ${q.options.map((opt, oIdx) => {
              const isCorrectOpt = isAnswerKey && oIdx === q.correctIndex;
              return `
                <div class="mcq-option ${isCorrectOpt ? "correct" : ""}">
                  <span style="display: inline-block; width: 18px; height: 18px; line-height: 16px; border: 1px solid ${isCorrectOpt ? "#16a34a" : "#000000"}; border-radius: 50%; text-align: center; margin-left: 5px; font-size: 11px; background: ${isCorrectOpt ? "#16a34a" : "#ffffff"}; color: ${isCorrectOpt ? "#ffffff" : "#000000"}; font-weight: bold;">${optionLetters[oIdx]}</span>
                  <span>${opt}</span>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `).join("")}

      <!-- QUESTION 2: TRUE / FALSE (10 MARKS) -->
      <div class="section-header" style="margin-top: 10px;">
        <h3 class="section-title">السؤال الثاني : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">١٠</span>
        </div>
      </div>

      <table class="custom-table" style="margin-bottom: 12px;">
        <thead>
          <tr>
            <th style="width: 7%;">م</th>
            <th style="width: 78%; text-align: right; padding-right: 10px;">العبارة</th>
            <th style="width: 15%;">الإجابة</th>
          </tr>
        </thead>
        <tbody>
          ${socG8TrueFalse.map((item) => `
            <tr>
              <td style="font-weight: bold;">${item.id}</td>
              <td style="text-align: right; padding-right: 10px; font-size: 13.5px;">${item.statement}</td>
              <td style="font-weight: bold; font-size: 16px; color: ${isAnswerKey ? (item.isCorrect ? "#15803d" : "#b91c1c") : "#64748b"}; background: ${isAnswerKey ? (item.isCorrect ? "#dcfce7" : "#fee2e2") : "transparent"};">
                ${isAnswerKey ? item.symbol : "( &nbsp;&nbsp;&nbsp; )"}
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <!-- Rule 11 Footer Note -->
      <div style="margin-top: 20px; padding-top: 10px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 14.5px; font-weight: bold; color: #64748b;">
        انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح
      </div>

    </div>

    <!-- Page 2 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة الدراسات الاجتماعية - الصف الثاني المتوسط</span>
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

function SocialG8M1Page() {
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

  const optionLetters = ["أ", "ب", "ج", "د"];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        padding: "24px 16px",
        fontFamily: "'Calibri', 'Segoe UI', Tahoma, sans-serif",
        fontSize: "15.5px",
        color: "#000000",
        direction: "rtl",
      }}
    >
      {/* ===================================================================
          FLOATING ACTION BUTTONS STACK (RULE-COMPLIANT)
          =================================================================== */}

      {/* 1. Green button: Download Answer Key PDF (bottom: 288px) */}
      <button
        onClick={() => generateSocialG8M1PDF(true)}
        title="تحميل نموذج الإجابة الرسمي PDF"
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
        onClick={() => generateSocialG8M1PDF(false)}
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
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          fontSize: "22px",
          transition: "transform 0.15s ease-in-out, background-color 0.2s ease",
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

      {/* 4. Audio Player: bottom: 104px (Minimized by default) */}
      <div style={{ position: "fixed", bottom: "104px", right: "16px", zIndex: 9998 }}>
        <AudioPlayer isMinimizedDefault={true} />
      </div>

      {/* ===================================================================
          MAIN EXAM SHEET (A4 Centered Container)
          =================================================================== */}
      <div
        style={{
          maxWidth: "860px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          padding: "32px 36px",
          borderRadius: "8px",
          border: "1.5px solid #000000",
          boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
        }}
      >
        {/* OFFICIAL 3-COLUMN HEADER */}
        <ExamHeader
          pageId="social-g8-m1"
          subject="الدراسات الاجتماعية"
          grade="الثاني المتوسط"
          time="٤٥ دقيقة"
          defaultTitle="اختبار مادة الدراسات الاجتماعية: الفترة الأولى العام الدراسي 1448 هـ"
          middleTitle="اختبار مادة الدراسات الاجتماعية: الفترة الأولى العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الأولى"
        />

        {/* =================================================================
            السؤال الأول : اختيار من متعدد (١٠ درجات)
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
              السؤال الأول : اختر الإجابة الصحيحة فيما يلي بوضع دائرة عليها :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>١٠</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {socG8MCQs.map((q) => {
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
                    backgroundColor: "#ffffff",
                    transition: "box-shadow 0.2s",
                  }}
                >
                  {/* Question Prompt - NO ANSWER TEXT HERE (Rule 8) */}
                  <div
                    style={{
                      padding: "8px 14px",
                      backgroundColor: "#f8fafc",
                      borderBottom: "1.5px solid #000000",
                      fontWeight: "bold",
                      fontSize: "16px",
                    }}
                  >
                    {q.questionText}
                  </div>

                  {/* Options Grid */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
                    {q.options.map((opt, idx) => {
                      const isCorrect = isRevealed && idx === q.correctIndex;

                      return (
                        <div
                          key={idx}
                          style={{
                            padding: "10px 12px",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            borderRight: idx !== 0 ? "1px solid #cbd5e1" : "none",
                            backgroundColor: isCorrect ? "#dcfce7" : "transparent",
                            color: isCorrect ? "#15803d" : "#000000",
                            fontWeight: isCorrect ? "bold" : "normal",
                            transition: "background-color 0.2s ease",
                          }}
                        >
                          <McqBadgeSVG letter={optionLetters[idx]} isHighlighted={isCorrect} size={22} />
                          <span style={{ fontSize: "15.5px" }}>{opt}</span>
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
            السؤال الثاني : صح أو خطأ (١٠ درجات) - الرمز فقط بدون كلمتي صح/خطأ (Rule 10)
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
              السؤال الثاني : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>١٠</div>
            </div>
          </div>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              border: "1.5px solid #000000",
              textAlign: "center",
              fontSize: "15px",
            }}
          >
            <thead>
              <tr style={{ background: "#f1f5f9" }}>
                <th style={{ width: "8%", border: "1.5px solid #000", padding: "8px" }}>م</th>
                <th style={{ width: "77%", border: "1.5px solid #000", padding: "8px 12px", textAlign: "right" }}>العبارة</th>
                <th style={{ width: "15%", border: "1.5px solid #000", padding: "8px" }}>الإجابة</th>
              </tr>
            </thead>
            <tbody>
              {socG8TrueFalse.map((item) => {
                const isRevealed = showAllAnswers || revealedItems[`tf_${item.id}`];

                return (
                  <tr
                    key={item.id}
                    onClick={() => toggleItem(`tf_${item.id}`)}
                    style={{ cursor: "pointer" }}
                  >
                    <td style={{ border: "1.5px solid #000", padding: "8px", fontWeight: "bold" }}>{item.id}</td>
                    <td style={{ border: "1.5px solid #000", padding: "8px 12px", textAlign: "right" }}>{item.statement}</td>
                    <td
                      style={{
                        border: "1.5px solid #000",
                        padding: "8px",
                        fontWeight: "bold",
                        backgroundColor: isRevealed ? (item.isCorrect ? "#dcfce7" : "#fee2e2") : "transparent",
                        color: isRevealed ? (item.isCorrect ? "#15803d" : "#b91c1c") : "#64748b",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {isRevealed ? item.symbol : <span style={{ color: "#94a3b8", letterSpacing: "4px" }}>( )</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* ===================================================================
            EXAM ENDING FOOTER NOTE (AGENTS.md RULE 11)
            =================================================================== */}
        <div
          style={{
            marginTop: "36px",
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
