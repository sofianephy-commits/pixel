import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/math-g9-m1")({
  head: () => ({
    meta: [
      { title: "اختبار رياضيات ثالث متوسط الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة الرياضيات للصف الثالث المتوسط - الفترة الأولى - الفصل الدراسي الأول للعام الدراسي 1448 هـ" },
    ],
  }),
  component: MathG9M1Page,
});

/* =========================================
   1. DATA & DATA STRUCTURES
   ========================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// Component for horizontal fractions in Math (AGENTS.md rule)
const MathFraction = ({ num, den }: { num: React.ReactNode; den: React.ReactNode }) => (
  <span style={{ display: "inline-flex", flexDirection: "column", verticalAlign: "middle", textAlign: "center", padding: "0 4px", fontSize: "0.95em", lineHeight: "1.1" }}>
    <span style={{ borderBottom: "1.5px solid currentColor", paddingBottom: "1px", display: "block" }}>{num}</span>
    <span style={{ paddingTop: "1px", display: "block" }}>{den}</span>
  </span>
);

/* =========================================
   2. HIGH-PRECISION SVG BADGES & DRAWINGS
   ========================================= */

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

// Drawing for Question 9 Option (B): Parabola opening to the left
const Q9ParabolaSVG = () => (
  <svg width="105" height="105" viewBox="0 0 140 140" style={{ display: "block", margin: "0 auto" }}>
    {/* 6x6 Grid */}
    {Array.from({ length: 7 }).map((_, i) => (
      <React.Fragment key={i}>
        <line x1={16 + 18 * i} y1="16" x2={16 + 18 * i} y2="124" stroke="#cbd5e1" strokeWidth="1" />
        <line x1="16" y1={16 + 18 * i} x2="124" y2={16 + 18 * i} stroke="#cbd5e1" strokeWidth="1" />
      </React.Fragment>
    ))}
    {/* Axes */}
    <line x1="8" y1="70" x2="132" y2="70" stroke="#000000" strokeWidth="2" />
    <line x1="70" y1="132" x2="70" y2="8" stroke="#000000" strokeWidth="2" />
    <text x="128" y="66" fontSize="12" fontWeight="bold" fontFamily="Calibri">س</text>
    <text x="64" y="10" fontSize="12" fontWeight="bold" fontFamily="Calibri">ص</text>
    {/* Curve: vertex at (2,0) -> (106, 70), ends at (-1, 2) -> (52, 34) and (-1, -2) -> (52, 106) */}
    <path d="M 52 34 Q 112 70 52 106" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

// Drawing for Question 9 Option (C): Mapping Diagram
const Q9MappingSVG = () => (
  <svg width="115" height="105" viewBox="0 0 150 130" style={{ display: "block", margin: "0 auto" }}>
    <defs>
      <marker id="map-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#000000" />
      </marker>
    </defs>
    {/* Pill for Range (ص) on left */}
    <rect x="15" y="15" width="40" height="100" rx="12" fill="#ffffff" stroke="#000000" strokeWidth="1.5" />
    <text x="35" y="10" textAnchor="middle" fontSize="13" fontWeight="bold" fontFamily="Calibri">ص</text>
    <text x="35" y="36" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#dc2626" fontFamily="Calibri">٣-</text>
    <text x="35" y="62" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#dc2626" fontFamily="Calibri">٤</text>
    <text x="35" y="88" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#dc2626" fontFamily="Calibri">٠</text>
    <text x="35" y="112" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#dc2626" fontFamily="Calibri">٤-</text>

    {/* Pill for Domain (س) on right */}
    <rect x="95" y="15" width="40" height="100" rx="12" fill="#ffffff" stroke="#000000" strokeWidth="1.5" />
    <text x="115" y="10" textAnchor="middle" fontSize="13" fontWeight="bold" fontFamily="Calibri">س</text>
    <text x="115" y="36" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#dc2626" fontFamily="Calibri">١</text>
    <text x="115" y="62" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#dc2626" fontFamily="Calibri">٥</text>
    <text x="115" y="88" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#dc2626" fontFamily="Calibri">٧</text>
    <text x="115" y="112" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#dc2626" fontFamily="Calibri">٦</text>

    {/* Arrows from right (س) to left (ص) */}
    {/* 1 -> 4 */}
    <line x1="95" y1="36" x2="57" y2="58" stroke="#000000" strokeWidth="1.5" markerEnd="url(#map-arrow)" />
    {/* 5 -> 0 */}
    <line x1="95" y1="62" x2="57" y2="84" stroke="#000000" strokeWidth="1.5" markerEnd="url(#map-arrow)" />
    {/* 7 -> -4 */}
    <line x1="95" y1="88" x2="57" y2="108" stroke="#000000" strokeWidth="1.5" markerEnd="url(#map-arrow)" />
    {/* Note: 6 has no arrow */}
  </svg>
);

// Drawing for Question 9 Option (D): Scatter Plot (The actual Function)
const Q9ScatterSVG = () => (
  <svg width="105" height="105" viewBox="0 0 140 140" style={{ display: "block", margin: "0 auto" }}>
    {/* 6x6 Grid */}
    {Array.from({ length: 7 }).map((_, i) => (
      <React.Fragment key={i}>
        <line x1={16 + 18 * i} y1="16" x2={16 + 18 * i} y2="124" stroke="#cbd5e1" strokeWidth="1" />
        <line x1="16" y1={16 + 18 * i} x2="124" y2={16 + 18 * i} stroke="#cbd5e1" strokeWidth="1" />
      </React.Fragment>
    ))}
    {/* Axes */}
    <line x1="8" y1="70" x2="132" y2="70" stroke="#000000" strokeWidth="2" />
    <line x1="70" y1="132" x2="70" y2="8" stroke="#000000" strokeWidth="2" />
    <text x="128" y="66" fontSize="12" fontWeight="bold" fontFamily="Calibri">س</text>
    <text x="64" y="10" fontSize="12" fontWeight="bold" fontFamily="Calibri">ص</text>
    {/* 4 Points: (-2, 0), (-1, -1), (1, 2), (2, -2) */}
    <circle cx="34" cy="70" r="4.5" fill="#dc2626" />
    <circle cx="52" cy="88" r="4.5" fill="#dc2626" />
    <circle cx="88" cy="34" r="4.5" fill="#dc2626" />
    <circle cx="106" cy="106" r="4.5" fill="#dc2626" />
  </svg>
);

// High-precision Drawing for Questions 14-17: Coordinate Plane with lines ل, ك, ت
const Q14To17LinesSVG = () => (
  <svg width="200" height="200" viewBox="0 0 240 240" style={{ display: "block", margin: "0 auto", border: "1.5px solid #000000", background: "#ffffff" }}>
    <defs>
      <marker id="arrow-blue" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1d4ed8" />
      </marker>
      <marker id="arrow-red" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#dc2626" />
      </marker>
      <marker id="arrow-green" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#16a34a" />
      </marker>
      <marker id="arrow-black" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#000000" />
      </marker>
    </defs>

    {/* 8x8 Grid: step = 25px, padding = 20px */}
    {Array.from({ length: 9 }).map((_, i) => (
      <React.Fragment key={i}>
        <line x1={20 + 25 * i} y1="20" x2={20 + 25 * i} y2="220" stroke="#cbd5e1" strokeWidth="1" />
        <line x1="20" y1={20 + 25 * i} x2="220" y2={20 + 25 * i} stroke="#cbd5e1" strokeWidth="1" />
      </React.Fragment>
    ))}

    {/* Main Axes: Origin (0,0) at (120, 170) */}
    {/* X Axis */}
    <line x1="8" y1="170" x2="232" y2="170" stroke="#000000" strokeWidth="2.5" markerStart="url(#arrow-black)" markerEnd="url(#arrow-black)" />
    <text x="222" y="160" fontSize="15" fontWeight="bold" fontFamily="Calibri">س</text>

    {/* Y Axis */}
    <line x1="120" y1="232" x2="120" y2="8" stroke="#000000" strokeWidth="2.5" markerStart="url(#arrow-black)" markerEnd="url(#arrow-black)" />
    <text x="96" y="20" fontSize="16" fontWeight="bold" fontFamily="Calibri">ص</text>

    {/* Line ت (Green): Vertical at x = -3 (which is 120 - 3*25 = 45) */}
    <line x1="45" y1="222" x2="45" y2="18" stroke="#16a34a" strokeWidth="3" markerStart="url(#arrow-green)" markerEnd="url(#arrow-green)" />
    <text x="24" y="38" fontSize="18" fontWeight="bold" fill="#16a34a" fontFamily="Calibri">ت</text>

    {/* Line ل (Blue): y = 2x + 4. Passes through (0, 4) -> (120, 70) and (-2, 0) -> (70, 170) */}
    <line x1="42" y1="226" x2="146" y2="18" stroke="#1d4ed8" strokeWidth="3" markerStart="url(#arrow-blue)" markerEnd="url(#arrow-blue)" />
    <text x="105" y="68" fontSize="18" fontWeight="bold" fill="#1d4ed8" fontFamily="Calibri">ل</text>

    {/* Line ك (Red): y = x - 1. Passes through (0, -1) -> (120, 195) and (1, 0) -> (145, 170) */}
    <line x1="92" y1="223" x2="223" y2="92" stroke="#dc2626" strokeWidth="3" markerStart="url(#arrow-red)" markerEnd="url(#arrow-red)" />
    <text x="212" y="65" fontSize="18" fontWeight="bold" fill="#dc2626" fontFamily="Calibri">ك</text>
  </svg>
);

// High-precision Number line for Question 2(B): |2q + 7| = 3
const NumberLineSVG = ({ isAnswerKey = false }: { isAnswerKey?: boolean }) => {
  const ticks = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
  const startX = 50;
  const step = 42;

  return (
    <svg width="100%" height="60" viewBox="0 0 520 60" style={{ display: "block", margin: "10px auto 0 auto" }}>
      <defs>
        <marker id="nl-arrow-left" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 9 1.5 L 1 5 L 9 8.5 z" fill="#000000" />
        </marker>
        <marker id="nl-arrow-right" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#000000" />
        </marker>
      </defs>

      {/* Main Axis Line */}
      <line x1="12" y1="25" x2="508" y2="25" stroke="#000000" strokeWidth="2.5" markerStart="url(#nl-arrow-left)" markerEnd="url(#nl-arrow-right)" />

      {/* Boundary ticks */}
      <line x1={startX - step} y1="19" x2={startX - step} y2="31" stroke="#000000" strokeWidth="1.5" />
      <line x1={startX + 10 * step + step} y1="19" x2={startX + 10 * step + step} y2="31" stroke="#000000" strokeWidth="1.5" />

      {/* Labeled Tick marks */}
      {ticks.map((val, idx) => {
        const x = startX + idx * step;
        const isSolution = val === -5 || val === -2;
        const arabicText = val < 0 ? `${Math.abs(val)}-` : String(val);

        return (
          <React.Fragment key={val}>
            <line x1={x} y1="17" x2={x} y2="33" stroke="#000000" strokeWidth="2" />
            <text x={x} y="48" textAnchor="middle" fontSize="14" fontWeight="bold" fontFamily="Calibri">
              {toArabicDigits(arabicText)}
            </text>
            {isAnswerKey && isSolution && (
              <circle cx={x} cy="25" r="7" fill="#dc2626" stroke="#000000" strokeWidth="1.5" />
            )}
          </React.Fragment>
        );
      })}
    </svg>
  );
};

/* =========================================
   3. EXAM QUESTIONS DATA
   ========================================= */

// Question 1: MCQs (16 items)
const mathMCQs = [
  {
    id: 1,
    questionText: "١- العبارة التي تمثل متطابقة هي :",
    options: [
      "٧ س + ١ = ١ + ٧ س",
      "٢ س + ٥ = س + ١",
      "٢ س + ٥ = ٩",
      "س + ٣ = ٤ س",
    ],
    correctAnswer: "٧ س + ١ = ١ + ٧ س",
    correctIndex: 0,
    explanation: "المتطابقة هي معادلة تكون صحيحة دائماً لجميع قيم المتغير، والمعادلة (٧ س + ١ = ١ + ٧ س) تمثل خاصية الإبدال في الجمع، والطرفان متطابقان تماماً.",
  },
  {
    id: 2,
    questionText: (
      <span>
        ٢- مجموعة حل المعادلة جـ = ١٥ ÷ ٣ × ٥ - ٢<sup>٤</sup> :
      </span>
    ),
    options: ["{ ٨ }", "{ ٩ }", "{ ١٤ }", "{ ١٣ }"],
    correctAnswer: "{ ٩ }",
    correctIndex: 1,
    explanation: "حسب ترتيب العمليات الحسابية: أولاً نقسم ١٥ ÷ ٣ = ٥، ثم نضرب في ٥ فيكون الناتج ٢٥، ثم نحسب الأس ٢⁴ = ١٦، وأخيراً نطرح: ٢٥ - ١٦ = ٩. إذن مجموعة الحل هي { ٩ }.",
  },
  {
    id: 3,
    questionText: "٣- معدل التغير في الجدول المقابل يساوي :",
    hasTable: true,
    tableData: {
      x: ["٣", "٥", "٧", "٩"],
      y: ["١", "٦", "١١", "١٦"],
    },
    options: ["٢/٥", "٥/٢", "٥", "٢"],
    optionsDisplay: [
      <MathFraction key="opt0" num="٢" den="٥" />,
      <MathFraction key="opt1" num="٥" den="٢" />,
      "٥",
      "٢",
    ],
    correctAnswer: "٥/٢",
    correctIndex: 1,
    explanation: "معدل التغير = التغير في ص ÷ التغير في س = (٦ - ١) ÷ (٥ - ٣) = ٥ ÷ ٢ = ٥/٢.",
  },
  {
    id: 4,
    questionText: (
      <span>
        ٤- حل المعادلة <MathFraction num="٢" den="٣" /> س = ٦ :
      </span>
    ),
    options: ["٤", "٥", "٦", "٩"],
    correctAnswer: "٩",
    correctIndex: 3,
    explanation: "بالضرب في النظير الضربي للمعامل وهو (٣/٢): س = ٦ × (٣/٢) = ١٨/٢ = ٩.",
  },
  {
    id: 5,
    questionText: "٥- ميل المستقيم المار بالنقطتين ( ٠ ، ١ ) ، ( ٦ ، ٧ ) :",
    options: ["١٤", "٥", "١", "٧"],
    correctAnswer: "١",
    correctIndex: 2,
    explanation: "قانون الميل: م = (ص٢ - ص١) ÷ (س٢ - س١) = (٧ - ١) ÷ (٦ - ٠) = ٦ ÷ ٦ = ١.",
  },
  {
    id: 6,
    questionText: "٦- ثلاثة أعداد صحيحة فردية متتالية مجموعها ٧٥ أكبر عدد من هذه الأعداد هو :",
    options: ["٢٧", "٢٣", "٢٥", "٢٩"],
    correctAnswer: "٢٧",
    correctIndex: 0,
    explanation: "نفرض الأعداد: ن ، ن+٢ ، ن+٤. مجموعها: ٣ ن + ٦ = ٧٥ ← ٣ ن = ٦٩ ← ن = ٢٣. إذن الأعداد هي ٢٣ ، ٢٥ ، ٢٧ وأكبرها هو ٢٧.",
  },
  {
    id: 7,
    questionText: "٧- حل المعادلة ٥ ( س - ١ ) = ٤٠ - ١٠ س :",
    options: ["٣", "٢", "٥", "٤"],
    correctAnswer: "٣",
    correctIndex: 0,
    explanation: "بفك الأقواس: ٥ س - ٥ = ٤٠ - ١٠ س ← ٥ س + ١٠ س = ٤٠ + ٥ ← ١٥ س = ٤٥ ← س = ٣.",
  },
  {
    id: 8,
    questionText: "٨- احسب قيمة العبارة | ٥ ع - س | + | ص - ٤ | عندما س = -١ ، ص = ٣ ، ع = ٢ :",
    options: ["١٠", "١١", "١٢", "١٣"],
    correctAnswer: "١٢",
    correctIndex: 2,
    explanation: "بالتعويض: | ٥(٢) - (-١) | + | ٣ - ٤ | = | ١٠ + ١ | + | -١ | = | ١١ | + ١ = ١١ + ١ = ١٢.",
  },
  {
    id: 9,
    questionText: "٩- أي العلاقات التالية يمثل دالة ؟",
    isVisualQuestion: true,
    options: ["أ", "ب", "جـ", "د"],
    correctAnswer: "د",
    correctIndex: 3,
    explanation: "التمثيل البياني بالنقاط (د) هو الوحيد الذي يمثل دالة، لأنه بتطبيق اختبار الخط الرأسي على النقاط { (-٢ ، ٠) ، (-١ ، -١) ، (١ ، ٢) ، (٢ ، -٢) } لا يمر أي خط رأسي بأكثر من نقطة واحدة، وكل عنصر في المجال ارتبط بعنصر واحد فقط في المدى. بينما (أ) ليست دالة لتكرار س = ١، و(ب) قطع مكافئ أفقي يفشل في اختبار الخط الرأسي، و(جـ) العنصر ٦ في المجال لم يرتبط بأي عنصر.",
  },
  {
    id: 10,
    questionText: "١٠- في العلاقة { ( ٥ ، ٢ ) ، ( -٢ ، ٣ ) ، ( ٥ ، -٢ ) ، ( ١ ، -٢ ) } المجال هو :",
    options: [
      "{ ٢ ، ٣ ، -٢ }",
      "{ ٥ ، -١ ، -٢ }",
      "{ ٥ ، ١ ، -٢ }",
      "{ ٥ ، ٢ ، -٢ }",
    ],
    correctAnswer: "{ ٥ ، ١ ، -٢ }",
    correctIndex: 2,
    explanation: "المجال هو مجموعة المساقط الأولى (الإحداثيات السينية) دون تكرار: { ٥ ، -٢ ، ١ }.",
  },
  {
    id: 11,
    questionText: "١١- ما مجموعة حل المعادلة | ع + ١٥ | = -٨ ؟",
    options: ["{ -٢٣ ، -٧ }", "{ ٧ ، ٢٣ }", "{ -٧ }", "∅"],
    correctAnswer: "∅",
    correctIndex: 3,
    explanation: "القيمة المطلقة لأي مقدار تعبر عن مسافة ولا يمكن أن تكون سالبة أبداً، لذا فالمعادلة ليس لها حل ومجموعة حلها هي المجموعة الخالية ∅.",
  },
  {
    id: 12,
    questionText: "١٢- أوجد الحد النوني للمتتابعة ٢١ ، ٣٤ ، ٤٧ ، ٦٠ ، ...... :",
    options: [
      "أ ن = ٨ - ١٣ ن",
      "أ ن = ١٣ ن - ٨",
      "أ ن = ٨ + ١٣ ن",
      "أ ن = ١٣ - ٨ ن",
    ],
    correctAnswer: "أ ن = ٨ + ١٣ ن",
    correctIndex: 2,
    explanation: "الحد الأول أ١ = ٢١، وأساس المتتابعة د = ٣٤ - ٢١ = ١٣. صيغة الحد النوني: أ ن = أ١ + (ن - ١) د = ٢١ + ١٣(ن - ١) = ٢١ + ١٣ ن - ١٣ = ٨ + ١٣ ن.",
  },
  {
    id: 14,
    questionText: "١٤- أي المستقيمات مقطعه الصادي -١ ؟",
    options: ["ك", "ل", "ت", "ل ، ت"],
    correctAnswer: "ك",
    correctIndex: 0,
    explanation: "المستقيم (ك) المرسوم باللون الأحمر يقطع محور الصادات عند النقطة (٠ ، -١) إذن مقطعه الصادي -١.",
  },
  {
    id: 15,
    questionText: "١٥- أي المستقيمات هو تمثيل بياني للمعادلة: ص = ٢ س + ٤ ؟",
    options: ["ك ، ت", "ك", "ت", "ل"],
    correctAnswer: "ل",
    correctIndex: 3,
    explanation: "المعادلة ص = ٢ س + ٤ مقطعها الصادي هو ٤ وميلها ٢، وهو المستقيم (ل) باللون الأزرق المار بالنقطتين (٠ ، ٤) و (-٢ ، ٠).",
  },
  {
    id: 16,
    questionText: "١٦- أي المستقيمات لا يمثل دالة ؟",
    options: ["ك ، ل", "ك", "ت", "ل"],
    correctAnswer: "ت",
    correctIndex: 2,
    explanation: "المستقيم (ت) خط رأسي عمودي يوازي محور الصادات عند س = -٣، والخط الرأسي يقطع في عدد لا نهائي من النقاط فلا يمثل دالة باختبار الخط الرأسي.",
  },
  {
    id: 17,
    questionText: "١٧- أي المستقيمات ميله غير معرف ؟",
    options: ["ك ، ل", "ك", "ت", "ل"],
    correctAnswer: "ت",
    correctIndex: 2,
    explanation: "المستقيم الرأسي العمودي (ت) التغير الأفقي له يساوي صفراً، والقسمة على صفر غير معرفة، لذا ميله غير معرف.",
  },
];

// Question 2 (A): True/False (8 items)
const trueFalseItems = [
  {
    id: 1,
    statement: "الأعداد ن ، ن+١ ، ن+٢ ،.... تكون أعداد صحيحة متتالية حيث ن عدد فردي.",
    correctAnswer: true,
    explanation: "صحيحة: الأعداد الصحيحة المتتالية تزيد بمقدار ١ دائماً سواء كان العدد الأول ن فردياً أو زوجياً.",
  },
  {
    id: 2,
    statement: "حل المعادلة ٢ س = ١٨ فإن س - ٧ = ٢ .",
    correctAnswer: true,
    explanation: "صحيحة: ٢ س = ١٨ يعني س = ٩، وبالتعويض: ٩ - ٧ = ٢.",
  },
  {
    id: 3,
    statement: "المعادلة ٣ ( س - ١ ) = ٣ س + ٧ ليس لها حل.",
    correctAnswer: true,
    explanation: "صحيحة: ٣ س - ٣ = ٣ س + ٧ ← -٣ = ٧ (عبارة مستحيلة)، إذن ليس لها حل ومجموعة الحل ∅.",
  },
  {
    id: 4,
    statement: "إذا كانت | س | = ٨ فإن س = ٨ أو س = -٨ .",
    correctAnswer: true,
    explanation: "صحيحة: هذا هو التعريف الرياضي المباشر لمعادلة القيمة المطلقة.",
  },
  {
    id: 5,
    statement: "في المستوى الإحداثي تحدد كل نقطة بإحداثي سيني أو إحداثي صادي.",
    correctAnswer: false,
    explanation: "خاطئة: تحدد كل نقطة بزوج مرتب يجمع إحداثي سيني وإحداثي صادي معاً (س ، ص)، وليس أحدهما فقط.",
  },
  {
    id: 6,
    statement: "تسمى الدالة التي تمثل بيانياً بنقاط غير متصلة بالدالة المتصلة.",
    correctAnswer: false,
    explanation: "خاطئة: الدالة التي تمثل بنقاط منفصلة تسمى دالة منفصلة، بينما المتصلة تمثل بخط أو منحنى متصل دون انقطاع.",
  },
  {
    id: 7,
    statement: "الحد الثامن في المتتابعة الحسابية ١ ، ٥ ، ٩ ، ... هو ٢٩ .",
    correctAnswer: true,
    explanation: "صحيحة: الحد الأول = ١، والأساس = ٤. الحد الثامن = ١ + (٧ × ٤) = ١ + ٢٨ = ٢٩.",
  },
  {
    id: 8,
    statement: "أساس المتتابعة ٧ ، ١٢ ، ١٧ ، ... هو ٥ .",
    correctAnswer: true,
    explanation: "صحيحة: الأساس د = ١٢ - ٧ = ٥.",
  },
];

/* =========================================
   4. PDF GENERATION LOGIC
   ========================================= */

function generateMathG9M1PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار.");
    return;
  }

  const titleSuffix = isAnswerKey ? "نموذج الإجابة" : "الأسئلة";

  const renderBadgeSVGHTML = (letter: string, highlight: boolean, size = 18) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" style="display: inline-block; vertical-align: middle; flex-shrink: 0; margin-left: 4px;">
      <circle cx="12" cy="12" r="10.5" fill="${highlight ? '#16a34a' : '#ffffff'}" stroke="${highlight ? '#16a34a' : '#000000'}" stroke-width="1.5" />
      <text x="12" y="12.8" text-anchor="middle" dominant-baseline="central" fill="${highlight ? '#ffffff' : '#000000'}" font-size="13" font-weight="bold" font-family="'Calibri', sans-serif">${letter}</text>
    </svg>
  `;

  const html = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>اختبار رياضيات ثالث متوسط - الفترة الأولى - ${titleSuffix}</title>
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
      margin-bottom: 3px;
      font-size: 11.5px;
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
      margin-bottom: 2px;
      padding-bottom: 1px;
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
      border: 1.5px solid #000000;
      border-radius: 3px;
      overflow: hidden;
      font-size: 11px;
      font-weight: bold;
    }
    .grade-label {
      background: #f1f5f9;
      padding: 1px 5px;
      border-left: 1.5px solid #000000;
    }
    .grade-value {
      padding: 1px 6px;
    }

    /* MCQ Question Box */
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 3px;
      margin-bottom: 2.5px;
      page-break-inside: avoid;
      break-inside: avoid;
      overflow: hidden;
    }
    .mcq-question-bar {
      background: #f1f5f9;
      padding: 2px 6px;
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
      padding: 2px 4px;
      font-size: 11.5px;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      gap: 4px;
      text-align: center;
      direction: rtl;
    }

    /* Tables */
    .custom-table {
      width: 100%;
      border-collapse: collapse;
      margin: 2px 0;
      font-size: 11.5px;
      page-break-inside: avoid;
      break-inside: avoid;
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

    /* Math fraction formatting */
    .math-frac {
      display: inline-flex;
      flex-direction: column;
      vertical-align: middle;
      text-align: center;
      padding: 0 3px;
      font-size: 0.95em;
      line-height: 1.1;
    }
    .math-frac-num {
      border-bottom: 1.5px solid currentColor;
      padding-bottom: 1px;
    }
    .math-frac-den {
      padding-top: 1px;
    }

    /* Footer Bar */
    .footer-bar {
      margin-top: 2px;
      padding-top: 2px;
      border-top: 1px dashed #64748b;
      display: flex;
      justify-content: space-between;
      font-size: 10.5px;
      color: #334155;
      font-weight: bold;
    }

    .prompt-box {
      border: 1.5px solid #000000;
      border-radius: 4px;
      background: #ffffff;
      margin-top: 2px;
      padding: 4px 8px;
    }
  </style>
</head>
<body>

  <!-- ========================================================================= -->
  <!-- PAGE 1: EXAM HEADER + QUESTION 1 (MCQ 1 TO 12)                            -->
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
            <div style="font-weight: bold; font-size: 14px;">اختبار مادة الرياضيات</div>
            <div style="font-size: 12.5px; font-weight: bold; color: #1e293b;">الصف الثالث المتوسط</div>
            <div style="font-size: 11.5px;">الفصل الدراسي الأول - الفترة الأولى ١٤٤٨ هـ</div>
            <div style="display: inline-block; margin-top: 2px; padding: 1px 12px; border: 1.5px solid #000000; font-weight: bold; border-radius: 3px; background: ${isAnswerKey ? "#dcfce7" : "#f8fafc"}; color: ${isAnswerKey ? "#15803d" : "#000000"}; font-size: 11.5px;">
              ${isAnswerKey ? "[ نموذج الإجابة ]" : "الزمن: ساعة ونصف"}
            </div>
          </td>
          <td style="width: 32%; text-align: left; line-height: 1.35;">
            <div>اسم الطالب: ....................................</div>
            <div>رقم الجلوس: ....................................</div>
            <div>الصف: ثالث متوسط / ......</div>
            <div>الدرجة الكلية: ( ٢٠ ) درجة</div>
          </td>
        </tr>
      </table>

      <div style="border-bottom: 2px solid #000000; margin-bottom: 3px;"></div>

      <!-- Question 1 Header -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : اختر الإجابة الصحيحة ( كل فقرة نصف درجة ) :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٨</span>
        </div>
      </div>

      <!-- MCQs 1 to 12 -->
      ${mathMCQs
        .slice(0, 12)
        .map((q) => {
          let questionTitle = "";
          if (q.id === 2) {
            questionTitle = "٢- مجموعة حل المعادلة جـ = ١٥ ÷ ٣ × ٥ - ٢<sup>٤</sup> :";
          } else if (q.id === 4) {
            questionTitle = "٤- حل المعادلة <span class='math-frac'><span class='math-frac-num'>٢</span><span class='math-frac-den'>٣</span></span> س = ٦ :";
          } else {
            questionTitle = typeof q.questionText === "string" ? q.questionText : "";
          }

          return `
          <div class="mcq-box">
            <div class="mcq-question-bar">
              <span>${questionTitle}</span>
              ${q.hasTable ? `
                <table style="border-collapse: collapse; margin: 0 6px; font-size: 11px;">
                  <tr>
                    <td style="border: 1px solid #000; padding: 1px 5px; background: #bbf7d0; font-weight: bold;">س</td>
                    ${q.tableData!.x.map(v => `<td style="border: 1px solid #000; padding: 1px 5px;">${v}</td>`).join("")}
                  </tr>
                  <tr>
                    <td style="border: 1px solid #000; padding: 1px 5px; background: #bbf7d0; font-weight: bold;">ص</td>
                    ${q.tableData!.y.map(v => `<td style="border: 1px solid #000; padding: 1px 5px;">${v}</td>`).join("")}
                  </tr>
                </table>
              ` : ""}
            </div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
                .map((opt, idx) => {
                  const isCorrect = idx === q.correctIndex;
                  const optHighlight = isAnswerKey && isCorrect;
                  const letter = ["أ", "ب", "جـ", "د"][idx];
                  let displayText = opt;

                  if (q.id === 3) {
                    if (idx === 0) displayText = "<span class='math-frac'><span class='math-frac-num'>٢</span><span class='math-frac-den'>٥</span></span>";
                    if (idx === 1) displayText = "<span class='math-frac'><span class='math-frac-num'>٥</span><span class='math-frac-den'>٢</span></span>";
                  }

                  if (q.id === 9) {
                    if (idx === 0) {
                      displayText = `
                        <table style="width: 58px; border-collapse: collapse; font-size: 9.5px; margin: 1px auto;">
                          <tr style="background: #e2e8f0; font-weight: bold;">
                            <td style="border: 1px solid #000; padding: 0 2px;">ص</td>
                            <td style="border: 1px solid #000; padding: 0 2px;">س</td>
                          </tr>
                          <tr><td style="border: 1px solid #000;">٢-</td><td style="border: 1px solid #000;">١</td></tr>
                          <tr><td style="border: 1px solid #000;">١</td><td style="border: 1px solid #000;">٣</td></tr>
                          <tr><td style="border: 1px solid #000;">٤-</td><td style="border: 1px solid #000;">٥</td></tr>
                          <tr><td style="border: 1px solid #000;">٦</td><td style="border: 1px solid #000;">١</td></tr>
                        </table>
                      `;
                    }
                    if (idx === 1) {
                      displayText = `
                        <svg width="55" height="55" viewBox="0 0 140 140" style="display: block; margin: 0 auto;">
                          ${[0,1,2,3,4,5,6].map(i => `<line x1="${16+18*i}" y1="16" x2="${16+18*i}" y2="124" stroke="#cbd5e1" stroke-width="1"/><line x1="16" y1="${16+18*i}" x2="124" y2="${16+18*i}" stroke="#cbd5e1" stroke-width="1"/>`).join("")}
                          <line x1="8" y1="70" x2="132" y2="70" stroke="#000" stroke-width="2"/>
                          <line x1="70" y1="132" x2="70" y2="8" stroke="#000" stroke-width="2"/>
                          <text x="126" y="66" font-size="12" font-weight="bold" font-family="Calibri">س</text>
                          <text x="64" y="12" font-size="12" font-weight="bold" font-family="Calibri">ص</text>
                          <path d="M 52 34 Q 112 70 52 106" fill="none" stroke="#2563eb" stroke-width="2.5"/>
                        </svg>
                      `;
                    }
                    if (idx === 2) {
                      displayText = `
                        <svg width="65" height="55" viewBox="0 0 150 130" style="display: block; margin: 0 auto;">
                          <rect x="15" y="15" width="40" height="100" rx="10" fill="#fff" stroke="#000" stroke-width="1.5"/>
                          <text x="35" y="10" text-anchor="middle" font-size="12" font-weight="bold" font-family="Calibri">ص</text>
                          <text x="35" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626" font-family="Calibri">٣-</text>
                          <text x="35" y="62" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626" font-family="Calibri">٤</text>
                          <text x="35" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626" font-family="Calibri">٠</text>
                          <text x="35" y="112" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626" font-family="Calibri">٤-</text>
                          <rect x="95" y="15" width="40" height="100" rx="10" fill="#fff" stroke="#000" stroke-width="1.5"/>
                          <text x="115" y="10" text-anchor="middle" font-size="12" font-weight="bold" font-family="Calibri">س</text>
                          <text x="115" y="36" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626" font-family="Calibri">١</text>
                          <text x="115" y="62" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626" font-family="Calibri">٥</text>
                          <text x="115" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626" font-family="Calibri">٧</text>
                          <text x="115" y="112" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626" font-family="Calibri">٦</text>
                          <line x1="95" y1="36" x2="57" y2="58" stroke="#000" stroke-width="1.5"/>
                          <polygon points="57,58 63,55 62,61" fill="#000"/>
                          <line x1="95" y1="62" x2="57" y2="84" stroke="#000" stroke-width="1.5"/>
                          <polygon points="57,84 63,81 62,87" fill="#000"/>
                          <line x1="95" y1="88" x2="57" y2="108" stroke="#000" stroke-width="1.5"/>
                          <polygon points="57,108 63,105 62,111" fill="#000"/>
                        </svg>
                      `;
                    }
                    if (idx === 3) {
                      displayText = `
                        <svg width="55" height="55" viewBox="0 0 140 140" style="display: block; margin: 0 auto;">
                          ${[0,1,2,3,4,5,6].map(i => `<line x1="${16+18*i}" y1="16" x2="${16+18*i}" y2="124" stroke="#cbd5e1" stroke-width="1"/><line x1="16" y1="${16+18*i}" x2="124" y2="${16+18*i}" stroke="#cbd5e1" stroke-width="1"/>`).join("")}
                          <line x1="8" y1="70" x2="132" y2="70" stroke="#000" stroke-width="2"/>
                          <line x1="70" y1="132" x2="70" y2="8" stroke="#000" stroke-width="2"/>
                          <text x="126" y="66" font-size="12" font-weight="bold" font-family="Calibri">س</text>
                          <text x="64" y="12" font-size="12" font-weight="bold" font-family="Calibri">ص</text>
                          <circle cx="34" cy="70" r="4" fill="#dc2626"/>
                          <circle cx="52" cy="88" r="4" fill="#dc2626"/>
                          <circle cx="88" cy="34" r="4" fill="#dc2626"/>
                          <circle cx="106" cy="106" r="4" fill="#dc2626"/>
                        </svg>
                      `;
                    }
                  }

                  return `
                  <div class="mcq-option" style="
                    border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                    background: ${optHighlight ? "#dcfce7" : "transparent"};
                    color: ${optHighlight ? "#15803d" : "#000000"};
                    font-weight: ${optHighlight ? "bold" : "normal"};
                    padding: ${q.id === 9 ? "1px 2px" : "2px 4px"};
                    direction: rtl;
                  ">
                    ${renderBadgeSVGHTML(letter, optHighlight, 18)}
                    <span>${displayText}</span>
                  </div>
                `;
                })
                .join("")}
            </div>
          </div>
        `;
        })
        .join("")}

    </div>

    <!-- Page 1 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة الرياضيات - الصف الثالث المتوسط - الفصل الدراسي الأول</span>
      <span>الصفحة ( ١ ) من ( ٢ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: Q1 (14 TO 17 WITH FIGURE) + Q2 (TRUE/FALSE) + Q2 (PROBLEM SOLVING)-->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- Section Header for Questions 14-17 (No recurring تابع subheaders per AGENTS.md rule) -->
      <div class="section-header" style="margin-top: 0;">
        <h3 class="section-title">مستعملاً الشكل المجاور أجب عن الأسئلة (١٤ - ١٧) :</h3>
      </div>

      <!-- Layout with Figure on left and Q14-17 on right -->
      <div style="display: flex; gap: 8px; align-items: stretch; margin-bottom: 3px;">
        <!-- Left: High Precision SVG Plot -->
        <div style="width: 175px; display: flex; align-items: center; justify-content: center; border: 1px solid #000; border-radius: 4px; padding: 2px; background: #ffffff;">
          <svg width="155" height="155" viewBox="0 0 240 240" style="display: block;">
            <!-- 8x8 Grid -->
            ${Array.from({ length: 9 }).map((_, i) => `
              <line x1="${20 + 25 * i}" y1="20" x2="${20 + 25 * i}" y2="220" stroke="#cbd5e1" stroke-width="1" />
              <line x1="20" y1="${20 + 25 * i}" x2="220" y2="${20 + 25 * i}" stroke="#cbd5e1" stroke-width="1" />
            `).join("")}
            <!-- X Axis -->
            <line x1="8" y1="170" x2="232" y2="170" stroke="#000000" stroke-width="2.5" />
            <text x="222" y="160" font-size="15" font-weight="bold" font-family="Calibri">س</text>
            <!-- Y Axis -->
            <line x1="120" y1="232" x2="120" y2="8" stroke="#000000" stroke-width="2.5" />
            <text x="96" y="20" font-size="16" font-weight="bold" font-family="Calibri">ص</text>
            <!-- Line ت (Green) -->
            <line x1="45" y1="222" x2="45" y2="18" stroke="#16a34a" stroke-width="3" />
            <text x="24" y="38" font-size="18" font-weight="bold" fill="#16a34a" font-family="Calibri">ت</text>
            <!-- Line ل (Blue) -->
            <line x1="42" y1="226" x2="146" y2="18" stroke="#1d4ed8" stroke-width="3" />
            <text x="105" y="68" font-size="18" font-weight="bold" fill="#1d4ed8" font-family="Calibri">ل</text>
            <!-- Line ك (Red) -->
            <line x1="92" y1="223" x2="223" y2="92" stroke="#dc2626" stroke-width="3" />
            <text x="212" y="65" font-size="18" font-weight="bold" fill="#dc2626" font-family="Calibri">ك</text>
          </svg>
        </div>

        <!-- Right: Questions 14 to 17 -->
        <div style="flex: 1; display: flex; flex-direction: column; gap: 2.5px;">
          ${mathMCQs
            .slice(12)
            .map((q) => {
              return `
              <div class="mcq-box" style="margin-bottom: 0;">
                <div class="mcq-question-bar" style="font-size: 11.5px; padding: 1.5px 5px;">${q.questionText}</div>
                <div class="mcq-options-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
                  ${q.options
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
                        padding: 1px 3px;
                        direction: rtl;
                      ">
                        ${renderBadgeSVGHTML(letter, optHighlight, 16)}
                        <span>${opt}</span>
                      </div>
                    `;
                    })
                    .join("")}
                </div>
              </div>
            `;
            })
            .join("")}
        </div>
      </div>

      <!-- Question 2 (A): True/False Header -->
      <div class="section-header" style="margin-top: 3px;">
        <h3 class="section-title">السؤال الثاني : (أ) ضع علامة ( ✓ ) أمام العبارات الصحيحة وعلامة ( ✗ ) أمام العبارات الخاطئة :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      <table class="custom-table" style="margin: 2px 0;">
        <tr>
          <th style="width: 6%;">م</th>
          <th style="width: 82%;">العبارة</th>
          <th style="width: 12%;">العلامة</th>
        </tr>
        ${trueFalseItems
          .map(
            (tf) => `
          <tr>
            <td>${tf.id}</td>
            <td style="text-align: right; padding-right: 8px;">${tf.statement}</td>
            <td style="font-weight: bold; font-size: 13px; color: ${isAnswerKey ? (tf.correctAnswer ? "#15803d" : "#dc2626") : "#000000"};">
              ${isAnswerKey ? (tf.correctAnswer ? "✓" : "✗") : "( &nbsp;&nbsp; )"}
            </td>
          </tr>
        `
          )
          .join("")}
      </table>

      <!-- Question 2 (B): Equation solving & Number Line -->
      <div class="section-header" style="margin-top: 3px;">
        <h3 class="section-title">السؤال الثاني : (ب) حل المعادلة التالية، ومثّل مجموعة الحل بيانياً :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      <div class="prompt-box" style="padding: 3px 6px;">
        <div style="font-weight: bold; font-size: 13.5px; margin-bottom: 2px; text-align: center;">
          | ٢ ق + ٧ | = ٣
        </div>

        ${
          isAnswerKey
            ? `
          <div style="font-size: 11.5px; line-height: 1.35; color: #15803d; font-weight: bold; background: #f0fdf4; border: 1px solid #86efac; border-radius: 4px; padding: 3px 8px;">
            <div>• الحالة الأولى: ٢ ق + ٧ = ٣ &nbsp;←&nbsp; ٢ ق = ٣ - ٧ = -٤ &nbsp;←&nbsp; <b>ق = -٢</b></div>
            <div>• الحالة الثانية: ٢ ق + ٧ = -٣ &nbsp;←&nbsp; ٢ ق = -٣ - ٧ = -١٠ &nbsp;←&nbsp; <b>ق = -٥</b></div>
            <div>• مجموعة الحل هي: <b>{ -٥ ، -٢ }</b></div>
          </div>
        `
            : `
          <div style="border-bottom: 1.5px dotted #94a3b8; height: 15px;"></div>
          <div style="border-bottom: 1.5px dotted #94a3b8; height: 15px;"></div>
          <div style="border-bottom: 1.5px dotted #94a3b8; height: 15px;"></div>
        `
        }

        <!-- Number line -->
        <div style="margin-top: 3px;">
          <svg width="100%" height="45" viewBox="0 0 520 50" style="display: block; margin: 0 auto;">
            <line x1="12" y1="20" x2="508" y2="20" stroke="#000000" stroke-width="2.5" />
            <!-- Boundary ticks -->
            <line x1="8" y1="14" x2="8" y2="26" stroke="#000000" stroke-width="1.5" />
            <line x1="512" y1="14" x2="512" y2="26" stroke="#000000" stroke-width="1.5" />
            ${[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((val, idx) => {
              const x = 50 + idx * 42;
              const isSolution = val === -5 || val === -2;
              const arabicText = val < 0 ? `${Math.abs(val)}-` : String(val);
              return `
                <line x1="${x}" y1="13" x2="${x}" y2="27" stroke="#000000" stroke-width="2" />
                <text x="${x}" y="40" text-anchor="middle" font-size="12" font-weight="bold" font-family="Calibri">${toArabicDigits(arabicText)}</text>
                ${isAnswerKey && isSolution ? `<circle cx="${x}" cy="20" r="6" fill="#dc2626" stroke="#000000" stroke-width="1.5" />` : ""}
              `;
            }).join("")}
          </svg>
        </div>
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

/* =========================================
   5. MAIN REACT COMPONENT
   ========================================= */

function MathG9M1Page() {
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
        onClick={() => generateMathG9M1PDF(true)}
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
        onClick={() => generateMathG9M1PDF(false)}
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

      {/* Main Container */}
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
        {/* Exam Header */}
        <ExamHeader
          title="اختبار مادة الرياضيات - الصف الثالث المتوسط"
          subtitle="الفترة الأولى - الفصل الدراسي الأول للعام الدراسي ١٤٤٨ هـ"
          grade="الدرجة الكلية: ( ٢٠ ) درجة"
        />

        {/* Separator Line */}
        <div style={{ borderBottom: "2px solid #000000", margin: "20px 0" }} />

        {/* =================================================================
            السؤال الأول : اختر الإجابة الصحيحة (كل فقرة نصف درجة)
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
              السؤال الأول : اختر الإجابة الصحيحة ( كل فقرة نصف درجة ) :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٨</div>
            </div>
          </div>

          {/* First 12 MCQs */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "20px" }}>
            {mathMCQs.slice(0, 12).map((q) => {
              const isRevealed = showAllAnswers || revealedItems[`q1_${q.id}`];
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
                      padding: "10px 16px",
                      fontWeight: "bold",
                      fontSize: "15.5px",
                      borderBottom: "1px solid #cbd5e1",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
                    <span>{q.questionText}</span>
                    {q.hasTable && (
                      <table style={{ borderCollapse: "collapse", background: "#ffffff", margin: "4px 0" }}>
                        <tbody>
                          <tr>
                            <td style={{ border: "1px solid #000", padding: "3px 10px", background: "#bbf7d0", fontWeight: "bold" }}>س</td>
                            {q.tableData!.x.map((val) => (
                              <td key={val} style={{ border: "1px solid #000", padding: "3px 10px", textAlign: "center" }}>{val}</td>
                            ))}
                          </tr>
                          <tr>
                            <td style={{ border: "1px solid #000", padding: "3px 10px", background: "#bbf7d0", fontWeight: "bold" }}>ص</td>
                            {q.tableData!.y.map((val) => (
                              <td key={val} style={{ border: "1px solid #000", padding: "3px 10px", textAlign: "center" }}>{val}</td>
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    )}
                  </div>

                  {/* Special Visual Options for Q9 */}
                  {q.isVisualQuestion ? (
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        background: "#ffffff",
                        padding: "10px",
                        gap: "8px",
                      }}
                    >
                      {/* Option A: Table */}
                      <div
                        style={{
                          border: "1px solid #cbd5e1",
                          borderRadius: "4px",
                          padding: "6px",
                          textAlign: "center",
                          background: isRevealed && q.correctIndex === 0 ? "#f0fdf4" : "#ffffff",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "4px" }}>
                          <McqBadgeSVG letter="أ" isHighlighted={isRevealed && q.correctIndex === 0} size={20} />
                        </div>
                        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
                          <thead>
                            <tr style={{ background: "#e0f2fe" }}>
                              <th style={{ border: "1px solid #000", padding: "2px" }}>ص</th>
                              <th style={{ border: "1px solid #000", padding: "2px" }}>س</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr><td style={{ border: "1px solid #000" }}>٢-</td><td style={{ border: "1px solid #000" }}>١</td></tr>
                            <tr><td style={{ border: "1px solid #000" }}>١</td><td style={{ border: "1px solid #000" }}>٣</td></tr>
                            <tr><td style={{ border: "1px solid #000" }}>٤-</td><td style={{ border: "1px solid #000" }}>٥</td></tr>
                            <tr><td style={{ border: "1px solid #000" }}>٦</td><td style={{ border: "1px solid #000" }}>١</td></tr>
                          </tbody>
                        </table>
                      </div>

                      {/* Option B: Parabola */}
                      <div
                        style={{
                          border: "1px solid #cbd5e1",
                          borderRadius: "4px",
                          padding: "6px",
                          textAlign: "center",
                          background: isRevealed && q.correctIndex === 1 ? "#f0fdf4" : "#ffffff",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "4px" }}>
                          <McqBadgeSVG letter="ب" isHighlighted={isRevealed && q.correctIndex === 1} size={20} />
                        </div>
                        <Q9ParabolaSVG />
                      </div>

                      {/* Option C: Mapping Diagram */}
                      <div
                        style={{
                          border: "1px solid #cbd5e1",
                          borderRadius: "4px",
                          padding: "6px",
                          textAlign: "center",
                          background: isRevealed && q.correctIndex === 2 ? "#f0fdf4" : "#ffffff",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "4px" }}>
                          <McqBadgeSVG letter="جـ" isHighlighted={isRevealed && q.correctIndex === 2} size={20} />
                        </div>
                        <Q9MappingSVG />
                      </div>

                      {/* Option D: Scatter Plot (Correct) */}
                      <div
                        style={{
                          border: isRevealed && q.correctIndex === 3 ? "2px solid #16a34a" : "1px solid #cbd5e1",
                          borderRadius: "4px",
                          padding: "6px",
                          textAlign: "center",
                          background: isRevealed && q.correctIndex === 3 ? "#f0fdf4" : "#ffffff",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", marginBottom: "4px" }}>
                          <McqBadgeSVG letter="د" isHighlighted={isRevealed && q.correctIndex === 3} size={20} />
                          {isRevealed && <span style={{ fontWeight: "bold", color: "#16a34a", fontSize: "12px" }}>دالة ✓</span>}
                        </div>
                        <Q9ScatterSVG />
                      </div>
                    </div>
                  ) : (
                    /* Regular MCQs Option Grid */
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: `repeat(${q.options.length}, 1fr)`,
                        background: "#ffffff",
                        direction: "rtl",
                      }}
                    >
                      {q.options.map((opt, optIdx) => {
                        const isCorrect = optIdx === q.correctIndex;
                        const isHighlighted = isRevealed && isCorrect;
                        const displayOption = q.optionsDisplay ? q.optionsDisplay[optIdx] : opt;

                        return (
                          <div
                            key={optIdx}
                            style={{
                              padding: "10px 14px",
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
                            <span>{displayOption}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Math Explanation box (AGENTS.md Rule 6: Strictly included for Mathematics) */}
                  {isRevealed && (
                    <div
                      style={{
                        backgroundColor: "#ecfdf5",
                        borderTop: "1px solid #a7f3d0",
                        padding: "8px 16px",
                        fontSize: "14px",
                        color: "#065f46",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "6px",
                      }}
                    >
                      <span style={{ fontWeight: "bold", whiteSpace: "nowrap" }}>💡 الشرح والتوضيح:</span>
                      <span>{q.explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Section for Questions 14-17 (Using the Coordinate Plane Figure) */}
          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "16px",
              background: "#f8fafc",
              marginBottom: "16px",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "12px", color: "#1e293b" }}>
              مستعملاً الشكل المجاور للمستقيمات ( ل ، ك ، ت ) :
            </div>

            <div style={{ display: "flex", gap: "20px", alignItems: "flex-start", flexWrap: "wrap" }}>
              {/* Figure */}
              <div style={{ width: "220px", margin: "0 auto" }}>
                <Q14To17LinesSVG />
              </div>

              {/* Questions 14, 15, 16, 17 */}
              <div style={{ flex: 1, minWidth: "280px", display: "flex", flexDirection: "column", gap: "10px" }}>
                {mathMCQs.slice(12).map((q) => {
                  const isRevealed = showAllAnswers || revealedItems[`q1_${q.id}`];
                  return (
                    <div
                      key={q.id}
                      onClick={() => toggleItem(`q1_${q.id}`)}
                      style={{
                        border: "1px solid #000000",
                        borderRadius: "6px",
                        overflow: "hidden",
                        background: "#ffffff",
                        cursor: "pointer",
                      }}
                    >
                      <div style={{ background: "#f1f5f9", padding: "6px 12px", fontWeight: "bold", fontSize: "14px", borderBottom: "1px solid #cbd5e1" }}>
                        {q.questionText}
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: `repeat(${q.options.length}, 1fr)`, direction: "rtl" }}>
                        {q.options.map((opt, optIdx) => {
                          const isCorrect = optIdx === q.correctIndex;
                          const isHighlighted = isRevealed && isCorrect;
                          return (
                            <div
                              key={optIdx}
                              style={{
                                padding: "6px 8px",
                                textAlign: "center",
                                borderRight: optIdx !== 0 ? "1px solid #e2e8f0" : "none",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                direction: "rtl",
                                gap: "6px",
                                fontWeight: isHighlighted ? "bold" : "normal",
                                color: isHighlighted ? "#15803d" : "#000",
                                background: isHighlighted ? "#f0fdf4" : "transparent",
                                fontSize: "13.5px",
                              }}
                            >
                              <McqBadgeSVG
                                letter={["أ", "ب", "جـ", "د"][optIdx]}
                                isHighlighted={isHighlighted}
                                size={18}
                              />
                              <span>{opt}</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Explanation */}
                      {isRevealed && (
                        <div
                          style={{
                            backgroundColor: "#ecfdf5",
                            borderTop: "1px solid #a7f3d0",
                            padding: "6px 12px",
                            fontSize: "13px",
                            color: "#065f46",
                          }}
                        >
                          💡 <b>الشرح:</b> {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثاني : (أ) صح أو خطأ (٤ درجات)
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
              السؤال الثاني : (أ) ضع علامة ( ✓ ) أمام العبارات الصحيحة وعلامة ( ✗ ) أمام العبارات الخاطئة :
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
                {trueFalseItems.map((tf) => {
                  const isRevealed = showAllAnswers || revealedItems[`tf_${tf.id}`];
                  return (
                    <React.Fragment key={tf.id}>
                      <tr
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
                      {/* Math Explanation for True/False */}
                      {isRevealed && (
                        <tr>
                          <td colSpan={3} style={{ border: "1px solid #000", padding: "6px 14px", textAlign: "right", fontSize: "13.5px", background: "#f8fafc", color: "#334155" }}>
                            💡 <b>الشرح:</b> {tf.explanation}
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
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثاني : (ب) حل المعادلة التالية ومثل بيانياً (٣ درجات)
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
              السؤال الثاني : (ب) حل المعادلة التالية، ومثّل مجموعة الحل بيانياً :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٣</div>
            </div>
          </div>

          <div
            onClick={() => toggleItem("q2_part_b")}
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "20px 24px",
              background: "#ffffff",
              cursor: "pointer",
            }}
          >
            {/* Equation Header */}
            <div style={{ fontSize: "20px", fontWeight: "bold", textAlign: "center", color: "#1e293b", marginBottom: "16px" }}>
              | ٢ ق + ٧ | = ٣
            </div>

            {/* Solution Steps Box */}
            {(showAllAnswers || revealedItems["q2_part_b"]) ? (
              <div
                style={{
                  background: "#f0fdf4",
                  border: "1.5px solid #86efac",
                  borderRadius: "6px",
                  padding: "16px 20px",
                  marginBottom: "16px",
                  color: "#166534",
                  fontSize: "16px",
                  lineHeight: "1.8",
                }}
              >
                <div style={{ fontWeight: "bold", marginBottom: "6px" }}>خطوات الحل النموذجية المعتمدة:</div>
                <div>
                  <b>• الحالة الأولى (الموجبة):</b> ٢ ق + ٧ = ٣ &nbsp;←&nbsp; ٢ ق = ٣ - ٧ = -٤ &nbsp;←&nbsp; ق = -٤ ÷ ٢ = <b style={{ color: "#dc2626" }}>-٢</b>
                </div>
                <div>
                  <b>• الحالة الثانية (السالبة):</b> ٢ ق + ٧ = -٣ &nbsp;←&nbsp; ٢ ق = -٣ - ٧ = -١٠ &nbsp;←&nbsp; ق = -١٠ ÷ ٢ = <b style={{ color: "#dc2626" }}>-٥</b>
                </div>
                <div style={{ marginTop: "6px", fontWeight: "bold" }}>
                  • مجموعة الحل هي: <span style={{ background: "#dcfce7", padding: "2px 10px", borderRadius: "4px", border: "1px solid #16a34a" }}>{`{ -٥ ، -٢ }`}</span>
                </div>
              </div>
            ) : (
              <div style={{ padding: "10px 0" }}>
                <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "24px" }} />
                <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "24px" }} />
                <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "24px" }} />
              </div>
            )}

            {/* High Precision Number Line */}
            <div style={{ marginTop: "12px", textAlign: "center" }}>
              <div style={{ fontSize: "14px", fontWeight: "bold", color: "#475569", marginBottom: "4px" }}>
                التمثيل البياني لمجموعة الحل على خط الأعداد:
              </div>
              <NumberLineSVG isAnswerKey={showAllAnswers || revealedItems["q2_part_b"]} />
            </div>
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
