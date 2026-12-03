import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g6-m1")({
  head: () => ({
    meta: [
      { title: "اختبار رياضيات سادس ابتدائي الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة الرياضيات للصف السادس الابتدائي - الفترة الأولى - الفصل الدراسي الأول للعام الدراسي 1448 هـ" },
    ],
  }),
  component: MathG6M1Page,
});

/* =========================================================================
   1. MATHEMATICAL COMPONENTS & PRECISION SVG DRAWINGS
   ========================================================================= */

// Component for horizontal fractions in Math (AGENTS.md standard)
const MathFraction = ({ num, den }: { num: React.ReactNode; den: React.ReactNode }) => (
  <span style={{ display: "inline-flex", flexDirection: "column", verticalAlign: "middle", textAlign: "center", padding: "0 4px", fontSize: "0.95em", lineHeight: "1.1" }}>
    <span style={{ borderBottom: "1.5px solid currentColor", paddingBottom: "1px", display: "block" }}>{num}</span>
    <span style={{ paddingTop: "1px", display: "block" }}>{den}</span>
  </span>
);

// Component for Powers: Base sits on the text baseline, Exponent elevated to the LEFT
const MathPower = ({ base, exp }: { base: React.ReactNode; exp: React.ReactNode }) => (
  <span
    className="math-power"
    style={{
      display: "inline-block",
      direction: "ltr",
      margin: "0 1.5px",
      verticalAlign: "baseline",
    }}
  >
    <span
      className="exp"
      style={{
        display: "inline-block",
        fontSize: "0.72em",
        fontWeight: "bold",
        verticalAlign: "0.55em",
        marginRight: "1.5px",
        lineHeight: 1,
      }}
    >
      {exp}
    </span>
    <span
      className="base"
      style={{
        display: "inline-block",
        fontSize: "1em",
        lineHeight: 1,
        verticalAlign: "baseline",
      }}
    >
      {base}
    </span>
  </span>
);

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

// Precision Line Plot SVG for Item 11: كتل مجموعة من الأطفال
const DotPlotWeightsSVG = ({ width = 340, height = 95 }: { width?: number; height?: number }) => {
  // Line values from 15 to 25
  const values = [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25];
  const counts: Record<number, number> = {
    15: 0,
    16: 2,
    17: 0,
    18: 0,
    19: 1,
    20: 4,
    21: 2,
    22: 3,
    23: 0,
    24: 2,
    25: 0,
  };
  const arabicDigits: Record<number, string> = {
    15: "١٥",
    16: "١٦",
    17: "١٧",
    18: "١٨",
    19: "١٩",
    20: "٢٠",
    21: "٢١",
    22: "٢٢",
    23: "٢٣",
    24: "٢٤",
    25: "٢٥",
  };

  const padLeft = 20;
  const padRight = 20;
  const lineY = 62;
  const step = (width - padLeft - padRight) / (values.length - 1);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ display: "block", margin: "0 auto", background: "#ffffff", borderRadius: "4px" }}
    >
      <defs>
        <marker id="dot-arr-r" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1e293b" />
        </marker>
        <marker id="dot-arr-l" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 8 1.5 L 0 5 L 8 8.5 z" fill="#1e293b" />
        </marker>
      </defs>

      {/* Title */}
      <text
        x={width / 2}
        y="14"
        textAnchor="middle"
        fontSize="12.5"
        fontWeight="bold"
        fontFamily="'Calibri', sans-serif"
        fill="#0f172a"
      >
        كتلُ مجموعةٍ منَ الأطفالِ (بالكيلوجراماتِ)
      </text>

      {/* Main Number Axis */}
      <line
        x1={padLeft - 10}
        y1={lineY}
        x2={width - padRight + 10}
        y2={lineY}
        stroke="#1e293b"
        strokeWidth="1.8"
        markerStart="url(#dot-arr-l)"
        markerEnd="url(#dot-arr-r)"
      />

      {/* Ticks, Numbers, and Crosses */}
      {values.map((val, idx) => {
        const x = padLeft + idx * step;
        const count = counts[val] || 0;

        return (
          <g key={val}>
            {/* Tick */}
            <line x1={x} y1={lineY - 4} x2={x} y2={lineY + 4} stroke="#1e293b" strokeWidth="1.5" />
            {/* Number Label */}
            <text
              x={x}
              y={lineY + 16}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="bold"
              fontFamily="'Calibri', sans-serif"
              fill="#1e293b"
            >
              {arabicDigits[val]}
            </text>
            {/* Crosses (×) stacked */}
            {Array.from({ length: count }).map((_, cIdx) => {
              const cy = lineY - 9 - cIdx * 11;
              return (
                <text
                  key={cIdx}
                  x={x}
                  y={cy}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="13"
                  fontWeight="bold"
                  fontFamily="'Calibri', sans-serif"
                  fill="#0284c7"
                >
                  ×
                </text>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
};

// Precision Bar Chart SVG for Question 2: أعضاء الإذاعة المدرسية
const BarChartRadioClubSVG = ({ width = 290, height = 240 }: { width?: number; height?: number }) => {
  const data = [
    { year: "١٤٣٤", val: 21 },
    { year: "١٤٣٥", val: 19 },
    { year: "١٤٣٦", val: 40 },
    { year: "١٤٣٧", val: 26 },
    { year: "١٤٣٨", val: 14 },
  ];

  const chartTop = 45;
  const chartBottom = 195;
  const chartHeight = chartBottom - chartTop; // 150px
  const maxVal = 50;
  const padRight = 45; // where y-axis is in RTL or left side
  const chartWidth = width - padRight - 25; // 220px
  const barWidth = 24;

  const getY = (val: number) => chartBottom - (val / maxVal) * chartHeight;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ display: "block", margin: "0 auto", background: "#f1f5f9", border: "1.5px solid #000000", borderRadius: "6px" }}
    >
      <defs>
        <linearGradient id="redBarGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
      </defs>

      {/* Top Banner */}
      <rect x="0" y="0" width={width} height="30" fill="#1e3a8a" />
      <rect x="0" y="27" width={width} height="3" fill="#dc2626" />
      <text
        x={width / 2}
        y="19"
        textAnchor="middle"
        fontSize="13"
        fontWeight="bold"
        fontFamily="'Calibri', sans-serif"
        fill="#ffffff"
      >
        أعضاءُ الإذاعةِ المدرسيةِ
      </text>

      {/* Vertical Axis Title */}
      <text
        x="14"
        y="120"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="bold"
        fontFamily="'Calibri', sans-serif"
        fill="#1e293b"
        transform="rotate(-90 14 120)"
      >
        عددُ الأعضاءِ
      </text>

      {/* Grid Lines and Y-Axis numbers (0 to 50) */}
      {[0, 10, 20, 30, 40, 50].map((v) => {
        const y = getY(v);
        const arabicNum: Record<number, string> = { 0: "٠", 10: "١٠", 20: "٢٠", 30: "٣٠", 40: "٤٠", 50: "٥٠" };
        return (
          <g key={v}>
            <line x1={padRight} y1={y} x2={padRight + chartWidth} y2={y} stroke={v === 0 ? "#000000" : "#cbd5e1"} strokeWidth={v === 0 ? "1.5" : "1"} />
            <text
              x={padRight - 6}
              y={y + 4}
              textAnchor="end"
              fontSize="11"
              fontWeight="bold"
              fontFamily="'Calibri', sans-serif"
              fill="#334155"
            >
              {arabicNum[v]}
            </text>
          </g>
        );
      })}

      {/* Y-Axis Line */}
      <line x1={padRight} y1={chartTop - 5} x2={padRight} y2={chartBottom} stroke="#000000" strokeWidth="1.5" />
      {/* Right Border Line */}
      <line x1={padRight + chartWidth} y1={chartTop - 5} x2={padRight + chartWidth} y2={chartBottom} stroke="#000000" strokeWidth="1" />

      {/* Bars and Value Badges */}
      {data.map((item, i) => {
        const barX = padRight + 12 + i * 42;
        const barH = (item.val / maxVal) * chartHeight;
        const barY = chartBottom - barH;
        const arabicVal: Record<number, string> = { 21: "٢١", 19: "١٩", 40: "٤٠", 26: "٢٦", 14: "١٤" };

        return (
          <g key={i}>
            {/* Bar */}
            <rect
              x={barX}
              y={barY}
              width={barWidth}
              height={barH}
              fill="url(#redBarGrad)"
              stroke="#b91c1c"
              strokeWidth="1"
            />
            {/* Value Callout Box on Top */}
            <rect
              x={barX - 1}
              y={barY - 18}
              width={barWidth + 2}
              height="15"
              fill="#ffffff"
              stroke="#000000"
              strokeWidth="1"
              rx="2"
            />
            <text
              x={barX + barWidth / 2}
              y={barY - 7}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="bold"
              fontFamily="'Calibri', sans-serif"
              fill="#000000"
            >
              {arabicVal[item.val]}
            </text>
            {/* Year Label */}
            <text
              x={barX + barWidth / 2}
              y={chartBottom + 16}
              textAnchor="middle"
              fontSize="11"
              fontWeight="bold"
              fontFamily="'Calibri', sans-serif"
              fill="#1e293b"
            >
              {item.year}
            </text>
          </g>
        );
      })}

      {/* Horizontal Axis Title */}
      <text
        x={padRight + chartWidth / 2}
        y={height - 8}
        textAnchor="middle"
        fontSize="12"
        fontWeight="bold"
        fontFamily="'Calibri', sans-serif"
        fill="#0f172a"
      >
        السنةُ
      </text>
    </svg>
  );
};

/* =========================================================================
   2. EXAM DATA (GRADE 6 MATHEMATICS - PERIOD 1)
   ========================================================================= */

interface MCQItem {
  id: number;
  questionText: React.ReactNode;
  options: (string | React.ReactNode)[];
  correctAnswer: string;
  correctIndex: number;
  explanation: React.ReactNode;
}

const mathG6MCQs: MCQItem[] = [
  {
    id: 1,
    questionText: "١/ اكمل النمط: ٣ ، ٣ ، ٦ ، ١٨ ، ٧٢ ، .......",
    options: ["٧٥", "٣٦٠", "٢١٦", "٤٣٢"],
    correctAnswer: "٣٦٠",
    correctIndex: 1,
    explanation: (
      <span>
        النمط يقوم على ضرب كل حد في عدد متزايد بمقدار ١:
        <br />
        ٣ × ١ = ٣ &nbsp;←&nbsp; ٣ × ٢ = ٦ &nbsp;←&nbsp; ٦ × ٣ = ١٨ &nbsp;←&nbsp; ١٨ × ٤ = ٧٢ &nbsp;←&nbsp; ٧٢ × ٥ = <b>٣٦٠</b>.
      </span>
    ),
  },
  {
    id: 2,
    questionText: "٢/ العدد ٥٧ يصنف على أنه عدد .........",
    options: ["أولي", "غير أولي", "زوجي", "غير ذلك"],
    correctAnswer: "غير أولي",
    correctIndex: 1,
    explanation: (
      <span>
        مجموع أرقام العدد ٥٧ هو ٥ + ٧ = ١٢ (يقبل القسمة على ٣)، حيث ٥٧ = ٣ × ١٩.
        <br />
        بما أن له أكثر من قاسمين (١ ، ٣ ، ١٩ ، ٥٧)، فهو عدد <b>غير أولي</b> (مؤلف).
      </span>
    ),
  },
  {
    id: 3,
    questionText: (
      <span>
        ٣/ <MathPower base="٢" exp="٦" /> = .............
      </span>
    ),
    options: [
      "٢ × ٢ × ٢ × ٢ × ٢ × ٢ × ٢",
      "٢ × ٢ × ٢ × ٢ × ٢ × ٢",
      "٦ × ٦",
      "٣٦",
    ],
    correctAnswer: "٢ × ٢ × ٢ × ٢ × ٢ × ٢",
    correctIndex: 1,
    explanation: (
      <span>
        الأس يعني تكرار ضرب الأساس (٢) في نفسه ٦ مرات:
        <br />
        <MathPower base="٢" exp="٦" /> = <b>٢ × ٢ × ٢ × ٢ × ٢ × ٢</b> (الخيار ب يحتوي على ضرب العدد ٢ ست مرات).
      </span>
    ),
  },
  {
    id: 4,
    questionText: (
      <span>
        ٤/ قيمة العبارة : ٢٤ ÷ <MathPower base="٢" exp="٣" /> + ٦ = ..........
      </span>
    ),
    options: ["٩", "٢", "١٠", "٥"],
    correctAnswer: "٩",
    correctIndex: 0,
    explanation: (
      <span>
        وفق ترتيب العمليات الحسابية:
        <br />
        ١) نحسب القوى: <MathPower base="٢" exp="٣" /> = ٢ × ٢ × ٢ = ٨.
        <br />
        ٢) نجري القسمة: ٢٤ ÷ ٨ = ٣.
        <br />
        ٣) نجمع: ٣ + ٦ = <b>٩</b>.
      </span>
    ),
  },
  {
    id: 5,
    questionText: "٥/ إذا كانت أ = ٦ فإن ٢ أ - ٥ = ..........",
    options: ["٧", "٤٧", "٣١", "٣"],
    correctAnswer: "٧",
    correctIndex: 0,
    explanation: (
      <span>
        نعوض عن المتغير أ بالعدد ٦:
        <br />
        ٢(٦) - ٥ = ١٢ - ٥ = <b>٧</b>.
      </span>
    ),
  },
  {
    id: 6,
    questionText: "٦/ قاعدة الدالة بالجدول المقابل : ..........",
    options: ["س + ٤", "س - ٤", "س ÷ ٤", "س × ٤"],
    correctAnswer: "س ÷ ٤",
    correctIndex: 2,
    explanation: (
      <span>
        بملاحظة قيم المدخلات (س) والمخرجات (ص):
        <br />
        ٠ ÷ ٤ = ٠ ، ٤ ÷ ٤ = ١ ، ١٦ ÷ ٤ = ٤.
        <br />
        إذن القاعدة التي تربط المدخلة بالمخرجة هي: <b>س ÷ ٤</b>.
      </span>
    ),
  },
  {
    id: 7,
    questionText: "٧/ عددين أوليين مجموعهما ٣٠ هما :",
    options: ["١٤ ، ١٦", "١١ ، ١٨", "١٣ ، ١٧", "٢٠ ، ١٠"],
    correctAnswer: "١٣ ، ١٧",
    correctIndex: 2,
    explanation: (
      <span>
        العددان ١٣ و ١٧ كلاهما عددان أوليان ومجموعهما: ١٣ + ١٧ = ٣٠.
        <br />
        باقي الخيارات تحتوي أعداداً مؤلفة غير أولية (١٤، ١٦، ١٨، ٢٠، ١٠).
      </span>
    ),
  },
  {
    id: 8,
    questionText: "٨/ حل المعادلة : س + ٦ = ١٨ هو س = .........",
    options: ["٥", "١٠", "١٢", "١١"],
    correctAnswer: "١٢",
    correctIndex: 2,
    explanation: (
      <span>
        بطرح ٦ من الطرفين: س = ١٨ - ٦ = <b>١٢</b>.
        <br />
        التحقق: ١٢ + ٦ = ١٨ (عبارة صحيحة).
      </span>
    ),
  },
  {
    id: 9,
    questionText: "٩/ قيمة العبارة : ٢٥ ÷ ( ١٥ - ١٠ ) × ٢ = .............",
    options: ["١٣", "١٢", "١١", "١٠"],
    correctAnswer: "١٠",
    correctIndex: 3,
    explanation: (
      <span>
        وفق ترتيب العمليات الحسابية:
        <br />
        ١) ما بين القوسين أولاً: ١٥ - ١٠ = ٥.
        <br />
        ٢) تصبح العبارة: ٢٥ ÷ ٥ × ٢.
        <br />
        ٣) نقسم من اليمين: ٢٥ ÷ ٥ = ٥.
        <br />
        ٤) نضرب: ٥ × ٢ = <b>١٠</b>.
      </span>
    ),
  },
  {
    id: 10,
    questionText: "١٠/ ٥٤,٧ + ٦,٧٥٣ = ...........",
    options: ["٧,٣٠٠", "١٢,٢٢٣", "٦١,٤٥٣", "٦١,٦٨٣"],
    correctAnswer: "٦١,٤٥٣",
    correctIndex: 2,
    explanation: (
      <span>
        بمحاذاة الفواصل العشرية وإضافة أصفار لتساوي المنازل:
        <br />
        ٥٤,٧٠٠ + ٠٦,٧٥٣ = <b>٦١,٤٥٣</b>.
      </span>
    ),
  },
  {
    id: 11,
    questionText: "١١/ ما عدد الأطفال الذين كتلهم ٢٢ كجم أو أكثر :",
    options: ["٢٢", "٣", "٧", "٥"],
    correctAnswer: "٥",
    correctIndex: 3,
    explanation: (
      <span>
        من التمثيل بالنقاط، نجمع عدد الإشارات (×) عند القيمة ٢٢ وما فوقها:
        <br />
        عند ٢٢ كجم = ٣ أطفال &nbsp;+&nbsp; عند ٢٤ كجم = طفلان = <b>٥ أطفال</b>.
      </span>
    ),
  },
  {
    id: 12,
    questionText: "١٢/ ٣,٦٩٩ ≈ .......... لأقرب جزء من ١٠٠",
    options: ["٤", "٣,٦", "٣,٦٣", "٣,٧"],
    correctAnswer: "٣,٧",
    correctIndex: 3,
    explanation: (
      <span>
        الرقم في منزلة أجزاء المئة هو ٩، والرقم الذي يليه على اليمين هو ٩ (أكبر من ٥).
        <br />
        نضيف ١ إلى ٦٩ فيصبح ٧٠، فالتقريب هو ٣,٧٠ ويكتب <b>٣,٧</b>.
      </span>
    ),
  },
  {
    id: 13,
    questionText: "١٣/ ٢٥,٥ .......... ٢٥,٥٠",
    options: ["<", ">", "=", "≤"],
    correctAnswer: "=",
    correctIndex: 2,
    explanation: (
      <span>
        إضافة أصفار على يمين الكسر العشري لا يغير قيمته:
        <br />
        ٢٥,٥ = ٢٥,٥٠ ، إذن الإشارة الصحيحة هي ( <b>=</b> ).
      </span>
    ),
  },
  {
    id: 14,
    questionText: "١٤/ ( ٣ × ٠,٠١ ) + ( ٢ × ٠,١ ) + ٤ = ....... :",
    options: ["٤,٢٣", "٤,٣٢", "٣,٢٤", "٠,٤٢٣"],
    correctAnswer: "٤,٢٣",
    correctIndex: 0,
    explanation: (
      <span>
        هذه هي الصيغة التحليلية للكسر العشري:
        <br />
        ٤ في الآحاد (٤) + (٢ × ٠,١ = ٠,٢) + (٣ × ٠,٠١ = ٠,٠٣) = ٤ + ٠,٢ + ٠,٠٣ = <b>٤,٢٣</b>.
      </span>
    ),
  },
];

/* =========================================================================
   3. PDF GENERATION LOGIC (EXACT 2 BALANCED PAGES)
   ========================================================================= */

function generateMathG6M1PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار.");
    return;
  }

  const titleSuffix = isAnswerKey ? "نموذج الإجابة" : "الأسئلة";

  const renderBadgeSVGHTML = (letter: string, highlight: boolean, size = 16) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" style="display: inline-block; vertical-align: middle; flex-shrink: 0; margin-left: 4px;">
      <circle cx="12" cy="12" r="10.5" fill="${highlight ? '#16a34a' : '#ffffff'}" stroke="${highlight ? '#16a34a' : '#000000'}" stroke-width="1.5" />
      <text x="12" y="12.8" text-anchor="middle" dominant-baseline="central" fill="${highlight ? '#ffffff' : '#000000'}" font-size="13" font-weight="bold" font-family="'Calibri', sans-serif">${letter}</text>
    </svg>
  `;

  const renderPowerHTML = (base: string, exp: string) => `
    <span class="math-power"><span class="exp">${exp}</span><span class="base">${base}</span></span>
  `;

  // Mini HTML for Function Table (Item 6)
  const renderTableHTML = () => `
    <table style="border-collapse: collapse; margin: 0 auto; font-size: 11px; text-align: center; border: 1.2px solid #000000; background: #ffffff;">
      <tr style="background: #fef3c7;">
        <th style="border: 1px solid #000; padding: 2px 6px; font-weight: bold; color: #92400e; white-space: nowrap;">المدخلة ( س )</th>
        <th style="border: 1px solid #000; padding: 2px 6px; font-weight: bold; color: #92400e; white-space: nowrap;">المخرجة ( ص )</th>
      </tr>
      <tr><td style="border: 1px solid #000; padding: 2px 6px;">٠</td><td style="border: 1px solid #000; padding: 2px 6px;">٠</td></tr>
      <tr><td style="border: 1px solid #000; padding: 2px 6px;">٤</td><td style="border: 1px solid #000; padding: 2px 6px;">١</td></tr>
      <tr><td style="border: 1px solid #000; padding: 2px 6px;">١٦</td><td style="border: 1px solid #000; padding: 2px 6px;">٤</td></tr>
    </table>
  `;

  // Mini HTML for Line Plot (Item 11)
  const renderLinePlotHTML = () => `
    <svg width="250" height="70" viewBox="0 0 340 95" style="display:block; margin:0 auto; background:#ffffff;">
      <defs>
        <marker id="pdf-dot-arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1e293b" />
        </marker>
      </defs>
      <text x="170" y="14" text-anchor="middle" font-size="12.5" font-weight="bold" font-family="'Calibri', sans-serif" fill="#0f172a">كتلُ مجموعةٍ منَ الأطفالِ (بالكيلوجراماتِ)</text>
      <line x1="12" y1="62" x2="328" y2="62" stroke="#1e293b" stroke-width="1.8" />
      ${[
        { v: "١٥", x: 20, c: 0 },
        { v: "١٦", x: 50, c: 2 },
        { v: "١٧", x: 80, c: 0 },
        { v: "١٨", x: 110, c: 0 },
        { v: "١٩", x: 140, c: 1 },
        { v: "٢٠", x: 170, c: 4 },
        { v: "٢١", x: 200, c: 2 },
        { v: "٢٢", x: 230, c: 3 },
        { v: "٢٣", x: 260, c: 0 },
        { v: "٢٤", x: 290, c: 2 },
        { v: "٢٥", x: 320, c: 0 },
      ]
        .map(
          (pt) => `
        <line x1="${pt.x}" y1="58" x2="${pt.x}" y2="66" stroke="#1e293b" stroke-width="1.5" />
        <text x="${pt.x}" y="78" text-anchor="middle" font-size="11.5" font-weight="bold" font-family="'Calibri', sans-serif">${pt.v}</text>
        ${Array.from({ length: pt.c })
          .map((_, i) => `<text x="${pt.x}" y="${53 - i * 11}" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="bold" font-family="'Calibri', sans-serif" fill="#0284c7">×</text>`)
          .join("")}
      `
        )
        .join("")}
    </svg>
  `;

  // Mini HTML for Bar Chart (Question 2)
  const renderBarChartHTML = () => `
    <svg width="220" height="185" viewBox="0 0 290 240" style="display:block; margin:0 auto; background:#f8fafc; border:1.5px solid #000; border-radius:4px;">
      <defs>
        <linearGradient id="pdf-bar-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ef4444" />
          <stop offset="100%" stop-color="#dc2626" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="290" height="28" fill="#1e3a8a" />
      <rect x="0" y="25" width="290" height="3" fill="#dc2626" />
      <text x="145" y="18" text-anchor="middle" font-size="13" font-weight="bold" font-family="'Calibri', sans-serif" fill="#ffffff">أعضاءُ الإذاعةِ المدرسيةِ</text>
      <text x="12" y="120" text-anchor="middle" font-size="11" font-weight="bold" font-family="'Calibri', sans-serif" fill="#1e293b" transform="rotate(-90 12 120)">عددُ الأعضاءِ</text>
      ${[0, 10, 20, 30, 40, 50]
        .map((v) => {
          const y = 195 - (v / 50) * 150;
          const a = { 0: "٠", 10: "١٠", 20: "٢٠", 30: "٣٠", 40: "٤٠", 50: "٥٠" }[v];
          return `
          <line x1="45" y1="${y}" x2="265" y2="${y}" stroke="${v === 0 ? "#000" : "#cbd5e1"}" stroke-width="${v === 0 ? "1.5" : "1"}" />
          <text x="39" y="${y + 4}" text-anchor="end" font-size="11" font-weight="bold" font-family="'Calibri', sans-serif">${a}</text>
        `;
        })
        .join("")}
      <line x1="45" y1="40" x2="45" y2="195" stroke="#000" stroke-width="1.5" />
      <line x1="265" y1="40" x2="265" y2="195" stroke="#000" stroke-width="1" />
      ${[
        { y: "١٤٣٤", v: 21, x: 57, a: "٢١" },
        { y: "١٤٣٥", v: 19, x: 99, a: "١٩" },
        { y: "١٤٣٦", v: 40, x: 141, a: "٤٠" },
        { y: "١٤٣٧", v: 26, x: 183, a: "٢٦" },
        { y: "١٤٣٨", v: 14, x: 225, a: "١٤" },
      ]
        .map((b) => {
          const h = (b.v / 50) * 150;
          const by = 195 - h;
          return `
          <rect x="${b.x}" y="${by}" width="24" height="${h}" fill="url(#pdf-bar-grad)" stroke="#b91c1c" stroke-width="1" />
          <rect x="${b.x - 1}" y="${by - 17}" width="26" height="14" fill="#ffffff" stroke="#000" stroke-width="1" rx="2" />
          <text x="${b.x + 12}" y="${by - 6}" text-anchor="middle" font-size="10.5" font-weight="bold" font-family="'Calibri', sans-serif">${b.a}</text>
          <text x="${b.x + 12}" y="210" text-anchor="middle" font-size="10.5" font-weight="bold" font-family="'Calibri', sans-serif">${b.y}</text>
        `;
        })
        .join("")}
      <text x="155" y="232" text-anchor="middle" font-size="12" font-weight="bold" font-family="'Calibri', sans-serif">السنةُ</text>
    </svg>
  `;

  const html = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>اختبار رياضيات سادس ابتدائي - الفترة الأولى - ${titleSuffix}</title>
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
      font-size: 13.5px;
      font-weight: bold;
      color: #000000;
      margin: 0;
    }
    .grade-badge {
      display: inline-flex;
      border: 1.2px solid #000000;
      border-radius: 3px;
      overflow: hidden;
      font-size: 11px;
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
      padding: 2.5px 7px;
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
      padding: 2.5px 4px;
      font-size: 11.5px;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      gap: 3px;
      text-align: center;
      direction: rtl;
    }

    /* Math power formatting: Base strictly on baseline, Exponent on LEFT */
    .math-power {
      display: inline-block;
      direction: ltr;
      margin: 0 1px;
      vertical-align: baseline;
    }
    .math-power .exp {
      display: inline-block;
      font-size: 0.72em;
      font-weight: bold;
      vertical-align: 0.55em;
      margin-right: 1.5px;
      line-height: 1;
    }
    .math-power .base {
      display: inline-block;
      font-size: 1em;
      line-height: 1;
      vertical-align: baseline;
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
      border: 1.2px solid #000000;
      border-radius: 4px;
      background: #ffffff;
      margin-top: 4px;
      padding: 6px 8px;
    }
  </style>
</head>
<body>

  <!-- ========================================================================= -->
  <!-- PAGE 1: EXAM HEADER + QUESTION 1 (MCQ ITEMS 1 TO 8)                       -->
  <!-- ========================================================================= -->
  <div class="page-container">
    <div class="page-content">

      <!-- Official Exam Header -->
      <table class="exam-header-table">
        <tr>
          <td style="width: 32%; text-align: right; line-height: 1.35;">
            <div>المملكة العربية السعودية</div>
            <div>وزارة التعليم</div>
            <div>الإدارة العامة للتعليم بمحافظة .............</div>
            <div>مدرسة: .......................................</div>
          </td>
          <td style="width: 36%; text-align: center;">
            <div style="font-weight: bold; font-size: 14.5px;">اختبار مادة الرياضيات</div>
            <div style="font-size: 13px; font-weight: bold; color: #1e293b;">الصف السادس الابتدائي</div>
            <div style="font-size: 11.5px;">الفصل الدراسي الأول - الفترة الأولى ١٤٤٨ هـ</div>
            <div style="display: inline-block; margin-top: 2px; padding: 2px 12px; border: 1.2px solid #000000; font-weight: bold; border-radius: 3px; background: ${isAnswerKey ? "#dcfce7" : "#f8fafc"}; color: ${isAnswerKey ? "#15803d" : "#000000"}; font-size: 11.5px;">
              ${isAnswerKey ? "[ نموذج الإجابة ]" : "الزمن: ساعة ونصف"}
            </div>
          </td>
          <td style="width: 32%; text-align: left; line-height: 1.35;">
            <div>اسم الطالب: ....................................</div>
            <div>رقم الجلوس: ....................................</div>
            <div>الصف: سادس ابتدائي / ......</div>
            <div>الدرجة الكلية: ( ٢٠ ) درجة</div>
          </td>
        </tr>
      </table>

      <div style="border-bottom: 1.5px solid #000000; margin-bottom: 4px;"></div>

      <!-- Question 1 Header -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : اختر الإجابة الصحيحة مما يأتي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">١٤</span>
        </div>
      </div>

      <!-- Page 1 Items: 1 to 8 -->
      ${mathG6MCQs.slice(0, 8).map((q) => {
        let titleHtml = "";
        if (q.id === 1) titleHtml = "١/ اكمل النمط: ٣ ، ٣ ، ٦ ، ١٨ ، ٧٢ ، .......";
        else if (q.id === 2) titleHtml = "٢/ العدد ٥٧ يصنف على أنه عدد .........";
        else if (q.id === 3) titleHtml = "٣/ " + renderPowerHTML("٢", "٦") + " = .............";
        else if (q.id === 4) titleHtml = "٤/ قيمة العبارة : ٢٤ ÷ " + renderPowerHTML("٢", "٣") + " + ٦ = ..........";
        else if (q.id === 5) titleHtml = "٥/ إذا كانت أ = ٦ فإن ٢ أ - ٥ = ..........";
        else if (q.id === 6) titleHtml = "٦/ قاعدة الدالة بالجدول المقابل : ..........";
        else if (q.id === 7) titleHtml = "٧/ عددين أوليين مجموعهما ٣٠ هما :";
        else if (q.id === 8) titleHtml = "٨/ حل المعادلة : س + ٦ = ١٨ هو س = .........";

        if (q.id === 6) {
          // Special layout with side table for Item 6
          return `
          <div class="mcq-box">
            <div style="display: flex; align-items: stretch; direction: rtl;">
              <!-- Right Side: Question text & options -->
              <div style="flex: 1; display: flex; flex-direction: column;">
                <div class="mcq-question-bar">
                  <span>${titleHtml}</span>
                </div>
                <div class="mcq-options-grid" style="grid-template-columns: repeat(4, 1fr); flex: 1; align-items: center;">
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
                        ${renderBadgeSVGHTML(letter, optHighlight, 16)}
                        <span>${opt}</span>
                      </div>
                    `;
                  }).join("")}
                </div>
              </div>
              <!-- Left Side: Mini Function Table -->
              <div style="width: 140px; padding: 2px 4px; display: flex; align-items: center; justify-content: center; border-right: 1px solid #cbd5e1; background: #fffbeb;">
                ${renderTableHTML()}
              </div>
            </div>
          </div>
          `;
        }

        return `
        <div class="mcq-box">
          <div class="mcq-question-bar">
            <span>${titleHtml}</span>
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
                  ${renderBadgeSVGHTML(letter, optHighlight, 16)}
                  <span>${opt}</span>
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
      <span>اختبار مادة الرياضيات - الصف السادس الابتدائي - الفصل الدراسي الأول</span>
      <span>الصفحة ( ١ ) من ( ٢ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: ITEMS 9-14 + QUESTION 2 (BAR CHART) + QUESTION 3 (PROBLEM SOLVING)-->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- Question 1 Continued: Items 9 to 14 -->
      <div style="font-weight: bold; font-size: 12.5px; margin-bottom: 3px; border-bottom: 1px dashed #94a3b8; padding-bottom: 1px;">
        تكملة السؤال الأول :
      </div>

      <!-- Item 9 -->
      <div class="mcq-box">
        <div class="mcq-question-bar">
          <span>٩/ قيمة العبارة : ٢٥ ÷ ( ١٥ - ١٠ ) × ٢ = .............</span>
        </div>
        <div class="mcq-options-grid" style="grid-template-columns: repeat(4, 1fr);">
          ${mathG6MCQs[8].options.map((opt, idx) => {
            const isCorrect = idx === mathG6MCQs[8].correctIndex;
            const optHighlight = isAnswerKey && isCorrect;
            const letter = ["أ", "ب", "جـ", "د"][idx];
            return `
              <div class="mcq-option" style="
                border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                background: ${optHighlight ? "#dcfce7" : "transparent"};
                color: ${optHighlight ? "#15803d" : "#000000"};
                font-weight: ${optHighlight ? "bold" : "normal"};
              ">
                ${renderBadgeSVGHTML(letter, optHighlight, 16)}
                <span>${opt}</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Item 10 -->
      <div class="mcq-box">
        <div class="mcq-question-bar">
          <span>١٠/ ٥٤,٧ + ٦,٧٥٣ = ...........</span>
        </div>
        <div class="mcq-options-grid" style="grid-template-columns: repeat(4, 1fr);">
          ${mathG6MCQs[9].options.map((opt, idx) => {
            const isCorrect = idx === mathG6MCQs[9].correctIndex;
            const optHighlight = isAnswerKey && isCorrect;
            const letter = ["أ", "ب", "جـ", "د"][idx];
            return `
              <div class="mcq-option" style="
                border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                background: ${optHighlight ? "#dcfce7" : "transparent"};
                color: ${optHighlight ? "#15803d" : "#000000"};
                font-weight: ${optHighlight ? "bold" : "normal"};
              ">
                ${renderBadgeSVGHTML(letter, optHighlight, 16)}
                <span>${opt}</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Item 11 with Side Line Plot Graphic -->
      <div class="mcq-box">
        <div style="display: flex; align-items: stretch; direction: rtl;">
          <!-- Right side: Text & options -->
          <div style="flex: 1; display: flex; flex-direction: column;">
            <div class="mcq-question-bar">
              <span>١١/ ما عدد الأطفال الذين كتلهم ٢٢ كجم أو أكثر :</span>
            </div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(4, 1fr); flex: 1; align-items: center;">
              ${mathG6MCQs[10].options.map((opt, idx) => {
                const isCorrect = idx === mathG6MCQs[10].correctIndex;
                const optHighlight = isAnswerKey && isCorrect;
                const letter = ["أ", "ب", "جـ", "د"][idx];
                return `
                  <div class="mcq-option" style="
                    border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                    background: ${optHighlight ? "#dcfce7" : "transparent"};
                    color: ${optHighlight ? "#15803d" : "#000000"};
                    font-weight: ${optHighlight ? "bold" : "normal"};
                  ">
                    ${renderBadgeSVGHTML(letter, optHighlight, 16)}
                    <span>${opt}</span>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
          <!-- Left side: Precision SVG Line Plot -->
          <div style="width: 255px; padding: 2px; display: flex; align-items: center; justify-content: center; border-right: 1px solid #cbd5e1; background: #ffffff;">
            ${renderLinePlotHTML()}
          </div>
        </div>
      </div>

      <!-- Item 12 -->
      <div class="mcq-box">
        <div class="mcq-question-bar">
          <span>١٢/ ٣,٦٩٩ ≈ .......... لأقرب جزء من ١٠٠</span>
        </div>
        <div class="mcq-options-grid" style="grid-template-columns: repeat(4, 1fr);">
          ${mathG6MCQs[11].options.map((opt, idx) => {
            const isCorrect = idx === mathG6MCQs[11].correctIndex;
            const optHighlight = isAnswerKey && isCorrect;
            const letter = ["أ", "ب", "جـ", "د"][idx];
            return `
              <div class="mcq-option" style="
                border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                background: ${optHighlight ? "#dcfce7" : "transparent"};
                color: ${optHighlight ? "#15803d" : "#000000"};
                font-weight: ${optHighlight ? "bold" : "normal"};
              ">
                ${renderBadgeSVGHTML(letter, optHighlight, 16)}
                <span>${opt}</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Item 13 -->
      <div class="mcq-box">
        <div class="mcq-question-bar">
          <span>١٣/ ٢٥,٥ .......... ٢٥,٥٠</span>
        </div>
        <div class="mcq-options-grid" style="grid-template-columns: repeat(4, 1fr);">
          ${mathG6MCQs[12].options.map((opt, idx) => {
            const isCorrect = idx === mathG6MCQs[12].correctIndex;
            const optHighlight = isAnswerKey && isCorrect;
            const letter = ["أ", "ب", "جـ", "د"][idx];
            return `
              <div class="mcq-option" style="
                border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                background: ${optHighlight ? "#dcfce7" : "transparent"};
                color: ${optHighlight ? "#15803d" : "#000000"};
                font-weight: ${optHighlight ? "bold" : "normal"};
              ">
                ${renderBadgeSVGHTML(letter, optHighlight, 16)}
                <span>${opt}</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Item 14 -->
      <div class="mcq-box">
        <div class="mcq-question-bar">
          <span>١٤/ ( ٣ × ٠,٠١ ) + ( ٢ × ٠,١ ) + ٤ = ....... :</span>
        </div>
        <div class="mcq-options-grid" style="grid-template-columns: repeat(4, 1fr);">
          ${mathG6MCQs[13].options.map((opt, idx) => {
            const isCorrect = idx === mathG6MCQs[13].correctIndex;
            const optHighlight = isAnswerKey && isCorrect;
            const letter = ["أ", "ب", "جـ", "د"][idx];
            return `
              <div class="mcq-option" style="
                border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                background: ${optHighlight ? "#dcfce7" : "transparent"};
                color: ${optHighlight ? "#15803d" : "#000000"};
                font-weight: ${optHighlight ? "bold" : "normal"};
              ">
                ${renderBadgeSVGHTML(letter, optHighlight, 16)}
                <span>${opt}</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- ================================================================= -->
      <!-- QUESTION 2: STATISTICAL MEASURES FROM BAR GRAPH (4 MARKS)         -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 4px;">
        <h3 class="section-title">السؤال الثاني : من التمثيل المقابل أوجد ما يأتي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      <div class="prompt-box" style="margin-top: 2px; margin-bottom: 4px; padding: 4px 8px;">
        <div style="display: flex; gap: 8px; align-items: stretch; direction: rtl;">
          <!-- Right: Questions 1 to 4 -->
          <div style="flex: 1; display: flex; flex-direction: column; justify-content: space-around; font-size: 12.5px;">
            <!-- 1) Mean -->
            <div style="border-bottom: 1px dotted #94a3b8; padding-bottom: 3px;">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <b>١) المتوسط الحسابي =</b>
                <span style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"};">
                  ${isAnswerKey ? "٢٤" : ".................................."}
                </span>
              </div>
              ${isAnswerKey ? `<div style="font-size: 10.5px; color: #166534; margin-top: 1px;">(المجموع ÷ العدد = ١٢٠ ÷ ٥ = ٢٤)</div>` : ""}
            </div>

            <!-- 2) Median -->
            <div style="border-bottom: 1px dotted #94a3b8; padding-bottom: 3px;">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <b>٢) الوسيط =</b>
                <span style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"};">
                  ${isAnswerKey ? "٢١" : ".................................."}
                </span>
              </div>
              ${isAnswerKey ? `<div style="font-size: 10.5px; color: #166534; margin-top: 1px;">(الترتيب التصاعدي: ١٤، ١٩، ٢١، ٢٦، ٤٠ → الوسيط = ٢١)</div>` : ""}
            </div>

            <!-- 3) Mode -->
            <div style="border-bottom: 1px dotted #94a3b8; padding-bottom: 3px;">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <b>٣) المنوال =</b>
                <span style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"};">
                  ${isAnswerKey ? "لا يوجد منوال" : ".................................."}
                </span>
              </div>
              ${isAnswerKey ? `<div style="font-size: 10.5px; color: #166534; margin-top: 1px;">(لا توجد أي قيمة متكررة)</div>` : ""}
            </div>

            <!-- 4) Range -->
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <b>٤) المدى =</b>
                <span style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"};">
                  ${isAnswerKey ? "٢٦" : ".................................."}
                </span>
              </div>
              ${isAnswerKey ? `<div style="font-size: 10.5px; color: #166534; margin-top: 1px;">(أكبر قيمة - أصغر قيمة = ٤٠ - ١٤ = ٢٦)</div>` : ""}
            </div>
          </div>

          <!-- Left: Precision Bar Chart SVG -->
          <div style="width: 225px; flex-shrink: 0; display: flex; align-items: center; justify-content: center;">
            ${renderBarChartHTML()}
          </div>
        </div>
      </div>

      <!-- ================================================================= -->
      <!-- QUESTION 3: PROBLEM SOLVING (2 MARKS)                             -->
      <!-- ================================================================= -->
      <div class="section-header" style="margin-top: 4px;">
        <h3 class="section-title">السؤال الثالث : المسائل اللفظية والتفكير الرياضي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <div class="prompt-box" style="margin-top: 2px; padding: 4px 8px; font-size: 12px; line-height: 1.5;">
        <div style="margin-bottom: 3px;">
          <b>حصل صالح على ١٨ درجة في اختبارِ العلومِ. فإذا كان الاختبار يتكون من ٦ مسائل ، لكل منها درجتان ، ومسألتين لكل منهما ٤ درجات ، فما عدد المسائل التي حلها صالح بصورة صحيحة من كل نوع؟</b>
        </div>
        ${isAnswerKey ? `
          <div style="background: #dcfce7; border: 1px solid #86efac; border-radius: 3px; padding: 4px 8px; color: #166534; font-size: 11px; line-height: 1.5;">
            <div>• الدرجة الكلية للاختبار: (٦ × ٢) + (٢ × ٤) = ١٢ + ٨ = ٢٠ درجة.</div>
            <div>• فقد صالح درجتين فقط (٢٠ - ١٨ = ٢)، إذن أخطأ في مسألة واحدة فقط من فئة الدرجتين.</div>
            <div>• <b>الإجابة الصحيحة:</b> حل صالح <b>٥ مسائل من فئة درجتان</b> (٥ × ٢ = ١٠ درجات) ، و <b>مسألتين (٢ مسألة) من فئة ٤ درجات</b> (٢ × ٤ = ٨ درجات) → المجموع = ١٠ + ٨ = <b>١٨ درجة</b>.</div>
          </div>
        ` : `
          <div style="color: #64748b; font-size: 11px; margin-top: 4px;">الحل:</div>
          <div style="border-bottom: 1.2px dotted #94a3b8; height: 16px;"></div>
          <div style="border-bottom: 1.2px dotted #94a3b8; height: 16px;"></div>
        `}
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

function MathG6M1Page() {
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
        onClick={() => generateMathG6M1PDF(true)}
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
        onClick={() => generateMathG6M1PDF(false)}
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
          title="اختبار مادة الرياضيات - الصف السادس الابتدائي"
          subtitle="الفترة الأولى - الفصل الدراسي الأول للعام الدراسي ١٤٤٨ هـ"
          grade="الدرجة الكلية: ( ٢٠ ) درجة"
        />

        {/* Separator Line */}
        <div style={{ borderBottom: "2px solid #000000", margin: "20px 0" }} />

        {/* =================================================================
            السؤال الأول : اختر الإجابة الصحيحة مما يأتي (١٤ درجة)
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
              السؤال الأول : اختر الإجابة الصحيحة مما يأتي :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>١٤</div>
            </div>
          </div>

          {/* 14 MCQs */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
            {mathG6MCQs.map((q) => {
              const isRevealed = showAllAnswers || revealedItems[`q1_${q.id}`];

              // Render item 6 with side function table
              if (q.id === 6) {
                return (
                  <div
                    key={q.id}
                    onClick={() => toggleItem(`q1_${q.id}`)}
                    style={{
                      border: "1.5px solid #000000",
                      borderRadius: "6px",
                      overflow: "hidden",
                      cursor: "pointer",
                      transition: "border-color 0.15s ease",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "stretch", direction: "rtl", flexWrap: "wrap" }}>
                      {/* Right column: Question & Options */}
                      <div style={{ flex: 1, minWidth: "300px", display: "flex", flexDirection: "column" }}>
                        <div
                          style={{
                            background: "#f1f5f9",
                            padding: "8px 14px",
                            fontWeight: "bold",
                            fontSize: "15px",
                            borderBottom: "1px solid #cbd5e1",
                          }}
                        >
                          <span>{q.questionText}</span>
                        </div>

                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(4, 1fr)",
                            background: "#ffffff",
                            direction: "rtl",
                            flex: 1,
                            alignItems: "center",
                          }}
                        >
                          {q.options.map((opt, optIdx) => {
                            const isCorrect = optIdx === q.correctIndex;
                            const isHighlighted = isRevealed && isCorrect;

                            return (
                              <div
                                key={optIdx}
                                style={{
                                  padding: "8px 12px",
                                  textAlign: "center",
                                  borderRight: optIdx !== 0 ? "1px solid #cbd5e1" : "none",
                                  backgroundColor: isHighlighted ? "#dcfce7" : "transparent",
                                  color: isHighlighted ? "#15803d" : "#000000",
                                  fontWeight: isHighlighted ? "bold" : "normal",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  direction: "rtl",
                                  gap: "8px",
                                  transition: "background-color 0.15s ease",
                                }}
                              >
                                <McqBadgeSVG
                                  letter={["أ", "ب", "جـ", "د"][optIdx]}
                                  isHighlighted={isHighlighted}
                                  size={22}
                                />
                                <span style={{ verticalAlign: "baseline" }}>{opt}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Left column: Function table */}
                      <div
                        style={{
                          width: "200px",
                          padding: "10px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          borderRight: "1.5px solid #cbd5e1",
                          background: "#fffbeb",
                        }}
                      >
                        <table style={{ borderCollapse: "collapse", width: "100%", textAlign: "center", fontSize: "14px", border: "1.5px solid #000", background: "#ffffff" }}>
                          <thead>
                            <tr style={{ background: "#fef3c7" }}>
                              <th style={{ border: "1px solid #000", padding: "5px 8px", color: "#92400e", whiteSpace: "nowrap" }}>المدخلة ( س )</th>
                              <th style={{ border: "1px solid #000", padding: "5px 8px", color: "#92400e", whiteSpace: "nowrap" }}>المخرجة ( ص )</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr><td style={{ border: "1px solid #000", padding: "4px" }}>٠</td><td style={{ border: "1px solid #000", padding: "4px" }}>٠</td></tr>
                            <tr><td style={{ border: "1px solid #000", padding: "4px" }}>٤</td><td style={{ border: "1px solid #000", padding: "4px" }}>١</td></tr>
                            <tr><td style={{ border: "1px solid #000", padding: "4px" }}>١٦</td><td style={{ border: "1px solid #000", padding: "4px" }}>٤</td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {isRevealed && (
                      <div
                        style={{
                          backgroundColor: "#ecfdf5",
                          borderTop: "1px solid #a7f3d0",
                          padding: "10px 16px",
                          fontSize: "14.5px",
                          color: "#065f46",
                          lineHeight: "1.8",
                        }}
                      >
                        <span style={{ fontWeight: "bold" }}>💡 الشرح والتوضيح: </span>
                        <span>{q.explanation}</span>
                      </div>
                    )}
                  </div>
                );
              }

              // Render item 11 with Side Line Plot Graphic
              if (q.id === 11) {
                return (
                  <div
                    key={q.id}
                    onClick={() => toggleItem(`q1_${q.id}`)}
                    style={{
                      border: "1.5px solid #000000",
                      borderRadius: "6px",
                      overflow: "hidden",
                      cursor: "pointer",
                      transition: "border-color 0.15s ease",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "stretch", direction: "rtl", flexWrap: "wrap" }}>
                      {/* Right column: Question & Options */}
                      <div style={{ flex: 1, minWidth: "300px", display: "flex", flexDirection: "column" }}>
                        <div
                          style={{
                            background: "#f1f5f9",
                            padding: "8px 14px",
                            fontWeight: "bold",
                            fontSize: "15px",
                            borderBottom: "1px solid #cbd5e1",
                          }}
                        >
                          <span>{q.questionText}</span>
                        </div>

                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(4, 1fr)",
                            background: "#ffffff",
                            direction: "rtl",
                            flex: 1,
                            alignItems: "center",
                          }}
                        >
                          {q.options.map((opt, optIdx) => {
                            const isCorrect = optIdx === q.correctIndex;
                            const isHighlighted = isRevealed && isCorrect;

                            return (
                              <div
                                key={optIdx}
                                style={{
                                  padding: "8px 12px",
                                  textAlign: "center",
                                  borderRight: optIdx !== 0 ? "1px solid #cbd5e1" : "none",
                                  backgroundColor: isHighlighted ? "#dcfce7" : "transparent",
                                  color: isHighlighted ? "#15803d" : "#000000",
                                  fontWeight: isHighlighted ? "bold" : "normal",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  direction: "rtl",
                                  gap: "8px",
                                  transition: "background-color 0.15s ease",
                                }}
                              >
                                <McqBadgeSVG
                                  letter={["أ", "ب", "جـ", "د"][optIdx]}
                                  isHighlighted={isHighlighted}
                                  size={22}
                                />
                                <span style={{ verticalAlign: "baseline" }}>{opt}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Left column: Line Plot SVG */}
                      <div
                        style={{
                          width: "350px",
                          padding: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          borderRight: "1.5px solid #cbd5e1",
                          background: "#ffffff",
                        }}
                      >
                        <DotPlotWeightsSVG width={340} height={95} />
                      </div>
                    </div>

                    {isRevealed && (
                      <div
                        style={{
                          backgroundColor: "#ecfdf5",
                          borderTop: "1px solid #a7f3d0",
                          padding: "10px 16px",
                          fontSize: "14.5px",
                          color: "#065f46",
                          lineHeight: "1.8",
                        }}
                      >
                        <span style={{ fontWeight: "bold" }}>💡 الشرح والتوضيح: </span>
                        <span>{q.explanation}</span>
                      </div>
                    )}
                  </div>
                );
              }

              // Standard MCQ items
              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`q1_${q.id}`)}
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
                            padding: "8px 12px",
                            textAlign: "center",
                            borderRight: optIdx !== 0 ? "1px solid #cbd5e1" : "none",
                            backgroundColor: isHighlighted ? "#dcfce7" : "transparent",
                            color: isHighlighted ? "#15803d" : "#000000",
                            fontWeight: isHighlighted ? "bold" : "normal",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            direction: "rtl",
                            gap: "8px",
                            transition: "background-color 0.15s ease",
                          }}
                        >
                          <McqBadgeSVG
                            letter={["أ", "ب", "جـ", "د"][optIdx]}
                            isHighlighted={isHighlighted}
                            size={22}
                          />
                          <span style={{ verticalAlign: "baseline" }}>{opt}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Math Explanation box */}
                  {isRevealed && (
                    <div
                      style={{
                        backgroundColor: "#ecfdf5",
                        borderTop: "1px solid #a7f3d0",
                        padding: "10px 16px",
                        fontSize: "14.5px",
                        color: "#065f46",
                        lineHeight: "1.8",
                      }}
                    >
                      <span style={{ fontWeight: "bold" }}>💡 الشرح والتوضيح: </span>
                      <span>{q.explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثاني : الإحصاء والتمثيل بالأعمدة (٤ درجات)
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
              السؤال الثاني : من التمثيل المقابل أوجد ما يأتي :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٤</div>
            </div>
          </div>

          <div
            onClick={() => toggleItem("q2_stats")}
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "16px 20px",
              background: "#ffffff",
              cursor: "pointer",
            }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 310px", gap: "20px", alignItems: "center", direction: "rtl" }}>
              {/* Statistical Items */}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {/* 1) Mean */}
                <div style={{ border: "1px solid #e2e8f0", borderRadius: "6px", padding: "10px 14px", background: "#f8fafc" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: "bold", fontSize: "16px" }}>١) المتوسط الحسابي =</span>
                    <span style={{ fontWeight: "bold", fontSize: "17px", color: (showAllAnswers || revealedItems["q2_stats"]) ? "#16a34a" : "#64748b" }}>
                      {(showAllAnswers || revealedItems["q2_stats"]) ? "٢٤" : "...................."}
                    </span>
                  </div>
                  {(showAllAnswers || revealedItems["q2_stats"]) && (
                    <div style={{ marginTop: "6px", fontSize: "14px", color: "#166534", borderTop: "1px dashed #cbd5e1", paddingTop: "4px" }}>
                      💡 مجموع القيم ÷ عددها = (٢١ + ١٩ + ٤٠ + ٢٦ + ١٤) ÷ ٥ = ١٢٠ ÷ ٥ = <b>٢٤ عضواً</b>.
                    </div>
                  )}
                </div>

                {/* 2) Median */}
                <div style={{ border: "1px solid #e2e8f0", borderRadius: "6px", padding: "10px 14px", background: "#f8fafc" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: "bold", fontSize: "16px" }}>٢) الوسيط =</span>
                    <span style={{ fontWeight: "bold", fontSize: "17px", color: (showAllAnswers || revealedItems["q2_stats"]) ? "#16a34a" : "#64748b" }}>
                      {(showAllAnswers || revealedItems["q2_stats"]) ? "٢١" : "...................."}
                    </span>
                  </div>
                  {(showAllAnswers || revealedItems["q2_stats"]) && (
                    <div style={{ marginTop: "6px", fontSize: "14px", color: "#166534", borderTop: "1px dashed #cbd5e1", paddingTop: "4px" }}>
                      💡 ترتيب القيم تصاعدياً: ١٤ ، ١٩ ، <b>٢١</b> ، ٢٦ ، ٤٠ → القيمة التي تتوسطها هي <b>٢١</b>.
                    </div>
                  )}
                </div>

                {/* 3) Mode */}
                <div style={{ border: "1px solid #e2e8f0", borderRadius: "6px", padding: "10px 14px", background: "#f8fafc" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: "bold", fontSize: "16px" }}>٣) المنوال =</span>
                    <span style={{ fontWeight: "bold", fontSize: "17px", color: (showAllAnswers || revealedItems["q2_stats"]) ? "#16a34a" : "#64748b" }}>
                      {(showAllAnswers || revealedItems["q2_stats"]) ? "لا يوجد منوال" : "...................."}
                    </span>
                  </div>
                  {(showAllAnswers || revealedItems["q2_stats"]) && (
                    <div style={{ marginTop: "6px", fontSize: "14px", color: "#166534", borderTop: "1px dashed #cbd5e1", paddingTop: "4px" }}>
                      💡 المنوال هو القيمة الأكثر تكراراً، وبما أن جميع القيم تكررت مرة واحدة فقط، فلا يوجد منوال.
                    </div>
                  )}
                </div>

                {/* 4) Range */}
                <div style={{ border: "1px solid #e2e8f0", borderRadius: "6px", padding: "10px 14px", background: "#f8fafc" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: "bold", fontSize: "16px" }}>٤) المدى =</span>
                    <span style={{ fontWeight: "bold", fontSize: "17px", color: (showAllAnswers || revealedItems["q2_stats"]) ? "#16a34a" : "#64748b" }}>
                      {(showAllAnswers || revealedItems["q2_stats"]) ? "٢٦" : "...................."}
                    </span>
                  </div>
                  {(showAllAnswers || revealedItems["q2_stats"]) && (
                    <div style={{ marginTop: "6px", fontSize: "14px", color: "#166534", borderTop: "1px dashed #cbd5e1", paddingTop: "4px" }}>
                      💡 الفرق بين أكبر قيمة وأصغر قيمة: ٤٠ - ١٤ = <b>٢٦</b>.
                    </div>
                  )}
                </div>
              </div>

              {/* Bar Chart SVG */}
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                <BarChartRadioClubSVG width={290} height={240} />
              </div>
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثالث : المسائل اللفظية والتفكير الرياضي (درجتان)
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
              السؤال الثالث : المسائل اللفظية والتفكير الرياضي :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٢</div>
            </div>
          </div>

          <div
            onClick={() => toggleItem("q3_problem")}
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "18px 22px",
              background: "#ffffff",
              cursor: "pointer",
            }}
          >
            <div style={{ fontSize: "16px", fontWeight: "bold", marginBottom: "14px", lineHeight: "1.8" }}>
              حصل صالح على ١٨ درجة في اختبارِ العلومِ. فإذا كان الاختبار يتكون من ٦ مسائل ، لكل منها درجتان ، ومسألتين لكل منهما ٤ درجات ، فما عدد المسائل التي حلها صالح بصورة صحيحة من كل نوع؟
            </div>

            {(showAllAnswers || revealedItems["q3_problem"]) ? (
              <div style={{ background: "#f0fdf4", border: "1.5px solid #86efac", borderRadius: "6px", padding: "14px 18px", color: "#166534", fontSize: "15px", lineHeight: "1.8" }}>
                <div style={{ fontWeight: "bold", marginBottom: "6px", fontSize: "16px" }}>💡 خطوات التفكير والحل المعتمد:</div>
                <div>• الدرجة الكلية لجميع مسائل الاختبار = (٦ مسائل × ٢ درجة) + (٢ مسألة × ٤ درجات) = ١٢ + ٨ = ٢٠ درجة.</div>
                <div>• بما أن صالح حصل على ١٨ درجة، فهو قد فقد درجتين فقط من الدرجة الكاملة (٢٠ - ١٨ = ٢).</div>
                <div>• الدرجتان المفقودتان تعنيان أنه أخطأ في مسألة واحدة فقط من فئة الدرجتين، وحل كلا المسألتين من فئة ٤ درجات صحيحتين.</div>
                <div style={{ marginTop: "8px", fontWeight: "bold", color: "#15803d", fontSize: "16px" }}>
                  ✔ عدد المسائل التي حلها صالح بصورة صحيحة:
                  <br />
                  - ٥ مسائل من فئة درجتان (٥ × ٢ = ١٠ درجات).
                  <br />
                  - مسألتان (٢ مسألة) من فئة ٤ درجات (٢ × ٤ = ٨ درجات).
                  <br />
                  - المجموع الكلي = ١٠ + ٨ = ١٨ درجة.
                </div>
              </div>
            ) : (
              <div>
                <div style={{ color: "#64748b", fontSize: "13px", marginBottom: "6px" }}>خطوات الحل:</div>
                <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "28px" }} />
                <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "28px" }} />
              </div>
            )}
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
