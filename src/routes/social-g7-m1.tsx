import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/social-g7-m1")({
  head: () => ({
    meta: [
      { title: "اختبار اجتماعيات أول متوسط الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة الدراسات الاجتماعية للصف الأول المتوسط - الفترة الأولى - الفصل الدراسي الأول للعام الدراسي 1448 هـ" },
    ],
  }),
  component: SocialG7M1Page,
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
   2. EXAM DATA (GRADE 7 SOCIAL STUDIES - PERIOD 1)
   ========================================================================= */

// Question 1: MCQs (15 items)
const socG7MCQs = [
  {
    id: 1,
    questionText: "١. أكبر قارات العالم مساحة قارة :",
    options: ["آسيا", "أستراليا", "أفريقيا", "أوروبا"],
    correctAnswer: "آسيا",
    correctIndex: 0, // ( أ )
  },
  {
    id: 2,
    questionText: "٢. خط الطول الرئيس هو :",
    options: ["جرينتش", "السرطان", "الجدي", "الاستواء"],
    correctAnswer: "جرينتش",
    correctIndex: 0, // ( أ )
  },
  {
    id: 3,
    questionText: "٣. يبلغ عدد دوائر العرض :",
    options: ["٣٦٠ دائرة", "١٨٠ دائرة", "١٥٠ دائرة", "١٢٠ دائرة"],
    correctAnswer: "١٨٠ دائرة",
    correctIndex: 1, // ( ب )
  },
  {
    id: 4,
    questionText: "٤. يحدث فصل الصيف في شمال الكرة الأرضية عندما تتعامد أشعة الشمس على :",
    options: ["مدار السرطان", "مدار الجدي", "خط الاستواء", "القطب الشمالي"],
    correctAnswer: "مدار السرطان",
    correctIndex: 0, // ( أ )
  },
  {
    id: 5,
    questionText: "٥. يبلغ عدد قارات العالم :",
    options: ["٥ قارات", "٦ قارات", "٧ قارات", "٨ قارات"],
    correctAnswer: "٧ قارات",
    correctIndex: 2, // ( ج )
  },
  {
    id: 6,
    questionText: "٦. ترتيب الأرض من حيث القرب من الشمس :",
    options: ["الأولى", "الثانية", "الثالثة", "الرابعة"],
    correctAnswer: "الثالثة",
    correctIndex: 2, // ( ج )
  },
  {
    id: 7,
    questionText: "٧. يبلغ عدد المناطق الزمنية على سطح الأرض :",
    options: ["٢٠ منطقة", "٢٤ منطقة", "٢٨ منطقة", "٣٢ منطقة"],
    correctAnswer: "٢٤ منطقة",
    correctIndex: 1, // ( ب )
  },
  {
    id: 8,
    questionText: "٨. لا يشعر سكان الأرض بحركتها بسبب :",
    options: ["كبر حجمها", "ثقلها", "عدم انتظام حركتها", "استدارتها"],
    correctAnswer: "كبر حجمها",
    correctIndex: 0, // ( أ )
  },
  {
    id: 9,
    questionText: "٩. كل ما يحيط بنا من نجوم ومجرات ومخلوقات حية :",
    options: ["الكون", "الشهب", "النيازك", "الكواكب"],
    correctAnswer: "الكون",
    correctIndex: 0, // ( أ )
  },
  {
    id: 10,
    questionText: "١٠. درجة مدار الجدي :",
    options: ["٢٣.٥ْ جنوباً", "٢٣.٥ْ شمالاً", "٦٦.٥ْ شمالاً", "٦٦.٥ْ جنوباً"],
    correctAnswer: "٢٣.٥ْ جنوباً",
    correctIndex: 0, // ( أ )
  },
  {
    id: 11,
    questionText: "١١. للأرض :",
    options: ["حركة واحدة", "ثلاث حركات", "حركتان", "أربع حركات"],
    correctAnswer: "حركتان",
    correctIndex: 2, // ( ج )
  },
  {
    id: 12,
    questionText: "١٢. عدد الفصول المناخية :",
    options: ["خمسة فصول", "ستة فصول", "أربعة فصول", "فصلان"],
    correctAnswer: "أربعة فصول",
    correctIndex: 2, // ( ج )
  },
  {
    id: 13,
    questionText: "١٣. كان تحديد موضع معين على سطح الكرة الأرضية أمراً صعباً وذلك بسبب :",
    options: ["دوران الأرض", "اختلاف الزمن", "كبر المساحة", "انحراف الرياح"],
    correctAnswer: "كبر المساحة",
    correctIndex: 2, // ( ج )
  },
  {
    id: 14,
    questionText: "١٤. يحدث الصيف في شمال الكرة الأرضية عندما تتعامد أشعة الشمس على :",
    options: ["مدار الجدي", "مدار السرطان", "دائرة الاستواء", "خط جرينتش"],
    correctAnswer: "مدار السرطان",
    correctIndex: 1, // ( ب )
  },
  {
    id: 15,
    questionText: "١٥. خطوط الطول تفيد في تحديد :",
    options: ["الزمن", "الأقاليم المناخية", "خط الاستواء", "المناطق الحرارية"],
    correctAnswer: "الزمن",
    correctIndex: 0, // ( أ )
  },
];

// Question 2: True/False (10 items)
const socG7TrueFalse = [
  {
    id: 1,
    statement: "كواكب المجموعة الشمسية جميعاً ذات شكل كروي.",
    isCorrect: true,
    symbol: "( ✓ )",
  },
  {
    id: 2,
    statement: "القطر الاستوائي يصل بين أبعد نقطتين ويمر بمركز الأرض.",
    isCorrect: true,
    symbol: "( ✓ )",
  },
  {
    id: 3,
    statement: "عدد دوائر العرض ١٥٠ دائرة عرضية.",
    isCorrect: false,
    symbol: "( ✗ )",
  },
  {
    id: 4,
    statement: "الحركة اليومية للأرض تكون مع اتجاه عقارب الساعة.",
    isCorrect: false,
    symbol: "( ✗ )",
  },
  {
    id: 5,
    statement: "أول رائد فضاء مسلم هو الأمير سلطان بن سلمان.",
    isCorrect: true,
    symbol: "( ✓ )",
  },
  {
    id: 6,
    statement: "أبعاد الأرض متساوية.",
    isCorrect: false,
    symbol: "( ✗ )",
  },
  {
    id: 7,
    statement: "تتركز اليابسة في نصف الكرة الأرضية الجنوبي.",
    isCorrect: false,
    symbol: "( ✗ )",
  },
  {
    id: 8,
    statement: "تفيد خطوط الطول في معرفة الزمن.",
    isCorrect: true,
    symbol: "( ✓ )",
  },
  {
    id: 9,
    statement: "الإنسان يشعر بحركة الأرض.",
    isCorrect: false,
    symbol: "( ✗ )",
  },
  {
    id: 10,
    statement: "أصغر المحيطات هو المحيط الهندي.",
    isCorrect: false,
    symbol: "( ✗ )",
  },
];

// Question 3: Applied & Reasoning
const socG7Reasons = [
  "لأنها تتحرك حركة منتظمة.",
  "لأن حجم الأرض كبير.",
  "وجود الجاذبية الأرضية، ولأن الأرض تدور بما فيها من غلاف جوي ومخلوقات.",
];

/* =========================================================================
   3. HIGH-PRECISION PDF EXPORT GENERATOR
   ========================================================================= */

function generateSocialG7M1PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  const optionLetters = ["أ", "ب", "ج", "د"];

  const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج الإجابة - اجتماعيات أول متوسط" : "اختبار اجتماعيات أول متوسط - الفترة الأولى"}</title>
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
      line-height: 1.3;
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
      margin-bottom: 6px;
    }
    .header-table td {
      border: 1.5px solid #000000;
      padding: 3px 8px;
      vertical-align: middle;
      font-size: 13px;
    }
    .header-right {
      width: 32%;
      line-height: 1.35;
      font-weight: bold;
    }
    .header-center {
      width: 36%;
      text-align: center;
    }
    .header-left {
      width: 32%;
      line-height: 1.35;
      font-weight: bold;
    }

    /* SECTION HEADER & BADGE */
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 4px;
      margin-bottom: 4px;
      border-bottom: 1.5px solid #000000;
      padding-bottom: 2px;
    }
    .section-title {
      font-size: 15px;
      font-weight: bold;
      color: #000000;
      margin: 0;
    }
    .grade-badge {
      display: inline-flex;
      border: 1.5px solid #000000;
      border-radius: 4px;
      overflow: hidden;
      font-size: 12.5px;
      font-weight: bold;
    }
    .grade-label {
      background: #f1f5f9;
      padding: 2px 8px;
      border-left: 1.5px solid #000000;
    }
    .grade-value {
      padding: 2px 10px;
      background: #ffffff;
    }

    /* MCQ BOXES (COMPACT FOR 15 ITEMS) */
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 3px;
      margin-bottom: 3.5px;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
      overflow: hidden;
    }
    .mcq-question {
      background: #f8fafc;
      padding: 2.5px 6px;
      font-weight: bold;
      font-size: 13.5px;
      border-bottom: 1px solid #cbd5e1;
    }
    .mcq-options {
      display: flex;
      width: 100%;
    }
    .mcq-option {
      flex: 1;
      padding: 2.5px 4px;
      display: flex;
      align-items: center;
      font-size: 13px;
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
      font-size: 13px;
    }
    .custom-table th, .custom-table td {
      border: 1.5px solid #000000;
      padding: 3px 5px;
      text-align: center;
    }
    .custom-table th {
      background: #f1f5f9;
      font-weight: bold;
    }

    /* FOOTER */
    .footer-bar {
      margin-top: 6px;
      padding-top: 4px;
      border-top: 1px dashed #cbd5e1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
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
            <img src="/loog.png" alt="وزارة التعليم" style="height: 44px; object-fit: contain; margin-bottom: 2px;" /><br>
            <strong style="font-size: 14.5px;">اختبار مادة الدراسات الاجتماعية</strong><br>
            <span style="font-size: 13px; color: #dc2626; font-weight: bold; text-decoration: underline;">الفترة الأولى</span>
            <span style="font-size: 12.5px;"> - العام الدراسي 1448 هـ</span>
            ${isAnswerKey ? '<br><span style="display: inline-block; background: #16a34a; color: #ffffff; padding: 1px 8px; border-radius: 4px; font-size: 11.5px; margin-top: 1px;">[ نموذج الإجابة ]</span>' : ''}
          </td>
          <td class="header-left">
            المادة : دراسات اجتماعية<br>
            الصف : الأول المتوسط<br>
            الزمن : ٤٥ دقيقة<br>
            الدرجة الكلية : ( ٣٠ درجة )
          </td>
        </tr>
      </table>

      <!-- STUDENT INFO BAR -->
      <table style="width: 100%; border-collapse: collapse; border: 1.5px solid #000000; margin-bottom: 5px; font-size: 13px; font-weight: bold;">
        <tr style="background: #f8fafc;">
          <td style="padding: 3px 8px; width: 65%; border-left: 1.5px solid #000000;">
            اسم الطالب : ....................................................................................
          </td>
          <td style="padding: 3px 8px; width: 35%;">
            الفصل : ......... / ١
          </td>
        </tr>
      </table>

      <!-- QUESTION 1: MCQs (15 MARKS) -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : اختر الإجابة الصحيحة فيما يلي بوضع دائرة عليها :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">١٥</span>
        </div>
      </div>

      ${socG7MCQs.map((q) => `
        <div class="mcq-box">
          <div class="mcq-question">${q.questionText}</div>
          <div class="mcq-options">
            ${q.options.map((opt, oIdx) => {
              const isCorrectOpt = isAnswerKey && oIdx === q.correctIndex;
              return `
                <div class="mcq-option ${isCorrectOpt ? "correct" : ""}">
                  <span style="display: inline-block; width: 16px; height: 16px; line-height: 14px; border: 1px solid ${isCorrectOpt ? "#16a34a" : "#000000"}; border-radius: 50%; text-align: center; margin-left: 4px; font-size: 10.5px; background: ${isCorrectOpt ? "#16a34a" : "#ffffff"}; color: ${isCorrectOpt ? "#ffffff" : "#000000"}; font-weight: bold;">${optionLetters[oIdx]}</span>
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
      <span>اختبار مادة الدراسات الاجتماعية - الصف الأول المتوسط</span>
      <span>${isAnswerKey ? "نموذج الإجابة" : "يتبع الصفحة التالية"}</span>
      <span>الصفحة (١) من (٢)</span>
    </div>
  </div>

  <!-- ==================== PAGE 2 ==================== -->
  <div class="page-container">
    <div class="page-content">

      <!-- QUESTION 2: TRUE / FALSE (10 MARKS) -->
      <div class="section-header" style="margin-top: 0;">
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
          ${socG7TrueFalse.map((item) => `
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

      <!-- QUESTION 3: REASONING & EARTH AXIS DIAGRAM (5 MARKS) -->
      <div class="section-header" style="margin-top: 10px;">
        <h3 class="section-title">السؤال الثالث : أجب عن الأسئلة التطبيقية التالية :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٥</span>
        </div>
      </div>

      <div style="display: flex; gap: 16px; margin-top: 8px; border: 1.5px solid #000000; border-radius: 4px; padding: 10px;">
        
        <!-- Part A: Why we don't feel earth motion -->
        <div style="flex: 1.2;">
          <h4 style="margin: 0 0 6px 0; font-size: 14.5px; color: #000000;">أ) علل : لماذا لا نشعر بحركة الأرض ؟</h4>
          <ol style="margin: 0; padding-right: 20px; font-size: 13.5px; line-height: 1.6;">
            ${socG7Reasons.map((r, idx) => `
              <li style="margin-bottom: 4px;">
                <span style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "inherit"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"};">
                  ${isAnswerKey ? r : "................................................................................................"}
                </span>
              </li>
            `).join("")}
          </ol>
        </div>

        <!-- Part B: Earth Diagram -->
        <div style="flex: 0.8; text-align: center; border-right: 1.5px dashed #cbd5e1; padding-right: 12px;">
          <h4 style="margin: 0 0 6px 0; font-size: 14px; color: #000000;">ب) دوّن على الشكل (القطبي / الاستوائي) :</h4>
          <div style="display: flex; justify-content: center; align-items: center; margin: 4px 0;">
            <svg width="150" height="130" viewBox="0 0 200 170" style="display: block;">
              <!-- Earth Ellipse -->
              <ellipse cx="100" cy="85" rx="75" ry="60" fill="#f0f9ff" stroke="#0284c7" stroke-width="2.5" />
              <!-- Equator line (Horizontal) -->
              <line x1="25" y1="85" x2="175" y2="85" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2" />
              <!-- Polar axis line (Vertical) -->
              <line x1="100" y1="20" x2="100" y2="150" stroke="#16a34a" stroke-width="2" stroke-dasharray="4 2" />
              <!-- Labels -->
              <text x="100" y="14" text-anchor="middle" font-size="11" font-weight="bold" fill="#16a34a">
                ${isAnswerKey ? "المحور القطبي" : "أ) ..................."}
              </text>
              <text x="100" y="165" text-anchor="middle" font-size="11" font-weight="bold" fill="#16a34a">
                (١٢٧١٤ كم)
              </text>
              <text x="180" y="89" text-anchor="start" font-size="11" font-weight="bold" fill="#dc2626">
                ${isAnswerKey ? "المحور الاستوائي" : "ب) ..................."}
              </text>
            </svg>
          </div>
          <div style="font-size: 12px; font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#64748b"};">
            ${isAnswerKey ? "أ) المحور القطبي &nbsp;•&nbsp; ب) المحور الاستوائي" : "أ) ........................ &nbsp;•&nbsp; ب) ........................"}
          </div>
        </div>

      </div>

      <!-- Rule 11 Footer Note -->
      <div style="margin-top: 24px; padding-top: 10px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 14.5px; font-weight: bold; color: #64748b;">
        انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح
      </div>

    </div>

    <!-- Page 2 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة الدراسات الاجتماعية - الصف الأول المتوسط</span>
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

function SocialG7M1Page() {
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
        onClick={() => generateSocialG7M1PDF(true)}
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
        onClick={() => generateSocialG7M1PDF(false)}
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
          pageId="social-g7-m1"
          subject="الدراسات الاجتماعية"
          grade="الأول المتوسط"
          time="٤٥ دقيقة"
          defaultTitle="اختبار مادة الدراسات الاجتماعية: الفترة الأولى العام الدراسي 1448 هـ"
          middleTitle="اختبار مادة الدراسات الاجتماعية: الفترة الأولى العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الأولى"
        />

        {/* =================================================================
            السؤال الأول : اختيار من متعدد (١٥ درجة)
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
              <div style={{ padding: "4px 16px" }}>١٥</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {socG7MCQs.map((q) => {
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
                      padding: "6px 12px",
                      backgroundColor: "#f8fafc",
                      borderBottom: "1.5px solid #000000",
                      fontWeight: "bold",
                      fontSize: "15.5px",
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
                            padding: "8px 10px",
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
                          <McqBadgeSVG letter={optionLetters[idx]} isHighlighted={isCorrect} size={20} />
                          <span style={{ fontSize: "15px" }}>{opt}</span>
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
              {socG7TrueFalse.map((item) => {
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

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثالث : علل + دوّن على الشكل (٥ درجات)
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
              السؤال الثالث : أجب عن الأسئلة التطبيقية التالية :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٥</div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              gap: "24px",
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "16px",
              backgroundColor: "#f8fafc",
            }}
          >
            {/* Part A */}
            <div style={{ flex: 1.2 }}>
              <h3 style={{ fontSize: "16px", fontWeight: "bold", marginBottom: "12px", color: "#000000" }}>
                أ) علل : لماذا لا نشعر بحركة الأرض ؟
              </h3>
              <ol style={{ paddingRight: "24px", lineHeight: "1.8", margin: 0 }}>
                {socG7Reasons.map((r, idx) => {
                  const isRevealed = showAllAnswers || revealedItems[`reason_${idx}`];
                  return (
                    <li
                      key={idx}
                      onClick={() => toggleItem(`reason_${idx}`)}
                      style={{ cursor: "pointer", marginBottom: "6px" }}
                    >
                      {isRevealed ? (
                        <span style={{ fontWeight: "bold", color: "#15803d", backgroundColor: "#dcfce7", padding: "2px 6px", borderRadius: "4px" }}>
                          {r}
                        </span>
                      ) : (
                        <span style={{ color: "#94a3b8" }}>....................................................................................</span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Part B */}
            <div style={{ flex: 0.8, textAlign: "center", borderRight: "1.5px dashed #cbd5e1", paddingRight: "16px" }}>
              <h3 style={{ fontSize: "15.5px", fontWeight: "bold", marginBottom: "10px", color: "#000000" }}>
                ب) دوّن على الشكل ما يأتي :
              </h3>
              <div
                onClick={() => toggleItem("diagram")}
                style={{ cursor: "pointer", display: "inline-block", backgroundColor: "#ffffff", padding: "10px", borderRadius: "6px", border: "1px solid #cbd5e1" }}
              >
                <svg width="180" height="150" viewBox="0 0 200 170" style={{ display: "block", margin: "0 auto" }}>
                  <ellipse cx="100" cy="85" rx="75" ry="60" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.5" />
                  <line x1="25" y1="85" x2="175" y2="85" stroke="#dc2626" strokeWidth="2" strokeDasharray="4 2" />
                  <line x1="100" y1="20" x2="100" y2="150" stroke="#16a34a" strokeWidth="2" strokeDasharray="4 2" />
                  <text x="100" y="14" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#16a34a">
                    {showAllAnswers || revealedItems["diagram"] ? "المحور القطبي" : "أ) ..................."}
                  </text>
                  <text x="100" y="165" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#16a34a">
                    (١٢٧١٤ كم)
                  </text>
                  <text x="180" y="89" textAnchor="start" fontSize="12" fontWeight="bold" fill="#dc2626">
                    {showAllAnswers || revealedItems["diagram"] ? "المحور الاستوائي" : "ب) ..................."}
                  </text>
                </svg>
                <div style={{ marginTop: "6px", fontSize: "13px", fontWeight: "bold", color: (showAllAnswers || revealedItems["diagram"]) ? "#15803d" : "#64748b" }}>
                  {(showAllAnswers || revealedItems["diagram"]) ? "أ) المحور القطبي • ب) المحور الاستوائي" : "انقر لإظهار أسماء المحاور"}
                </div>
              </div>
            </div>
          </div>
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
