import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g6-ch3")({
  head: () => ({
    meta: [
      { title: "اختبار مادة الرياضيات: الفصل الثالث العمليات على الكسور العشرية - سادس ابتدائي 1448" },
      {
        name: "description",
        content:
          "اختبار الفصل الثالث: العمليات على الكسور العشرية في مادة الرياضيات للصف السادس الابتدائي - الفترة الأولى العام الدراسي 1448 هـ",
      },
    ],
  }),
  component: MathG6Ch3Page,
});

/* =========================================================================
   1. DATA & DATA STRUCTURES (AGENTS.md Mandatory Rules)
   ========================================================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// Component for horizontal fractions in Math (AGENTS.md rule)
const MathFraction = ({
  num,
  den,
  isNegative = false,
}: {
  num: React.ReactNode;
  den: React.ReactNode;
  isNegative?: boolean;
}) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      verticalAlign: "middle",
      direction: "ltr",
      margin: "0 2px",
    }}
  >
    {isNegative && <span style={{ marginRight: "2px", fontWeight: "bold" }}>-</span>}
    <span
      style={{
        display: "inline-flex",
        flexDirection: "column",
        textAlign: "center",
        fontSize: "0.9em",
        lineHeight: "1.1",
      }}
    >
      <span style={{ borderBottom: "1.5px solid currentColor", paddingBottom: "1px", display: "block" }}>
        {num}
      </span>
      <span style={{ paddingTop: "1px", display: "block" }}>{den}</span>
    </span>
  </span>
);

// High-precision SVG MCQ Badge
const McqBadgeSVG = ({
  letter,
  isHighlighted = false,
  size = 22,
}: {
  letter: string;
  isHighlighted?: boolean;
  size?: number;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0, marginLeft: "6px" }}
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
   2. SVG DRAWINGS FOR QUESTIONS (High-Precision Mathematical Geometry)
   ========================================================================= */

// SVG Drawing for Rectangular Rug in Problem 4(B)
const RectangularRugSVG = ({ width = 420, height = 140 }: { width?: number; height?: number }) => (
  <svg
    width="100%"
    height={height}
    viewBox="0 0 420 140"
    style={{ display: "block", margin: "0 auto", maxWidth: width, overflow: "visible" }}
  >
    <defs>
      <marker
        id="dim-arrow-blue-start"
        viewBox="0 0 10 10"
        refX="5"
        refY="5"
        markerWidth="5"
        markerHeight="5"
        orient="auto"
      >
        <path d="M 10 2 L 0 5 L 10 8 z" fill="#0284c7" />
      </marker>
      <marker
        id="dim-arrow-blue-end"
        viewBox="0 0 10 10"
        refX="5"
        refY="5"
        markerWidth="5"
        markerHeight="5"
        orient="auto"
      >
        <path d="M 0 2 L 10 5 L 0 8 z" fill="#0284c7" />
      </marker>
      <marker
        id="dim-arrow-green-start"
        viewBox="0 0 10 10"
        refX="5"
        refY="5"
        markerWidth="5"
        markerHeight="5"
        orient="auto"
      >
        <path d="M 10 2 L 0 5 L 10 8 z" fill="#16a34a" />
      </marker>
      <marker
        id="dim-arrow-green-end"
        viewBox="0 0 10 10"
        refX="5"
        refY="5"
        markerWidth="5"
        markerHeight="5"
        orient="auto"
      >
        <path d="M 0 2 L 10 5 L 0 8 z" fill="#16a34a" />
      </marker>
      <pattern id="rugPattern" width="16" height="16" patternUnits="userSpaceOnUse">
        <path d="M 0 8 L 8 0 L 16 8 L 8 16 Z" fill="none" stroke="#bbf7d0" strokeWidth="0.8" />
        <circle cx="8" cy="8" r="1.5" fill="#86efac" />
      </pattern>
    </defs>

    {/* Rug Body */}
    <rect
      x="80"
      y="32"
      width="250"
      height="80"
      rx="6"
      fill="#f0fdf4"
      stroke="#16a34a"
      strokeWidth="2"
    />
    <rect
      x="85"
      y="37"
      width="240"
      height="70"
      rx="4"
      fill="url(#rugPattern)"
      stroke="#22c55e"
      strokeWidth="1"
      strokeDasharray="4 2"
    />

    {/* Center Label */}
    <rect x="145" y="58" width="120" height="28" rx="4" fill="#ffffff" stroke="#16a34a" strokeWidth="1" />
    <text
      x="205"
      y="76"
      fontSize="12.5"
      fontWeight="bold"
      fill="#15803d"
      textAnchor="middle"
      fontFamily="'Calibri', sans-serif"
    >
      سجادة مستطيلة الشكل
    </text>

    {/* Length Dimension (الطول = ٤,٥ م) - Top */}
    <line
      x1="80"
      y1="18"
      x2="330"
      y2="18"
      stroke="#0284c7"
      strokeWidth="1.5"
      markerStart="url(#dim-arrow-blue-start)"
      markerEnd="url(#dim-arrow-blue-end)"
    />
    <line x1="80" y1="14" x2="80" y2="30" stroke="#0284c7" strokeWidth="1" strokeDasharray="2 2" />
    <line x1="330" y1="14" x2="330" y2="30" stroke="#0284c7" strokeWidth="1" strokeDasharray="2 2" />
    <text
      x="205"
      y="12"
      fontSize="12"
      fontWeight="bold"
      fill="#0369a1"
      textAnchor="middle"
      fontFamily="'Calibri', sans-serif"
    >
      الطول (ل) = ٤,٥ م
    </text>

    {/* Width Dimension (العرض = ٢,٤ م) - Right */}
    <line
      x1="345"
      y1="32"
      x2="345"
      y2="112"
      stroke="#16a34a"
      strokeWidth="1.5"
      markerStart="url(#dim-arrow-green-start)"
      markerEnd="url(#dim-arrow-green-end)"
    />
    <line x1="332" y1="32" x2="350" y2="32" stroke="#16a34a" strokeWidth="1" strokeDasharray="2 2" />
    <line x1="332" y1="112" x2="350" y2="112" stroke="#16a34a" strokeWidth="1" strokeDasharray="2 2" />
    <text
      x="355"
      y="76"
      fontSize="12"
      fontWeight="bold"
      fill="#15803d"
      textAnchor="start"
      fontFamily="'Calibri', sans-serif"
    >
      العرض (ض) = ٢,٤ م
    </text>
  </svg>
);

/* =========================================================================
   3. EXAM QUESTIONS DATA (Original Wording - Grade 6 Chapter 3)
   ========================================================================= */

interface McqItem {
  id: number;
  questionText: string;
  questionRender?: React.ReactNode;
  options: string[];
  optionsRender?: React.ReactNode[];
  correctAnswerIndex: number;
  explanation: string;
  explanationRender?: React.ReactNode;
}

interface TrueFalseItem {
  id: number;
  statement: string;
  correctAnswer: boolean;
  explanation: string;
  explanationRender?: React.ReactNode;
}

interface FillBlankItem {
  id: number;
  prompt: string;
  promptRender?: React.ReactNode;
  correctAnswer: string;
  correctAnswerRender?: React.ReactNode;
  explanation: string;
  explanationRender?: React.ReactNode;
}

interface ProblemItem {
  id: string;
  title: string;
  titleRender?: React.ReactNode;
  lawHint?: string;
  steps: string[];
  stepsRender?: React.ReactNode[];
  finalAnswer: string;
  hasFigure?: boolean;
}

// Question 1: MCQ (10 items - 10 marks)
const mcqQuestions: McqItem[] = [
  {
    id: 1,
    questionText: "القيمة المنزلية للرقم ٧ في الكسر العشري ٤,٥٧٢ هي :",
    options: ["٠,٠٧", "٠,٧", "٠,٠٠٧", "٧"],
    correctAnswerIndex: 0,
    explanation:
      "يقع الرقم ٧ في منزلة أجزاء المئة (على يمين الفاصلة بمنزلتين) ⇐ قيمته المنزلية هي ٠,٠٧ (سبعة من مئة).",
    explanationRender: (
      <span>
        يقع الرقم ٧ في منزلة أجزاء المئة (على يمين الفاصلة بمنزلتين) ⇐ قيمته المنزلية هي ٠,٠٧ (سبعة من مئة).
      </span>
    ),
  },
  {
    id: 2,
    questionText:
      "الكسر العشري المكتوب بالصيغة التحليلية: (٥ × ١) + (٣ × ٠,١) + (٨ × ٠,٠١) يكتب بالصيغة القياسية على الصورة :",
    options: ["٥,٣٨", "٥,٠٣٨", "٥٣,٨", "٠,٥٣٨"],
    correctAnswerIndex: 0,
    explanation:
      "٥ آحاد + ٣ أجزاء من عشرة + ٨ أجزاء من مئة ⇐ ٥ + ٠,٣ + ٠,٠٨ = ٥,٣٨.",
    explanationRender: (
      <span>
        ٥ آحاد + ٣ أجزاء من عشرة + ٨ أجزاء من مئة ⇐ ٥ + ٠,٣ + ٠,٠٨ = ٥,٣٨.
      </span>
    ),
  },
  {
    id: 3,
    questionText: "الرمز المناسب في الفراغ للمقارنة الرياضية: ٦,٤٠٥ [ ... ] ٦,٤٥ هو :",
    options: ["<", ">", "=", "≈"],
    correctAnswerIndex: 0,
    explanation:
      "بمقارنة المنازل من اليسار: الآحاد متساوية (٦ = ٦)، وجزء العشرات متساوٍ (٤ = ٤)، وفي أجزاء المئة: ٠ < ٥ ⇐ ٦,٤٠٥ < ٦,٤٥٠ أي أن ٦,٤٠٥ < ٦,٤٥.",
    explanationRender: (
      <span>
        بمقارنة المنازل من اليسار: الآحاد متساوية (٦ = ٦)، وجزء العشرات متساوٍ (٤ = ٤)، وفي أجزاء المئة: ٠ &lt; ٥ ⇐ ٦,٤٠٥ &lt; ٦,٤٥٠ أي أن ٦,٤٠٥ &lt; ٦,٤٥.
      </span>
    ),
  },
  {
    id: 4,
    questionText: "عند تقريب العدد العشري ١٨,٧٦٣ إلى أقرب جزء من مئة يكون الناتج :",
    options: ["١٨,٧٦", "١٨,٧٧", "١٨,٨", "١٩"],
    correctAnswerIndex: 0,
    explanation:
      "الرقم في منزلة أجزاء المئة هو ٦، والرقم الذي على يمينه ٣ (أقل من ٥) فلا نضيف شيئاً ⇐ الناتج المقرب هو ١٨,٧٦.",
    explanationRender: (
      <span>
        الرقم في منزلة أجزاء المئة هو ٦، والرقم الذي على يمينه ٣ (أقل من ٥) فلا نضيف شيئاً ⇐ الناتج المقرب هو ١٨,٧٦.
      </span>
    ),
  },
  {
    id: 5,
    questionText:
      "أفضل تقدير لناتج جمع: ٤,٩٢ + ٥,١٥ + ٤,٨٨ باستعمال تجمع البيانات حول العدد ٥ هو :",
    options: ["١٥", "١٠", "٢٠", "٢٥"],
    correctAnswerIndex: 0,
    explanation:
      "تتجمع البيانات الثلاثة قريباً من العدد ٥، وبما أن عدد القيم هو ٣ ⇐ التقدير = ٣ × ٥ = ١٥.",
    explanationRender: (
      <span>
        تتجمع البيانات الثلاثة قريباً من العدد ٥، وبما أن عدد القيم هو ٣ ⇐ التقدير = ٣ × ٥ = ١٥.
      </span>
    ),
  },
  {
    id: 6,
    questionText: "ناتج عملية الجمع: ٧,٨٥ + ٣,٤ يساوي :",
    options: ["١١,٢٥", "١٠,٨٩", "١١,٨٥", "١٠,٢٥"],
    correctAnswerIndex: 0,
    explanation:
      "بمحاذاة الفواصل العشرية رأسياً وإضافة صفر لحفظ المنزلة: ٧,٨٥ + ٣,٤٠ = ١١,٢٥.",
    explanationRender: (
      <span>
        بمحاذاة الفواصل العشرية رأسياً وإضافة صفر لحفظ المنزلة: ٧,٨٥ + ٣,٤٠ = ١١,٢٥.
      </span>
    ),
  },
  {
    id: 7,
    questionText: "ناتج عملية الطرح: ١٥ - ٦,٧٢ يساوي :",
    options: ["٨,٢٨", "٩,٢٨", "٨,٣٨", "٩,٧٢"],
    correctAnswerIndex: 0,
    explanation:
      "نضع فاصلة وصفرين للعدد الكلي ١٥: ١٥,٠٠ - ٦,٧٢ = ٨,٢٨.",
    explanationRender: (
      <span>
        نضع فاصلة وصفرين للعدد الكلي ١٥: ١٥,٠٠ - ٦,٧٢ = ٨,٢٨.
      </span>
    ),
  },
  {
    id: 8,
    questionText: "ناتج ضرب: ٤ × ٠,١٢ يساوي :",
    options: ["٠,٤٨", "٤,٨", "٠,٠٤٨", "٤٨"],
    correctAnswerIndex: 0,
    explanation:
      "نضرب دون اعتبار الفاصلة: ٤ × ١٢ = ٤٨، وبما أن الفاصلة في الكسر العشري بعد منزلتين ⇐ نضع الفاصلة بعد منزلتين: ٠,٤٨.",
    explanationRender: (
      <span>
        نضرب دون اعتبار الفاصلة: ٤ × ١٢ = ٤٨، وبما أن الفاصلة في الكسر العشري بعد منزلتين ⇐ نضع الفاصلة بعد منزلتين: ٠,٤٨.
      </span>
    ),
  },
  {
    id: 9,
    questionText: "ناتج ضرب: ٠,٦ × ٠,٠٥ يساوي :",
    options: ["٠,٠٣", "٠,٣", "٠,٠٠٣", "٣"],
    correctAnswerIndex: 0,
    explanation:
      "نضرب: ٦ × ٥ = ٣٠. مجموع المنازل العشرية في العاملين = ١ + ٢ = ٣ منازل ⇐ نضع الفاصلة بعد ٣ منازل: ٠,٠٣٠ = ٠,٠٣.",
    explanationRender: (
      <span>
        نضرب: ٦ × ٥ = ٣٠. مجموع المنازل العشرية في العاملين = ١ + ٢ = ٣ منازل ⇐ نضع الفاصلة بعد ٣ منازل: ٠,٠٣٠ = ٠,٠٣.
      </span>
    ),
  },
  {
    id: 10,
    questionText: "ناتج قسمة: ٨,٤ ÷ ٤ يساوي :",
    options: ["٢,١", "٠,٢١", "٢١", "٤,٢"],
    correctAnswerIndex: 0,
    explanation:
      "نقسم الآحاد: ٨ ÷ ٤ = ٢، ثم نرفع الفاصلة العشرية في الناتج مباشرة، ثم ٤ ÷ ٤ = ١ ⇐ الناتج = ٢,١.",
    explanationRender: (
      <span>
        نقسم الآحاد: ٨ ÷ ٤ = ٢، ثم نرفع الفاصلة العشرية في الناتج مباشرة، ثم ٤ ÷ ٤ = ١ ⇐ الناتج = ٢,١.
      </span>
    ),
  },
];

// Question 2: True/False (4 items - 4 marks)
const trueFalseQuestions: TrueFalseItem[] = [
  {
    id: 1,
    statement: "عند ضرب كسر عشري في ١٠٠، فإننا نحرك الفاصلة العشرية جهة اليمين منزلتين.",
    correctAnswer: true,
    explanation:
      "الضرب في قوى العشرة (١٠٠) يزيح الفاصلة العشرية إلى اليمين بعدد أصفار العدد (منزلتين).",
  },
  {
    id: 2,
    statement: "ناتج قسمة ٤,٥ ÷ ٠,٥ يساوي ٠,٩.",
    correctAnswer: false,
    explanation:
      "نضرب كلاً من المقسوم والمقسوم عليه في ١٠ لتحويل المقسوم عليه لعدد كلي: ٤٥ ÷ ٥ = ٩ (وليس ٠,٩).",
    explanationRender: (
      <span>
        نضرب كلاً من المقسوم والمقسوم عليه في ١٠ لتحويل المقسوم عليه لعدد كلي ⇐ ٤٥ ÷ ٥ = ٩ (وليس ٠,٩).
      </span>
    ),
  },
  {
    id: 3,
    statement: "الكسر العشري ٠,٧٠ يكافئ تماماً الكسر العشري ٠,٧.",
    correctAnswer: true,
    explanation:
      "إضافة أصفار إلى أقصى يمين الكسر العشري بعد الفاصلة لا يغير قيمته الإجمالية (٧٠ جزءاً من مئة = ٧ أجزاء من عشرة).",
  },
  {
    id: 4,
    statement: "تقدير ناتج ٤١,٢ - ١٩,٨ بالتقريب إلى أقرب عشرة هو ٣٠.",
    correctAnswer: false,
    explanation:
      "بالتقريب لأقرب عشرة: ٤١,٢ تقرب إلى ٤٠، و ١٩,٨ تقرب إلى ٢٠ ⇐ ٤٠ - ٢٠ = ٢٠ (وليس ٣٠).",
    explanationRender: (
      <span>
        بالتقريب لأقرب عشرة: ٤١,٢ تقرب إلى ٤٠، و ١٩,٨ تقرب إلى ٢٠ ⇐ ٤٠ - ٢٠ = ٢٠ (وليس ٣٠).
      </span>
    ),
  },
];

// Question 3: Fill in the Blanks (3 items - 3 marks)
const fillBlankQuestions: FillBlankItem[] = [
  {
    id: 1,
    prompt: "ناتج ضرب: ٧,٣٥ × ١٠ يساوي",
    correctAnswer: "٧٣,٥",
    explanation:
      "بالضرب في ١٠ نحرك الفاصلة العشرية منزلة واحدة جهة اليمين ⇐ ٧٣,٥.",
    explanationRender: (
      <span>
        بالضرب في ١٠ نحرك الفاصلة العشرية منزلة واحدة جهة اليمين ⇐ ٧٣,٥.
      </span>
    ),
  },
  {
    id: 2,
    prompt: "ناتج قسمة: ١,٢ ÷ ٠,٠٣ يساوي",
    correctAnswer: "٤٠",
    explanation:
      "نضرب المقسوم والمقسوم عليه في ١٠٠ لتحويل المقسوم عليه إلى عدد كلي ⇐ ١٢٠ ÷ ٣ = ٤٠.",
    explanationRender: (
      <span>
        نضرب المقسوم والمقسوم عليه في ١٠٠ لتحويل المقسوم عليه إلى عدد كلي:{" "}
        <MathFraction num="١,٢ × ١٠٠" den="٠,٠٣ × ١٠٠" /> ={" "}
        <MathFraction num="١٢٠" den="٣" /> = ٤٠.
      </span>
    ),
  },
  {
    id: 3,
    prompt: "إذا كان محيط حديقة مربعة الشكل يساوي ١٤,٨ متراً، فإن طول ضلعها يساوي",
    correctAnswer: "٣,٧ م",
    explanation:
      "محيط المربع = ٤ × طول الضلع ⇐ طول الضلع = المحيط ÷ ٤ = ١٤,٨ ÷ ٤ = ٣,٧ متراً.",
    explanationRender: (
      <span>
        محيط المربع = ٤ × طول الضلع ⇐ طول الضلع ={" "}
        <MathFraction num="١٤,٨" den="٤" /> = ٣,٧ م.
      </span>
    ),
  },
];

// Question 4: Applied Word Problems (3 items - 3 marks)
const problemQuestions: ProblemItem[] = [
  {
    id: "prob-1",
    title:
      "اشترى صالح ٤ دفاتر سعر الدفتر الواحد ٤,٧٥ ريالات، وعلبة أقلام بسعر ٨,٥٠ ريالات. احسب المبلغ الإجمالي الذي دفعه صالح للبائع.",
    steps: [
      "ثمن الدفاتر = ٤ × ٤,٧٥ = ١٩ ريالاً.",
      "المبلغ الإجمالي = ثمن الدفاتر + ثمن علبة الأقلام = ١٩ + ٨,٥٠ = ٢٧,٥٠ ريالاً.",
    ],
    stepsRender: [
      <span key="s1">
        ثمن الدفاتر = ٤ × ٤,٧٥ = ١٩ ريالاً.
      </span>,
      <span key="s2">
        المبلغ الإجمالي = ثمن الدفاتر + ثمن علبة الأقلام = ١٩ + ٨,٥٠ = ٢٧,٥٠ ريالاً.
      </span>,
    ],
    finalAnswer: "المبلغ الإجمالي = ٢٧,٥٠ ريالاً",
  },
  {
    id: "prob-2",
    title: "سجادة مستطيلة الشكل طولها ٤,٥ أمتار وعرضها ٢,٤ متر (كما في الشكل المجاور):",
    lawHint: "قانون مساحة المستطيل = الطول × العرض ، ومحيط المستطيل = ٢ × (الطول + العرض)",
    steps: [
      "أ) مساحة السجادة = الطول × العرض = ٤,٥ × ٢,٤ = ١٠,٨ م².",
      "ب) محيط السجادة = ٢ × (الطول + العرض) = ٢ × (٤,٥ + ٢,٤) = ٢ × ٦,٩ = ١٣,٨ م.",
    ],
    stepsRender: [
      <span key="s1">
        أ) مساحة السجادة = الطول × العرض = ٤,٥ × ٢,٤ = ١٠,٨ م².
      </span>,
      <span key="s2">
        ب) محيط السجادة = ٢ × (الطول + العرض) = ٢ × (٤,٥ + ٢,٤) = ٢ × ٦,٩ = ١٣,٨ م.
      </span>,
    ],
    finalAnswer: "المساحة = ١٠,٨ م² ، المحيط = ١٣,٨ م",
    hasFigure: true,
  },
  {
    id: "prob-3",
    title:
      "اقتسم ٥ أصدقاء فاتورة وجبة طعام في مطعم بلغت قيمتها الإجمالية ١٦٢,٥٠ ريالاً بالتساوي فيما بينهم. احسب المبلغ الذي دفعه كل صديق منهم.",
    lawHint: "نصيب كل صديق = المبلغ الإجمالي للفاتورة ÷ عدد الأصدقاء",
    steps: [
      "نصيب كل صديق = ١٦٢,٥٠ ÷ ٥ = ٣٢,٥٠ ريالاً.",
    ],
    stepsRender: [
      <span key="s1">
        نصيب كل صديق = <MathFraction num="١٦٢,٥٠" den="٥" /> = ٣٢,٥٠ ريالاً.
      </span>,
    ],
    finalAnswer: "نصيب كل صديق = ٣٢,٥٠ ريالاً",
  },
];

/* =========================================================================
   4. HIGH-PRECISION PDF EXPORT (2 BALANCED A4 PAGES)
   ========================================================================= */

function generateMathG6Ch3PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  // Dynamic header lookup: reads active edits from DOM and localStorage
  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-math-g6-ch3-${id}`;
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
    'اختبار مادة الرياضيات: <span style="color: red; text-decoration: underline;">الفترة الأولى</span> العام الدراسي 1448 هـ'
  );
  const l1 = getHeaderVal("l1", "المادة: الرياضيات");
  const l2 = getHeaderVal("l2", "الصف: السادس الابتدائي");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة الرياضيات - الفصل الثالث - سادس ابتدائي 1448</title>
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
      font-size: 11.5px;
      line-height: 1.35;
      color: #000000;
      background: #ffffff;
      direction: rtl;
    }
    .page-container {
      width: 210mm;
      height: 297mm;
      padding: 10mm;
      margin: 0 auto;
      box-sizing: border-box;
      position: relative;
      background: #ffffff;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }
    .page-break {
      page-break-before: always !important;
      break-before: page !important;
    }
    .page-content {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .exam-header-table {
      width: 100%;
      border-collapse: collapse;
      border: 1.5px solid #000000;
      margin-bottom: 6px;
    }
    .exam-header-table td {
      border: 1px solid #000000;
      padding: 4px 8px;
      vertical-align: middle;
      font-size: 11px;
    }
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1.5px solid #000000;
      padding-bottom: 2px;
      margin-top: 4px;
      margin-bottom: 4px;
    }
    .section-title {
      font-size: 13px;
      font-weight: bold;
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
      padding: 1px 6px;
      border-left: 1px solid #000000;
    }
    .grade-value {
      padding: 1px 8px;
      background: #ffffff;
    }
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 3px;
      margin-bottom: 3.5px;
      overflow: hidden;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .mcq-title-row {
      background: #f8fafc;
      padding: 2px 6px;
      font-weight: bold;
      border-bottom: 1px solid #cbd5e1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11px;
    }
    .mcq-options-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      background: #ffffff;
    }
    .mcq-option-cell {
      padding: 2px 4px;
      display: flex;
      align-items: center;
      font-size: 10.5px;
      border-right: 1px solid #cbd5e1;
    }
    .mcq-option-cell:first-child {
      border-right: none;
    }
    .badge-circle {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 1px solid #000000;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 9.5px;
      font-weight: bold;
      margin-left: 4px;
      flex-shrink: 0;
      background: #ffffff;
    }
    .badge-circle.correct {
      background: #16a34a !important;
      color: #ffffff !important;
      border-color: #16a34a !important;
    }
    .correct-bg {
      background-color: #dcfce7 !important;
      color: #15803d !important;
      font-weight: bold;
    }
    .math-frac {
      display: inline-flex;
      flex-direction: column;
      vertical-align: middle;
      text-align: center;
      font-size: 0.9em;
      line-height: 1;
      margin: 0 1px;
      direction: ltr;
    }
    .math-frac-num {
      border-bottom: 1px solid currentColor;
      padding-bottom: 1px;
    }
    .math-frac-den {
      padding-top: 1px;
    }
    .tf-table {
      width: 100%;
      border-collapse: collapse;
      text-align: center;
      border: 1.5px solid #000000;
      font-size: 11px;
    }
    .tf-table th {
      background: #f1f5f9;
      border: 1px solid #000000;
      padding: 3px 6px;
      font-weight: bold;
    }
    .tf-table td {
      border: 1px solid #000000;
      padding: 3px 6px;
    }
    .fb-box {
      border: 1px solid #000000;
      border-radius: 3px;
      padding: 4px 8px;
      margin-bottom: 4px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11px;
      font-weight: bold;
      break-inside: avoid !important;
    }
    .prob-box {
      border: 1px solid #000000;
      border-radius: 3px;
      padding: 5px 8px;
      margin-bottom: 5px;
      background: #ffffff;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .prob-title {
      font-weight: bold;
      font-size: 11.5px;
      margin-bottom: 3px;
    }
    .prob-answer-key {
      background: #f0fdf4;
      border: 1px solid #86efac;
      border-radius: 3px;
      padding: 4px 8px;
      font-size: 10.5px;
      color: #15803d;
      line-height: 1.35;
    }
    .footer-bar {
      border-top: 1px solid #000000;
      padding-top: 3px;
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      color: #334155;
      font-weight: bold;
      margin-top: auto;
    }
  </style>
</head>
<body>

  <!-- ========================================================================= -->
  <!-- PAGE 1 : HEADER + QUESTION 1 (10 MCQs) + QUESTION 2 (4 TRUE/FALSE)        -->
  <!-- ========================================================================= -->
  <div class="page-container">
    <div class="page-content">
      
      <!-- Official Exam Header -->
      <table class="exam-header-table" style="width: 100%; border-collapse: collapse; border: 1.5px solid #000000; font-family: 'Calibri', sans-serif; font-size: 11px; font-weight: bold; text-align: center; margin-bottom: 6px;">
        <tbody>
          <tr>
            <td style="width: 28%; border: 1.5px solid #000000; padding: 4px 8px; vertical-align: middle; text-align: right; line-height: 1.4;" rowspan="3">
              <div>${r1}</div>
              <div>${r2}</div>
              <div>${r3}</div>
              <div>${r4}</div>
            </td>
            <td style="width: 44%; border: 1.5px solid #000000; padding: 4px 8px; vertical-align: middle; text-align: center;" rowspan="3">
              <img src="/loog.png" alt="Vision 2030" style="display: block; margin: 0 auto 3px auto; max-width: 95px; height: auto;" />
              <div style="font-size: 12px; font-weight: bold;">
                ${m1}
              </div>
              ${isAnswerKey ? `
                <div style="display: inline-block; margin-top: 2px; padding: 1px 12px; border: 1.5px solid #16a34a; background: #dcfce7; color: #15803d; font-size: 11px; font-weight: bold; border-radius: 3px;">
                  [ نموذج الإجابة ]
                </div>
              ` : ""}
            </td>
            <td style="width: 28%; border: 1px solid #000000; padding: 4px 8px; text-align: right; vertical-align: middle;">${l1}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #000000; padding: 4px 8px; text-align: right; vertical-align: middle;">${l2}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #000000; padding: 4px 8px; text-align: right; vertical-align: middle;">${l3}</td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 4px 8px; text-align: right; font-weight: bold;" colspan="2">
              اسم الطالب: ..................................................................................
            </td>
            <td style="border: 1.5px solid #000000; padding: 4px 8px; text-align: center; font-weight: bold; background: #f8fafc;">
              الدرجة الكلية : ( ٢٠ )
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Question 1 Header -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : اختر الإجابة الصحيحة من بين الخيارات التالية بتظليل الحرف المناسب:</h3>
        <div class="grade-badge">
          <div class="grade-label">الدرجة</div>
          <div class="grade-value">١٠</div>
        </div>
      </div>

      <!-- 10 MCQs -->
      ${mcqQuestions.map((q, idx) => {
        const letters = ["أ", "ب", "جـ", "د"];
        return `
          <div class="mcq-box">
            <div class="mcq-title-row">
              <span>(${toArabicDigits(idx + 1)}) ${q.questionText}</span>
            </div>
            <div class="mcq-options-grid">
              ${q.options.map((opt, optIdx) => {
                const isCorrect = isAnswerKey && optIdx === q.correctAnswerIndex;
                return `
                  <div class="mcq-option-cell ${isCorrect ? 'correct-bg' : ''}">
                    <span class="badge-circle ${isCorrect ? 'correct' : ''}">${letters[optIdx]}</span>
                    <span>${opt}</span>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }).join("")}

      <!-- Question 2 Header -->
      <div class="section-header" style="margin-top: 5px;">
        <h3 class="section-title">السؤال الثاني : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة غير الصحيحة فيما يلي:</h3>
        <div class="grade-badge">
          <div class="grade-label">الدرجة</div>
          <div class="grade-value">٤</div>
        </div>
      </div>

      <!-- True / False Table -->
      <table class="tf-table">
        <thead>
          <tr>
            <th style="width: 6%;">م</th>
            <th style="width: 78%; text-align: right;">العبارة الرياضية</th>
            <th style="width: 16%;">الإجابة</th>
          </tr>
        </thead>
        <tbody>
          ${trueFalseQuestions.map((item, idx) => `
            <tr>
              <td>${toArabicDigits(idx + 1)}</td>
              <td style="text-align: right; padding-right: 8px; font-weight: bold;">${item.statement}</td>
              <td style="font-weight: bold; font-size: 13px; color: ${isAnswerKey ? (item.correctAnswer ? '#15803d' : '#dc2626') : '#000000'};">
                ${isAnswerKey ? (item.correctAnswer ? "( ✓ )" : "( ✗ )") : "( &nbsp;&nbsp;&nbsp;&nbsp; )"}
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>

    </div>

    <!-- Page 1 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة الرياضيات - الصف السادس الابتدائي - الفصل الثالث: العمليات على الكسور العشرية</span>
      <span>الصفحة ( ١ ) من ( ٢ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2 : QUESTION 3 (BLANKS) + QUESTION 4 (APPLIED PROBLEMS) + FOOTER     -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- Question 3 Header -->
      <div class="section-header">
        <h3 class="section-title">السؤال الثالث : أكمل الفراغات التالية بما يناسبها رياضياً:</h3>
        <div class="grade-badge">
          <div class="grade-label">الدرجة</div>
          <div class="grade-value">٣</div>
        </div>
      </div>

      <!-- 3 Fill in the Blanks -->
      ${fillBlankQuestions.map((item, idx) => `
        <div class="fb-box">
          <div>
            <span>(${toArabicDigits(idx + 1)}) </span>
            <span>${item.prompt}</span>
          </div>
          <div>
            ${isAnswerKey ? `
              <span style="color: #15803d; font-weight: bold;">[ &nbsp;${item.correctAnswer}&nbsp; ]</span>
            ` : `
              <span style="display: inline-block; min-width: 90px; border-bottom: 1.5px dotted #000000; text-align: center;">&nbsp;</span>
            `}
          </div>
        </div>
      `).join("")}

      <!-- Question 4 Header -->
      <div class="section-header" style="margin-top: 6px;">
        <h3 class="section-title">السؤال الرابع : أجب عن المسائل التطبيقية التالية موضحاً خطوات الحل الرياضي:</h3>
        <div class="grade-badge">
          <div class="grade-label">الدرجة</div>
          <div class="grade-value">٣</div>
        </div>
      </div>

      <!-- Problem 1: School Supplies -->
      <div class="prob-box">
        <div class="prob-title">
          (أ) ${problemQuestions[0].title}
        </div>
        ${isAnswerKey ? `
          <div class="prob-answer-key">
            <div><strong>خطوات الحل:</strong></div>
            <div>• ثمن الدفاتر = ٤ × ٤,٧٥ = ١٩ ريالاً.</div>
            <div>• المبلغ الإجمالي = ثمن الدفاتر + ثمن علبة الأقلام = ١٩ + ٨,٥٠ = ٢٧,٥٠ ريالاً.</div>
            <div style="margin-top: 2px; font-weight: bold; border-top: 1px dashed #86efac; padding-top: 1px;">
              الناتج النهائي: ٢٧,٥٠ ريالاً.
            </div>
          </div>
        ` : `
          <div style="height: 48px; border: 1px dashed #cbd5e1; border-radius: 3px; background: #fafafa; display: flex; align-items: flex-end; padding: 4px 8px; font-size: 10px; color: #94a3b8;">
            مكان الإجابة: .........................................................................................................................................................................................................................
          </div>
        `}
      </div>

      <!-- Problem 2: Rectangular Rug Geometry with SVG -->
      <div class="prob-box">
        <div class="prob-title">
          (ب) ${problemQuestions[1].title}
        </div>

        <!-- High-Precision SVG Diagram for Print -->
        <div style="margin: 3px 0; text-align: center;">
          <svg width="340" height="105" viewBox="0 0 400 130" style="display: block; margin: 0 auto; overflow: visible;">
            <defs>
              <marker id="print-dim-blue-start" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 10 2 L 0 5 L 10 8 z" fill="#0284c7" />
              </marker>
              <marker id="print-dim-blue-end" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 2 L 10 5 L 0 8 z" fill="#0284c7" />
              </marker>
              <marker id="print-dim-green-start" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 10 2 L 0 5 L 10 8 z" fill="#16a34a" />
              </marker>
              <marker id="print-dim-green-end" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 2 L 10 5 L 0 8 z" fill="#16a34a" />
              </marker>
            </defs>
            <rect x="70" y="32" width="240" height="75" rx="5" fill="#f0fdf4" stroke="#16a34a" stroke-width="2" />
            <rect x="75" y="37" width="230" height="65" rx="3" fill="#ffffff" stroke="#86efac" stroke-width="1" stroke-dasharray="3 2" />
            <text x="190" y="74" font-size="12" font-weight="bold" fill="#15803d" text-anchor="middle" font-family="'Calibri', sans-serif">سجادة مستطيلة الشكل</text>
            
            <!-- Length -->
            <line x1="70" y1="20" x2="310" y2="20" stroke="#0284c7" stroke-width="1.5" marker-start="url(#print-dim-blue-start)" marker-end="url(#print-dim-blue-end)" />
            <text x="190" y="13" font-size="11" font-weight="bold" fill="#0369a1" text-anchor="middle">الطول (ل) = ٤,٥ م</text>

            <!-- Width -->
            <line x1="322" y1="32" x2="322" y2="107" stroke="#16a34a" stroke-width="1.5" marker-start="url(#print-dim-green-start)" marker-end="url(#print-dim-green-end)" />
            <text x="330" y="74" font-size="11" font-weight="bold" fill="#15803d" text-anchor="start">العرض (ض) = ٢,٤ م</text>
          </svg>
        </div>

        ${isAnswerKey ? `
          <div class="prob-answer-key">
            <div><strong>خطوات الحل:</strong></div>
            <div>• أ) مساحة السجادة = الطول × العرض = ٤,٥ × ٢,٤ = ١٠,٨ م².</div>
            <div>• ب) محيط السجادة = ٢ × (الطول + العرض) = ٢ × (٤,٥ + ٢,٤) = ٢ × ٦,٩ = ١٣,٨ م.</div>
            <div style="margin-top: 2px; font-weight: bold; border-top: 1px dashed #86efac; padding-top: 1px;">
              الناتج النهائي: المساحة = ١٠,٨ م² ، المحيط = ١٣,٨ م.
            </div>
          </div>
        ` : `
          <div style="height: 52px; border: 1px dashed #cbd5e1; border-radius: 3px; background: #fafafa; display: flex; align-items: flex-end; padding: 4px 8px; font-size: 10px; color: #94a3b8;">
            أ) المساحة = ............................................................................................ &nbsp;&nbsp;&nbsp;&nbsp; ب) المحيط = ............................................................................................
          </div>
        `}
      </div>

      <!-- Problem 3: Shared Bill Division -->
      <div class="prob-box">
        <div class="prob-title">
          (جـ) ${problemQuestions[2].title}
        </div>
        ${isAnswerKey ? `
          <div class="prob-answer-key">
            <div><strong>خطوات الحل:</strong></div>
            <div>
              • نصيب كل صديق = المبلغ الإجمالي ÷ عدد الأصدقاء = 
              <span class="math-frac"><span class="math-frac-num">١٦٢,٥٠</span><span class="math-frac-den">٥</span></span> = ٣٢,٥٠ ريالاً.
            </div>
            <div style="margin-top: 2px; font-weight: bold; border-top: 1px dashed #86efac; padding-top: 1px;">
              الناتج النهائي: نصيب كل صديق = ٣٢,٥٠ ريالاً.
            </div>
          </div>
        ` : `
          <div style="height: 48px; border: 1px dashed #cbd5e1; border-radius: 3px; background: #fafafa; display: flex; align-items: flex-end; padding: 4px 8px; font-size: 10px; color: #94a3b8;">
            مكان الإجابة: .........................................................................................................................................................................................................................
          </div>
        `}
      </div>

    </div>

    <!-- Official Exam Ending Note (AGENTS.md mandatory rule) -->
    <div style="margin-top: 6px; padding-top: 4px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 11.5px; font-weight: bold; color: #64748b;">
      ${isAnswerKey ? "تم بحمد الله • نموذج الإجابة" : "انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح"}
    </div>

    <!-- Page 2 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة الرياضيات - الصف السادس الابتدائي - الفصل الثالث: العمليات على الكسور العشرية</span>
      <span>الصفحة ( ٢ ) من ( ٢ )</span>
    </div>
  </div>

</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(() => {
    printWindow.print();
  }, 400);
}

/* =========================================================================
   5. INTERACTIVE REACT COMPONENT (SCREEN VIEW - UNIFIED WITH MATH G7 / G8)
   ========================================================================= */

function MathG6Ch3Page() {
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [revealedItems, setRevealedItems] = useState<{ [key: string]: boolean }>({});

  const toggleAllAnswers = () => {
    setShowAllAnswers((prev) => !prev);
  };

  const toggleItem = (key: string) => {
    setRevealedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSelectOption = (questionId: number, optionIdx: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIdx,
    }));
  };

  return (
    <div
      dir="rtl"
      style={{
        backgroundColor: "#f8fafc",
        minHeight: "100vh",
        padding: "32px 16px 80px 16px",
        fontFamily: "'Calibri', 'Segoe UI', Tahoma, sans-serif",
        fontSize: "15.5px",
        lineHeight: 1.6,
        color: "#000000",
      }}
    >
      {/* =================================================================
          UNIFIED FLOATING ACTION BUTTONS STACK (AGENTS.md Standards)
          ================================================================= */}
      {/* 1. Green button: Download Answer Key PDF (bottom: 288px) */}
      <button
        onClick={() => generateMathG6Ch3PDF(true)}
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
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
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
        onClick={() => generateMathG6Ch3PDF(false)}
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
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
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
        title={showAllAnswers ? "إخفاء جميع الإجابات والحلول والشرح" : "إظهار جميع الإجابات والحلول والشرح"}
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
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        💡
      </button>

      {/* 4. Audio Player (bottom: 104px, right: 16px - minimized by default per AGENTS.md rule) */}
      <AudioPlayer />

      {/* =================================================================
          MAIN CONTAINER (EXAM SHEET)
          ================================================================= */}
      <div
        style={{
          maxWidth: 920,
          margin: "0 auto",
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          border: "1.5px solid #000000",
          boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
          padding: "36px 40px",
        }}
      >
        {/* Official Exam Header */}
        <ExamHeader
          pageId="math-g6-ch3"
          subject="الرياضيات"
          grade="السادس الابتدائي"
          time="......"
          defaultTitle="اختبار مادة الرياضيات: الفترة الأولى العام الدراسي 1448 هـ"
          middleTitle="اختبار مادة الرياضيات: الفترة الأولى العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الأولى"
        />

        {/* =================================================================
            السؤال الأول : اختر الإجابة الصحيحة فيما يأتي (١٠ فقرات - ١٠ درجات)
            ================================================================= */}
        <div style={{ marginTop: "24px", marginBottom: "32px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "16px",
              borderBottom: "1.5px solid #000000",
              paddingBottom: "4px",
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
              السؤال الأول : اختر الإجابة الصحيحة فيما يأتي :
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
                fontSize: "14px",
              }}
            >
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>١٠</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {mcqQuestions.map((q) => {
              const isRevealed = showAllAnswers || revealedItems[`mcq_${q.id}`];
              const letters = ["أ", "ب", "جـ", "د"];

              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`mcq_${q.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "6px",
                    overflow: "hidden",
                    backgroundColor: "#ffffff",
                    cursor: "pointer",
                    transition: "border-color 0.15s ease",
                  }}
                >
                  {/* Question Bar - Rule 8: NEVER add correct answer badge in question bar */}
                  <div
                    style={{
                      background: "#f1f5f9",
                      padding: "10px 16px",
                      fontWeight: "bold",
                      fontSize: "15.5px",
                      borderBottom: "1px solid #cbd5e1",
                      color: "#0f172a",
                    }}
                  >
                    <span>
                      {toArabicDigits(q.id)} : {q.questionRender || q.questionText}
                    </span>
                  </div>

                  {/* Options Grid */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(4, 1fr)",
                      backgroundColor: "#ffffff",
                    }}
                  >
                    {q.options.map((optText, optIdx) => {
                      const isCorrect = optIdx === q.correctAnswerIndex;
                      const isSelected = selectedAnswers[q.id] === optIdx;
                      const isOptionHighlighted = isRevealed && isCorrect;

                      return (
                        <div
                          key={optIdx}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectOption(q.id, optIdx);
                          }}
                          style={{
                            padding: "10px 8px",
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            cursor: "pointer",
                            borderRight: optIdx !== 0 ? "1px solid #cbd5e1" : "none",
                            backgroundColor: isOptionHighlighted
                              ? "#dcfce7"
                              : isSelected
                              ? "#e0e7ff"
                              : "transparent",
                            color: isOptionHighlighted
                              ? "#15803d"
                              : isSelected
                              ? "#3730a3"
                              : "#000000",
                            fontWeight: isOptionHighlighted ? "bold" : "normal",
                            transition: "background-color 0.15s ease",
                          }}
                        >
                          <McqBadgeSVG
                            letter={letters[optIdx]}
                            isHighlighted={isOptionHighlighted}
                            size={22}
                          />
                          <span>{q.optionsRender ? q.optionsRender[optIdx] : optText}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Math Explanation Box (AGENTS.md Rule 6) */}
                  {isRevealed && (
                    <div
                      style={{
                        backgroundColor: "#f0fdf4",
                        borderTop: "1.5px solid #86efac",
                        padding: "8px 14px",
                        fontSize: "14px",
                        color: "#166534",
                      }}
                    >
                      💡 <b>الشرح والتوضيح:</b> {q.explanationRender || q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "28px 0" }} />

        {/* =================================================================
            السؤال الثاني : ضع علامة ( ✓ ) أو ( ✗ ) (٤ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "32px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "16px",
              borderBottom: "1.5px solid #000000",
              paddingBottom: "4px",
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
              السؤال الثاني : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
                fontSize: "14px",
              }}
            >
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٤</div>
            </div>
          </div>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "center",
              border: "1.5px solid #000000",
              backgroundColor: "#ffffff",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#f1f5f9" }}>
                <th style={{ border: "1px solid #000", padding: "8px", width: "50px" }}>م</th>
                <th style={{ border: "1px solid #000", padding: "8px 14px", textAlign: "right" }}>العبارة</th>
                <th style={{ border: "1px solid #000", padding: "8px", width: "100px" }}>العلامة</th>
              </tr>
            </thead>
            <tbody>
              {trueFalseQuestions.map((tf) => {
                const isRevealed = showAllAnswers || revealedItems[`tf_${tf.id}`];
                return (
                  <React.Fragment key={tf.id}>
                    <tr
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
                      <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }}>
                        {toArabicDigits(tf.id)}
                      </td>
                      <td style={{ border: "1px solid #000", padding: "8px 14px", textAlign: "right", fontWeight: "bold" }}>
                        {tf.statement}
                      </td>
                      <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold", fontSize: "18px" }}>
                        {isRevealed ? (
                          <span style={{ color: tf.correctAnswer ? "#16a34a" : "#dc2626" }}>
                            {/* Rule 10: NEVER show word صح or خطأ - only symbol inside parentheses */}
                            ( {tf.correctAnswer ? "✓" : "✗"} )
                          </span>
                        ) : (
                          <span style={{ color: "#94a3b8" }}>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
                        )}
                      </td>
                    </tr>
                    {isRevealed && (
                      <tr>
                        <td
                          colSpan={3}
                          style={{
                            border: "1px solid #000",
                            padding: "6px 14px",
                            textAlign: "right",
                            fontSize: "13.5px",
                            backgroundColor: "#f8fafc",
                            color: "#334155",
                          }}
                        >
                          💡 <b>الشرح والتوضيح:</b> {tf.explanationRender || tf.explanation}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "28px 0" }} />

        {/* =================================================================
            السؤال الثالث : أكمل الفراغات التالية (٣ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "32px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "16px",
              borderBottom: "1.5px solid #000000",
              paddingBottom: "4px",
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
              السؤال الثالث : أكمل الفراغات التالية بما يناسبها :
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
                fontSize: "14px",
              }}
            >
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٣</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {fillBlankQuestions.map((fb) => {
              const isRevealed = showAllAnswers || revealedItems[`fb_${fb.id}`];

              return (
                <div
                  key={fb.id}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "6px",
                    overflow: "hidden",
                    backgroundColor: "#ffffff",
                  }}
                >
                  <div
                    onClick={() => toggleItem(`fb_${fb.id}`)}
                    style={{
                      padding: "10px 14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      cursor: "pointer",
                      backgroundColor: isRevealed ? "#f0fdf4" : "#ffffff",
                    }}
                  >
                    <div style={{ fontWeight: "bold" }}>
                      <span>{toArabicDigits(fb.id)} : </span>
                      <span>{fb.promptRender || fb.prompt}</span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      {isRevealed ? (
                        <span
                          style={{
                            fontWeight: "bold",
                            color: "#15803d",
                            fontSize: "16px",
                          }}
                        >
                          {fb.correctAnswerRender || fb.correctAnswer}
                        </span>
                      ) : (
                        <span
                          style={{
                            minWidth: "140px",
                            textAlign: "center",
                            color: "#94a3b8",
                            letterSpacing: "1px",
                            fontSize: "15px",
                          }}
                        >
                          ....................
                        </span>
                      )}
                    </div>
                  </div>

                  {isRevealed && (
                    <div
                      style={{
                        backgroundColor: "#f0fdf4",
                        borderTop: "1.5px solid #86efac",
                        padding: "8px 14px",
                        fontSize: "14px",
                        color: "#166534",
                      }}
                    >
                      💡 <b>الشرح والتوضيح:</b> {fb.explanationRender || fb.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "28px 0" }} />

        {/* =================================================================
            السؤال الرابع : المسائل والأسئلة التطبيقية (٣ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "32px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "16px",
              borderBottom: "1.5px solid #000000",
              paddingBottom: "4px",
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
              السؤال الرابع : أجب عن المسائل والأسئلة التطبيقية التالية موضحاً خطوات الحل :
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
                fontSize: "14px",
              }}
            >
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٣</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {problemQuestions.map((prob) => {
              const isRevealed = showAllAnswers || revealedItems[prob.id];

              return (
                <div
                  key={prob.id}
                  onClick={() => toggleItem(prob.id)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "6px",
                    padding: "16px 20px",
                    backgroundColor: "#ffffff",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ fontWeight: "bold", fontSize: "15.5px", color: "#0f172a", marginBottom: "8px" }}>
                    {prob.titleRender || prob.title}
                  </div>

                  {/* SVG Figure for Rectangular Rug in Problem 2 */}
                  {prob.hasFigure && (
                    <div
                      style={{
                        padding: "10px",
                        backgroundColor: "#f8fafc",
                        border: "1px solid #e2e8f0",
                        borderRadius: "6px",
                        marginBottom: "10px",
                      }}
                    >
                      <RectangularRugSVG />
                    </div>
                  )}

                  {isRevealed ? (
                    <div
                      style={{
                        marginTop: "8px",
                        backgroundColor: "#f0fdf4",
                        border: "1.5px solid #86efac",
                        borderRadius: "6px",
                        padding: "12px 16px",
                        color: "#15803d",
                      }}
                    >
                      <div style={{ fontWeight: "bold", marginBottom: "4px" }}>خطوات الحل النموذجية:</div>
                      <ul style={{ margin: 0, paddingRight: "20px" }}>
                        {(prob.stepsRender || prob.steps).map((st, i) => (
                          <li key={i}>{st}</li>
                        ))}
                      </ul>
                      <div style={{ marginTop: "6px", fontWeight: "bold" }}>
                        الإجابة النهائية المعتمدة:{" "}
                        <span style={{ color: "#15803d" }}>{prob.finalAnswer}</span>
                      </div>
                    </div>
                  ) : (
                    <div style={{ padding: "8px 0" }}>
                      <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "22px" }} />
                      <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "22px" }} />
                      <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "22px" }} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Exam Ending Footer Note (AGENTS.md Rule 11) */}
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
