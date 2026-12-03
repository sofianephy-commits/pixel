import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g8-ch3")({
  head: () => ({
    meta: [
      { title: "اختبار مادة الرياضيات: الفصل الثالث التناسب والتشابه - ثاني متوسط 1448" },
      {
        name: "description",
        content:
          "اختبار الفصل الثالث: التناسب والتشابه في مادة الرياضيات للصف الثاني المتوسط - الفترة الأولى العام الدراسي 1448 هـ",
      },
    ],
  }),
  component: MathG8Ch3Page,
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

// SVG Drawing for Similar Triangles in Problem 4(A) (Exact geometric proportions)
const SimilarTrianglesSVG = ({ width = 420, height = 170 }: { width?: number; height?: number }) => (
  <svg
    width="100%"
    height={height}
    viewBox="0 0 460 170"
    style={{ display: "block", margin: "0 auto", maxWidth: width, overflow: "visible" }}
  >
    {/* Grid & Background Accent */}
    <defs>
      <marker id="arrow-blue" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0284c7" />
      </marker>
      <marker id="arrow-green" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#16a34a" />
      </marker>
    </defs>

    {/* ==================== TRIANGLE 1: أ ب جـ (Height 8cm, Base 6cm) ==================== */}
    {/* Triangle Body (Vertical is taller than horizontal: 72px vs 54px -> 8:6 ratio) */}
    <polygon
      points="55,130 55,58 109,130"
      fill="#eff6ff"
      stroke="#0284c7"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Right Angle Symbol at B */}
    <rect x="55" y="118" width="12" height="12" fill="none" stroke="#0284c7" strokeWidth="1.5" />
    
    {/* Vertex Points & Labels */}
    <circle cx="55" cy="58" r="3.5" fill="#0284c7" />
    <text x="55" y="44" fontSize="14" fontWeight="bold" fill="#0f172a" textAnchor="middle">أ</text>

    <circle cx="55" cy="130" r="3.5" fill="#0284c7" />
    <text x="40" y="142" fontSize="14" fontWeight="bold" fill="#0f172a" textAnchor="middle">ب</text>

    <circle cx="109" cy="130" r="3.5" fill="#0284c7" />
    <text x="122" y="142" fontSize="14" fontWeight="bold" fill="#0f172a" textAnchor="middle">جـ</text>

    {/* Dimension Line & Label for Vertical Leg (8 cm) */}
    <line x1="32" y1="58" x2="32" y2="130" stroke="#0284c7" strokeWidth="1.2" strokeDasharray="3 2" />
    <line x1="28" y1="58" x2="36" y2="58" stroke="#0284c7" strokeWidth="1.2" />
    <line x1="28" y1="130" x2="36" y2="130" stroke="#0284c7" strokeWidth="1.2" />
    <text x="24" y="98" fontSize="13" fontWeight="bold" fill="#0369a1" textAnchor="end">٨ سم</text>

    {/* Dimension Label for Horizontal Leg (6 cm) */}
    <line x1="55" y1="148" x2="109" y2="148" stroke="#0284c7" strokeWidth="1.2" strokeDasharray="3 2" />
    <line x1="55" y1="144" x2="55" y2="152" stroke="#0284c7" strokeWidth="1.2" />
    <line x1="109" y1="144" x2="109" y2="152" stroke="#0284c7" strokeWidth="1.2" />
    <text x="82" y="163" fontSize="13" fontWeight="bold" fill="#0369a1" textAnchor="middle">٦ سم</text>


    {/* ==================== SIMILARITY BADGE IN CENTER ==================== */}
    <g transform="translate(180, 80)">
      <rect x="-35" y="-18" width="70" height="36" rx="18" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="0" y="6" fontSize="22" fontWeight="bold" fill="#475569" textAnchor="middle" dominantBaseline="middle">~</text>
      <text x="0" y="30" fontSize="11" fontWeight="bold" fill="#64748b" textAnchor="middle">تشابه</text>
    </g>


    {/* ==================== TRIANGLE 2: س ص ع (Height 12cm, Base 9cm - Scale factor 1.5) ==================== */}
    {/* Triangle Body (108px height vs 81px base -> exactly 1.5x scale) */}
    <polygon
      points="270,130 270,22 351,130"
      fill="#f0fdf4"
      stroke="#16a34a"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Right Angle Symbol at S */}
    <rect x="270" y="115" width="15" height="15" fill="none" stroke="#16a34a" strokeWidth="1.5" />

    {/* Vertex Points & Labels */}
    <circle cx="270" cy="22" r="3.5" fill="#16a34a" />
    <text x="270" y="12" fontSize="14" fontWeight="bold" fill="#0f172a" textAnchor="middle">س</text>

    <circle cx="270" cy="130" r="3.5" fill="#16a34a" />
    <text x="254" y="142" fontSize="14" fontWeight="bold" fill="#0f172a" textAnchor="middle">ص</text>

    <circle cx="351" cy="130" r="3.5" fill="#16a34a" />
    <text x="366" y="142" fontSize="14" fontWeight="bold" fill="#0f172a" textAnchor="middle">ع</text>

    {/* Dimension Line & Label for Vertical Leg (12 cm) */}
    <line x1="245" y1="22" x2="245" y2="130" stroke="#16a34a" strokeWidth="1.2" strokeDasharray="3 2" />
    <line x1="241" y1="22" x2="249" y2="22" stroke="#16a34a" strokeWidth="1.2" />
    <line x1="241" y1="130" x2="249" y2="130" stroke="#16a34a" strokeWidth="1.2" />
    <text x="238" y="80" fontSize="13" fontWeight="bold" fill="#15803d" textAnchor="end">١٢ سم</text>

    {/* Dimension Line & Label for Horizontal Leg (ف = ؟) */}
    <line x1="270" y1="148" x2="351" y2="148" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="3 2" />
    <line x1="270" y1="144" x2="270" y2="152" stroke="#dc2626" strokeWidth="1.5" />
    <line x1="351" y1="144" x2="351" y2="152" stroke="#dc2626" strokeWidth="1.5" />
    <rect x="290" y="152" width="42" height="18" rx="4" fill="#fee2e2" stroke="#ef4444" strokeWidth="1" />
    <text x="311" y="165" fontSize="12" fontWeight="bold" fill="#dc2626" textAnchor="middle">ف = ؟</text>
  </svg>
);

// SVG Drawing for Indirect Measurement in Problem 4(B) (Flagpole, Student & Shadows)
const IndirectMeasurementSVG = ({ width = 480, height = 180 }: { width?: number; height?: number }) => (
  <svg
    width="100%"
    height={height}
    viewBox="0 0 520 180"
    style={{ display: "block", margin: "0 auto", maxWidth: width, overflow: "visible" }}
  >
    <defs>
      <marker id="dim-arrow-start" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M 8 1.5 L 0 5 L 8 8.5 z" fill="#0284c7" />
      </marker>
      <marker id="dim-arrow-end" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0284c7" />
      </marker>
      <marker id="dim-arrow-red-start" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M 8 1.5 L 0 5 L 8 8.5 z" fill="#dc2626" />
      </marker>
      <marker id="dim-arrow-red-end" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#dc2626" />
      </marker>
    </defs>

    {/* Sun with Glowing Rays */}
    <g transform="translate(60, 22)">
      <circle cx="0" cy="0" r="14" fill="#f59e0b" />
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180;
        const x1 = Math.cos(angle) * 17;
        const y1 = Math.sin(angle) * 17;
        const x2 = Math.cos(angle) * 23;
        const y2 = Math.sin(angle) * 23;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />;
      })}
    </g>

    {/* Ground Plane */}
    <line x1="40" y1="125" x2="490" y2="125" stroke="#334155" strokeWidth="2.5" />
    {/* Ground Hatch Marks */}
    {Array.from({ length: 22 }).map((_, i) => (
      <line key={i} x1={50 + i * 20} y1="125" x2={42 + i * 20} y2="132" stroke="#94a3b8" strokeWidth="1" />
    ))}

    {/* Sun Light Hypotenuse Ray (From flagpole top through student top to shadow tip) */}
    {/* Flagpole top: (115, 25), Student top: (385, 105), Shadow tip: (450, 125) */}
    <line
      x1="115"
      y1="25"
      x2="455"
      y2="126.5"
      stroke="#f59e0b"
      strokeWidth="2"
      strokeDasharray="5 3"
    />

    {/* ==================== FLAGPOLE ==================== */}
    {/* Metallic Pole */}
    <line x1="115" y1="125" x2="115" y2="25" stroke="#1e293b" strokeWidth="3.5" />
    {/* Finial Ball */}
    <circle cx="115" cy="23" r="3.5" fill="#f59e0b" />
    {/* Flagpole Base */}
    <rect x="108" y="121" width="14" height="4" fill="#475569" rx="1" />
    {/* Saudi Green Flag */}
    <path
      d="M 115 26 Q 135 22 155 27 Q 150 42 155 48 Q 135 44 115 48 Z"
      fill="#16a34a"
      stroke="#15803d"
      strokeWidth="1"
    />
    {/* Stylized white sword/mark on flag */}
    <line x1="124" y1="38" x2="146" y2="38" stroke="#ffffff" strokeWidth="1.2" />

    {/* Flagpole Height Dimension Line (On the Left with plenty of margin) */}
    <line x1="75" y1="25" x2="75" y2="125" stroke="#dc2626" strokeWidth="1.2" strokeDasharray="3 2" />
    <line x1="71" y1="25" x2="79" y2="25" stroke="#dc2626" strokeWidth="1.2" />
    <line x1="71" y1="125" x2="79" y2="125" stroke="#dc2626" strokeWidth="1.2" />
    <rect x="35" y="65" width="36" height="20" rx="3" fill="#fee2e2" stroke="#ef4444" strokeWidth="1" />
    <text x="53" y="79" fontSize="12" fontWeight="bold" fill="#dc2626" textAnchor="middle">ع = ؟</text>

    {/* ==================== STUDENT ==================== */}
    {/* Student Silhouette / Icon at x=385, height=20px (from y=105 to y=125) */}
    {/* Head */}
    <circle cx="385" cy="107" r="3.5" fill="#0f172a" />
    {/* Body */}
    <line x1="385" y1="110" x2="385" y2="120" stroke="#0f172a" strokeWidth="2.5" />
    {/* Legs */}
    <line x1="385" y1="120" x2="382" y2="125" stroke="#0f172a" strokeWidth="1.8" />
    <line x1="385" y1="120" x2="388" y2="125" stroke="#0f172a" strokeWidth="1.8" />
    {/* Arms */}
    <line x1="381" y1="114" x2="389" y2="114" stroke="#0f172a" strokeWidth="1.5" />

    {/* Student Height Dimension */}
    <line x1="368" y1="105" x2="368" y2="125" stroke="#475569" strokeWidth="1" />
    <text x="363" y="118" fontSize="10.5" fontWeight="bold" fill="#334155" textAnchor="end">١,٥ م</text>

    {/* ==================== SHADOW DIMENSIONS (BELOW GROUND - NO OVERLAP) ==================== */}
    {/* 1. Student Shadow: from x=385 to x=450 (length = 65px representing 2m) */}
    <line
      x1="385"
      y1="140"
      x2="450"
      y2="140"
      stroke="#dc2626"
      strokeWidth="1.5"
      markerStart="url(#dim-arrow-red-start)"
      markerEnd="url(#dim-arrow-red-end)"
    />
    <line x1="385" y1="127" x2="385" y2="144" stroke="#dc2626" strokeWidth="0.8" strokeDasharray="2 2" />
    <line x1="450" y1="127" x2="450" y2="144" stroke="#dc2626" strokeWidth="0.8" strokeDasharray="2 2" />
    <text x="417.5" y="153" fontSize="11" fontWeight="bold" fill="#dc2626" textAnchor="middle">ظل الطالب = ٢ م</text>

    {/* 2. Flagpole Shadow: from x=115 to x=450 (length = 335px representing 10m) */}
    <line
      x1="115"
      y1="164"
      x2="450"
      y2="164"
      stroke="#0284c7"
      strokeWidth="1.5"
      markerStart="url(#dim-arrow-start)"
      markerEnd="url(#dim-arrow-end)"
    />
    <line x1="115" y1="127" x2="115" y2="168" stroke="#0284c7" strokeWidth="0.8" strokeDasharray="2 2" />
    <line x1="450" y1="148" x2="450" y2="168" stroke="#0284c7" strokeWidth="0.8" strokeDasharray="2 2" />
    <text x="282.5" y="177" fontSize="12" fontWeight="bold" fill="#0369a1" textAnchor="middle">ظل سارية العلم = ١٠ م</text>
  </svg>
);

/* =========================================================================
   3. EXAM QUESTIONS DATA (Original Wording - Grade 8 Chapter 3)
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
  figureType?: "triangles" | "measurement";
}

// Question 1: MCQ (10 items - 10 marks)
const mcqQuestions: McqItem[] = [
  {
    id: 1,
    questionText: "التناسب هو معادلة تبين أن نسبتين أو معدلين :",
    options: ["متساويان", "متعامدان", "متكاملان", "مختلفان"],
    correctAnswerIndex: 0,
    explanation:
      "التناسب هو جملة رياضية أو معادلة تنص على تساوي نسبتين أو معدلين، ويكتب على الصورة: أ/ب = جـ/د.",
    explanationRender: (
      <span>
        التناسب هو جملة رياضية أو معادلة تنص على تساوي نسبتين أو معدلين، ويكتب على الصورة:{" "}
        <MathFraction num="أ" den="ب" /> = <MathFraction num="جـ" den="د" />.
      </span>
    ),
  },
  {
    id: 2,
    questionText: "حل التناسب التالي: س/١٥ = ٤/٥ هو :",
    questionRender: (
      <span>
        حل التناسب التالي: <MathFraction num="س" den="١٥" /> = <MathFraction num="٤" den="٥" /> هو :
      </span>
    ),
    options: ["س = ٨", "س = ١٠", "س = ١٢", "س = ٦"],
    correctAnswerIndex: 2,
    explanation:
      "باستعمال خاصية الضرب التبادلي: ٥ × س = ٤ × ١٥ ⇐ ٥س = ٦٠ ⇐ س = ٦٠ ÷ ٥ = ١٢.",
    explanationRender: (
      <span>
        باستعمال خاصية الضرب التبادلي: ٥ × س = ٤ × ١٥ ⇐ ٥س = ٦٠ ⇐ س ={" "}
        <MathFraction num="٦٠" den="٥" /> = ١٢.
      </span>
    ),
  },
  {
    id: 3,
    questionText:
      "إذا كانت تكلفة استئجار قارب بحري هي ٦٠ ريالاً لساعتين، و ١٢٠ ريالاً لـ ٤ ساعات، و ١٨٠ ريالاً لـ ٦ ساعات، فإن معدل التغير الثابت يساوي :",
    options: [
      "٢٠ ريالاً لكل ساعة",
      "٣٠ ريالاً لكل ساعة",
      "٤٠ ريالاً لكل ساعة",
      "٦٠ ريالاً لكل ساعة",
    ],
    correctAnswerIndex: 1,
    explanation:
      "معدل التغير = التغير في التكلفة ÷ التغير في الزمن = (١٢٠ - ٦٠) ÷ (٤ - ٢) = ٦٠ ÷ ٢ = ٣٠ ريالاً لكل ساعة.",
    explanationRender: (
      <span>
        معدل التغير ={" "}
        <MathFraction num="التغير في التكلفة" den="التغير في الزمن" /> ={" "}
        <MathFraction num="١٢٠ - ٦٠" den="٤ - ٢" /> = <MathFraction num="٦٠" den="٢" /> = ٣٠ ريالاً لكل ساعة.
      </span>
    ),
  },
  {
    id: 4,
    questionText: "رسم مهندس مخططاً لفيلا سكنية بمقياس رسم ١ سم = ٣ م، فإن عامل المقياس للمخطط هو :",
    options: ["١/٣", "١/٣٠", "١/٣٠٠", "١/٣٠٠٠"],
    optionsRender: [
      <MathFraction num="١" den="٣" />,
      <MathFraction num="١" den="٣٠" />,
      <MathFraction num="١" den="٣٠٠" />,
      <MathFraction num="١" den="٣٠٠٠" />,
    ],
    correctAnswerIndex: 2,
    explanation:
      "لتحويل مقياس الرسم إلى عامل مقياس، نوحد الوحدات: ١ م = ١٠٠ سم، إذن ٣ م = ٣٠٠ سم. فيكون عامل المقياس: ١ سم / ٣٠٠ سم = ١/٣٠٠.",
    explanationRender: (
      <span>
        لتحويل مقياس الرسم إلى عامل مقياس، نوحد الوحدات: ١ م = ١٠٠ سم ⇐ ٣ م = ٣٠٠ سم. فيكون عامل المقياس:{" "}
        <MathFraction num="١ سم" den="٣٠٠ سم" /> = <MathFraction num="١" den="٣٠٠" />.
      </span>
    ),
  },
  {
    id: 5,
    questionText: "يتشابه مضلعان إذا كانت زواياهما المتناظرة متطابقة، وأطوال أضلاعهما المتناظرة :",
    options: ["متطابقة", "متناسبة", "متعامدة", "متوازية"],
    correctAnswerIndex: 1,
    explanation:
      "شرطا تشابه مضلعين هما: ١) تطابق الزوايا المتناظرة، ٢) تناسب أطوال الأضلاع المتناظرة.",
  },
  {
    id: 6,
    questionText:
      "إذا كان المثلث أ ب جـ يشابه المثلث د هـ و، وكان أ ب = ٦ سم، د هـ = ٩ سم، ب جـ = ٨ سم، فإن طول الضلع المناظر هـ و يساوي :",
    options: ["١٠ سم", "١٢ سم", "١٥ سم", "١٨ سم"],
    correctAnswerIndex: 1,
    explanation:
      "بما أن المثلثين متشابهان، فإن الأضلاع المتناظرة متناسبة: أ ب / د هـ = ب جـ / هـ و ⇐ ٦ / ٩ = ٨ / هـ و ⇐ ٦ × (هـ و) = ٧٢ ⇐ هـ و = ١٢ سم.",
    explanationRender: (
      <span>
        بما أن المثلثين متشابهان، فإن الأضلاع المتناظرة متناسبة:{" "}
        <MathFraction num="أ ب" den="د هـ" /> = <MathFraction num="ب جـ" den="هـ و" /> ⇐{" "}
        <MathFraction num="٦" den="٩" /> = <MathFraction num="٨" den="هـ و" /> ⇐ ٦ × (هـ و) = ٧٢ ⇐ هـ و ={" "}
        <MathFraction num="٧٢" den="٦" /> = ١٢ سم.
      </span>
    ),
  },
  {
    id: 7,
    questionText:
      "مثلثان متشابهان، عامل المقياس بينهما هو ٢/٥، فإذا كان محيط المثلث الأصغر يساوي ٢٤ سم، فإن محيط المثلث الأكبر يساوي :",
    questionRender: (
      <span>
        مثلثان متشابهان، عامل المقياس بينهما هو <MathFraction num="٢" den="٥" />، فإذا كان محيط المثلث الأصغر يساوي ٢٤ سم، فإن محيط المثلث الأكبر يساوي :
      </span>
    ),
    options: ["٤٨ سم", "٥٠ سم", "٦٠ سم", "٧٢ سم"],
    correctAnswerIndex: 2,
    explanation:
      "النسبة بين محيطي مضلعين متشابهين تساوي عامل المقياس: محيط الأصغر / محيط الأكبر = ٢/٥ ⇐ ٢٤ / المحيط = ٢/٥ ⇐ المحيط = (٢٤ × ٥) ÷ ٢ = ٦٠ سم.",
    explanationRender: (
      <span>
        النسبة بين محيطي مضلعين متشابهين تساوي عامل المقياس بينهما:{" "}
        <MathFraction num="محيط الأصغر" den="محيط الأكبر" /> = <MathFraction num="٢" den="٥" /> ⇐{" "}
        <MathFraction num="٢٤" den="محيط الأكبر" /> = <MathFraction num="٢" den="٥" /> ⇐ محيط الأكبر ={" "}
        <MathFraction num="٢٤ × ٥" den="٢" /> = <MathFraction num="١٢٠" den="٢" /> = ٦٠ سم.
      </span>
    ),
  },
  {
    id: 8,
    questionText:
      "يقف رجل طوله ١,٨ م بجوار مئذنة مسجد، فإذا كان طول ظل الرجل ١,٢ م في الوقت نفسه الذي بلغ فيه طول ظل المئذنة ٢٠ م، فما ارتفاع المئذنة؟",
    options: ["٢٥ م", "٢٨ م", "٣٠ م", "٣٦ م"],
    correctAnswerIndex: 2,
    explanation:
      "بالتناسب الناتج عن تشابه المثلثين: ارتفاع المئذنة / ظلها = طول الرجل / ظله ⇐ ع / ٢٠ = ١,٨ / ١,٢ ⇐ ع = (٢٠ × ١,٨) ÷ ١,٢ = ٣٦ ÷ ١,٢ = ٣٠ م.",
    explanationRender: (
      <span>
        بالتناسب الناتج عن تشابه المثلثين:{" "}
        <MathFraction num="ارتفاع المئذنة" den="طول ظلها" /> ={" "}
        <MathFraction num="طول الرجل" den="طول ظله" /> ⇐{" "}
        <MathFraction num="ع" den="٢٠" /> = <MathFraction num="١,٨" den="١,٢" /> ⇐ ع ={" "}
        <MathFraction num="٢٠ × ١,٨" den="١,٢" /> = <MathFraction num="٣٦" den="١,٢" /> = ٣٠ م.
      </span>
    ),
  },
  {
    id: 9,
    questionText: "أُجري تمدد للشكل الرباعي أ ب جـ د بعامل مقياس ك = ٣/٤، فإن هذا التمدد يمثل :",
    questionRender: (
      <span>
        أُجري تمدد للشكل الرباعي أ ب جـ د بعامل مقياس ك = <MathFraction num="٣" den="٤" />، فإن هذا التمدد يمثل :
      </span>
    ),
    options: ["تكبيراً", "تصغيراً", "تطابقاً", "انعكاساً"],
    correctAnswerIndex: 1,
    explanation:
      "بما أن عامل مقياس التمدد محصور بين ٠ و ١ (٠ < ك < ١)، فإن التمدد يمثل تصغيراً للشكل الأصلي.",
    explanationRender: (
      <span>
        بما أن عامل مقياس التمدد محصور بين ٠ و ١ (٠ &lt; ك = <MathFraction num="٣" den="٤" /> &lt; ١)، فإن التمدد يمثل تصغيراً للشكل الأصلي.
      </span>
    ),
  },
  {
    id: 10,
    questionText: "صورة النقطة ن( -٣ ، ٥ ) الناتجة عن إجراء تمدد مركزه نقطة الأصل وعامل مقياسه ٣ هي :",
    options: ["نَ( ٠ ، ٨ )", "نَ( -٩ ، ١٥ )", "نَ( -١ ، ٥ )", "نَ( -٦ ، ١٠ )"],
    correctAnswerIndex: 1,
    explanation:
      "نضرب كلاً من الإحداثي السيني والصادي في عامل المقياس ٣: نَ = (٣ × (-٣) ، ٣ × ٥) = (-٩ ، ١٥).",
    explanationRender: (
      <span>
        نضرب كلاً من الإحداثي السيني والصادي في عامل المقياس ٣: نَ = (٣ × (-٣) ، ٣ × ٥) ⇐ نَ(-٩ ، ١٥).
      </span>
    ),
  },
];

// Question 2: True/False (4 items - 4 marks)
const trueFalseQuestions: TrueFalseItem[] = [
  {
    id: 1,
    statement: "حاصل ضرب الطرفين يساوي حاصل ضرب الوسطين في أي تناسب صحيح .",
    correctAnswer: true,
    explanation:
      "خاصية الضرب التبادلي تنص على أنه إذا كان أ/ب = جـ/د فإن أ × د = ب × جـ دائماً.",
    explanationRender: (
      <span>
        خاصية الضرب التبادلي تنص على أنه إذا كان <MathFraction num="أ" den="ب" /> = <MathFraction num="جـ" den="د" /> فإن أ × د = ب × جـ دائماً.
      </span>
    ),
  },
  {
    id: 2,
    statement: "إذا كانت أطوال أضلاع مثلث هي ٣ سم، ٤ سم، ٥ سم، وأطوال أضلاع مثلث آخر هي ٦ سم، ٨ سم، ١٠ سم، فإن المثلثين غير متشابهين .",
    correctAnswer: false,
    explanation:
      "خطأ؛ المثلثان متشابهان لأن الأضلاع المتناظرة متناسبة بنسبة ثابتة: ٣/٦ = ٤/٨ = ٥/١٠ = ١/٢.",
    explanationRender: (
      <span>
        المثلثان متشابهان لأن الأضلاع المتناظرة متناسبة بنسبة ثابتة:{" "}
        <MathFraction num="٣" den="٦" /> = <MathFraction num="٤" den="٨" /> = <MathFraction num="٥" den="١٠" /> = <MathFraction num="١" den="٢" />.
      </span>
    ),
  },
  {
    id: 3,
    statement: "إذا كان مقياس نموذج سيارة هو ١ سم = ٥٠ سم، وكان طول النموذج ٨ سم، فإن الطول الفعلي للسيارة هو ٤٠٠ سم (أي ٤ أمتار) .",
    correctAnswer: true,
    explanation:
      "الطول الفعلي = طول النموذج × مقياس الرسم = ٨ × ٥٠ = ٤٠٠ سم = ٤ أمتار.",
    explanationRender: (
      <span>
        الطول الفعلي = طول النموذج × مقياس الرسم = ٨ × ٥٠ = ٤٠٠ سم = ٤ أمتار.
      </span>
    ),
  },
  {
    id: 4,
    statement: "إذا كان عامل مقياس التمدد ك = ٢,٥ ، فإن الصورة الناتجة تكون أصغر من الشكل الأصلي .",
    correctAnswer: false,
    explanation:
      "خطأ؛ بما أن عامل المقياس ك = ٢,٥ أكبر من ١ (ك > ١)، فإن التمدد يمثل تكبيراً وتكون الصورة أكبر من الشكل الأصلي.",
  },
];

// Question 3: Fill in the Blanks (3 items - 3 marks)
const fillBlankQuestions: FillBlankItem[] = [
  {
    id: 1,
    prompt: "حل التناسب ٧/س = ٢١/١٥ هو :",
    promptRender: (
      <span>
        حل التناسب <MathFraction num="٧" den="س" /> = <MathFraction num="٢١" den="١٥" /> هو :
      </span>
    ),
    correctAnswer: "س = ٥",
    explanation:
      "بالضرب التبادلي: ٢١ × س = ٧ × ١٥ ⇐ ٢١س = ١٠٥ ⇐ س = ١٠٥ ÷ ٢١ = ٥.",
    explanationRender: (
      <span>
        بالضرب التبادلي: ٢١ × س = ٧ × ١٥ ⇐ ٢١س = ١٠٥ ⇐ س = <MathFraction num="١٠٥" den="٢١" /> = ٥.
      </span>
    ),
  },
  {
    id: 2,
    prompt: "إذا كان مقياس خريطة هو ١ سم = ٢٠ كلم، فإن عامل المقياس بوحدات موحدة هو :",
    correctAnswer: "١/٢٠٠٠٠٠٠",
    correctAnswerRender: <MathFraction num="١" den="٢٠٠٠٠٠٠" />,
    explanation:
      "نوحد الوحدات: ٢٠ كلم = ٢٠ × ١٠٠٠ م = ٢٠٠٠٠ م = ٢٠٠٠٠ × ١٠٠ سم = ٢٠٠٠٠٠٠ سم. فيكون عامل المقياس: ١/٢٠٠٠٠٠٠.",
    explanationRender: (
      <span>
        نوحد الوحدات: ٢٠ كلم = ٢٠ × ١٠٠٠ × ١٠٠ = ٢٠٠٠٠٠٠ سم ⇐ عامل المقياس ={" "}
        <MathFraction num="١" den="٢٠٠٠٠٠٠" />.
      </span>
    ),
  },
  {
    id: 3,
    prompt: "إحداثيات النقطة م( ٤ ، -٦ ) بعد إجراء تمدد مركزه نقطة الأصل وعامل مقياسه ١/٢ هي :",
    promptRender: (
      <span>
        إحداثيات النقطة م( ٤ ، -٦ ) بعد إجراء تمدد مركزه نقطة الأصل وعامل مقياسه <MathFraction num="١" den="٢" /> هي :
      </span>
    ),
    correctAnswer: "مَ( ٢ ، -٣ )",
    explanation:
      "نضرب الإحداثيين في ١/٢: مَ = (٤ × ١/٢ ، -٦ × ١/٢) = (٢ ، -٣).",
    explanationRender: (
      <span>
        نضرب الإحداثيين في <MathFraction num="١" den="٢" />: مَ = (٤ × <MathFraction num="١" den="٢" /> ، -٦ × <MathFraction num="١" den="٢" />) ⇐ مَ( ٢ ، -٣ ).
      </span>
    ),
  },
];

// Question 4: Problem Solving & Applications (3 items - 3 marks)
const problemQuestions: ProblemItem[] = [
  {
    id: "prob_a",
    title: "أ - المثلثان أدناه متشابهان ( △ أ ب جـ ~ △ س ص ع ). اكتب تناسباً وأوجد طول الضلع المجهول ( ف ) :",
    lawHint: "أ ب / س ص = ب جـ / ص ع",
    hasFigure: true,
    figureType: "triangles",
    steps: [
      "بما أن المثلثين متشابهان، فإن أطوال الأضلاع المتناظرة متناسبة: (أ ب / س ص) = (ب جـ / ص ع)",
      "بالتعويض عن الأطوال من الرسم: ٨ / ١٢ = ٦ / ف",
      "باستعمال خاصية الضرب التبادلي: ٨ × ف = ١٢ × ٦ ⇐ ٨ف = ٧٢",
      "بقسمة كلا الطرفين على ٨ لعزل المتغير: ف = ٧٢ ÷ ٨ = ٩ سم",
    ],
    stepsRender: [
      <span>بما أن المثلثين متشابهان، فإن أطوال الأضلاع المتناظرة متناسبة: <MathFraction num="أ ب" den="س ص" /> = <MathFraction num="ب جـ" den="ص ع" /></span>,
      <span>بالتعويض عن الأطوال من الرسم: <MathFraction num="٨" den="١٢" /> = <MathFraction num="٦" den="ف" /></span>,
      <span>باستعمال خاصية الضرب التبادلي: ٨ × ف = ١٢ × ٦ ⇐ ٨ف = ٧٢</span>,
      <span>بقسمة كلا الطرفين على ٨ لعزل المتغير: ف = <MathFraction num="٧٢" den="٨" /> = ٩ سم</span>,
    ],
    finalAnswer: "ف = ٩ سم",
  },
  {
    id: "prob_b",
    title: "ب - مسألة واقعية (قياس غير مباشر): يرغب طلاب المدرسة في إيجاد ارتفاع سارية العلم في الفناء المدرسي. في لحظة معينة وجد طالب طوله ١,٥ م أن طول ظله ٢ م، وفي الوقت نفسه كان طول ظل سارية العلم ١٠ م. احسب ارتفاع سارية العلم موضحاً خطوات الحل :",
    hasFigure: true,
    figureType: "measurement",
    steps: [
      "نفرض أن ارتفاع سارية العلم يمثله المتغير: ع",
      "من تشابه المثلثين المتكونين من الأجسام وظلالها نكتب التناسب: (ارتفاع السارية / ظلها) = (طول الطالب / ظله)",
      "بالتعويض: ع / ١٠ = ١,٥ / ٢",
      "الضرب التبادلي: ٢ × ع = ١٠ × ١,٥ ⇐ ٢ع = ١٥",
      "قسمة الطرفين على ٢: ع = ١٥ ÷ ٢ = ٧,٥ م",
    ],
    stepsRender: [
      <span>نفرض أن ارتفاع سارية العلم يمثله المتغير: ع</span>,
      <span>من تشابه المثلثين المتكونين من الأجسام وظلالها نكتب التناسب: <MathFraction num="ارتفاع السارية" den="طول ظل السارية" /> = <MathFraction num="طول الطالب" den="طول ظل الطالب" /></span>,
      <span>بالتعويض: <MathFraction num="ع" den="١٠" /> = <MathFraction num="١,٥" den="٢" /></span>,
      <span>الضرب التبادلي: ٢ × ع = ١٠ × ١,٥ ⇐ ٢ع = ١٥</span>,
      <span>قسمة الطرفين على ٢: ع = <MathFraction num="١٥" den="٢" /> = ٧,٥ م</span>,
    ],
    finalAnswer: "ارتفاع سارية العلم = ٧,٥ م",
  },
  {
    id: "prob_c",
    title: "جـ - مثلث رؤوسه هي: أ( ١ ، ١ ) ، ب( ٣ ، ١ ) ، جـ( ١ ، ٤ ). أوجد إحداثيات رؤوس صورته أَ بَ جَـَ بعد إجراء تمدد مركزه نقطة الأصل وعامل مقياسه ك = ٢، ثم حدد نوع التمدد (تكبير أم تصغير) :",
    steps: [
      "قاعدة التمدد بمركز نقطة الأصل وعامل مقياس ك = ٢ هي: (س ، ص) ⇐ (٢س ، ٢ص)",
      "النقطة أ( ١ ، ١ ) ⇐ أَ( ٢×١ ، ٢×١ ) = أَ( ٢ ، ٢ )",
      "النقطة ب( ٣ ، ١ ) ⇐ بَ( ٢×٣ ، ٢×١ ) = بَ( ٦ ، ٢ )",
      "النقطة جـ( ١ ، ٤ ) ⇐ جَـ( ٢×١ ، ٢×٤ ) = جَـ( ٢ ، ٨ )",
      "تحديد نوع التمدد: بما أن عامل المقياس ك = ٢ > ١ ، فإن التمدد يمثل تكبيراً",
    ],
    finalAnswer: "أَ( ٢ ، ٢ ) ، بَ( ٦ ، ٢ ) ، جَـ( ٢ ، ٨ )  •  نوع التمدد: تكبير",
  },
];

/* =========================================================================
   4. PDF PRINT GENERATION (Exact 2-page A4 Layout with 10mm margins)
   ========================================================================= */

function generateMathG8Ch3PDF(isAnswerKey: boolean) {
  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-math-g8-ch3-${id}`;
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
  const l2 = getHeaderVal("l2", "الصف: الثاني المتوسط");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const letters = ["أ", "ب", "جـ", "د"];

  const htmlContent = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "نموذج أسئلة"} - اختبار الرياضيات ثاني متوسط ف1 - الفصل الثالث</title>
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
      background: #ffffff;
      color: #000000;
      font-family: 'Calibri', 'Segoe UI', Tahoma, sans-serif;
      font-size: 11.5px;
      line-height: 1.35;
      direction: rtl;
    }
    .page-container {
      width: 100%;
      height: 297mm;
      max-height: 297mm;
      padding: 10mm;
      box-sizing: border-box;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-after: always;
      overflow: hidden;
    }
    .page-container:last-child {
      page-break-after: auto;
    }
    .page-content {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .page-break {
      page-break-before: always;
    }
    
    /* Section Headers */
    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1.5px solid #000000;
      padding-bottom: 2px;
      margin-top: 4px;
      margin-bottom: 4px;
    }
    .section-title {
      font-size: 12.5px;
      font-weight: bold;
      color: #000000;
      margin: 0;
      text-decoration: underline;
    }
    .grade-badge {
      display: flex;
      border: 1px solid #000000;
      border-radius: 3px;
      overflow: hidden;
      font-size: 10px;
      font-weight: bold;
    }
    .grade-label {
      background: #f1f5f9;
      padding: 1px 6px;
      border-left: 1px solid #000000;
    }
    .grade-value {
      padding: 1px 8px;
    }

    /* MCQ Box Styles */
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 4px;
      margin-bottom: 3.5px;
      overflow: hidden;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .mcq-title-row {
      background: #f8fafc;
      padding: 2.5px 6px;
      font-weight: bold;
      font-size: 11px;
      border-bottom: 1px solid #cbd5e1;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .mcq-options-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      background: #ffffff;
    }
    .mcq-option-cell {
      padding: 2.5px 4px;
      display: flex;
      align-items: center;
      gap: 3px;
      font-size: 10.5px;
      border-right: 1px solid #cbd5e1;
    }
    .mcq-option-cell:first-child {
      border-right: none;
    }
    .badge-circle {
      width: 15px;
      height: 15px;
      border-radius: 50%;
      border: 1px solid #000000;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 9px;
      font-weight: bold;
      flex-shrink: 0;
    }
    .badge-circle.correct {
      background-color: #16a34a;
      border-color: #16a34a;
      color: #ffffff;
    }
    .mcq-option-cell.correct-bg {
      background-color: #dcfce7;
      color: #15803d;
      font-weight: bold;
    }

    /* Math Horizontal Fraction */
    .math-frac {
      display: inline-flex;
      flex-direction: column;
      vertical-align: middle;
      text-align: center;
      font-size: 0.9em;
      line-height: 1.05;
      margin: 0 1px;
      direction: ltr;
    }
    .math-frac-num {
      border-bottom: 1px solid currentColor;
      padding-bottom: 0.5px;
      display: block;
    }
    .math-frac-den {
      padding-top: 0.5px;
      display: block;
    }

    /* Table Styles */
    table.tf-table {
      width: 100%;
      border-collapse: collapse;
      text-align: center;
      border: 1px solid #000000;
      margin-top: 2px;
      font-size: 11px;
    }
    table.tf-table th {
      background: #f1f5f9;
      border: 1px solid #000000;
      padding: 3px 6px;
      font-weight: bold;
    }
    table.tf-table td {
      border: 1px solid #000000;
      padding: 3px 6px;
    }

    /* Fill in Blanks */
    .fb-box {
      border: 1px solid #000000;
      border-radius: 4px;
      padding: 4px 8px;
      margin-bottom: 3.5px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11px;
      font-weight: bold;
      break-inside: avoid !important;
    }
    .fb-answer {
      color: #15803d;
      font-weight: bold;
      font-size: 11px;
    }

    /* Problem Boxes */
    .prob-box {
      border: 1px solid #000000;
      border-radius: 4px;
      padding: 5px 8px;
      margin-bottom: 4px;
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

    /* Footer Bars */
    .footer-bar {
      border-top: 1px solid #cbd5e1;
      padding-top: 2px;
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      color: #64748b;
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
      
      <!-- Official Exam Header (3 Columns) -->
      <table style="width: 100%; border-collapse: collapse; border: 1.5px solid #000000; text-align: center; margin-bottom: 4px;">
        <tbody>
          <tr>
            <td style="width: 28%; border: 1.5px solid #000000; padding: 3px 6px; vertical-align: middle; text-align: right; line-height: 1.3;" rowspan="3">
              <div>${r1}</div>
              <div>${r2}</div>
              <div>${r3}</div>
              <div>${r4}</div>
            </td>
            <td style="width: 44%; border: 1.5px solid #000000; padding: 3px 6px; vertical-align: middle; text-align: center;" rowspan="3">
              <img src="/loog.png" alt="Vision 2030" style="display: block; margin: 0 auto 2px auto; max-width: 90px; height: auto;" />
              <div style="font-size: 12px; font-weight: bold;">
                ${m1}
              </div>
              ${isAnswerKey ? `
                <div style="display: inline-block; margin-top: 2px; padding: 1px 10px; border: 1.5px solid #16a34a; background: #dcfce7; color: #15803d; font-size: 10.5px; font-weight: bold; border-radius: 3px;">
                  [ نموذج الإجابة ]
                </div>
              ` : ''}
            </td>
            <td style="width: 28%; border: 1.5px solid #000000; padding: 2px 6px; text-align: right; vertical-align: middle;">${l1}</td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 2px 6px; text-align: right; vertical-align: middle;">${l2}</td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 2px 6px; text-align: right; vertical-align: middle;">${l3}</td>
          </tr>
        </tbody>
      </table>

      <div style="border-bottom: 2px solid #000000; margin-bottom: 4px;"></div>

      <!-- Question 1: MCQs (10 items - 10 marks) -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : اختر الإجابة الصحيحة فيما يأتي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">١٠</span>
        </div>
      </div>

      ${mcqQuestions.map((q) => {
        const isOpt2Fraction = q.id === 2;
        const isOpt4Fraction = q.id === 4;
        const isOpt7Fraction = q.id === 7;
        const isOpt9Fraction = q.id === 9;

        let qText = q.questionText;
        if (q.id === 2) {
          qText = 'حل التناسب التالي: <span class="math-frac"><span class="math-frac-num">س</span><span class="math-frac-den">١٥</span></span> = <span class="math-frac"><span class="math-frac-num">٤</span><span class="math-frac-den">٥</span></span> هو :';
        } else if (q.id === 7) {
          qText = 'مثلثان متشابهان، عامل المقياس بينهما هو <span class="math-frac"><span class="math-frac-num">٢</span><span class="math-frac-den">٥</span></span>، فإذا كان محيط المثلث الأصغر يساوي ٢٤ سم، فإن محيط المثلث الأكبر يساوي :';
        } else if (q.id === 9) {
          qText = 'أُجري تمدد للشكل الرباعي أ ب جـ د بعامل مقياس ك = <span class="math-frac"><span class="math-frac-num">٣</span><span class="math-frac-den">٤</span></span>، فإن هذا التمدد يمثل :';
        }

        return `
          <div class="mcq-box">
            <div class="mcq-title-row">
              <span>${toArabicDigits(q.id)} : ${qText}</span>
            </div>
            <div class="mcq-options-grid">
              ${q.options.map((opt, optIdx) => {
                const isCorrect = isAnswerKey && optIdx === q.correctAnswerIndex;
                let optContent = opt;
                if (isOpt4Fraction) {
                  if (opt === "١/٣") optContent = '<span class="math-frac"><span class="math-frac-num">١</span><span class="math-frac-den">٣</span></span>';
                  else if (opt === "١/٣٠") optContent = '<span class="math-frac"><span class="math-frac-num">١</span><span class="math-frac-den">٣٠</span></span>';
                  else if (opt === "١/٣٠٠") optContent = '<span class="math-frac"><span class="math-frac-num">١</span><span class="math-frac-den">٣٠٠</span></span>';
                  else if (opt === "١/٣٠٠٠") optContent = '<span class="math-frac"><span class="math-frac-num">١</span><span class="math-frac-den">٣٠٠٠</span></span>';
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

      <!-- Question 2: True / False (4 items - 4 marks) -->
      <div class="section-header" style="margin-top: 4px;">
        <h3 class="section-title">السؤال الثاني : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      <table class="tf-table">
        <thead>
          <tr>
            <th style="width: 35px;">م</th>
            <th style="text-align: right; padding-right: 8px;">العبارة</th>
            <th style="width: 70px;">العلامة</th>
          </tr>
        </thead>
        <tbody>
          ${trueFalseQuestions.map((tf) => `
            <tr>
              <td style="font-weight: bold;">${toArabicDigits(tf.id)}</td>
              <td style="text-align: right; font-weight: bold; padding-right: 8px;">${tf.statement}</td>
              <td style="font-weight: bold; font-size: 13px; color: ${isAnswerKey ? (tf.correctAnswer ? "#16a34a" : "#dc2626") : "#000000"};">
                ${isAnswerKey ? `( ${tf.correctAnswer ? "✓" : "✗"} )` : `( &nbsp;&nbsp;&nbsp;&nbsp; )`}
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>

    </div>

    <!-- Page 1 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة الرياضيات - الصف الثاني المتوسط - الفصل الثالث: التناسب والتشابه</span>
      <span>الصفحة ( ١ ) من ( ٢ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2 : QUESTION 3 (3 BLANKS) + QUESTION 4 (3 PROBLEMS) + FOOTER NOTE     -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">
      
      <!-- Question 3: Fill in Blanks (3 items - 3 marks) -->
      <div class="section-header">
        <h3 class="section-title">السؤال الثالث : أكمل الفراغات التالية بما يناسبها :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 4px; margin-bottom: 6px;">
        <div class="fb-box">
          <div>١ : حل التناسب <span class="math-frac"><span class="math-frac-num">٧</span><span class="math-frac-den">س</span></span> = <span class="math-frac"><span class="math-frac-num">٢١</span><span class="math-frac-den">١٥</span></span> هو :</div>
          <div>${isAnswerKey ? '<span class="fb-answer">س = ٥</span>' : "...................."}</div>
        </div>
        <div class="fb-box">
          <div>٢ : إذا كان مقياس خريطة هو ١ سم = ٢٠ كلم، فإن عامل المقياس بوحدات موحدة هو :</div>
          <div>${isAnswerKey ? '<span class="fb-answer"><span class="math-frac"><span class="math-frac-num">١</span><span class="math-frac-den">٢٠٠٠٠٠٠</span></span></span>' : "...................."}</div>
        </div>
        <div class="fb-box">
          <div>٣ : إحداثيات النقطة م( ٤ ، -٦ ) بعد إجراء تمدد مركزه نقطة الأصل وعامل مقياسه <span class="math-frac"><span class="math-frac-num">١</span><span class="math-frac-den">٢</span></span> هي :</div>
          <div>${isAnswerKey ? '<span class="fb-answer">مَ( ٢ ، -٣ )</span>' : "...................."}</div>
        </div>
      </div>

      <!-- Question 4: Problem Solving (3 items - 3 marks) -->
      <div class="section-header" style="margin-top: 2px;">
        <h3 class="section-title">السؤال الرابع : أجب عن المسائل التطبيقية التالية موضحاً خطوات الحل :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      <!-- Problem (A): Similar Triangles -->
      <div class="prob-box">
        <div class="prob-title">
          أ - المثلثان أدناه متشابهان ( △ أ ب جـ ~ △ س ص ع ). اكتب تناسباً وأوجد طول الضلع المجهول ( ف ) :
        </div>
        
        <div style="background: #ffffff; padding: 2px; text-align: center; border-bottom: 1px solid #cbd5e1; margin-bottom: 4px;">
          <svg width="260" height="95" viewBox="0 0 460 170" style="display: block; margin: 0 auto;">
            {/* Triangle 1: أ ب جـ (8cm height, 6cm base) */}
            <polygon points="55,130 55,58 109,130" fill="#eff6ff" stroke="#0284c7" stroke-width="2" />
            <rect x="55" y="118" width="12" height="12" fill="none" stroke="#0284c7" stroke-width="1.2" />
            <circle cx="55" cy="58" r="3" fill="#0284c7" />
            <text x="55" y="44" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">أ</text>
            <circle cx="55" cy="130" r="3" fill="#0284c7" />
            <text x="40" y="142" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">ب</text>
            <circle cx="109" cy="130" r="3" fill="#0284c7" />
            <text x="122" y="142" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">جـ</text>
            <text x="24" y="98" font-size="13" font-weight="bold" fill="#0369a1" text-anchor="end">٨ سم</text>
            <text x="82" y="156" font-size="13" font-weight="bold" fill="#0369a1" text-anchor="middle">٦ سم</text>

            {/* Similarity Badge */}
            <g transform="translate(180, 80)">
              <rect x="-35" y="-18" width="70" height="36" rx="18" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" />
              <text x="0" y="6" font-size="22" font-weight="bold" fill="#475569" text-anchor="middle" dominant-baseline="middle">~</text>
            </g>

            {/* Triangle 2: س ص ع (12cm height, 9cm base) */}
            <polygon points="270,130 270,22 351,130" fill="#f0fdf4" stroke="#16a34a" stroke-width="2" />
            <rect x="270" y="115" width="15" height="15" fill="none" stroke="#16a34a" stroke-width="1.2" />
            <circle cx="270" cy="22" r="3" fill="#16a34a" />
            <text x="270" y="12" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">س</text>
            <circle cx="270" cy="130" r="3" fill="#16a34a" />
            <text x="254" y="142" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">ص</text>
            <circle cx="351" cy="130" r="3" fill="#16a34a" />
            <text x="366" y="142" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">ع</text>
            <text x="238" y="80" font-size="13" font-weight="bold" fill="#15803d" text-anchor="end">١٢ سم</text>
            <text x="311" y="156" font-size="13" font-weight="bold" fill="#dc2626" text-anchor="middle">ف = ؟</text>
          </svg>
        </div>

        ${isAnswerKey ? `
          <div class="prob-answer-key">
            <div>• كتابة التناسب من تشابه المثلثين: <span class="math-frac"><span class="math-frac-num">أ ب</span><span class="math-frac-den">س ص</span></span> = <span class="math-frac"><span class="math-frac-num">ب جـ</span><span class="math-frac-den">ص ع</span></span>  ⇐  <span class="math-frac"><span class="math-frac-num">٨</span><span class="math-frac-den">١٢</span></span> = <span class="math-frac"><span class="math-frac-num">٦</span><span class="math-frac-den">ف</span></span></div>
            <div>• الضرب التبادلي: ٨ × ف = ١٢ × ٦  ⇐  ٨ف = ٧٢  ⇐  ف = <b>٩ سم</b></div>
          </div>
        ` : `
          <div style="border-bottom: 1px dotted #94a3b8; height: 16px;"></div>
          <div style="border-bottom: 1px dotted #94a3b8; height: 16px;"></div>
        `}
      </div>

      <!-- Problem (B): Indirect Measurement -->
      <div class="prob-box">
        <div class="prob-title">
          ب - مسألة واقعية (قياس غير مباشر): وجد طالب طوله ١,٥ م أن طول ظله ٢ م، وفي الوقت نفسه كان طول ظل سارية علم في الفناء المدرسي ١٠ م. احسب ارتفاع سارية العلم موضحاً خطوات الحل :
        </div>

        <div style="background: #ffffff; padding: 2px; text-align: center; border-bottom: 1px solid #cbd5e1; margin-bottom: 4px;">
          <svg width="280" height="90" viewBox="0 0 520 180" style="display: block; margin: 0 auto;">
            {/* Sun */}
            <circle cx="60" cy="22" r="12" fill="#f59e0b" />
            {/* Ground */}
            <line x1="40" y1="125" x2="490" y2="125" stroke="#334155" stroke-width="2" />
            {/* Sun Ray */}
            <line x1="115" y1="25" x2="455" y2="126.5" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 3" />
            {/* Flagpole */}
            <line x1="115" y1="125" x2="115" y2="25" stroke="#1e293b" stroke-width="3" />
            <path d="M 115 26 Q 135 22 155 27 Q 150 42 155 48 Q 135 44 115 48 Z" fill="#16a34a" />
            <text x="50" y="80" font-size="13" font-weight="bold" fill="#dc2626" text-anchor="middle">ع = ؟</text>
            {/* Student */}
            <circle cx="385" cy="107" r="3.5" fill="#0f172a" />
            <line x1="385" y1="110" x2="385" y2="125" stroke="#0f172a" stroke-width="2" />
            <text x="365" y="118" font-size="11" font-weight="bold" fill="#334155" text-anchor="end">١,٥ م</text>
            {/* Student Shadow */}
            <line x1="385" y1="138" x2="450" y2="138" stroke="#dc2626" stroke-width="1.5" />
            <text x="417.5" y="152" font-size="11" font-weight="bold" fill="#dc2626" text-anchor="middle">ظل الطالب = ٢ م</text>
            {/* Flagpole Shadow */}
            <line x1="115" y1="162" x2="450" y2="162" stroke="#0284c7" stroke-width="1.5" />
            <text x="282.5" y="176" font-size="12" font-weight="bold" fill="#0369a1" text-anchor="middle">ظل سارية العلم = ١٠ م</text>
          </svg>
        </div>

        ${isAnswerKey ? `
          <div class="prob-answer-key">
            <div>• كتابة التناسب: <span class="math-frac"><span class="math-frac-num">ارتفاع السارية</span><span class="math-frac-den">طول ظلها</span></span> = <span class="math-frac"><span class="math-frac-num">طول الطالب</span><span class="math-frac-den">طول ظله</span></span>  ⇐  <span class="math-frac"><span class="math-frac-num">ع</span><span class="math-frac-den">١٠</span></span> = <span class="math-frac"><span class="math-frac-num">١,٥</span><span class="math-frac-den">٢</span></span></div>
            <div>• الضرب التبادلي: ٢ × ع = ١٠ × ١,٥  ⇐  ٢ع = ١٥  ⇐  ع = <b>٧,٥ م</b></div>
          </div>
        ` : `
          <div style="border-bottom: 1px dotted #94a3b8; height: 16px;"></div>
          <div style="border-bottom: 1px dotted #94a3b8; height: 16px;"></div>
        `}
      </div>

      <!-- Problem (C): Dilation Coordinates -->
      <div class="prob-box">
        <div class="prob-title">
          جـ - تمدد بياني: مثلث رؤوسه أ( ١ ، ١ ) ، ب( ٣ ، ١ ) ، جـ( ١ ، ٤ ). أوجد إحداثيات رؤوس صورته بعد تمدد مركزه نقطة الأصل وعامله ك = ٢ ، ثم حدد نوع التمدد :
        </div>

        ${isAnswerKey ? `
          <div class="prob-answer-key">
            <div>• قاعدة التمدد: ( س ، ص )  ⇐  ( ٢س ، ٢ص )</div>
            <div>• الإحداثيات الناتجة: <b>أَ( ٢ ، ٢ )</b> ، <b>بَ( ٦ ، ٢ )</b> ، <b>جَـ( ٢ ، ٨ )</b></div>
            <div>• نوع التمدد: بما أن ك = ٢ > ١ فإن التمدد يمثل: <b>تكبير</b></div>
          </div>
        ` : `
          <div style="border-bottom: 1px dotted #94a3b8; height: 16px;"></div>
          <div style="border-bottom: 1px dotted #94a3b8; height: 16px;"></div>
        `}
      </div>

    </div>

    <!-- Exam Ending Footer Note (AGENTS.md Rule 11) -->
    <div style="margin-top: 6px; padding-top: 4px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 11.5px; font-weight: bold; color: #64748b;">
      ${isAnswerKey ? "تم بحمد الله • نموذج الإجابة" : "انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح"}
    </div>

    <!-- Page 2 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة الرياضيات - الصف الثاني المتوسط - الفصل الثالث: التناسب والتشابه</span>
      <span>الصفحة ( ٢ ) من ( ٢ )</span>
    </div>
  </div>

</body>
</html>`;

  const printWindow = window.open("", "_blank");
  if (printWindow) {
    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 400);
  }
}

/* =========================================================================
   5. INTERACTIVE REACT COMPONENT (SCREEN VIEW)
   ========================================================================= */

function MathG8Ch3Page() {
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
        onClick={() => generateMathG8Ch3PDF(true)}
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
        onClick={() => generateMathG8Ch3PDF(false)}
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
          pageId="math-g8-ch3"
          subject="الرياضيات"
          grade="الثاني المتوسط"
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
                          onClick={() => handleSelectOption(q.id, optIdx)}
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

                  {/* Optional SVG Figures */}
                  {prob.hasFigure && prob.figureType === "triangles" && (
                    <div
                      style={{
                        padding: "10px",
                        backgroundColor: "#f8fafc",
                        border: "1px solid #e2e8f0",
                        borderRadius: "6px",
                        marginBottom: "10px",
                      }}
                    >
                      <SimilarTrianglesSVG />
                    </div>
                  )}

                  {prob.hasFigure && prob.figureType === "measurement" && (
                    <div
                      style={{
                        padding: "10px",
                        backgroundColor: "#f8fafc",
                        border: "1px solid #e2e8f0",
                        borderRadius: "6px",
                        marginBottom: "10px",
                      }}
                    >
                      <IndirectMeasurementSVG />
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

