import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/science-g8-m2")({
  head: () => ({
    meta: [
      { title: "اختبار علوم ثاني متوسط الفترة الثانية 1448 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة العلوم للصف الثاني المتوسط - الفترة الثانية - الفصل الدراسي الأول للعام الدراسي 1448 هـ",
      },
    ],
  }),
  component: ScienceG8M2Page,
});

/* =========================================================================
   1. HELPER COMPONENTS
   ========================================================================= */

// Horizontal Fraction (AGENTS.md mandatory standard)
const SciFraction = ({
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
      lineHeight: "1.15",
    }}
  >
    <span
      style={{
        borderBottom: "1.5px solid currentColor",
        paddingBottom: "2px",
        display: "block",
      }}
    >
      {num}
    </span>
    <span style={{ paddingTop: "2px", display: "block" }}>{den}</span>
  </span>
);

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

/* =========================================================================
   2. EXAM DATA (GRADE 8 SCIENCE - PERIOD 2 - 1448 AH)
   Strict adherence to NO explanations in Science (only approved answers)
   Strict adherence to masculine Arabic phrasing
   ========================================================================= */

interface SciG8MCQItem {
  id: number;
  questionText: string;
  options: React.ReactNode[];
  optionsHTML: string[];
  correctIndex: number;
}

const sciG8M2MCQs: SciG8MCQItem[] = [
  {
    id: 1,
    questionText:
      "١) عملية يفقد فيها السائل جزءاً من طاقته الحرارية وتبطأ حركة جسيماته وتتقارب بعضها إلى بعض وتتشكل بلورات المادة الصلبة:",
    options: ["التكثف", "التبخر", "الانصهار", "التجمد"],
    optionsHTML: ["التكثف", "التبخر", "الانصهار", "التجمد"],
    correctIndex: 3, // د) التجمد
  },
  {
    id: 2,
    questionText: "٢) القدرة على إنجاز شغل أو إحداث تغيير:",
    options: ["الطاقة", "الأحماض", "الحرارة", "الضغط"],
    optionsHTML: ["الطاقة", "الأحماض", "الحرارة", "الضغط"],
    correctIndex: 0, // أ) الطاقة
  },
  {
    id: 3,
    questionText: "٣) تتميز المادة الصلبة بأن جسيماتها:",
    options: ["متراصة معاً", "متباعدة", "حرة الحركة", "متناثرة"],
    optionsHTML: ["متراصة معاً", "متباعدة", "حرة الحركة", "متناثرة"],
    correctIndex: 0, // أ) متراصة معاً
  },
  {
    id: 4,
    questionText: "٤) الخاصية التي تفسر استقرار العنكبوت على سطح الماء هي:",
    options: ["التوتر السطحي", "اللزوجة", "الضغط", "التركيب البلوري"],
    optionsHTML: ["التوتر السطحي", "اللزوجة", "الضغط", "التركيب البلوري"],
    correctIndex: 0, // أ) التوتر السطحي
  },
  {
    id: 5,
    questionText: "٥) تزداد لزوجة الكثير من السوائل عند:",
    options: [
      "ارتفاع درجة حرارتها",
      "ثبوت درجة حرارتها",
      "انخفاض درجة حرارتها",
      "ضعف قوة التجاذب بين جزيئاته",
    ],
    optionsHTML: [
      "ارتفاع درجة حرارتها",
      "ثبوت درجة حرارتها",
      "انخفاض درجة حرارتها",
      "ضعف قوة التجاذب بين جزيئاته",
    ],
    correctIndex: 2, // جـ) انخفاض درجة حرارتها
  },
  {
    id: 6,
    questionText: "٦) عند تعريض قطعة من الثلج لدرجة حرارة عالية وتحولها إلى ماء فإن ذلك يؤدي إلى:",
    options: [
      "تقارب الجزيئات",
      "تباعد الجزيئات",
      "لا تتأثر الجزيئات",
      "زيادة عدد الجزيئات",
    ],
    optionsHTML: [
      "تقارب الجزيئات",
      "تباعد الجزيئات",
      "لا تتأثر الجزيئات",
      "زيادة عدد الجزيئات",
    ],
    correctIndex: 1, // ب) تباعد الجزيئات
  },
  {
    id: 7,
    questionText: "٧) يقاس الضغط بوحدة:",
    options: ["نيوتن / جم", "نيوتن / م", "نيوتن", <span>نيوتن / م²</span>],
    optionsHTML: ["نيوتن / جم", "نيوتن / م", "نيوتن", "نيوتن / م²"],
    correctIndex: 3, // د) نيوتن / م²
  },
  {
    id: 8,
    questionText: "٨) يشعر بعض المسافرين بانسداد وطنين في الأذن عند ارتفاع الطائرة بسبب:",
    options: ["زيادة الضغط", "انخفاض الضغط", "زيادة السرعة", "انخفاض السرعة"],
    optionsHTML: ["زيادة الضغط", "انخفاض الضغط", "زيادة السرعة", "انخفاض السرعة"],
    correctIndex: 1, // ب) انخفاض الضغط
  },
  {
    id: 9,
    questionText:
      "٩) إذا كان لديك عينة من مادة صلبة كتلتها ٢٠ جم وحجمها ٤ سم³ فإن كثافتها تساوي:",
    options: ["٥ جم / سم³", "٠,٢ جم / سم³", "٢٤ جم / سم³", "٨٠ جم / سم³"],
    optionsHTML: ["٥ جم / سم³", "٠,٢ جم / سم³", "٢٤ جم / سم³", "٨٠ جم / سم³"],
    correctIndex: 0, // أ) ٥ جم / سم³
  },
  {
    id: 10,
    questionText: "١٠) من المواد الصلبة المتبلورة:",
    options: ["الزجاج", "البلاستيك", "المطاط", "السكر"],
    optionsHTML: ["الزجاج", "البلاستيك", "المطاط", "السكر"],
    correctIndex: 3, // د) السكر
  },
  {
    id: 11,
    questionText: "١١) تحولات الطاقة التي تحدث في عضلات الإنسان:",
    options: ["حركية ← وضع", "كيميائية ← حركية", "ضوئية ← إشعاعية", "حركية ← حرارية"],
    optionsHTML: [
      "حركية &larr; وضع",
      "كيميائية &larr; حركية",
      "ضوئية &larr; إشعاعية",
      "حركية &larr; حرارية",
    ],
    correctIndex: 1, // ب) كيميائية ← حركية
  },
  {
    id: 12,
    questionText: "١٢) تعتمد طاقة الوضع على:",
    options: [
      "سرعة الجسم وكتلته",
      "سرعة الجسم وموضعه",
      "كتلة الجسم وارتفاعه",
      "سرعة الجسم وارتفاعه",
    ],
    optionsHTML: [
      "سرعة الجسم وكتلته",
      "سرعة الجسم وموضعه",
      "كتلة الجسم وارتفاعه",
      "سرعة الجسم وارتفاعه",
    ],
    correctIndex: 2, // جـ) كتلة الجسم وارتفاعه
  },
  {
    id: 13,
    questionText: "١٣) يزداد ضغط الغاز المحصور في البالون مع بقاء الحجم ثابتاً عند:",
    options: [
      "ارتفاع درجة الحرارة",
      "نقصان درجة الحرارة",
      "ثبوت درجة الحرارة",
      "تغير المادة",
    ],
    optionsHTML: [
      "ارتفاع درجة الحرارة",
      "نقصان درجة الحرارة",
      "ثبوت درجة الحرارة",
      "تغير المادة",
    ],
    correctIndex: 0, // أ) ارتفاع درجة الحرارة
  },
  {
    id: 14,
    questionText: "١٤) الحالة التي تكون فيها الجسيمات متباعدة وليس لها شكل ثابت وليس لها حجم ثابت أيضاً:",
    options: ["الصلبة", "البلازما", "الغازية", "السائلة"],
    optionsHTML: ["الصلبة", "البلازما", "الغازية", "السائلة"],
    correctIndex: 2, // جـ) الغازية
  },
  {
    id: 15,
    questionText: "١٥) فصيلة الدم التي تستقبل من فصيلتها فقط:",
    options: [
      <span dir="ltr">AB</span>,
      <span dir="ltr">O</span>,
      <span dir="ltr">B</span>,
      <span dir="ltr">A</span>,
    ],
    optionsHTML: [
      '<span dir="ltr">AB</span>',
      '<span dir="ltr">O</span>',
      '<span dir="ltr">B</span>',
      '<span dir="ltr">A</span>',
    ],
    correctIndex: 1, // ب) O
  },
  {
    id: 16,
    questionText: "١٦) أي مما يلي يعد وحدة لقياس الكثافة؟",
    options: ["جم / سم³", "نيوتن", "كجم", "كجم / م²"],
    optionsHTML: ["جم / سم³", "نيوتن", "كجم", "كجم / م²"],
    correctIndex: 0, // أ) جم / سم³
  },
  {
    id: 17,
    questionText: "١٧) قوة الطفو المؤثرة في جسم داخل مائع تساوي وزن المائع الذي يزيحه هذا الجسم:",
    options: ["الضغط", "مبدأ أرخميدس", "مبدأ باسكال", "مبدأ اللزوجة"],
    optionsHTML: ["الضغط", "مبدأ أرخميدس", "مبدأ باسكال", "مبدأ اللزوجة"],
    correctIndex: 1, // ب) مبدأ أرخميدس
  },
];

// Question 2 - Part A: True / False (8 items)
const sciG8M2TrueFalse = [
  {
    id: 1,
    statement: "يطفو الجسم إذا تساوت قوة الطفو مع وزن الجسم.",
    correctAnswer: true,
  },
  {
    id: 2,
    statement: "تنتقل الطاقة الحرارية من المشروب الساخن إلى الوسط الأبرد المحيط به.",
    correctAnswer: true,
  },
  {
    id: 3,
    statement: "عند زيادة القوة في مساحة معينة فإن الضغط ينقص بزيادتها.",
    correctAnswer: false,
  },
  {
    id: 4,
    statement: "يُعدّ قذف الكرة في الهواء وتحولات الطاقة التي تتم فيه تطبيقاً على قانون حفظ الطاقة.",
    correctAnswer: true,
  },
  {
    id: 5,
    statement: "تسمى الانقباضات العضلية التي تحرك الطعام خلال القناة الهضمية بالحركة الدودية.",
    correctAnswer: true,
  },
  {
    id: 6,
    statement: "يصنف مرض السكري من الأمراض المعدية.",
    correctAnswer: false,
  },
  {
    id: 7,
    statement: "الشعيرات الدموية هي أوعية تربط بين الشرايين والأوردة.",
    correctAnswer: true,
  },
  {
    id: 8,
    statement: "بناءً على قانون حفظ الطاقة فإن الطاقة الكلية تبقى ثابتة في أثناء أي تحول للطاقة.",
    correctAnswer: true,
  },
];

// Question 2 - Part B: Potential vs Kinetic Energy Comparison
const q2ComparisonRows = [
  {
    aspect: "المفهوم",
    potential: "طاقة مختزنة في الجسم بسبب موضعه أو ارتفاعه",
    kinetic: "الطاقة التي يمتلكها الجسم بسبب حركته",
  },
  {
    aspect: "العوامل المؤثرة",
    potential: "كتلة الجسم وارتفاعه",
    kinetic: "كتلة الجسم وسرعته",
  },
  {
    aspect: "مثال",
    potential: "كتاب موضوع على رف مرتفع",
    kinetic: "سيارة تسير على الطريق",
  },
];

// Question 3 - Part A: Scientific Terms (4 items)
const q3Terms = [
  {
    id: 1,
    definition: "جهاز يحول الطاقة الحركية إلى طاقة كهربائية في وجود مجال مغناطيسي.",
    term: "المولد الكهربائي",
  },
  {
    id: 2,
    definition:
      "مادة لها تركيب كيميائي محدد وثابت ولا يمكن تجزئتها إلى مواد أبسط بواسطة العمليات الفيزيائية.",
    term: "العنصر الكيميائي",
  },
  {
    id: 3,
    definition: "طاقة مخزونة في الروابط الكيميائية بين الذرات.",
    term: "طاقة الوضع",
  },
  {
    id: 4,
    definition: "متوسط الطاقة الحركية للجسيمات المكونة للجسم.",
    term: "درجة الحرارة",
  },
];

// Question 3 - Part C: Fill in the blanks (5 items)
const q3Blanks = [
  {
    id: 1,
    before: "",
    answer: "الدورة الدموية الصغرى",
    after: "هي ذهاب الدم من القلب إلى الرئتين والعودة إلى القلب مرة أخرى.",
  },
  {
    id: 2,
    before: "تكون قيمة الرقم الهيدروجيني (pH) للماء النقي مساوية للرقم",
    answer: "٧",
    after: ".",
  },
  {
    id: 3,
    before: "",
    answer: "الخلايا الذاكرة",
    after: "نوع من الخلايا اللمفية التي تحتوي على أجسام مضادة لمواجهة أي هجوم جديد من مسبب المرض نفسه.",
  },
  {
    id: 4,
    before:
      "الزيادة في الضغط على سائل محصور والناتجة عن قوة خارجية تنتقل بالتساوي إلى جميع أجزاء السائل هو",
    answer: "مبدأ باسكال",
    after: ".",
  },
  {
    id: 5,
    before: "طاقة يحملها التيار الكهربائي هي",
    answer: "الطاقة الكهربائية",
    after: ".",
  },
];

// Question 4: Organ vs Function Table
const q4OrganFunctionRows = [
  {
    organ: "الخملات",
    organIsBlank: false,
    func: "امتصاص المواد الغذائية المهضومة",
    funcIsBlank: true,
  },
  {
    organ: "الصفائح الدموية",
    organIsBlank: true,
    func: "تخثر الدم",
    funcIsBlank: false,
  },
  {
    organ: "الحالب",
    organIsBlank: false,
    func: "نقل البول من الكلية إلى المثانة",
    funcIsBlank: true,
  },
  {
    organ: "الكبد",
    organIsBlank: true,
    func: "إفراز العصارة الصفراوية",
    funcIsBlank: false,
  },
];

/* =========================================================================
   3. PDF GENERATION LOGIC (EXACT 2 BALANCED PAGES - 10mm ALL-SIDES MARGINS)
   ========================================================================= */

function generateScienceG8M2PDF(isAnswerKey: boolean) {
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
  <title>اختبار علوم ثاني متوسط - الفترة الثانية - ${titleSuffix}</title>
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
      font-size: 12px;
      line-height: 1.28;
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
      margin: 4px 0 3px 0;
      border-bottom: 1.5px solid #000000;
      padding-bottom: 2px;
    }
    .section-title {
      font-weight: bold;
      font-size: 12.5px;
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
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 4px;
      margin-bottom: 3px;
      page-break-inside: avoid !important;
      break-inside: avoid !important;
      overflow: hidden;
    }
    .mcq-question-bar {
      background: #f1f5f9;
      padding: 2px 6px;
      font-weight: bold;
      font-size: 11.3px;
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
      padding: 2px 3px;
      font-size: 11px;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      gap: 3px;
      text-align: center;
      direction: rtl;
    }
    .custom-table {
      width: 100%;
      border-collapse: collapse;
      margin: 3px 0;
      font-size: 11.2px;
    }
    .custom-table tr {
      page-break-inside: avoid !important;
      break-inside: avoid !important;
    }
    .custom-table th, .custom-table td {
      border: 1px solid #000000;
      padding: 2.5px 5px;
      text-align: center;
    }
    .custom-table th {
      background: #f1f5f9;
      font-weight: bold;
    }
    .prompt-box {
      border: 1px solid #000000;
      border-radius: 4px;
      background: #ffffff;
      margin-top: 3px;
      padding: 4px 7px;
      page-break-inside: avoid !important;
      break-inside: avoid !important;
    }
    .sub-q-title {
      font-weight: bold;
      font-size: 11.8px;
      color: #000000;
      margin-bottom: 2px;
      text-decoration: underline;
    }
    .frac {
      display: inline-flex;
      flex-direction: column;
      vertical-align: middle;
      text-align: center;
      padding: 0 4px;
      font-size: 0.95em;
      line-height: 1.1;
    }
    .frac-top {
      border-bottom: 1.2px solid currentColor;
      padding-bottom: 1px;
      display: block;
    }
    .frac-bot {
      padding-top: 1px;
      display: block;
    }
    .ans-inline {
      color: #15803d;
      font-weight: bold;
      background: #dcfce7;
      padding: 0 5px;
      border-radius: 3px;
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
  <!-- PAGE 1: OFFICIAL HEADER + QUESTION 1 (17 MCQs)                            -->
  <!-- ========================================================================= -->
  <div class="page-container">
    <div class="page-content">
      <!-- Official Exam Header Table -->
      <table style="width: 100%; border-collapse: collapse; border: 1.5px solid #000000; font-family: 'Calibri', sans-serif; text-align: center; margin-bottom: 4px;">
        <tbody>
          <tr>
            <td style="width: 25%; border: 1.5px solid #000000; padding: 3px; vertical-align: middle; line-height: 1.25; font-size: 11.5px; font-weight: bold; text-align: center;" rowspan="3">
              <div>المملكة العربية السعودية</div>
              <div>وزارة التعليم</div>
              <div>إدارة تعليم .........</div>
              <div>مدرسة ....................</div>
            </td>
            <td style="width: 50%; border: 1.5px solid #000000; padding: 3px; vertical-align: middle; text-align: center;" rowspan="3">
              <img src="/loog.png" alt="Vision 2030" style="display: block; margin: 0 auto 2px auto; max-width: 78px; height: auto;" />
              <div style="text-decoration: underline; font-weight: bold; font-size: 12.5px;">
                اختبار مادة العلوم: <span style="color: red;">الفترة الثانية</span> العام الدراسي 1448 هـ
              </div>
              ${
                isAnswerKey
                  ? `<div style="display: inline-block; margin-top: 2px; padding: 1px 12px; border: 1px solid #16a34a; font-weight: bold; border-radius: 3px; background: #dcfce7; color: #15803d; font-size: 10.5px;">[ نموذج الإجابة ]</div>`
                  : ""
              }
            </td>
            <td style="width: 25%; border: 1.5px solid #000000; padding: 2px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 11.5px;">
              المادة: علوم
            </td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 2px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 11.5px;">
              الصف: الثاني المتوسط
            </td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 2px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 11.5px;">
              الزمن: ......
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Question 1 Header -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : اختر الإجابة الصحيحة فيما يلي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٨.٥</span>
        </div>
      </div>

      <!-- 17 MCQs -->
      ${sciG8M2MCQs
        .map(
          (q) => `
        <div class="mcq-box">
          <div class="mcq-question-bar">
            <span>${q.questionText}</span>
          </div>
          <div class="mcq-options-grid" style="grid-template-columns: repeat(4, 1fr);">
            ${q.optionsHTML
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
                    ${renderBadgeSVGHTML(letter, optHighlight, 13)}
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
    </div>

    <div class="footer-bar">
      <span>اختبار مادة العلوم - الصف الثاني المتوسط - الفصل الدراسي الأول</span>
      <span>الصفحة ( ١ ) من ( ٢ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: QUESTION 2 + QUESTION 3 + QUESTION 4 + MANDATORY FOOTER           -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- Question 2 Header -->
      <div class="section-header" style="margin-top: 0;">
        <h3 class="section-title">السؤال الثاني :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٥.٥</span>
        </div>
      </div>

      <!-- Q2 Part A: True/False Table (Only ✓ or ✗) -->
      <div class="sub-q-title">( أ ) ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :</div>
      <table class="custom-table">
        <tr>
          <th style="width: 5%;">م</th>
          <th style="width: 83%;">العبارة</th>
          <th style="width: 12%;">العلامة</th>
        </tr>
        ${sciG8M2TrueFalse.map(
          (tf) => `
          <tr>
            <td>${tf.id}</td>
            <td style="text-align: right;">${tf.statement}</td>
            <td style="font-weight: bold; font-size: 13px; color: ${
              isAnswerKey ? (tf.correctAnswer ? "#15803d" : "#dc2626") : "#000000"
            };">
              ${isAnswerKey ? `( ${tf.correctAnswer ? "✓" : "✗"} )` : "( &nbsp;&nbsp; )"}
            </td>
          </tr>
        `
        ).join("")}
      </table>

      <!-- Q2 Part B: Potential vs Kinetic Comparison Table -->
      <div class="sub-q-title" style="margin-top: 4px;">( ب ) قارن بين طاقة الوضع والطاقة الحركية حسب الجدول التالي :</div>
      <table class="custom-table">
        <tr>
          <th style="width: 22%;">وجه المقارنة</th>
          <th style="width: 39%;">طاقة الوضع</th>
          <th style="width: 39%;">الطاقة الحركية</th>
        </tr>
        ${q2ComparisonRows
          .map(
            (r) => `
          <tr>
            <td style="font-weight: bold; background: #f8fafc;">${r.aspect}</td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
              ${isAnswerKey ? r.potential : "...................."}
            </td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
              ${isAnswerKey ? r.kinetic : "...................."}
            </td>
          </tr>
        `
          )
          .join("")}
      </table>

      <!-- Question 3 Header -->
      <div class="section-header" style="margin-top: 6px;">
        <h3 class="section-title">السؤال الثالث :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      <!-- Q3 Part A: Scientific Terms -->
      <div class="prompt-box">
        <div class="sub-q-title">( أ ) اكتب المصطلح العلمي للمفاهيم العلمية التالية :</div>
        <div style="font-size: 11.2px; line-height: 1.45;">
          ${q3Terms
            .map(
              (t) => `
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span>${t.id}- ${t.definition}</span>
              <span style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"}; white-space: nowrap; margin-right: 6px;">
                ( ${isAnswerKey ? t.term : "...................."} )
              </span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <!-- Q3 Part B: Density Calculation (Horizontal Fraction Line) -->
      <div class="prompt-box">
        <div style="font-size: 11.2px; font-weight: bold;">
          ( ب ) احسب كثافة قطعة معدنية كتلتها ٢٠ جم إذا كان حجمها ٤ سم³ ؟
        </div>
        ${
          isAnswerKey
            ? `
          <div style="font-size: 11.5px; font-weight: bold; color: #dc2626; margin-top: 3px; line-height: 1.7;">
            الكثافة =
            <span class="frac"><span class="frac-top">الكتلة</span><span class="frac-bot">الحجم</span></span>
            =
            <span class="frac"><span class="frac-top">٢٠</span><span class="frac-bot">٤</span></span>
            = <span class="ans-inline">٥ جم / سم³</span>
          </div>
        `
            : `
          <div style="height: 28px; border-bottom: 1px dashed #cbd5e1;"></div>
        `
        }
      </div>

      <!-- Q3 Part C: Complete the sentences -->
      <div class="prompt-box">
        <div class="sub-q-title">( جـ ) أكمل العبارات الآتية :</div>
        <div style="font-size: 11.2px; line-height: 1.48;">
          ${q3Blanks
            .map(
              (b) => `
            <div>
              ${b.id}- ${b.before ? `${b.before} ` : ""}<span style="font-weight: bold; color: ${
                isAnswerKey ? "#dc2626" : "#64748b"
              };">${isAnswerKey ? b.answer : "........................"}</span> ${b.after}
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <!-- Question 4 Header -->
      <div class="section-header" style="margin-top: 6px;">
        <h3 class="section-title">السؤال الرابع : املأ الجدول التالي بالكلمات في الفراغات :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <table class="custom-table">
        <tr>
          <th style="width: 45%;">العضو</th>
          <th style="width: 55%;">الوظيفة</th>
        </tr>
        ${q4OrganFunctionRows
          .map(
            (row) => `
          <tr>
            <td style="font-weight: bold; color: ${
              row.organIsBlank ? (isAnswerKey ? "#dc2626" : "#64748b") : "#000000"
            }; background: ${row.organIsBlank && isAnswerKey ? "#fef2f2" : "#ffffff"};">
              ${row.organIsBlank ? (isAnswerKey ? row.organ : "........................") : row.organ}
            </td>
            <td style="font-weight: bold; color: ${
              row.funcIsBlank ? (isAnswerKey ? "#dc2626" : "#64748b") : "#000000"
            }; background: ${row.funcIsBlank && isAnswerKey ? "#fef2f2" : "#ffffff"};">
              ${row.funcIsBlank ? (isAnswerKey ? row.func : "....................................") : row.func}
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

function ScienceG8M2Page() {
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
        onClick={() => generateScienceG8M2PDF(true)}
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
        onClick={() => generateScienceG8M2PDF(false)}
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
          pageId="science-g8-m2"
          subject="علوم"
          grade="الثاني المتوسط"
          time="......"
          defaultTitle="اختبار مادة العلوم: الفترة الثانية العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الثانية"
        />

        {/* Separator Line */}
        <div style={{ borderBottom: "2px solid #000000", margin: "20px 0" }} />

        {/* =================================================================
            السؤال الأول : اختر الإجابة الصحيحة فيما يلي (١٧ فقرة)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "16px",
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
              السؤال الأول : اختر الإجابة الصحيحة فيما يلي :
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
              <div style={{ padding: "4px 16px" }}>٨.٥</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {sciG8M2MCQs.map((q) => {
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
                  {/* Question Bar (NO answer badge inside question bar per AGENTS.md Rule 8) */}
                  <div
                    style={{
                      background: "#f1f5f9",
                      padding: "8px 14px",
                      fontWeight: "bold",
                      fontSize: "15.5px",
                      borderBottom: "1px solid #cbd5e1",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span>{q.questionText}</span>
                  </div>

                  {/* Options Grid (RTL 4 columns with border-right separation) */}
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
            السؤال الثاني : صواب أو خطأ + مقارنة طاقة الوضع والحركة
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "16px",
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
              السؤال الثاني :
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
              <div style={{ padding: "4px 16px" }}>٥.٥</div>
            </div>
          </div>

          {/* فقرة أ : ضع علامة ( ✓ ) أو ( ✗ ) (strictly symbols only, never صح/خطأ) */}
          <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
            ( أ ) ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :
          </div>
          <div style={{ overflowX: "auto", marginBottom: "20px" }}>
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
                {sciG8M2TrueFalse.map((tf) => {
                  const isRevealed = showAllAnswers || revealedItems[`tf_${tf.id}`];
                  return (
                    <tr
                      key={tf.id}
                      onClick={() => toggleItem(`tf_${tf.id}`)}
                      style={{
                        cursor: "pointer",
                        backgroundColor: isRevealed
                          ? tf.correctAnswer
                            ? "#f0fdf4"
                            : "#fef2f2"
                          : "transparent",
                        transition: "background-color 0.15s ease",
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

          {/* فقرة ب : مقارنة طاقة الوضع والطاقة الحركية */}
          <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
            ( ب ) قارن بين طاقة الوضع والطاقة الحركية حسب الجدول التالي:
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
                  <th style={{ border: "1px solid #000", padding: "8px", width: "22%" }}>
                    وجه المقارنة
                  </th>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "39%" }}>
                    طاقة الوضع
                  </th>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "39%" }}>
                    الطاقة الحركية
                  </th>
                </tr>
              </thead>
              <tbody>
                {q2ComparisonRows.map((row, idx) => {
                  const isRevealed = showAllAnswers || revealedItems[`q2_comp_${idx}`];
                  return (
                    <tr
                      key={idx}
                      onClick={() => toggleItem(`q2_comp_${idx}`)}
                      style={{ cursor: "pointer" }}
                    >
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "10px",
                          fontWeight: "bold",
                          background: "#f8fafc",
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
                        {isRevealed ? row.potential : "...................."}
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
                        {isRevealed ? row.kinetic : "...................."}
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
            السؤال الثالث : المصطلح العلمي + حساب الكثافة + إكمال العبارات
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "16px",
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
              السؤال الثالث :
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

          {/* فقرة أ : المصطلح العلمي */}
          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "16px 20px",
              marginBottom: "16px",
              background: "#ffffff",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "12px" }}>
              ( أ ) اكتب المصطلح العلمي للمفاهيم العلمية التالية:
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {q3Terms.map((t) => {
                const isRevealed = showAllAnswers || revealedItems[`q3_a_${t.id}`];
                return (
                  <div
                    key={t.id}
                    onClick={() => toggleItem(`q3_a_${t.id}`)}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "8px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      backgroundColor: isRevealed ? "#f0fdf4" : "#f8fafc",
                      border: isRevealed ? "1px solid #86efac" : "1px solid #e2e8f0",
                    }}
                  >
                    <span>
                      {t.id}- {t.definition}
                    </span>
                    <span
                      style={{
                        fontWeight: "bold",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                        whiteSpace: "nowrap",
                      }}
                    >
                      ( {isRevealed ? t.term : "...................."} )
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* فقرة ب : حساب الكثافة */}
          {(() => {
            const isRevealed = showAllAnswers || revealedItems["q3_b"];
            return (
              <div
                onClick={() => toggleItem("q3_b")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px 20px",
                  marginBottom: "16px",
                  background: isRevealed ? "#f0fdf4" : "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "8px" }}>
                  ( ب ) احسب كثافة قطعة معدنية كتلتها ٢٠ جم إذا كان حجمها ٤ سم³؟
                </div>
                {isRevealed ? (
                  <div style={{ fontWeight: "bold", color: "#dc2626", lineHeight: 2 }}>
                    الكثافة = <SciFraction num="الكتلة" den="الحجم" /> ={" "}
                    <SciFraction num="٢٠" den="٤" /> ={" "}
                    <span
                      style={{
                        background: "#dcfce7",
                        color: "#15803d",
                        padding: "2px 10px",
                        borderRadius: "4px",
                        border: "1px solid #16a34a",
                      }}
                    >
                      ٥ جم / سم³
                    </span>
                  </div>
                ) : (
                  <div style={{ height: "32px", borderBottom: "1px dashed #cbd5e1" }} />
                )}
              </div>
            );
          })()}

          {/* فقرة جـ : أكمل العبارات الآتية */}
          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "16px 20px",
              background: "#ffffff",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "12px" }}>
              ( جـ ) أكمل العبارات الآتية:
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {q3Blanks.map((b) => {
                const isRevealed = showAllAnswers || revealedItems[`q3_c_${b.id}`];
                return (
                  <div
                    key={b.id}
                    onClick={() => toggleItem(`q3_c_${b.id}`)}
                    style={{
                      padding: "8px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      backgroundColor: isRevealed ? "#f0fdf4" : "#f8fafc",
                      border: isRevealed ? "1px solid #86efac" : "1px solid #e2e8f0",
                    }}
                  >
                    {b.id}- {b.before ? `${b.before} ` : ""}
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
            السؤال الرابع : املأ الجدول التالي بالكلمات في الفراغات
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "16px",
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
              السؤال الرابع : املأ الجدول التالي بالكلمات في الفراغات :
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
                  <th style={{ border: "1px solid #000", padding: "10px", width: "45%" }}>
                    العضو
                  </th>
                  <th style={{ border: "1px solid #000", padding: "10px", width: "55%" }}>
                    الوظيفة
                  </th>
                </tr>
              </thead>
              <tbody>
                {q4OrganFunctionRows.map((row, idx) => {
                  const isRevealed = showAllAnswers || revealedItems[`q4_row_${idx}`];
                  return (
                    <tr
                      key={idx}
                      onClick={() => toggleItem(`q4_row_${idx}`)}
                      style={{ cursor: "pointer" }}
                    >
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "10px",
                          fontWeight: "bold",
                          color: row.organIsBlank
                            ? isRevealed
                              ? "#dc2626"
                              : "#94a3b8"
                            : "#000000",
                          backgroundColor:
                            row.organIsBlank && isRevealed ? "#fef2f2" : "#ffffff",
                        }}
                      >
                        {row.organIsBlank
                          ? isRevealed
                            ? row.organ
                            : "........................"
                          : row.organ}
                      </td>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "10px",
                          fontWeight: "bold",
                          color: row.funcIsBlank
                            ? isRevealed
                              ? "#dc2626"
                              : "#94a3b8"
                            : "#000000",
                          backgroundColor:
                            row.funcIsBlank && isRevealed ? "#fef2f2" : "#ffffff",
                        }}
                      >
                        {row.funcIsBlank
                          ? isRevealed
                            ? row.func
                            : "...................................."
                          : row.func}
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

