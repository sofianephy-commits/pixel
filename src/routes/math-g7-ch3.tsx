import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/math-g7-ch3")({
  head: () => ({
    meta: [
      { title: "اختبار مادة الرياضيات: الفصل الثالث المعادلات الخطية والدوال - أول متوسط 1448" },
      {
        name: "description",
        content:
          "اختبار الفصل الثالث: المعادلات الخطية والدوال في مادة الرياضيات للصف الأول المتوسط - الفترة الأولى العام الدراسي 1448 هـ",
      },
    ],
  }),
  component: MathG7Ch3Page,
});

/* =========================================================================
   1. DATA & HELPER FUNCTIONS
   ========================================================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// Component for horizontal fractions in Math (AGENTS.md rule 2)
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

// Question 1 Item 5 Figure (Rectangle: length 15 cm, width 4 cm)
const Q1Item5SVG = () => (
  <svg width="170" height="70" viewBox="0 0 170 70" style={{ display: "block", margin: "0 auto" }}>
    <rect
      x="10"
      y="12"
      width="110"
      height="45"
      fill="#e0f2fe"
      stroke="#0284c7"
      strokeWidth="2"
      rx="3"
    />
    {/* Dimensions */}
    <text x="65" y="66" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="bold">
      ١٥ سم
    </text>
    <text x="140" y="38" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="bold">
      ٤ سم
    </text>
  </svg>
);

// Question 2 Part (C) Figure (Rectangle: length 13.2 cm, width 4.1 cm)
const Q2PartCSVG = () => (
  <svg width="190" height="80" viewBox="0 0 190 80" style={{ display: "block", margin: "0 auto" }}>
    <rect
      x="10"
      y="12"
      width="125"
      height="48"
      fill="#dcfce7"
      stroke="#16a34a"
      strokeWidth="2"
      rx="3"
    />
    <text x="72" y="72" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="bold">
      ١٣,٢ سم
    </text>
    <text x="158" y="40" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="bold">
      ٤,١ سم
    </text>
  </svg>
);

// High-Precision SVG Coordinate Plane for Part (D) [y = 2x - 3] - Millimeter Paper Format
const CoordinatePlaneSVG = ({
  showPlot = false,
  width = 270,
  height = 270,
}: {
  showPlot?: boolean;
  width?: number;
  height?: number;
}) => {
  const cx = 180;
  const cy = 180;
  const u = 25; // 1 cm = 25px
  const gridMin = 30;
  const gridMax = 330;

  // Grid lines: every 5px (2mm) minor, every 25px (1cm) major
  const gridLines: { pos: number; isMajor: boolean }[] = [];
  for (let pos = gridMin; pos <= gridMax; pos += 5) {
    const isMajor = (pos - cx) % u === 0;
    gridLines.push({ pos, isMajor });
  }

  const numbersX = [
    { val: "-٥", pos: 55 },
    { val: "-٤", pos: 80 },
    { val: "-٣", pos: 105 },
    { val: "-٢", pos: 130 },
    { val: "-١", pos: 155 },
    { val: "١", pos: 205 },
    { val: "٢", pos: 230 },
    { val: "٣", pos: 255 },
    { val: "٤", pos: 280 },
    { val: "٥", pos: 305 },
  ];

  const numbersY = [
    { val: "٥", pos: 55 },
    { val: "٤", pos: 80 },
    { val: "٣", pos: 105 },
    { val: "٢", pos: 130 },
    { val: "١", pos: 155 },
    { val: "-١", pos: 205 },
    { val: "-٢", pos: 230 },
    { val: "-٣", pos: 255 },
    { val: "-٤", pos: 280 },
    { val: "-٥", pos: 305 },
  ];

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 360 360"
      style={{ display: "block", margin: "0 auto", backgroundColor: "#ffffff" }}
    >
      <defs>
        <marker id="arr-axis-x" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0f172a" />
        </marker>
        <marker id="arr-axis-y" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0f172a" />
        </marker>
        <marker id="line-arrow-start" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 8 1.5 L 0 5 L 8 8.5 z" fill="#ea580c" />
        </marker>
        <marker id="line-arrow-end" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ea580c" />
        </marker>
      </defs>

      {/* Millimeter Grid Area Background */}
      <rect x={gridMin} y={gridMin} width={gridMax - gridMin} height={gridMax - gridMin} fill="#fcfdfe" stroke="#93c5fd" strokeWidth="1.5" />

      {/* Minor Millimeter Lines (every 5px = 2mm) */}
      {gridLines.filter((l) => !l.isMajor).map((l, i) => (
        <React.Fragment key={`minor-${i}`}>
          <line x1={l.pos} y1={gridMin} x2={l.pos} y2={gridMax} stroke="#e0f2fe" strokeWidth="0.6" />
          <line x1={gridMin} y1={l.pos} x2={gridMax} y2={l.pos} stroke="#e0f2fe" strokeWidth="0.6" />
        </React.Fragment>
      ))}

      {/* Major Centimeter Lines (every 25px = 1cm) */}
      {gridLines.filter((l) => l.isMajor).map((l, i) => (
        <React.Fragment key={`major-${i}`}>
          <line x1={l.pos} y1={gridMin} x2={l.pos} y2={gridMax} stroke="#93c5fd" strokeWidth="1.2" />
          <line x1={gridMin} y1={l.pos} x2={gridMax} y2={l.pos} stroke="#93c5fd" strokeWidth="1.2" />
        </React.Fragment>
      ))}

      {/* Main Axes (Prominent Centimeter Grid Lines) */}
      <line
        x1={20}
        y1={cy}
        x2={340}
        y2={cy}
        stroke="#0f172a"
        strokeWidth="2.5"
        markerEnd="url(#arr-axis-x)"
        markerStart="url(#arr-axis-x)"
      />
      <line
        x1={cx}
        y1={340}
        x2={cx}
        y2={20}
        stroke="#0f172a"
        strokeWidth="2.5"
        markerEnd="url(#arr-axis-y)"
        markerStart="url(#arr-axis-y)"
      />

      {/* Tick Marks on Centimeter Lines */}
      {numbersX.map((n, i) => (
        <line key={`tick-x-${i}`} x1={n.pos} y1={cy - 3} x2={n.pos} y2={cy + 3} stroke="#0f172a" strokeWidth="1.5" />
      ))}
      {numbersY.map((n, i) => (
        <line key={`tick-y-${i}`} x1={cx - 3} y1={n.pos} x2={cx + 3} y2={n.pos} stroke="#0f172a" strokeWidth="1.5" />
      ))}

      {/* Centimeter Numbers along X-Axis */}
      {numbersX.map((n, i) => (
        <text
          key={`num-x-${i}`}
          x={n.pos}
          y={cy + 14}
          fontFamily="'Calibri', 'Segoe UI', Tahoma, sans-serif"
          fontSize="10"
          fontWeight="bold"
          fill="#334155"
          textAnchor="middle"
        >
          {n.val}
        </text>
      ))}

      {/* Centimeter Numbers along Y-Axis */}
      {numbersY.map((n, i) => (
        <text
          key={`num-y-${i}`}
          x={cx - 7}
          y={n.pos + 3.5}
          fontFamily="'Calibri', 'Segoe UI', Tahoma, sans-serif"
          fontSize="10"
          fontWeight="bold"
          fill="#334155"
          textAnchor="end"
        >
          {n.val}
        </text>
      ))}

      {/* Origin Label (0) */}
      <text
        x={cx - 7}
        y={cy + 13}
        fontFamily="'Calibri', 'Segoe UI', Tahoma, sans-serif"
        fontSize="10"
        fontWeight="bold"
        fill="#334155"
        textAnchor="end"
      >
        ٠
      </text>

      {/* Highly Clear & Prominent 'س' and 'ص' Badges */}
      {/* Positive X-Axis Label: 'س' */}
      <circle cx={348} cy={cy} r="9.5" fill="#f8fafc" stroke="#0284c7" strokeWidth="1.5" />
      <text
        x={348}
        y={cy + 4.5}
        fontFamily="'Calibri', 'Segoe UI', Tahoma, sans-serif"
        fontSize="13"
        fontWeight="bold"
        fill="#0284c7"
        textAnchor="middle"
      >
        س
      </text>

      {/* Positive Y-Axis Label: 'ص' */}
      <circle cx={cx} cy={12} r="9.5" fill="#f8fafc" stroke="#0284c7" strokeWidth="1.5" />
      <text
        x={cx}
        y={16.5}
        fontFamily="'Calibri', 'Segoe UI', Tahoma, sans-serif"
        fontSize="13"
        fontWeight="bold"
        fill="#0284c7"
        textAnchor="middle"
      >
        ص
      </text>

      {/* Origin Center Dot */}
      <circle cx={cx} cy={cy} r="2.5" fill="#0f172a" />

      {/* Solution Plot (When Answer is Revealed / in Answer Key) */}
      {showPlot && (
        <g>
          {/* Linear Equation Line: ص = ٢س - ٣ */}
          <line
            x1={160}
            y1={295}
            x2={287.5}
            y2={40}
            stroke="#ea580c"
            strokeWidth="3"
            markerStart="url(#line-arrow-start)"
            markerEnd="url(#line-arrow-end)"
          />

          {/* Point 1: (1, -1) -> px = 205, py = 205 */}
          <circle cx={205} cy={205} r="5.5" fill="#16a34a" stroke="#ffffff" strokeWidth="2" />
          <rect x={212} y={204} width={46} height="16" rx="3" fill="#ffffff" fillOpacity="0.9" />
          <text
            x={214}
            y={216}
            fontFamily="'Calibri', 'Segoe UI', Tahoma, sans-serif"
            fontSize="10.5"
            fontWeight="bold"
            fill="#15803d"
          >
            (١ ، -١)
          </text>

          {/* Point 2: (2, 1) -> px = 230, py = 155 */}
          <circle cx={230} cy={155} r="5.5" fill="#16a34a" stroke="#ffffff" strokeWidth="2" />
          <rect x={237} y={144} width={42} height="16" rx="3" fill="#ffffff" fillOpacity="0.9" />
          <text
            x={239}
            y={156}
            fontFamily="'Calibri', 'Segoe UI', Tahoma, sans-serif"
            fontSize="10.5"
            fontWeight="bold"
            fill="#15803d"
          >
            (٢ ، ١)
          </text>

          {/* Point 3: (3, 3) -> px = 255, py = 105 */}
          <circle cx={255} cy={105} r="5.5" fill="#16a34a" stroke="#ffffff" strokeWidth="2" />
          <rect x={262} y={94} width={42} height="16" rx="3" fill="#ffffff" fillOpacity="0.9" />
          <text
            x={264}
            y={106}
            fontFamily="'Calibri', 'Segoe UI', Tahoma, sans-serif"
            fontSize="10.5"
            fontWeight="bold"
            fill="#15803d"
          >
            (٣ ، ٣)
          </text>
        </g>
      )}
    </svg>
  );
};

/* =========================================================================
   2. EXAM QUESTIONS DATA
   ========================================================================= */

interface McqItem {
  id: number;
  questionText: string;
  questionRender?: React.ReactNode;
  options: string[];
  optionsRender?: React.ReactNode[];
  correctAnswerIndex: number;
  hasFigure?: boolean;
  explanation: string;
  explanationRender?: React.ReactNode;
}

// Question 1: 13 MCQs (كل فقرة درجة واحدة - المجموع ١٣ درجة)
const mcqQuestions: McqItem[] = [
  {
    id: 1,
    questionText: "المعادلة الجبرية التي تعبر عن (أكبر من العدد بمقدار سبعة يساوي ١٥) هي :",
    options: ["س + ٧ = ١٥", "س - ١٥ = ٧", "س + ١٥ = ٧", "س + ٤ = ١٥"],
    correctAnswerIndex: 0,
    explanation:
      "«أكبر من العدد بمقدار سبعة» تعني إضافة ٧ إلى المتغير س (س + ٧)، و«يساوي ١٥» تعني (= ١٥)، فتكون المعادلة: س + ٧ = ١٥.",
  },
  {
    id: 2,
    questionText: "حل المعادلة: ص + ٦ = ٩ هو :",
    options: ["ص = ٩", "ص = ٦", "ص = ١", "ص = ٣"],
    correctAnswerIndex: 3,
    explanation:
      "بطرح ٦ من طرفي المعادلة للتخلص من العدد المضاف: ص = ٩ - ٦ ⇐ ص = ٣.",
  },
  {
    id: 3,
    questionText:
      "إذا كان معدل عمر الأسد في الحياة البرية ١٥ عاماً وهو أقل بعام واحد من معدل عمر النمر، فإن المعادلة الصحيحة التي تمثل عمر النمر (ن) هي :",
    options: ["ن - ١ = ١٥", "ن + ١٥ = ١", "ن + ١ = ١٠", "ن - ١٥ = ١"],
    correctAnswerIndex: 0,
    explanation:
      "عمر النمر هو (ن)، وأقل منه بعام واحد يعني (ن - ١)، وهذا المقدار يساوي معدل عمر الأسد (١٥ عاماً)، فتصبح المعادلة: ن - ١ = ١٥.",
  },
  {
    id: 4,
    questionText: "حل المعادلة: ١٥ = ٣ع هو :",
    options: ["ع = ٣", "ع = ٤", "ع = ٥", "ع = ٦"],
    correctAnswerIndex: 2,
    explanation:
      "بقسمة طرفي المعادلة على معامل ع وهو ٣: ع = ١٥ ÷ ٣ ⇐ ع = ٥.",
  },
  {
    id: 5,
    questionText: "محيط المستطيل المجاور هو :",
    options: ["مح = ٣٠ سم", "مح = ٤٠ سم", "مح = ٥٠ سم", "مح = ٣٨ سم"],
    correctAnswerIndex: 3,
    hasFigure: true,
    explanation:
      "محيط المستطيل = ٢ × (الطول + العرض) = ٢ × (١٥ + ٤) = ٢ × ١٩ = ٣٨ سم.",
  },
  {
    id: 6,
    questionText: "حل المعادلة: ٤س + ٥ = ١٣ هو :",
    options: ["س = ٢", "س = ٣", "س = ٤", "س = ٥"],
    correctAnswerIndex: 0,
    explanation:
      "الخطوة الأولى: نطرح ٥ من الطرفين: ٤س = ١٣ - ٥ ⇐ ٤س = ٨. الخطوة الثانية: نقسم الطرفين على ٤: س = ٨ ÷ ٤ ⇐ س = ٢.",
  },
  {
    id: 7,
    questionText: "مساحة المستطيل تساوي :",
    options: ["الطول + العرض", "٢ × الطول + ٢ × العرض", "الطول × العرض", "الطول²"],
    correctAnswerIndex: 2,
    explanation:
      "قانون مساحة المستطيل م = الطول (ل) × العرض (ض).",
  },
  {
    id: 8,
    questionText: "إذا كانت -٢ع = -٣٦ ، فإن قيمة ع تساوي :",
    options: ["-٣٨", "-١٢", "١٨", "٣٤"],
    correctAnswerIndex: 2,
    explanation:
      "بقسمة طرفي المعادلة على -٢: ع = -٣٦ ÷ -٢ = ١٨ (سالب ÷ سالب يعطي موجباً).",
  },
  {
    id: 9,
    questionText: "اكتب العبارة التالية على صورة معادلة جبرية: أكثر مما أحرزه خالد بنقطتين يساوي ٤ :",
    options: ["خ + ٢", "خ + ٢ = ٤", "خ = ٢ + ٤", "٤خ = ٢"],
    correctAnswerIndex: 1,
    explanation:
      "ما أحرزه خالد يمثله المتغير (خ)، أكثر منه بنقطتين: خ + ٢، ويساوي ٤: = ٤، فتكون المعادلة: خ + ٢ = ٤.",
  },
  {
    id: 10,
    questionText: "صورة عرضها ٥ سم ومحيطها ٣٦ سم، فما طولها؟",
    options: ["٥,٢ سم", "٨ سم", "١٦ سم", "١٣ سم"],
    correctAnswerIndex: 3,
    explanation:
      "محيط المستطيل = ٢ × (الطول + العرض). ٣٦ = ٢ × (الطول + ٥) ⇐ الطول + ٥ = ١٨ ⇐ الطول = ١٨ - ٥ = ١٣ سم.",
  },
  {
    id: 11,
    questionText: "أيّ مما يلي يمثل معادلة ذات خطوتين؟",
    options: ["-١ + ٣أ = -٤", "أ + ٥ = ٨", "أ = ٩ + ٢١", "-١٦ أ"],
    correctAnswerIndex: 0,
    explanation:
      "المعادلة ذات الخطوتين تتطلب عمليتين حسابيتين لحلها. المعادلة -١ + ٣أ = -٤ تحتاج أولاً إلى إضافة ١ للطرفين ثم القسمة على ٣.",
  },
  {
    id: 12,
    questionText: "أنفق خالد ٨ ريالات ثمن كراسة، و ٥ ريالات ثمن قلم، وبقي معه ريالان، فكم ريالاً كان معه منذ البداية؟",
    options: ["١١ ريالاً", "١٣ ريالاً", "١٥ ريالاً", "٢٦ ريالاً"],
    correctAnswerIndex: 2,
    explanation:
      "المبلغ الكلي الذي كان معه = ثمن الكراسة + ثمن القلم + المبلغ المتبقي = ٨ + ٥ + ٢ = ١٥ ريالاً.",
  },
  {
    id: 13,
    questionText: "قُسم عدد على ٨ وطُرح ١١ من الناتج وكان الجواب النهائي ٤ ، فأي المعادلات التالية تعبر عن هذه العلاقة؟",
    options: [
      "(ن - ١١) ÷ ٨ = ٤",
      "ن/٨ - ١١ = ٤",
      "ن/٨ = ١١ - ٤",
      "١١ - ن/٨ = ٤",
    ],
    optionsRender: [
      <span><MathFraction num="ن - ١١" den="٨" /> = ٤</span>,
      <span><MathFraction num="ن" den="٨" /> - ١١ = ٤</span>,
      <span><MathFraction num="ن" den="٨" /> = ١١ - ٤</span>,
      <span>١١ - <MathFraction num="ن" den="٨" /> = ٤</span>,
    ],
    correctAnswerIndex: 1,
    explanation:
      "قسمة العدد ن على ٨ تمثلها الكسر (ن/٨)، وطرح ١١ من الناتج يعني: (ن/٨) - ١١ = ٤.",
    explanationRender: (
      <span>
        قسمة العدد ن على ٨ تمثلها الكسر (<MathFraction num="ن" den="٨" />)، وطرح ١١ من الناتج يعني: (<MathFraction num="ن" den="٨" />) - ١١ = ٤.
      </span>
    ),
  },
];

// Question 2: Problem Solving (٤ فقرات - المجموع ٧ درجات)
const problemQuestions = [
  {
    id: "q2_a",
    part: "أ",
    title: "أ - حل المعادلة التالية موضحاً خطوات الحل : أ + ٣,٥ = ١٤,٩",
    steps: [
      "المعادلة المعطاة: أ + ٣,٥ = ١٤,٩",
      "بطرح ٣,٥ من كلا طرفي المعادلة لعزل المتغير أ: أ = ١٤,٩ - ٣,٥",
      "إجراء عملية الطرح: أ = ١١,٤",
    ],
    finalAnswer: "أ = ١١,٤",
    explanation:
      "لحل معادلة الجمع، نستخدم العملية العكسية وهي الطرح بطرح العدد ٣,٥ من كلا الطرفين فينتج أ = ١١,٤.",
  },
  {
    id: "q2_b",
    part: "ب",
    title: "ب - اكتب العبارة التالية بعبارة جبرية : (حقق الأول ٣ أهداف زيادة على ما حققه الثاني)",
    steps: [
      "نفرض أن عدد الأهداف التي حققها الثاني تمثل المتغير: س",
      "«زيادة على» تعني العملية الحسابية الجمع (+)",
      "المقدار المضاف هو: ٣",
      "العبارة الجبرية المطلوبة هي: س + ٣",
    ],
    finalAnswer: "س + ٣",
    explanation:
      "العبارة الجبرية تتكون من متغير وعملية حسابية وعدد: نفرض ما حققه الثاني س، فتكون الزيادة بمقدار ٣ هي: س + ٣.",
  },
  {
    id: "q2_c",
    part: "جـ",
    title: "جـ - أوجد مساحة المستطيل في الشكل أدناه ثم أوجد محيطه :",
    hasFigure: true,
    steps: [
      "المعطيات من الرسم: الطول (ل) = ١٣,٢ سم ، العرض (ض) = ٤,١ سم",
      "أولاً: مساحة المستطيل = الطول × العرض = ل × ض",
      "م = ١٣,٢ × ٤,١ = ٥٤,١٢ سم²",
      "ثانياً: محيط المستطيل = ٢ × ( الطول + العرض ) = ٢(ل + ض)",
      "مح = ٢ × ( ١٣,٢ + ٤,١ ) = ٢ × ١٧,٣ = ٣٤,٦ سم",
    ],
    finalAnswer: "المساحة = ٥٤,١٢ سم²  •  المحيط = ٣٤,٦ سم",
    explanation:
      "مساحة المستطيل هي حاصل ضرب البعدين (١٣,٢ × ٤,١ = ٥٤,١٢ سم²)، والمحيط هو مجموع أطوال أضلاعه أو ضعف مجموع الطول والعرض (٢ × ١٧,٣ = ٣٤,٦ سم).",
  },
  {
    id: "q2_d",
    part: "د",
    title: "د - أكمل جدول الدالة ثم مثّل المعادلة بيانياً على المستوى الإحداثي : ص = ٢س - ٣",
    equation: "ص = ٢س - ٣",
    tableData: [
      { x: "١", calc: "ص = ٢(١) - ٣ = ٢ - ٣", y: "-١", point: "( ١ ، -١ )" },
      { x: "٢", calc: "ص = ٢(٢) - ٣ = ٤ - ٣", y: "١", point: "( ٢ ، ١ )" },
      { x: "٣", calc: "ص = ٢(٣) - ٣ = ٦ - ٣", y: "٣", point: "( ٣ ، ٣ )" },
    ],
    explanation:
      "نعوض بالقيم المعطاة للمتغير س (١ ، ٢ ، ٣) في قاعدة الدالة ص = ٢س - ٣ لإيجاد قيم ص المناظرة والأزواج المرتبة، ثم نحدد هذه النقاط الثلاث على المستوى الإحداثي ونصل بينها بخط مستقيم.",
  },
];

/* =========================================================================
   3. HIGH-PRECISION PDF EXPORT (2 BALANCED A4 PAGES)
   ========================================================================= */

function generateMathG7Ch3PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-math-g7-ch3-${id}`;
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
  const m1 = getHeaderVal("m1", 'اختبار مادة الرياضيات: <span style="color: red; text-decoration: underline;">الفترة الأولى</span> العام الدراسي 1448 هـ');
  const l1 = getHeaderVal("l1", "المادة: الرياضيات");
  const l2 = getHeaderVal("l2", "الصف: الأول المتوسط");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const html = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة الرياضيات - الفصل الثالث - أول متوسط 1448</title>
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
    }
    .page-break {
      page-break-before: always;
      break-before: page;
    }
    .page-content {
      flex: 1;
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
    .app-box {
      border: 1px solid #000000;
      border-radius: 4px;
      padding: 6px 8px;
      margin-bottom: 6px;
      background: #ffffff;
      break-inside: avoid !important;
    }
    .custom-table {
      width: 100%;
      border-collapse: collapse;
      text-align: center;
      font-size: 11px;
    }
    .custom-table th, .custom-table td {
      border: 1px solid #000000;
      padding: 4px;
    }
    .footer-bar {
      border-top: 1px solid #000000;
      padding-top: 3px;
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      color: #334155;
    }
  </style>
</head>
<body>

  <!-- ========================================================================= -->
  <!-- PAGE 1 : HEADER + QUESTION 1 (13 MCQs)                                    -->
  <!-- ========================================================================= -->
  <div class="page-container">
    <div class="page-content">
      
      <!-- Official Exam Header -->
      <table class="exam-header-table" style="width: 100%; border-collapse: collapse; border: 1.5px solid #000000; font-family: 'Calibri', sans-serif; font-size: 11px; font-weight: bold; text-align: center; margin-bottom: 6px;">
        <tbody>
          <tr>
            <td style="width: 28%; border: 1.5px solid #000000; padding: 4px 8px; vertical-align: middle; text-align: right; line-height: 1.35;" rowspan="3">
              <div>${r1}</div>
              <div>${r2}</div>
              <div>${r3}</div>
              <div>${r4}</div>
            </td>
            <td style="width: 44%; border: 1.5px solid #000000; padding: 4px 8px; vertical-align: middle; text-align: center;" rowspan="3">
              <img src="/loog.png" alt="Vision 2030" style="display: block; margin: 0 auto 3px auto; max-width: 100px; height: auto;" />
              <div style="text-decoration: underline; font-size: 12px; font-weight: bold;">
                ${m1}
              </div>
              ${isAnswerKey ? `
                <div style="display: inline-block; margin-top: 3px; padding: 1px 12px; border: 1.5px solid #16a34a; background: #dcfce7; color: #15803d; font-size: 11px; font-weight: bold; border-radius: 4px;">
                  [ نموذج الإجابة ]
                </div>
              ` : ''}
            </td>
            <td style="width: 28%; border: 1.5px solid #000000; padding: 3px 8px; text-align: right; vertical-align: middle;">${l1}</td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 3px 8px; text-align: right; vertical-align: middle;">${l2}</td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 3px 8px; text-align: right; vertical-align: middle;">${l3}</td>
          </tr>
        </tbody>
      </table>

      <!-- Question 1: MCQs (13 items) -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : اختر الإجابة الصحيحة فيما يأتي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">١٣</span>
        </div>
      </div>

      ${mcqQuestions.map((q) => {
        const letters = ["أ", "ب", "جـ", "د"];
        return `
          <div class="mcq-box">
            <div class="mcq-title-row">
              <span>${toArabicDigits(q.id)} : ${q.questionText}</span>
              ${q.hasFigure ? `<span style="font-size: 10px; color: #0284c7;">(انظر الشكل)</span>` : ""}
            </div>
            ${q.hasFigure ? `
              <div style="background: #ffffff; padding: 2px; text-align: center; border-bottom: 1px solid #cbd5e1;">
                <svg width="140" height="42" viewBox="0 0 170 55" style="display: block; margin: 0 auto;">
                  <rect x="25" y="8" width="90" height="35" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5" rx="3" />
                  <text x="70" y="50" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="bold">١٥ سم</text>
                  <text x="130" y="28" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="bold">٤ سم</text>
                </svg>
              </div>
            ` : ""}
            <div class="mcq-options-grid">
              ${q.options.map((opt, optIdx) => {
                const isCorrect = isAnswerKey && optIdx === q.correctAnswerIndex;
                let optContent = opt;
                if (opt.includes("ن/٨")) {
                  optContent = opt.replace("ن/٨", '<span class="math-frac"><span class="math-frac-num">ن</span><span class="math-frac-den">٨</span></span>');
                } else if (opt.includes("(ن - ١١) ÷ ٨")) {
                  optContent = opt.replace("(ن - ١١) ÷ ٨", '<span class="math-frac"><span class="math-frac-num">ن - ١١</span><span class="math-frac-den">٨</span></span>');
                }

                return `
                  <div class="mcq-option-cell ${isCorrect ? "correct-bg" : ""}">
                    <span class="badge-circle ${isCorrect ? "correct" : ""}">${letters[optIdx]}</span>
                    <span>${optContent}</span>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }).join("")}

    </div>

    <!-- Page 1 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة الرياضيات - الصف الأول المتوسط - الفصل الثالث: المعادلات الخطية والدوال</span>
      <span>الصفحة ( ١ ) من ( ٢ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2 : QUESTION 2 (APPLIED PROBLEMS: A, B, C, D)                        -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- Question 2: Problem Solving -->
      <div class="section-header" style="margin-top: 0;">
        <h3 class="section-title">السؤال الثاني : أجب عن الأسئلة التالية :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٧</span>
        </div>
      </div>

      <!-- Problem (A): Solve Equation -->
      <div class="app-box">
        <div style="font-weight: bold; font-size: 11.5px; margin-bottom: 2px;">
          أ - حل المعادلة التالية موضحاً خطوات الحل : أ + ٣,٥ = ١٤,٩
        </div>
        ${isAnswerKey ? `
          <div style="background: #f0fdf4; border: 1px solid #86efac; border-radius: 4px; padding: 4px 8px; font-size: 11px; color: #15803d; line-height: 1.4;">
            <div>• بطرح ٣,٥ من كلا طرفي المعادلة: أ = ١٤,٩ - ٣,٥</div>
            <div>• الإجابة المعتمدة: <b>أ = ١١,٤</b></div>
          </div>
        ` : `
          <div style="border-bottom: 1px dotted #94a3b8; height: 18px;"></div>
          <div style="border-bottom: 1px dotted #94a3b8; height: 18px;"></div>
        `}
      </div>

      <!-- Problem (B): Algebraic Expression -->
      <div class="app-box">
        <div style="font-weight: bold; font-size: 11.5px; margin-bottom: 2px;">
          ب - اكتب العبارة التالية بعبارة جبرية : (حقق الأول ٣ أهداف زيادة على ما حققه الثاني)
        </div>
        ${isAnswerKey ? `
          <div style="background: #f0fdf4; border: 1px solid #86efac; border-radius: 4px; padding: 4px 8px; font-size: 11px; color: #15803d; line-height: 1.4;">
            <div>• نفرض ما حققه الثاني يمثله المتغير (س)، فتكون الزيادة بمقدار ٣ أهداف:</div>
            <div>• العبارة الجبرية المعتمدة: <b>س + ٣</b></div>
          </div>
        ` : `
          <div style="border-bottom: 1px dotted #94a3b8; height: 18px;"></div>
          <div style="border-bottom: 1px dotted #94a3b8; height: 18px;"></div>
        `}
      </div>

      <!-- Problem (C): Rectangle Area & Perimeter -->
      <div class="app-box">
        <div style="font-weight: bold; font-size: 11.5px; margin-bottom: 4px;">
          جـ - أوجد مساحة المستطيل في الشكل أدناه ثم أوجد محيطه :
        </div>
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px;">
          <div style="flex: 1;">
            ${isAnswerKey ? `
              <div style="background: #f0fdf4; border: 1px solid #86efac; border-radius: 4px; padding: 4px 8px; font-size: 11px; color: #15803d; line-height: 1.45;">
                <div><b>١) مساحة المستطيل:</b> م = الطول × العرض = ١٣,٢ × ٤,١ = <b>٥٤,١٢ سم²</b></div>
                <div><b>٢) محيط المستطيل:</b> مح = ٢ × (الطول + العرض) = ٢ × (١٣,٢ + ٤,١) = ٢ × ١٧,٣ = <b>٣٤,٦ سم</b></div>
              </div>
            ` : `
              <div style="font-size: 11px;">مساحة المستطيل = .........................................................................................................</div>
              <div style="border-bottom: 1px dotted #94a3b8; height: 16px;"></div>
              <div style="font-size: 11px; margin-top: 4px;">محيط المستطيل = .........................................................................................................</div>
              <div style="border-bottom: 1px dotted #94a3b8; height: 16px;"></div>
            `}
          </div>
          <div style="width: 140px; text-align: center; border: 1px solid #cbd5e1; border-radius: 4px; padding: 4px; background: #f8fafc;">
            <svg width="125" height="55" viewBox="0 0 160 65" style="display: block; margin: 0 auto;">
              <rect x="10" y="8" width="105" height="38" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5" rx="3" />
              <text x="62" y="58" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="bold">١٣,٢ سم</text>
              <text x="135" y="32" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="bold">٤,١ سم</text>
            </svg>
          </div>
        </div>
      </div>

      <!-- Problem (D): Table and Coordinate Plane -->
      <div class="app-box">
        <div style="font-weight: bold; font-size: 11.5px; margin-bottom: 4px;">
          د - أكمل جدول الدالة ثم مثّل المعادلة بيانياً على المستوى الإحداثي : ص = ٢س - ٣
        </div>
        <div style="display: flex; gap: 14px; align-items: center;">
          <!-- Table -->
          <div style="flex: 1.2;">
            <table class="custom-table">
              <thead>
                <tr style="background: #e2e8f0; font-weight: bold;">
                  <th style="width: 32px;">س</th>
                  <th>ص = ٢س - ٣</th>
                  <th style="width: 45px;">ص</th>
                  <th style="width: 75px;">( س ، ص )</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><b>١</b></td>
                  <td>${isAnswerKey ? '<span style="color: #15803d; font-weight: bold;">ص = ٢(١) - ٣ = -١</span>' : ""}</td>
                  <td>${isAnswerKey ? '<span style="color: #15803d; font-weight: bold;">-١</span>' : ""}</td>
                  <td>${isAnswerKey ? '<span style="color: #15803d; font-weight: bold;">( ١ ، -١ )</span>' : ""}</td>
                </tr>
                <tr>
                  <td><b>٢</b></td>
                  <td>${isAnswerKey ? '<span style="color: #15803d; font-weight: bold;">ص = ٢(٢) - ٣ = ١</span>' : ""}</td>
                  <td>${isAnswerKey ? '<span style="color: #15803d; font-weight: bold;">١</span>' : ""}</td>
                  <td>${isAnswerKey ? '<span style="color: #15803d; font-weight: bold;">( ٢ ، ١ )</span>' : ""}</td>
                </tr>
                <tr>
                  <td><b>٣</b></td>
                  <td>${isAnswerKey ? '<span style="color: #15803d; font-weight: bold;">ص = ٢(٣) - ٣ = ٣</span>' : ""}</td>
                  <td>${isAnswerKey ? '<span style="color: #15803d; font-weight: bold;">٣</span>' : ""}</td>
                  <td>${isAnswerKey ? '<span style="color: #15803d; font-weight: bold;">( ٣ ، ٣ )</span>' : ""}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Coordinate Plane -->
          <div style="flex: 0.95; text-align: center; border: 1px solid #cbd5e1; border-radius: 4px; padding: 4px; background: #ffffff;">
            <svg width="185" height="185" viewBox="0 0 360 360" style="display: block; margin: 0 auto; background-color: #ffffff;">
              <defs>
                <marker id="pdf-axis-x" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0f172a" />
                </marker>
                <marker id="pdf-axis-y" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0f172a" />
                </marker>
                <marker id="pdf-line-start" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 8 1.5 L 0 5 L 8 8.5 z" fill="#ea580c" />
                </marker>
                <marker id="pdf-line-end" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#ea580c" />
                </marker>
              </defs>

              <!-- Millimeter Grid Background -->
              <rect x="30" y="30" width="300" height="300" fill="#fcfdfe" stroke="#93c5fd" stroke-width="1.5" />

              <!-- Minor Millimeter Lines (every 5px) -->
              ${Array.from({ length: 61 }).map((_, i) => {
                const pos = 30 + i * 5;
                if ((pos - 180) % 25 === 0) return "";
                return `<line x1="${pos}" y1="30" x2="${pos}" y2="330" stroke="#e0f2fe" stroke-width="0.6" /><line x1="30" y1="${pos}" x2="330" y2="${pos}" stroke="#e0f2fe" stroke-width="0.6" />`;
              }).join("")}

              <!-- Major Centimeter Lines (every 25px) -->
              ${Array.from({ length: 13 }).map((_, i) => {
                const pos = 30 + i * 25;
                return `<line x1="${pos}" y1="30" x2="${pos}" y2="330" stroke="#93c5fd" stroke-width="1.2" /><line x1="30" y1="${pos}" x2="330" y2="${pos}" stroke="#93c5fd" stroke-width="1.2" />`;
              }).join("")}

              <!-- Main Axes (Prominent Centimeter Grid Lines) -->
              <line x1="20" y1="180" x2="340" y2="180" stroke="#0f172a" stroke-width="2.5" marker-end="url(#pdf-axis-x)" marker-start="url(#pdf-axis-x)" />
              <line x1="180" y1="340" x2="180" y2="20" stroke="#0f172a" stroke-width="2.5" marker-end="url(#pdf-axis-y)" marker-start="url(#pdf-axis-y)" />

              <!-- Centimeter Numbers along X-Axis -->
              ${[
                { val: "-٥", pos: 55 }, { val: "-٤", pos: 80 }, { val: "-٣", pos: 105 }, { val: "-٢", pos: 130 }, { val: "-١", pos: 155 },
                { val: "١", pos: 205 }, { val: "٢", pos: 230 }, { val: "٣", pos: 255 }, { val: "٤", pos: 280 }, { val: "٥", pos: 305 }
              ].map(n => `<line x1="${n.pos}" y1="177" x2="${n.pos}" y2="183" stroke="#0f172a" stroke-width="1.5" /><text x="${n.pos}" y="194" font-family="'Calibri', sans-serif" font-size="10" font-weight="bold" fill="#334155" text-anchor="middle">${n.val}</text>`).join("")}

              <!-- Centimeter Numbers along Y-Axis -->
              ${[
                { val: "٥", pos: 55 }, { val: "٤", pos: 80 }, { val: "٣", pos: 105 }, { val: "٢", pos: 130 }, { val: "١", pos: 155 },
                { val: "-١", pos: 205 }, { val: "-٢", pos: 230 }, { val: "-٣", pos: 255 }, { val: "-٤", pos: 280 }, { val: "-٥", pos: 305 }
              ].map(n => `<line x1="177" y1="${n.pos}" x2="183" y2="${n.pos}" stroke="#0f172a" stroke-width="1.5" /><text x="173" y="${n.pos + 3.5}" font-family="'Calibri', sans-serif" font-size="10" font-weight="bold" fill="#334155" text-anchor="end">${n.val}</text>`).join("")}

              <!-- Origin Label (0) -->
              <text x="173" y="193" font-family="'Calibri', sans-serif" font-size="10" font-weight="bold" fill="#334155" text-anchor="end">٠</text>

              <!-- Highly Clear 'س' and 'ص' Badges -->
              <circle cx="348" cy="180" r="9.5" fill="#f8fafc" stroke="#0284c7" stroke-width="1.5" />
              <text x="348" y="184.5" font-family="'Calibri', sans-serif" font-size="13" font-weight="bold" fill="#0284c7" text-anchor="middle">س</text>

              <circle cx="180" cy="12" r="9.5" fill="#f8fafc" stroke="#0284c7" stroke-width="1.5" />
              <text x="180" y="16.5" font-family="'Calibri', sans-serif" font-size="13" font-weight="bold" fill="#0284c7" text-anchor="middle">ص</text>

              <circle cx="180" cy="180" r="2.5" fill="#0f172a" />

              ${isAnswerKey ? `
                <line x1="160" y1="295" x2="287.5" y2="40" stroke="#ea580c" stroke-width="3" marker-start="url(#pdf-line-start)" marker-end="url(#pdf-line-end)" />
                <circle cx="205" cy="205" r="5.5" fill="#16a34a" stroke="#ffffff" stroke-width="2" />
                <rect x="212" y="204" width="46" height="16" rx="3" fill="#ffffff" fill-opacity="0.9" />
                <text x="214" y="216" font-family="'Calibri', sans-serif" font-size="10.5" font-weight="bold" fill="#15803d">(١ ، -١)</text>

                <circle cx="230" cy="155" r="5.5" fill="#16a34a" stroke="#ffffff" stroke-width="2" />
                <rect x="237" y="144" width="42" height="16" rx="3" fill="#ffffff" fill-opacity="0.9" />
                <text x="239" y="156" font-family="'Calibri', sans-serif" font-size="10.5" font-weight="bold" fill="#15803d">(٢ ، ١)</text>

                <circle cx="255" cy="105" r="5.5" fill="#16a34a" stroke="#ffffff" stroke-width="2" />
                <rect x="262" y="94" width="42" height="16" rx="3" fill="#ffffff" fill-opacity="0.9" />
                <text x="264" y="106" font-family="'Calibri', sans-serif" font-size="10.5" font-weight="bold" fill="#15803d">(٣ ، ٣)</text>
              ` : ""}
            </svg>
          </div>
        </div>
      </div>

    </div>

    <!-- Exam Ending Footer Note (AGENTS.md Rule 11) -->
    <div style="margin-top: 6px; padding-top: 4px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 11.5px; font-weight: bold; color: #64748b;">
      ${isAnswerKey ? "تم بحمد الله • نموذج الإجابة" : "انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح"}
    </div>
  </div>

</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}

/* =========================================================================
   4. MAIN COMPONENT (METHOD 1 - INTERACTIVE TEST)
   ========================================================================= */

export function MathG7Ch3Page() {
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [revealedItems, setRevealedItems] = useState<Record<string, boolean>>({});
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});

  const toggleItem = (key: string) => {
    setRevealedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const toggleAllAnswers = () => {
    setShowAllAnswers((prev) => !prev);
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
        onClick={() => generateMathG7Ch3PDF(true)}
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
        onClick={() => generateMathG7Ch3PDF(false)}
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
          boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
          padding: "28px 32px",
        }}
      >
        {/* Official Exam Header */}
        <ExamHeader
          pageId="math-g7-ch3"
          subject="الرياضيات"
          grade="الأول المتوسط"
          time="......"
          defaultTitle="اختبار مادة الرياضيات: الفترة الأولى العام الدراسي 1448 هـ"
          middleTitle="اختبار مادة الرياضيات: الفترة الأولى العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الأولى"
        />

        {/* =================================================================
            السؤال الأول : اختر الإجابة الصحيحة فيما يأتي (١٣ فقرة)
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
              <div style={{ padding: "4px 16px" }}>١٣</div>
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
                      {toArabicDigits(q.id)} : {q.questionText}
                    </span>
                  </div>

                  {/* Figure if present */}
                  {q.hasFigure && (
                    <div
                      style={{
                        padding: "10px",
                        backgroundColor: "#ffffff",
                        borderBottom: "1px solid #e2e8f0",
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      <Q1Item5SVG />
                    </div>
                  )}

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
            السؤال الثاني : أجب عن الأسئلة التالية (٧ درجات)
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
              السؤال الثاني : أجب عن الأسئلة التالية :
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
              <div style={{ padding: "4px 16px" }}>٧</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* Problem (A) */}
            <div
              onClick={() => toggleItem("prob_a")}
              style={{
                border: "1.5px solid #000000",
                borderRadius: "6px",
                padding: "16px 20px",
                backgroundColor: "#ffffff",
                cursor: "pointer",
              }}
            >
              <div style={{ fontWeight: "bold", fontSize: "15.5px", color: "#0f172a", marginBottom: "8px" }}>
                {problemQuestions[0].title}
              </div>

              {(showAllAnswers || revealedItems["prob_a"]) ? (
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
                    {problemQuestions[0].steps?.map((st, i) => (
                      <li key={i}>{st}</li>
                    ))}
                  </ul>
                  <div style={{ marginTop: "6px", fontWeight: "bold" }}>
                    الإجابة المعتمدة:{" "}
                    <span style={{ color: "#15803d" }}>{problemQuestions[0].finalAnswer}</span>
                  </div>
                  <div style={{ marginTop: "6px", fontSize: "14px", color: "#166534" }}>
                    💡 <b>التوضيح:</b> {problemQuestions[0].explanation}
                  </div>
                </div>
              ) : (
                <div style={{ padding: "8px 0" }}>
                  <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "22px" }} />
                  <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "22px" }} />
                </div>
              )}
            </div>

            {/* Problem (B) */}
            <div
              onClick={() => toggleItem("prob_b")}
              style={{
                border: "1.5px solid #000000",
                borderRadius: "6px",
                padding: "16px 20px",
                backgroundColor: "#ffffff",
                cursor: "pointer",
              }}
            >
              <div style={{ fontWeight: "bold", fontSize: "15.5px", color: "#0f172a", marginBottom: "8px" }}>
                {problemQuestions[1].title}
              </div>

              {(showAllAnswers || revealedItems["prob_b"]) ? (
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
                    {problemQuestions[1].steps?.map((st, i) => (
                      <li key={i}>{st}</li>
                    ))}
                  </ul>
                  <div style={{ marginTop: "6px", fontWeight: "bold" }}>
                    العبارة الجبرية المعتمدة:{" "}
                    <span style={{ color: "#15803d" }}>{problemQuestions[1].finalAnswer}</span>
                  </div>
                  <div style={{ marginTop: "6px", fontSize: "14px", color: "#166534" }}>
                    💡 <b>التوضيح:</b> {problemQuestions[1].explanation}
                  </div>
                </div>
              ) : (
                <div style={{ padding: "8px 0" }}>
                  <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "22px" }} />
                  <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "22px" }} />
                </div>
              )}
            </div>

            {/* Problem (C): Rectangle Area & Perimeter */}
            <div
              onClick={() => toggleItem("prob_c")}
              style={{
                border: "1.5px solid #000000",
                borderRadius: "6px",
                padding: "16px 20px",
                backgroundColor: "#ffffff",
                cursor: "pointer",
              }}
            >
              <div style={{ fontWeight: "bold", fontSize: "15.5px", color: "#0f172a", marginBottom: "8px" }}>
                {problemQuestions[2].title}
              </div>

              {/* Diagram */}
              <div style={{ marginBottom: "12px" }}>
                <Q2PartCSVG />
              </div>

              {(showAllAnswers || revealedItems["prob_c"]) ? (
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
                    {problemQuestions[2].steps?.map((st, i) => (
                      <li key={i}>{st}</li>
                    ))}
                  </ul>
                  <div style={{ marginTop: "6px", fontWeight: "bold" }}>
                    النتيجة النهائية:{" "}
                    <span style={{ color: "#15803d" }}>{problemQuestions[2].finalAnswer}</span>
                  </div>
                  <div style={{ marginTop: "6px", fontSize: "14px", color: "#166534" }}>
                    💡 <b>التوضيح:</b> {problemQuestions[2].explanation}
                  </div>
                </div>
              ) : (
                <div style={{ padding: "8px 0" }}>
                  <div style={{ fontSize: "14.5px", color: "#64748b", marginBottom: "4px" }}>مساحة المستطيل = .........................................................................</div>
                  <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "20px", marginBottom: "8px" }} />
                  <div style={{ fontSize: "14.5px", color: "#64748b", marginBottom: "4px" }}>محيط المستطيل = .........................................................................</div>
                  <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "20px" }} />
                </div>
              )}
            </div>

            {/* Problem (D): Linear Function Table & Graph */}
            <div
              onClick={() => toggleItem("prob_d")}
              style={{
                border: "1.5px solid #000000",
                borderRadius: "6px",
                padding: "16px 20px",
                backgroundColor: "#ffffff",
                cursor: "pointer",
              }}
            >
              <div style={{ fontWeight: "bold", fontSize: "15.5px", color: "#0f172a", marginBottom: "12px" }}>
                {problemQuestions[3].title}
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.2fr 1fr",
                  gap: "20px",
                  alignItems: "center",
                }}
              >
                {/* Function Table */}
                <div style={{ overflowX: "auto" }}>
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      textAlign: "center",
                      border: "1.5px solid #000000",
                    }}
                  >
                    <thead>
                      <tr style={{ backgroundColor: "#84cc16", color: "#ffffff", fontWeight: "bold" }}>
                        <th style={{ border: "1px solid #000", padding: "8px", width: "40px" }}>س</th>
                        <th style={{ border: "1px solid #000", padding: "8px" }}>ص = ٢س - ٣</th>
                        <th style={{ border: "1px solid #000", padding: "8px", width: "60px" }}>ص</th>
                        <th style={{ border: "1px solid #000", padding: "8px", width: "95px" }}>( س ، ص )</th>
                      </tr>
                    </thead>
                    <tbody>
                      {problemQuestions[3].tableData.map((row, idx) => {
                        const isRevealed = showAllAnswers || revealedItems["prob_d"];
                        return (
                          <tr key={idx} style={{ backgroundColor: idx % 2 === 0 ? "#f8fafc" : "#ffffff" }}>
                            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }}>
                              {row.x}
                            </td>
                            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }}>
                              {isRevealed ? (
                                <span style={{ color: "#15803d" }}>{row.calc}</span>
                              ) : (
                                <span style={{ color: "#cbd5e1" }}>...........</span>
                              )}
                            </td>
                            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }}>
                              {isRevealed ? (
                                <span style={{ color: "#15803d" }}>{row.y}</span>
                              ) : (
                                <span style={{ color: "#cbd5e1" }}>.....</span>
                              )}
                            </td>
                            <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }}>
                              {isRevealed ? (
                                <span style={{ color: "#15803d" }}>{row.point}</span>
                              ) : (
                                <span style={{ color: "#cbd5e1" }}>.......</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Coordinate Plane Grid */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1.5px solid #cbd5e1",
                    borderRadius: "6px",
                    padding: "8px",
                    backgroundColor: "#f8fafc",
                  }}
                >
                  <CoordinatePlaneSVG
                    showPlot={showAllAnswers || revealedItems["prob_d"]}
                    width={270}
                    height={270}
                  />
                  {(showAllAnswers || revealedItems["prob_d"]) && (
                    <div style={{ marginTop: "6px", fontSize: "13px", color: "#ea580c", fontWeight: "bold" }}>
                      التمثيل البياني للمستقيم: ص = ٢س - ٣
                    </div>
                  )}
                </div>
              </div>

              {(showAllAnswers || revealedItems["prob_d"]) && (
                <div
                  style={{
                    marginTop: "12px",
                    backgroundColor: "#f0fdf4",
                    border: "1.5px solid #86efac",
                    borderRadius: "6px",
                    padding: "10px 14px",
                    fontSize: "14px",
                    color: "#166534",
                  }}
                >
                  💡 <b>الشرح والتوضيح:</b> {problemQuestions[3].explanation}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Note (AGENTS.md Rule 11) */}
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

