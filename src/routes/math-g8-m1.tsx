import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g8-m1")({
  head: () => ({
    meta: [
      { title: "اختبار رياضيات ثاني متوسط الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة الرياضيات للصف الثاني المتوسط - الفترة الأولى - الفصل الدراسي الأول للعام الدراسي 1448 هـ" },
    ],
  }),
  component: MathG8M1Page,
});

/* =========================================================================
   1. HIGH-PRECISION MATHEMATICAL COMPONENTS (POWERS & ARABIC RADICALS)
   ========================================================================= */

// Component for horizontal fractions in Math (AGENTS.md rule)
const MathFraction = ({ num, den }: { num: React.ReactNode; den: React.ReactNode }) => (
  <span style={{ display: "inline-flex", flexDirection: "column", verticalAlign: "middle", textAlign: "center", padding: "0 4px", fontSize: "0.95em", lineHeight: "1.1" }}>
    <span style={{ borderBottom: "1.5px solid currentColor", paddingBottom: "1px", display: "block" }}>{num}</span>
    <span style={{ paddingTop: "1px", display: "block" }}>{den}</span>
  </span>
);

// Component for Powers: Base is strictly pinned to text baseline, Exponent is elevated to the LEFT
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

// High-Precision Vector SVG Arabic Square Root Radical (Authentic Right Hook + Continuous Vinculum Roof)
const ArabicRadic: React.FC<{
  val: string | number;
  width?: number;
  height?: number;
  fontSize?: number;
}> = ({ val, width, height = 24, fontSize = 15 }) => {
  const str = String(val);
  const w = width || (str.length === 1 ? 34 : str.length === 2 ? 40 : str.length === 3 ? 48 : 56);
  const startX = w - 2;
  const dipX = startX - 7;
  const peakX = startX - 12;
  const textX = (peakX - 2) / 2 + 1;
  const pathD = `M ${startX} 10 L ${startX - 2} 8 L ${dipX} 22 L ${peakX} 3 L 2 3`;

  return (
    <svg
      width={w}
      height={height}
      viewBox={`0 0 ${w} ${height}`}
      style={{ display: "inline-block", verticalAlign: "middle", overflow: "visible", margin: "0 2px" }}
    >
      <path
        d={pathD}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x={textX}
        y="18"
        fontFamily="'Calibri', 'Segoe UI', Tahoma, sans-serif"
        fontSize={fontSize}
        fontWeight="bold"
        textAnchor="middle"
        fill="currentColor"
      >
        {str}
      </text>
    </svg>
  );
};

// High-Precision Vector SVG Arabic Square Root Radical for Fractions
const ArabicRadicFraction: React.FC<{
  num: string | number;
  den: string | number;
}> = ({ num, den }) => (
  <svg
    width="50"
    height="44"
    viewBox="0 0 50 44"
    style={{ display: "inline-block", verticalAlign: "middle", overflow: "visible", margin: "0 2px" }}
  >
    <path
      d="M 48 18 L 45 15 L 40 41 L 33 3 L 2 3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <text
      x="17"
      y="18"
      fontFamily="'Calibri', 'Segoe UI', Tahoma, sans-serif"
      fontSize="15"
      fontWeight="bold"
      textAnchor="middle"
      fill="currentColor"
    >
      {num}
    </text>
    <line x1="4" y1="22" x2="30" y2="22" stroke="currentColor" strokeWidth="1.5" />
    <text
      x="17"
      y="37"
      fontFamily="'Calibri', 'Segoe UI', Tahoma, sans-serif"
      fontSize="15"
      fontWeight="bold"
      textAnchor="middle"
      fill="currentColor"
    >
      {den}
    </text>
  </svg>
);

/* =========================================================================
   2. HIGH-PRECISION SVG DRAWINGS & BADGES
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

// Precision Drawing for Question 3: Right-angled Triangle (Pythagorean Theorem)
const RightTriangleSVG = () => (
  <svg width="220" height="200" viewBox="0 0 240 220" style={{ display: "block", margin: "0 auto" }}>
    {/* Triangle Body: Right angle at (50, 180), top vertex at (50, 30), right vertex at (200, 180) */}
    <polygon points="50,180 50,30 200,180" fill="#f8fafc" stroke="#0284c7" strokeWidth="3" strokeLinejoin="round" />
    
    {/* Right Angle Indicator (Square in rose #e11d48) */}
    <rect x="50" y="162" width="18" height="18" fill="none" stroke="#e11d48" strokeWidth="2.5" />

    {/* Vertical Leg Label: 8 cm */}
    <text x="22" y="112" fontSize="16" fontWeight="bold" fontFamily="Calibri" fill="#000000" textAnchor="middle">
      ٨ سم
    </text>

    {/* Horizontal Leg Label: 6 cm */}
    <text x="125" y="206" fontSize="16" fontWeight="bold" fontFamily="Calibri" fill="#000000" textAnchor="middle">
      ٦ سم
    </text>

    {/* Hypotenuse Label: جـ */}
    <text x="145" y="98" fontSize="20" fontWeight="bold" fontFamily="Calibri" fill="#000000" textAnchor="middle">
      جـ
    </text>
  </svg>
);

/* =========================================================================
   3. EXAM QUESTIONS DATA (GRADE 8 MATH)
   ========================================================================= */

interface MCQItem {
  id: number;
  questionText: React.ReactNode;
  options: (string | React.ReactNode)[];
  optionsDisplay?: React.ReactNode[];
  correctAnswer: string;
  correctIndex: number;
  explanation: React.ReactNode;
  hasTable?: boolean;
}

const mathG8MCQs: MCQItem[] = [
  {
    id: 1,
    questionText: (
      <span>
        ١. اكتب الكسر <MathFraction num="٣" den="٤" /> على صورة كسر عشري =
      </span>
    ),
    options: ["٠٫٧٥", "٠٫٥", "٠٫٨", "٠٫٢٥"],
    correctAnswer: "٠٫٧٥",
    correctIndex: 0,
    explanation: (
      <span>
        بقسمة البسط على المقام: ٣ ÷ ٤ = ٠٫٧٥ (أو بضرب الكسر في ٢٥: <MathFraction num="٧٥" den="١٠٠" /> = ٠٫٧٥).
      </span>
    ),
  },
  {
    id: 2,
    questionText: "٢. اكتب ٠٫٦ على صورة كسر اعتيادي في أبسط صورة =",
    options: ["٣/٥", "٢/٥", "٤/٥", "١/٥"],
    optionsDisplay: [
      <MathFraction key="1" num="٣" den="٥" />,
      <MathFraction key="2" num="٢" den="٥" />,
      <MathFraction key="3" num="٤" den="٥" />,
      <MathFraction key="4" num="١" den="٥" />,
    ],
    correctAnswer: "٣/٥",
    correctIndex: 0,
    explanation: (
      <span>
        ٠٫٦ = <MathFraction num="٦" den="١٠" />، وبالتبسيط بقسمة البسط والمقام على ٢ نحصل على: <MathFraction num="٣" den="٥" />.
      </span>
    ),
  },
  {
    id: 3,
    questionText: (
      <span>
        ٣. اكتب ٣ <MathFraction num="١" den="١١" /> على صورة كسر اعتيادي =
      </span>
    ),
    options: ["٣١/١١", "٣٤/١١", "٣٢/١١", "٣٣/١١"],
    optionsDisplay: [
      <MathFraction key="1" num="٣١" den="١١" />,
      <MathFraction key="2" num="٣٤" den="١١" />,
      <MathFraction key="3" num="٣٢" den="١١" />,
      <MathFraction key="4" num="٣٣" den="١١" />,
    ],
    correctAnswer: "٣٤/١١",
    correctIndex: 1,
    explanation: (
      <span>
        لتحويل العدد الكسري إلى كسر غير فعلي: (٣ × ١١ + ١) ÷ ١١ = (٣٣ + ١) ÷ ١١ = <MathFraction num="٣٤" den="١١" />.
      </span>
    ),
  },
  {
    id: 4,
    questionText: (
      <span>
        ٤. ناتج الضرب في أبسط صورة <MathFraction num="٤" den="٥" /> × <MathFraction num="٣" den="٨" /> =
      </span>
    ),
    options: ["١/٥", "٣/١٠", "٧/١٠", "٣/٨"],
    optionsDisplay: [
      <MathFraction key="1" num="١" den="٥" />,
      <MathFraction key="2" num="٣" den="١٠" />,
      <MathFraction key="3" num="٧" den="١٠" />,
      <MathFraction key="4" num="٣" den="٨" />,
    ],
    correctAnswer: "٣/١٠",
    correctIndex: 1,
    explanation: (
      <span>
        بالتبسيط باختصار ٤ مع ٨: (١ × ٣) ÷ (٥ × ٢) = <MathFraction num="٣" den="١٠" />.
      </span>
    ),
  },
  {
    id: 5,
    questionText: (
      <span>
        ٥. ناتج الطرح في أبسط صورة <MathFraction num="٧" den="٨" /> - <MathFraction num="٣" den="٤" /> =
      </span>
    ),
    options: ["٢/٨", "١/٨", "-١/٢", "٩/٨"],
    optionsDisplay: [
      <MathFraction key="1" num="٢" den="٨" />,
      <MathFraction key="2" num="١" den="٨" />,
      <span>-<MathFraction key="3" num="١" den="٢" /></span>,
      <MathFraction key="4" num="٩" den="٨" />,
    ],
    correctAnswer: "١/٨",
    correctIndex: 1,
    explanation: (
      <span>
        بتوحيد المقامات: <MathFraction num="٣" den="٤" /> = <MathFraction num="٦" den="٨" />، إذن: <MathFraction num="٧" den="٨" /> - <MathFraction num="٦" den="٨" /> = <MathFraction num="١" den="٨" />.
      </span>
    ),
  },
  {
    id: 6,
    questionText: "٦. نكتب العبارة ٢ × ٢ × ٢ × ٣ × ٣ باستعمال الأسس =",
    options: [
      <span><MathPower base="٢" exp="٤" /> × <MathPower base="٣" exp="٣" /></span>,
      <span><MathPower base="٢" exp="٣" /> × <MathPower base="٣" exp="٣" /></span>,
      <span><MathPower base="٢" exp="٢" /> × <MathPower base="٣" exp="٣" /></span>,
      <span><MathPower base="٢" exp="٣" /> × <MathPower base="٣" exp="٢" /></span>,
    ],
    correctAnswer: "٢^٣ × ٣^٢",
    correctIndex: 3,
    explanation: (
      <span>
        تكرر ضرب العدد ٢ ثلاث مرات فيكون <MathPower base="٢" exp="٣" />، وتكرر ضرب العدد ٣ مرتين فيكون <MathPower base="٣" exp="٢" />، فالعبارة هي: <MathPower base="٢" exp="٣" /> × <MathPower base="٣" exp="٢" /> (الخيار د).
      </span>
    ),
  },
  {
    id: 7,
    questionText: (
      <span>
        ٧. ناتج القسمة في أبسط صورة <MathFraction num="٢" den="٣" /> ÷ <MathFraction num="٣" den="٤" /> =
      </span>
    ),
    options: ["٩/٨", "٣/٨", "٨/٩", "٤/٩"],
    optionsDisplay: [
      <MathFraction key="1" num="٩" den="٨" />,
      <MathFraction key="2" num="٣" den="٨" />,
      <MathFraction key="3" num="٨" den="٩" />,
      <MathFraction key="4" num="٤" den="٩" />,
    ],
    correctAnswer: "٨/٩",
    correctIndex: 2,
    explanation: (
      <span>
        نحول القسمة إلى ضرب في مقلوب الكسر الثاني: <MathFraction num="٢" den="٣" /> × <MathFraction num="٤" den="٣" /> = <MathFraction num="٨" den="٩" />.
      </span>
    ),
  },
  {
    id: 8,
    questionText: (
      <span>
        ٨. ناتج الجمع في أبسط صورة -<MathFraction num="٣" den="٤" /> + <MathFraction num="١" den="٤" /> =
      </span>
    ),
    options: ["٣/٨", "١/٨", "-١/٢", "٩/٨"],
    optionsDisplay: [
      <MathFraction key="1" num="٣" den="٨" />,
      <MathFraction key="2" num="١" den="٨" />,
      <span>-<MathFraction key="3" num="١" den="٢" /></span>,
      <MathFraction key="4" num="٩" den="٨" />,
    ],
    correctAnswer: "-١/٢",
    correctIndex: 2,
    explanation: (
      <span>
        المقامات متحدة: (-٣ + ١) ÷ ٤ = -<MathFraction num="٢" den="٤" /> = -<MathFraction num="١" den="٢" />.
      </span>
    ),
  },
  {
    id: 9,
    questionText: "٩. الصيغة العلمية للعدد ٢٧٧٠٠٠ =",
    options: [
      <span>٠٫٢٧٧ × <MathPower base="١٠" exp="٦" /></span>,
      <span>٢٧٫٧ × <MathPower base="١٠" exp="٤" /></span>,
      <span>٢٫٧٧ × <MathPower base="١٠" exp="٥" /></span>,
      <span>٢٧٧ × <MathPower base="١٠" exp="٣" /></span>,
    ],
    correctAnswer: "٢٫٧٧ × ١٠^٥",
    correctIndex: 2,
    explanation: (
      <span>
        في الصيغة العلمية نضع الفاصلة بعد أول رقم غير صفري (٢٫٧٧)، وبما أن الفاصلة تحركت ٥ منازل لليسار فالأس موجباً: ٢٫٧٧ × <MathPower base="١٠" exp="٥" />.
      </span>
    ),
  },
  {
    id: 10,
    questionText: "١٠. أي من الأعداد التالية غير نسبي :",
    options: [
      <span>٣ <MathFraction num="١" den="٤" /></span>,
      <span><ArabicRadic val="١٠٠" /></span>,
      <span><ArabicRadic val="١٠" /></span>,
      "-٧",
    ],
    optionsDisplay: [
      <span>٣ <MathFraction num="١" den="٤" /></span>,
      <ArabicRadic key="b" val="١٠٠" />,
      <ArabicRadic key="c" val="١٠" />,
      <span>-٧</span>,
    ],
    correctAnswer: "√١٠",
    correctIndex: 2,
    explanation: (
      <span>
        العدد ١٠ ليس مربعاً كاملاً، وجذره التربيعي <ArabicRadic val="١٠" /> هو عدد عشري غير منتهٍ وغير دوري (غير نسبي)، بينما <ArabicRadic val="١٠٠" /> = ١٠ (عدد نسبي).
      </span>
    ),
  },
  {
    id: 11,
    questionText: (
      <span>
        ١١. قيمة <ArabicRadicFraction num="١٦" den="٤٩" /> =
      </span>
    ),
    options: ["٥/٧", "٣/٥", "٤/٧", "٤/٦"],
    optionsDisplay: [
      <MathFraction key="1" num="٥" den="٧" />,
      <MathFraction key="2" num="٣" den="٥" />,
      <MathFraction key="3" num="٤" den="٧" />,
      <MathFraction key="4" num="٤" den="٦" />,
    ],
    correctAnswer: "٤/٧",
    correctIndex: 2,
    explanation: (
      <span>
        الجذر التربيعي للكسر = جذر البسط ÷ جذر المقام = <ArabicRadic val="١٦" /> ÷ <ArabicRadic val="٤٩" /> = <MathFraction num="٤" den="٧" />.
      </span>
    ),
  },
  {
    id: 12,
    questionText: "١٢. إحداثي نقطة المنتصف للقطعة المستقيمة بين النقطتين ( ٥ ، -١٠ ) ، ( ٥ ، ٨ ) :",
    options: ["( ١٠ ، -١ )", "( -٢ ، ٥ )", "( ٥ ، -١ )", "( ٤ ، ١ )"],
    correctAnswer: "( ٥ ، -١ )",
    correctIndex: 2,
    explanation: "قانون نقطة المنتصف: ((س١ + س٢)/٢ ، (ص١ + ص٢)/٢) = ((٥ + ٥)/٢ ، (-١٠ + ٨)/٢) = (١٠/٢ ، -٢/٢) = (٥ ، -١).",
  },
  {
    id: 13,
    questionText: (
      <span>
        ١٣. النظير الضربي للعدد -<MathFraction num="٣" den="٤" /> =
      </span>
    ),
    options: ["٣/٤", "٤/٣", "-٣/٤", "-٤/٣"],
    optionsDisplay: [
      <MathFraction key="1" num="٣" den="٤" />,
      <MathFraction key="2" num="٤" den="٣" />,
      <span>-<MathFraction key="3" num="٣" den="٤" /></span>,
      <span>-<MathFraction key="4" num="٤" den="٣" /></span>,
    ],
    correctAnswer: "-٤/٣",
    correctIndex: 3,
    explanation: (
      <span>
        النظير الضربي هو مقلوب الكسر مع المحافظة على الإشارة السالبة: مقلوب -<MathFraction num="٣" den="٤" /> هو -<MathFraction num="٤" den="٣" />.
      </span>
    ),
  },
  {
    id: 14,
    questionText: (
      <span>
        ١٤. قيمة <MathPower base={<span style={{ display: "inline-flex", alignItems: "center" }}>( <MathFraction num="٢" den="٣" /> )</span>} exp="٣" /> =
      </span>
    ),
    options: ["٦/٩", "٤/٢٧", "٨/٩", "٨/٢٧"],
    optionsDisplay: [
      <MathFraction key="1" num="٦" den="٩" />,
      <MathFraction key="2" num="٤" den="٢٧" />,
      <MathFraction key="3" num="٨" den="٩" />,
      <MathFraction key="4" num="٨" den="٢٧" />,
    ],
    correctAnswer: "٨/٢٧",
    correctIndex: 3,
    explanation: (
      <span>
        بتوزيع الأس على البسط والمقام: <MathFraction num={<MathPower base="٢" exp="٣" />} den={<MathPower base="٣" exp="٣" />} /> = <MathFraction num="٨" den="٢٧" />.
      </span>
    ),
  },
  {
    id: 15,
    questionText: (
      <span>
        ١٥. حل المعادلة <ArabicRadic val="س" /> = ٥ :
      </span>
    ),
    options: ["س = ٣٦", "س = ١٦", "س = ٤٩", "س = ٢٥"],
    correctAnswer: "س = ٢٥",
    correctIndex: 3,
    explanation: (
      <span>
        بتربيع طرفي المعادلة للتخلص من الجذر التربيعي: (<ArabicRadic val="س" />)² = ٥² ⟵ س = ٢٥.
      </span>
    ),
  },
  {
    id: 16,
    questionText: (
      <span>
        ١٦. حل التناسب <MathFraction num="س" den="٤" /> = <MathFraction num="٩" den="١٠" /> :
      </span>
    ),
    options: ["٣٫٤", "٣٫٢", "٣٫٨", "٣٫٦"],
    correctAnswer: "٣٫٦",
    correctIndex: 3,
    explanation: "باستعمال الضرب التبادلي: ١٠ × س = ٤ × ٩ ⟵ ١٠ س = ٣٦ ⟵ س = ٣٦ ÷ ١٠ = ٣٫٦.",
  },
  {
    id: 17,
    questionText: "١٧. يريد معلم تنظيم مقاعد الصف على شكل مربع إذا كان هناك ٦٤ مقعداً فكم مقعد يضع في كل صف :",
    options: ["٩", "٧", "١٠", "٨"],
    correctAnswer: "٨",
    correctIndex: 3,
    explanation: (
      <span>
        بما أن تنظيم المقاعد على شكل مربع، فعدد المقاعد في كل صف يمثل طول ضلع المربع = <ArabicRadic val="٦٤" /> = ٨ مقاعد.
      </span>
    ),
  },
  {
    id: 18,
    questionText: (
      <span>
        ١٨. يصنف العدد <ArabicRadic val="٧" /> إلى عدد :
      </span>
    ),
    options: ["غير نسبي", "صحيح ونسبي", "كلي وصحيح ونسبي", "نسبي"],
    correctAnswer: "غير نسبي",
    correctIndex: 0,
    explanation: (
      <span>
        العدد ٧ ليس مربعاً كاملاً، وجذره <ArabicRadic val="٧" /> كسر عشري غير منتهٍ وغير دوري، لذلك يصنف إلى عدد غير نسبي.
      </span>
    ),
  },
  {
    id: 19,
    questionText: "١٩. أراد عماد اختيار عدد قريب من ٥ فأي عدد غير نسبي هو الأقرب :",
    options: [
      <span><ArabicRadic val="٢٧" /></span>,
      <span><ArabicRadic val="٣٠" /></span>,
      <span><ArabicRadic val="١٠" /></span>,
      <span><ArabicRadic val="٢٠" /></span>,
    ],
    optionsDisplay: [
      <ArabicRadic key="1" val="٢٧" />,
      <ArabicRadic key="2" val="٣٠" />,
      <ArabicRadic key="3" val="١٠" />,
      <ArabicRadic key="4" val="٢٠" />,
    ],
    correctAnswer: "√٢٧",
    correctIndex: 0,
    explanation: (
      <span>
        العدد ٥ = <ArabicRadic val="٢٥" />. وبمقارنة المسافة بين ٢٥ والأعداد تحت الجذور: ٢٧ - ٢٥ = ٢، وهي أقل مسافة، فالعدد <ArabicRadic val="٢٧" /> هو الأقرب لـ ٥.
      </span>
    ),
  },
  {
    id: 20,
    questionText: (
      <span>
        ٢٠. قيمة العدد <MathPower base="٤" exp="-٢" /> =
      </span>
    ),
    options: ["١/١٦", "١/٩", "١/٢٥", "١/٣٦"],
    optionsDisplay: [
      <MathFraction key="1" num="١" den="١٦" />,
      <MathFraction key="2" num="١" den="٩" />,
      <MathFraction key="3" num="١" den="٢٥" />,
      <MathFraction key="4" num="١" den="٣٦" />,
    ],
    correctAnswer: "١/١٦",
    correctIndex: 0,
    explanation: (
      <span>
        وفق تعريف الأسس السالبة: <MathPower base="٤" exp="-٢" /> = <MathFraction num="١" den={<MathPower base="٤" exp="٢" />} /> = <MathFraction num="١" den="١٦" />.
      </span>
    ),
  },
  {
    id: 21,
    questionText: (
      <span>
        ٢١. قدر <ArabicRadic val="٥٠" /> إلى أقرب عدد كلي =
      </span>
    ),
    options: ["٧", "٩", "٦", "٨"],
    correctAnswer: "٧",
    correctIndex: 0,
    explanation: (
      <span>
        العدد ٥٠ يقع بين المربعين الكاملين ٤٩ (٧²) و ٦٤ (٨²)، وهو أقرب بكثير إلى ٤٩، لذا <ArabicRadic val="٥٠" /> ≈ ٧.
      </span>
    ),
  },
  {
    id: 22,
    questionText: "٢٢. يبلغ قطر خلية الدم الحمراء ٠٫٠٠٠٧٤ سم تقريباً ، عبر عن طول القطر بالصيغة العلمية :",
    options: [
      <span>٠٫٧٤ × <MathPower base="١٠" exp="-٦" /></span>,
      <span>٧٫٤ × <MathPower base="١٠" exp="-٤" /></span>,
      <span>٠٫٧٤ × <MathPower base="١٠" exp="-٥" /></span>,
      <span>٧٤ × <MathPower base="١٠" exp="-٣" /></span>,
    ],
    correctAnswer: "٧٫٤ × ١٠^-٤",
    correctIndex: 1,
    explanation: (
      <span>
        تحرك الفاصلة ٤ منازل جهة اليمين لتستقر بعد أول رقم غير صفري (٧): ٧٫٤ × <MathPower base="١٠" exp="-٤" />.
      </span>
    ),
  },
  {
    id: 23,
    questionText: (
      <span>
        ٢٣. يبعد القمر حوالي ٣٫٨٤ × <MathPower base="١٠" exp="٥" /> كيلومتر عن الأرض عبر عن هذا العدد بالصيغة القياسية :
      </span>
    ),
    options: ["٣٨٤٠ كلم", "٣٨٤٠٠٠ كلم", "٣٨٤٠٠٠٠ كلم", "٣٨٤٠٠ كلم"],
    correctAnswer: "٣٨٤٠٠٠ كلم",
    correctIndex: 1,
    explanation: (
      <span>
        نحرك الفاصلة ٥ منازل جهة اليمين لأن الأس موجب: ٣٫٨٤ × ١٠٠٠٠٠ = ٣٨٤٠٠٠ كلم.
      </span>
    ),
  },
  {
    id: 24,
    questionText: "٢٤. يصنف العدد ....٠٫٢٥٢٥٢٥ إلى عدد :",
    options: ["كلي وصحيح ونسبي", "نسبي", "غير نسبي", "صحيح ونسبي"],
    correctAnswer: "نسبي",
    correctIndex: 1,
    explanation: (
      <span>
        الكسر العشري الدوري ٠٫٢٥٢٥... يتكرر بنمط منتظم ويمكن كتابته على صورة كسر اعتيادي (<MathFraction num="٢٥" den="٩٩" />)، فهو عدد نسبي.
      </span>
    ),
  },
  {
    id: 25,
    questionText: "٢٥. أي الأطوال التالية تشكل أطوال أضلاع مثلث قائم الزاوية :",
    options: ["٤ ، ٥ ، ٧", "٦ ، ٨ ، ١٠", "٣ ، ٤ ، ٦", "٢ ، ٣ ، ٥"],
    correctAnswer: "٦ ، ٨ ، ١٠",
    correctIndex: 1,
    explanation: (
      <span>
        باستعمال عكس نظرية فيثاغورس: <MathPower base="٦" exp="٢" /> + <MathPower base="٨" exp="٢" /> = ٣٦ + ٦٤ = ١٠٠ = <MathPower base="١٠" exp="٢" />، لذا تشكل أطوال أضلاع مثلث قائم الزاوية.
      </span>
    ),
  },
  {
    id: 26,
    questionText: (
      <span>
        ٢٦. حل المعادلة <MathPower base="س" exp="٢" /> = ٣٦ :
      </span>
    ),
    options: ["س = ±٣", "س = ±٦", "س = ±٥", "س = ±٤"],
    correctAnswer: "س = ±٦",
    correctIndex: 1,
    explanation: (
      <span>
        بأخذ الجذر التربيعي للطرفين نجد أن: س = ± <ArabicRadic val="٣٦" /> = ±٦.
      </span>
    ),
  },
  {
    id: 27,
    questionText: "٢٧. يبين الجدول طول ثامر عندما كان عمره ٨ سنوات و ١١ سنة أوجد معدل التغير في طوله خلال هذين العمرين :",
    hasTable: true,
    options: ["٧ سم بالسنة", "٦ سم بالسنة", "٥ سم بالسنة", "٤ سم بالسنة"],
    correctAnswer: "٥ سم بالسنة",
    correctIndex: 2,
    explanation: (
      <span>
        معدل التغير = التغير في الطول ÷ التغير في العمر = (١٤٥ - ١٣٠) ÷ (١١ - ٨) = <MathFraction num="١٥" den="٣" /> = ٥ سم بالسنة.
      </span>
    ),
  },
];

// Question 2: True/False (5 items)
const mathG8TrueFalse = [
  {
    id: 1,
    statement: "تصف نظرية فيثاغورس العلاقة بين الساقان والوتر في أي مثلث قائم الزاوية.",
    correctAnswer: true,
    explanation: (
      <span>
        صحيحة: نظرية فيثاغورس تنص على أنه في أي مثلث قائم الزاوية، مربع طول الوتر يساوي مجموع مربعي طولي ساقيه (<MathPower base="جـ" exp="٢" /> = <MathPower base="أ" exp="٢" /> + <MathPower base="ب" exp="٢" />).
      </span>
    ),
  },
  {
    id: 2,
    statement: "العلاقة الخطية لها معدل ثابت للتغير.",
    correctAnswer: true,
    explanation: "صحيحة: الميزة الجوهرية للعلاقة الخطية بيانيا وجبريا هي ثبات معدل التغير (الميل) بين أي نقطتين.",
  },
  {
    id: 3,
    statement: (
      <span>
        العدد <ArabicRadic val="١٧" /> &gt; ٣٫٥ .
      </span>
    ),
    correctAnswer: true,
    explanation: (
      <span>
        صحيحة: بتربيع الطرفين: (<ArabicRadic val="١٧" />)² = ١٧، و (٣٫٥)² = ١٢٫٢٥. وبما أن ١٧ &gt; ١٢٫٢٥ فإن <ArabicRadic val="١٧" /> &gt; ٣٫٥.
      </span>
    ),
  },
  {
    id: 4,
    statement: "معدل التغير الموجب يتناقص والتمثيل البياني مائل إلى أسفل.",
    correctAnswer: false,
    explanation: "خاطئة: معدل التغير الموجب يدل على التزايد والتمثيل البياني يميل إلى أعلى، بينما معدل التغير السالب هو الذي يدل على التناقص ويميل إلى أسفل.",
  },
  {
    id: 5,
    statement: (
      <span>
        العدد <MathFraction num="٣" den="٤" /> &gt; <MathFraction num="٧" den="١٢" /> .
      </span>
    ),
    correctAnswer: true,
    explanation: (
      <span>
        صحيحة: بتوحيد المقامات: <MathFraction num="٣" den="٤" /> = <MathFraction num="٩" den="١٢" />. وبما أن <MathFraction num="٩" den="١٢" /> &gt; <MathFraction num="٧" den="١٢" /> فإن <MathFraction num="٣" den="٤" /> &gt; <MathFraction num="٧" den="١٢" />.
      </span>
    ),
  },
];

/* =========================================================================
   4. PDF GENERATION LOGIC (2 BALANCED PAGES)
   ========================================================================= */

function generateMathG8M1PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار.");
    return;
  }

  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-math-g8-m1-${id}`;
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

  const titleSuffix = isAnswerKey ? "نموذج الإجابة" : "الأسئلة";

  const renderBadgeSVGHTML = (letter: string, highlight: boolean, size = 17) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" style="display: inline-block; vertical-align: middle; flex-shrink: 0; margin-left: 4px;">
      <circle cx="12" cy="12" r="10.5" fill="${highlight ? '#16a34a' : '#ffffff'}" stroke="${highlight ? '#16a34a' : '#000000'}" stroke-width="1.5" />
      <text x="12" y="12.8" text-anchor="middle" dominant-baseline="central" fill="${highlight ? '#ffffff' : '#000000'}" font-size="13" font-weight="bold" font-family="'Calibri', sans-serif">${letter}</text>
    </svg>
  `;

  const renderPowerHTML = (base: string, exp: string) => `
    <span class="math-power"><span class="exp">${exp}</span><span class="base">${base}</span></span>
  `;

  const renderArabicRadicHTML = (val: string | number, width?: number, height = 22, fontSize = 14) => {
    const str = String(val);
    const w = width || (str.length === 1 ? 32 : str.length === 2 ? 38 : str.length === 3 ? 46 : 52);
    const startX = w - 2;
    const dipX = startX - 7;
    const peakX = startX - 12;
    const textX = (peakX - 2) / 2 + 1;
    const pathD = `M ${startX} 9 L ${startX - 2} 7 L ${dipX} 20 L ${peakX} 3 L 2 3`;
    return `
      <svg width="${w}" height="${height}" viewBox="0 0 ${w} ${height}" style="display:inline-block; vertical-align:middle; overflow:visible; margin: 0 1px;">
        <path d="${pathD}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        <text x="${textX}" y="16" font-family="'Calibri', sans-serif" font-size="${fontSize}" font-weight="bold" text-anchor="middle" fill="currentColor">${str}</text>
      </svg>
    `;
  };

  const renderArabicRadicFracHTML = (num: string, den: string) => `
    <svg width="46" height="40" viewBox="0 0 46 40" style="display:inline-block; vertical-align:middle; overflow:visible; margin: 0 1px;">
      <path d="M 44 16 L 41 13 L 36 37 L 30 3 L 2 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      <text x="15" y="16" font-family="'Calibri', sans-serif" font-size="13.5" font-weight="bold" text-anchor="middle" fill="currentColor">${num}</text>
      <line x1="4" y1="20" x2="26" y2="20" stroke="currentColor" stroke-width="1.4" />
      <text x="15" y="34" font-family="'Calibri', sans-serif" font-size="13.5" font-weight="bold" text-anchor="middle" fill="currentColor">${den}</text>
    </svg>
  `;

  const html = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>اختبار رياضيات ثاني متوسط - الفترة الأولى - ${titleSuffix}</title>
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
      line-height: 1.3;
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
      margin-bottom: 2px;
      font-size: 11px;
    }
    .exam-header-table td {
      vertical-align: middle;
      padding: 1px 3px;
    }

    /* Section Headings */
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 2px;
      margin-bottom: 1.5px;
      padding-bottom: 1px;
      border-bottom: 1.5px solid #000000;
    }
    .section-title {
      font-size: 12.5px;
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
      padding: 0 4px;
      border-left: 1.2px solid #000000;
    }
    .grade-value {
      padding: 0 5px;
    }

    /* MCQ Question Box */
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 3px;
      margin-bottom: 2px;
      page-break-inside: avoid;
      break-inside: avoid;
      overflow: hidden;
    }
    .mcq-question-bar {
      background: #f1f5f9;
      padding: 1.5px 5px;
      font-weight: bold;
      font-size: 11.5px;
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
      padding: 1.5px 3px;
      font-size: 11px;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      gap: 3px;
      text-align: center;
      direction: rtl;
    }

    /* Tables */
    .custom-table {
      width: 100%;
      border-collapse: collapse;
      margin: 1.5px 0;
      font-size: 11px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .custom-table th, .custom-table td {
      border: 1px solid #000000;
      padding: 2px 4px;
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
      padding: 0 2px;
      font-size: 0.95em;
      line-height: 1.1;
    }
    .math-frac-num {
      border-bottom: 1.2px solid currentColor;
      padding-bottom: 0.5px;
    }
    .math-frac-den {
      padding-top: 0.5px;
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
      margin-top: 1.5px;
      padding-top: 1.5px;
      border-top: 1px dashed #64748b;
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      color: #334155;
      font-weight: bold;
    }

    .prompt-box {
      border: 1.2px solid #000000;
      border-radius: 4px;
      background: #ffffff;
      margin-top: 2px;
      padding: 4px 8px;
    }
  </style>
</head>
<body>

  <!-- ========================================================================= -->
  <!-- PAGE 1: EXAM HEADER + QUESTION 1 (MCQ 1 TO 16)                            -->
  <!-- ========================================================================= -->
  <div class="page-container">
    <div class="page-content">

      <!-- Official Exam Header (3 Columns) -->
      <table style="width: 100%; border-collapse: collapse; border: 1.5px solid #000000; text-align: center; margin-bottom: 4px; font-family: 'Calibri', sans-serif;">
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
              <div style="font-size: 11.5px; font-weight: bold;">
                ${m1}
              </div>
              ${isAnswerKey ? `
                <div style="display: inline-block; margin-top: 2px; padding: 1px 10px; border: 1.5px solid #16a34a; background: #dcfce7; color: #15803d; font-size: 10.5px; font-weight: bold; border-radius: 3px;">
                  [ نموذج الإجابة ]
                </div>
              ` : ''}
            </td>
            <td style="width: 28%; border: 1px solid #000000; padding: 2px 6px; text-align: right; vertical-align: middle;">${l1}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #000000; padding: 2px 6px; text-align: right; vertical-align: middle;">${l2}</td>
          </tr>
          <tr>
            <td style="border: 1px solid #000000; padding: 2px 6px; text-align: right; vertical-align: middle;">${l3}</td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 3px 6px; text-align: right; font-weight: bold;" colspan="2">
              اسم الطالب: ..................................................................................
            </td>
            <td style="border: 1.5px solid #000000; padding: 3px 6px; text-align: center; font-weight: bold; background: #f8fafc;">
              الدرجة الكلية: ( ٢٠ ) درجة
            </td>
          </tr>
        </tbody>
      </table>

      <div style="border-bottom: 1.5px solid #000000; margin-bottom: 2px;"></div>

      <!-- Question 1 Header -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : اختر الإجابة الصحيحة لكل فقرة :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">١٤</span>
        </div>
      </div>

      <!-- MCQs 1 to 16 -->
      ${mathG8MCQs
        .slice(0, 16)
        .map((q) => {
          let titleHtml = "";
          if (q.id === 1) titleHtml = "١. اكتب الكسر <span class='math-frac'><span class='math-frac-num'>٣</span><span class='math-frac-den'>٤</span></span> على صورة كسر عشري =";
          else if (q.id === 2) titleHtml = "٢. اكتب ٠٫٦ على صورة كسر اعتيادي في أبسط صورة =";
          else if (q.id === 3) titleHtml = "٣. اكتب ٣ <span class='math-frac'><span class='math-frac-num'>١</span><span class='math-frac-den'>١١</span></span> على صورة كسر اعتيادي =";
          else if (q.id === 4) titleHtml = "٤. ناتج الضرب في أبسط صورة <span class='math-frac'><span class='math-frac-num'>٤</span><span class='math-frac-den'>٥</span></span> × <span class='math-frac'><span class='math-frac-num'>٣</span><span class='math-frac-den'>٨</span></span> =";
          else if (q.id === 5) titleHtml = "٥. ناتج الطرح في أبسط صورة <span class='math-frac'><span class='math-frac-num'>٧</span><span class='math-frac-den'>٨</span></span> - <span class='math-frac'><span class='math-frac-num'>٣</span><span class='math-frac-den'>٤</span></span> =";
          else if (q.id === 6) titleHtml = "٦. نكتب العبارة ٢ × ٢ × ٢ × ٣ × ٣ باستعمال الأسس =";
          else if (q.id === 7) titleHtml = "٧. ناتج القسمة في أبسط صورة <span class='math-frac'><span class='math-frac-num'>٢</span><span class='math-frac-den'>٣</span></span> ÷ <span class='math-frac'><span class='math-frac-num'>٣</span><span class='math-frac-den'>٤</span></span> =";
          else if (q.id === 8) titleHtml = "٨. ناتج الجمع في أبسط صورة -<span class='math-frac'><span class='math-frac-num'>٣</span><span class='math-frac-den'>٤</span></span> + <span class='math-frac'><span class='math-frac-num'>١</span><span class='math-frac-den'>٤</span></span> =";
          else if (q.id === 9) titleHtml = "٩. الصيغة العلمية للعدد ٢٧٧٠٠٠ =";
          else if (q.id === 10) titleHtml = "١٠. أي من الأعداد التالية غير نسبي :";
          else if (q.id === 11) titleHtml = "١١. قيمة " + renderArabicRadicFracHTML("١٦", "٤٩") + " =";
          else if (q.id === 12) titleHtml = "١٢. إحداثي نقطة المنتصف بين النقطتين ( ٥ ، -١٠ ) ، ( ٥ ، ٨ ) :";
          else if (q.id === 13) titleHtml = "١٣. النظير الضربي للعدد -<span class='math-frac'><span class='math-frac-num'>٣</span><span class='math-frac-den'>٤</span></span> =";
          else if (q.id === 14) titleHtml = "١٤. قيمة " + renderPowerHTML("( <span class='math-frac'><span class='math-frac-num'>٢</span><span class='math-frac-den'>٣</span></span> )", "٣") + " =";
          else if (q.id === 15) titleHtml = "١٥. حل المعادلة " + renderArabicRadicHTML("س") + " = ٥ :";
          else if (q.id === 16) titleHtml = "١٦. حل التناسب <span class='math-frac'><span class='math-frac-num'>س</span><span class='math-frac-den'>٤</span></span> = <span class='math-frac'><span class='math-frac-num'>٩</span><span class='math-frac-den'>١٠</span></span> :";
          else titleHtml = typeof q.questionText === "string" ? q.questionText : "";

          return `
          <div class="mcq-box">
            <div class="mcq-question-bar">
              <span>${titleHtml}</span>
            </div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
                .map((opt, idx) => {
                  const isCorrect = idx === q.correctIndex;
                  const optHighlight = isAnswerKey && isCorrect;
                  const letter = ["أ", "ب", "جـ", "د"][idx];
                  let displayText = typeof opt === "string" ? opt : "";

                  if (q.id === 2) {
                    const fracOpts = [["٣","٥"], ["٢","٥"], ["٤","٥"], ["١","٥"]];
                    displayText = "<span class='math-frac'><span class='math-frac-num'>" + fracOpts[idx][0] + "</span><span class='math-frac-den'>" + fracOpts[idx][1] + "</span></span>";
                  } else if (q.id === 3) {
                    const fracOpts = [["٣١","١١"], ["٣٤","١١"], ["٣٢","١١"], ["٣٣","١١"]];
                    displayText = "<span class='math-frac'><span class='math-frac-num'>" + fracOpts[idx][0] + "</span><span class='math-frac-den'>" + fracOpts[idx][1] + "</span></span>";
                  } else if (q.id === 4) {
                    const fracOpts = [["١","٥"], ["٣","١٠"], ["٧","١٠"], ["٣","٨"]];
                    displayText = "<span class='math-frac'><span class='math-frac-num'>" + fracOpts[idx][0] + "</span><span class='math-frac-den'>" + fracOpts[idx][1] + "</span></span>";
                  } else if (q.id === 5) {
                    if (idx === 0) displayText = "<span class='math-frac'><span class='math-frac-num'>٢</span><span class='math-frac-den'>٨</span></span>";
                    if (idx === 1) displayText = "<span class='math-frac'><span class='math-frac-num'>١</span><span class='math-frac-den'>٨</span></span>";
                    if (idx === 2) displayText = "-<span class='math-frac'><span class='math-frac-num'>١</span><span class='math-frac-den'>٢</span></span>";
                    if (idx === 3) displayText = "<span class='math-frac'><span class='math-frac-num'>٩</span><span class='math-frac-den'>٨</span></span>";
                  } else if (q.id === 6) {
                    if (idx === 0) displayText = renderPowerHTML("٢", "٤") + " × " + renderPowerHTML("٣", "٣");
                    if (idx === 1) displayText = renderPowerHTML("٢", "٣") + " × " + renderPowerHTML("٣", "٣");
                    if (idx === 2) displayText = renderPowerHTML("٢", "٢") + " × " + renderPowerHTML("٣", "٣");
                    if (idx === 3) displayText = renderPowerHTML("٢", "٣") + " × " + renderPowerHTML("٣", "٢");
                  } else if (q.id === 7) {
                    const fracOpts = [["٩","٨"], ["٣","٨"], ["٨","٩"], ["٤","٩"]];
                    displayText = "<span class='math-frac'><span class='math-frac-num'>" + fracOpts[idx][0] + "</span><span class='math-frac-den'>" + fracOpts[idx][1] + "</span></span>";
                  } else if (q.id === 8) {
                    if (idx === 0) displayText = "<span class='math-frac'><span class='math-frac-num'>٣</span><span class='math-frac-den'>٨</span></span>";
                    if (idx === 1) displayText = "<span class='math-frac'><span class='math-frac-num'>١</span><span class='math-frac-den'>٨</span></span>";
                    if (idx === 2) displayText = "-<span class='math-frac'><span class='math-frac-num'>١</span><span class='math-frac-den'>٢</span></span>";
                    if (idx === 3) displayText = "<span class='math-frac'><span class='math-frac-num'>٩</span><span class='math-frac-den'>٨</span></span>";
                  } else if (q.id === 9) {
                    if (idx === 0) displayText = "٠٫٢٧٧ × " + renderPowerHTML("١٠", "٦");
                    if (idx === 1) displayText = "٢٧٫٧ × " + renderPowerHTML("١٠", "٤");
                    if (idx === 2) displayText = "٢٫٧٧ × " + renderPowerHTML("١٠", "٥");
                    if (idx === 3) displayText = "٢٧٧ × " + renderPowerHTML("١٠", "٣");
                  } else if (q.id === 10) {
                    if (idx === 0) displayText = "٣ <span class='math-frac'><span class='math-frac-num'>١</span><span class='math-frac-den'>٤</span></span>";
                    if (idx === 1) displayText = renderArabicRadicHTML("١٠٠");
                    if (idx === 2) displayText = renderArabicRadicHTML("١٠");
                    if (idx === 3) displayText = "-٧";
                  } else if (q.id === 11) {
                    const fracOpts = [["٥","٧"], ["٣","٥"], ["٤","٧"], ["٤","٦"]];
                    displayText = "<span class='math-frac'><span class='math-frac-num'>" + fracOpts[idx][0] + "</span><span class='math-frac-den'>" + fracOpts[idx][1] + "</span></span>";
                  } else if (q.id === 13) {
                    if (idx === 0) displayText = "<span class='math-frac'><span class='math-frac-num'>٣</span><span class='math-frac-den'>٤</span></span>";
                    if (idx === 1) displayText = "<span class='math-frac'><span class='math-frac-num'>٤</span><span class='math-frac-den'>٣</span></span>";
                    if (idx === 2) displayText = "-<span class='math-frac'><span class='math-frac-num'>٣</span><span class='math-frac-den'>٤</span></span>";
                    if (idx === 3) displayText = "-<span class='math-frac'><span class='math-frac-num'>٤</span><span class='math-frac-den'>٣</span></span>";
                  } else if (q.id === 14) {
                    const fracOpts = [["٦","٩"], ["٤","٢٧"], ["٨","٩"], ["٨","٢٧"]];
                    displayText = "<span class='math-frac'><span class='math-frac-num'>" + fracOpts[idx][0] + "</span><span class='math-frac-den'>" + fracOpts[idx][1] + "</span></span>";
                  }

                  return `
                  <div class="mcq-option" style="
                    border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                    background: ${optHighlight ? "#dcfce7" : "transparent"};
                    color: ${optHighlight ? "#15803d" : "#000000"};
                    font-weight: ${optHighlight ? "bold" : "normal"};
                    padding: 1.5px 3px;
                    direction: rtl;
                  ">
                    ${renderBadgeSVGHTML(letter, optHighlight, 16)}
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
      <span>اختبار مادة الرياضيات - الصف الثاني المتوسط - الفصل الدراسي الأول</span>
      <span>الصفحة ( ١ ) من ( ٢ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: Q1 (17 TO 27) + Q2 (TRUE/FALSE) + Q3 (TRIANGLE PROBLEM SOLVING)   -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- Section Header for Q1 Continuation (No recurring تابع subheaders per AGENTS.md rule) -->
      <div class="section-header" style="margin-top: 0;">
        <h3 class="section-title">أسئلة الاختيار من متعدد (١٧ - ٢٧) :</h3>
      </div>

      <!-- MCQs 17 to 27 -->
      ${mathG8MCQs
        .slice(16)
        .map((q) => {
          let titleHtml = "";
          if (q.id === 17) titleHtml = "١٧. يريد معلم تنظيم ٦٤ مقعداً على شكل مربع فكم مقعد في كل صف :";
          else if (q.id === 18) titleHtml = "١٨. يصنف العدد " + renderArabicRadicHTML("٧") + " إلى عدد :";
          else if (q.id === 19) titleHtml = "١٩. أراد عماد اختيار عدد قريب من ٥ فأي عدد غير نسبي هو الأقرب :";
          else if (q.id === 20) titleHtml = "٢٠. قيمة العدد " + renderPowerHTML("٤", "-٢") + " =";
          else if (q.id === 21) titleHtml = "٢١. قدر " + renderArabicRadicHTML("٥٠") + " إلى أقرب عدد كلي =";
          else if (q.id === 22) titleHtml = "٢٢. يبلغ قطر خلية الدم ٠٫٠٠٠٧٤ سم تقريباً ، عبر بالصيغة العلمية :";
          else if (q.id === 23) titleHtml = "٢٣. بعد القمر ٣٫٨٤ × " + renderPowerHTML("١٠", "٥") + " كلم ، عبر بالصيغة القياسية :";
          else if (q.id === 24) titleHtml = "٢٤. يصنف العدد ....٠٫٢٥٢٥٢٥ إلى عدد :";
          else if (q.id === 25) titleHtml = "٢٥. أي الأطوال التالية تشكل أطوال أضلاع مثلث قائم الزاوية :";
          else if (q.id === 26) titleHtml = "٢٦. حل المعادلة " + renderPowerHTML("س", "٢") + " = ٣٦ :";
          else if (q.id === 27) titleHtml = "٢٧. معدل التغير في طول ثامر من الجدول المقابل (سم/سنة) :";
          else titleHtml = typeof q.questionText === "string" ? q.questionText : "";

          return `
          <div class="mcq-box">
            <div class="mcq-question-bar">
              <span>${titleHtml}</span>
              ${q.hasTable ? `
                <table style="border-collapse: collapse; margin: 0 4px; font-size: 10px;">
                  <tr>
                    <td style="border: 1px solid #000; padding: 0.5px 4px; background: #bbf7d0; font-weight: bold;">العمر (سنة)</td>
                    <td style="border: 1px solid #000; padding: 0.5px 4px;">٨</td>
                    <td style="border: 1px solid #000; padding: 0.5px 4px;">١١</td>
                  </tr>
                  <tr>
                    <td style="border: 1px solid #000; padding: 0.5px 4px; background: #bbf7d0; font-weight: bold;">الطول (سم)</td>
                    <td style="border: 1px solid #000; padding: 0.5px 4px;">١٣٠</td>
                    <td style="border: 1px solid #000; padding: 0.5px 4px;">١٤٥</td>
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
                  let displayText = typeof opt === "string" ? opt : "";

                  if (q.id === 19) {
                    const roots = ["٢٧", "٣٠", "١٠", "٢٠"];
                    displayText = renderArabicRadicHTML(roots[idx]);
                  } else if (q.id === 20) {
                    const fracOpts = [["١","١٦"], ["١","٩"], ["١","٢٥"], ["١","٣٦"]];
                    displayText = "<span class='math-frac'><span class='math-frac-num'>" + fracOpts[idx][0] + "</span><span class='math-frac-den'>" + fracOpts[idx][1] + "</span></span>";
                  } else if (q.id === 22) {
                    if (idx === 0) displayText = "٠٫٧٤ × " + renderPowerHTML("١٠", "-٦");
                    if (idx === 1) displayText = "٧٫٤ × " + renderPowerHTML("١٠", "-٤");
                    if (idx === 2) displayText = "٠٫٧٤ × " + renderPowerHTML("١٠", "-٥");
                    if (idx === 3) displayText = "٧٤ × " + renderPowerHTML("١٠", "-٣");
                  }

                  return `
                  <div class="mcq-option" style="
                    border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                    background: ${optHighlight ? "#dcfce7" : "transparent"};
                    color: ${optHighlight ? "#15803d" : "#000000"};
                    font-weight: ${optHighlight ? "bold" : "normal"};
                    padding: 1.5px 3px;
                    direction: rtl;
                  ">
                    ${renderBadgeSVGHTML(letter, optHighlight, 16)}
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

      <!-- Question 2: True/False Header -->
      <div class="section-header" style="margin-top: 2px;">
        <h3 class="section-title">السؤال الثاني : ضع علامة ( ✓ ) أمام العبارات الصحيحة وعلامة ( ✗ ) أمام العبارات الخاطئة :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      <table class="custom-table" style="margin: 1.5px 0;">
        <tr>
          <th style="width: 5%;">م</th>
          <th style="width: 83%;">العبارة</th>
          <th style="width: 12%;">العلامة</th>
        </tr>
        ${mathG8TrueFalse
          .map(
            (tf) => {
              let statementHtml = "";
              if (tf.id === 1) statementHtml = "تصف نظرية فيثاغورس العلاقة بين الساقان والوتر في أي مثلث قائم الزاوية.";
              else if (tf.id === 2) statementHtml = "العلاقة الخطية لها معدل ثابت للتغير.";
              else if (tf.id === 3) statementHtml = "العدد " + renderArabicRadicHTML("١٧") + " &gt; ٣٫٥ .";
              else if (tf.id === 4) statementHtml = "معدل التغير الموجب يتناقص والتمثيل البياني مائل إلى أسفل.";
              else if (tf.id === 5) statementHtml = "العدد <span class='math-frac'><span class='math-frac-num'>٣</span><span class='math-frac-den'>٤</span></span> &gt; <span class='math-frac'><span class='math-frac-num'>٧</span><span class='math-frac-den'>١٢</span></span> .";

              return `
              <tr>
                <td>${tf.id}</td>
                <td style="text-align: right; padding-right: 6px;">${statementHtml}</td>
                <td style="font-weight: bold; font-size: 12px; color: ${isAnswerKey ? (tf.correctAnswer ? "#15803d" : "#dc2626") : "#000000"};">
                  ${isAnswerKey ? (tf.correctAnswer ? "✓" : "✗") : "( &nbsp;&nbsp; )"}
                </td>
              </tr>
            `;
            }
          )
          .join("")}
      </table>

      <!-- Question 3: Pythagorean Theorem Problem Solving -->
      <div class="section-header" style="margin-top: 2px;">
        <h3 class="section-title">السؤال الثالث : (أ) اكتب معادلة لإيجاد طول الضلع المجهول في المثلث، ثم أوجد الطول :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      <div class="prompt-box" style="padding: 2px 6px; display: flex; align-items: center; justify-content: space-between; gap: 8px;">
        <!-- Right side: Solution steps or blank lines -->
        <div style="flex: 1; padding: 2px;">
          ${
            isAnswerKey
              ? `
            <div style="font-size: 11px; line-height: 1.35; color: #15803d; font-weight: bold; background: #f0fdf4; border: 1px solid #86efac; border-radius: 4px; padding: 3px 8px;">
              <div>• <b>المعادلة (نظرية فيثاغورس):</b> ${renderPowerHTML("جـ", "٢")} = ${renderPowerHTML("أ", "٢")} + ${renderPowerHTML("ب", "٢")}</div>
              <div>• <b>التعويض:</b> ${renderPowerHTML("جـ", "٢")} = ${renderPowerHTML("٨", "٢")} + ${renderPowerHTML("٦", "٢")} = ٦٤ + ٣٦ = ١٠٠</div>
              <div>• <b>إيجاد الجذر التربيعي:</b> جـ = ${renderArabicRadicHTML("١٠٠")} = <b>١٠ سم</b></div>
              <div>• <b>طول الضلع المجهول (الوتر):</b> <span style="background: #bbf7d0; padding: 1px 6px; border-radius: 3px;">١٠ سم</span></div>
            </div>
          `
              : `
            <div style="font-size: 11px; color: #475569; margin-bottom: 2px;">المعادلة والحل:</div>
            <div style="border-bottom: 1.2px dotted #94a3b8; height: 16px;"></div>
            <div style="border-bottom: 1.2px dotted #94a3b8; height: 16px;"></div>
            <div style="border-bottom: 1.2px dotted #94a3b8; height: 16px;"></div>
            <div style="border-bottom: 1.2px dotted #94a3b8; height: 16px;"></div>
          `
          }
        </div>

        <!-- Left side: Precision Triangle SVG -->
        <div style="width: 140px; display: flex; align-items: center; justify-content: center;">
          <svg width="130" height="95" viewBox="0 0 240 200" style="display: block;">
            <polygon points="50,170 50,30 190,170" fill="#f8fafc" stroke="#0284c7" stroke-width="3" stroke-linejoin="round" />
            <rect x="50" y="152" width="18" height="18" fill="none" stroke="#e11d48" stroke-width="2.5" />
            <text x="22" y="108" font-size="16" font-weight="bold" font-family="Calibri" fill="#000000" text-anchor="middle">٨ سم</text>
            <text x="120" y="194" font-size="16" font-weight="bold" font-family="Calibri" fill="#000000" text-anchor="middle">٦ سم</text>
            <text x="140" y="92" font-size="19" font-weight="bold" font-family="Calibri" fill="#000000" text-anchor="middle">جـ</text>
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

/* =========================================================================
   5. MAIN REACT COMPONENT
   ========================================================================= */

function MathG8M1Page() {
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
        onClick={() => generateMathG8M1PDF(true)}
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
        onClick={() => generateMathG8M1PDF(false)}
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
          pageId="math-g8-m1"
          subject="الرياضيات"
          grade="الثاني المتوسط"
          time="ساعة ونصف"
          defaultTitle="اختبار مادة الرياضيات: الفترة الأولى العام الدراسي 1448 هـ"
          middleTitle="اختبار مادة الرياضيات: الفترة الأولى العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الأولى"
        />

        {/* Separator Line */}
        <div style={{ borderBottom: "2px solid #000000", margin: "20px 0" }} />

        {/* =================================================================
            السؤال الأول : اختر الإجابة الصحيحة لكل فقرة (١٤ درجة)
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
              السؤال الأول : اختر الإجابة الصحيحة لكل فقرة :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>١٤</div>
            </div>
          </div>

          {/* 27 MCQs */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
            {mathG8MCQs.map((q) => {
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
                      padding: "8px 14px",
                      fontWeight: "bold",
                      fontSize: "15px",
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
                      <table style={{ borderCollapse: "collapse", background: "#ffffff", margin: "2px 0", fontSize: "13px" }}>
                        <tbody>
                          <tr>
                            <td style={{ border: "1px solid #000", padding: "2px 8px", background: "#bbf7d0", fontWeight: "bold" }}>العمر (سنة)</td>
                            <td style={{ border: "1px solid #000", padding: "2px 8px", textAlign: "center" }}>٨</td>
                            <td style={{ border: "1px solid #000", padding: "2px 8px", textAlign: "center" }}>١١</td>
                          </tr>
                          <tr>
                            <td style={{ border: "1px solid #000", padding: "2px 8px", background: "#bbf7d0", fontWeight: "bold" }}>الطول (سم)</td>
                            <td style={{ border: "1px solid #000", padding: "2px 8px", textAlign: "center" }}>١٣٠</td>
                            <td style={{ border: "1px solid #000", padding: "2px 8px", textAlign: "center" }}>١٤٥</td>
                          </tr>
                        </tbody>
                      </table>
                    )}
                  </div>

                  {/* Options Grid */}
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
                          <span style={{ verticalAlign: "baseline" }}>{displayOption}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Math Explanation box (AGENTS.md Rule 6: Strictly included for Mathematics) */}
                  {isRevealed && (
                    <div
                      style={{
                        backgroundColor: "#ecfdf5",
                        borderTop: "1px solid #a7f3d0",
                        padding: "10px 16px",
                        fontSize: "14.5px",
                        color: "#065f46",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        flexWrap: "wrap",
                        lineHeight: "1.8",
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
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثاني : ضع علامة صح أو خطأ (٣ درجات)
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
              السؤال الثاني : ضع علامة ( ✓ ) أمام العبارات الصحيحة وعلامة ( ✗ ) أمام العبارات الخاطئة :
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
                {mathG8TrueFalse.map((tf) => {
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
                          <td colSpan={3} style={{ border: "1px solid #000", padding: "8px 16px", textAlign: "right", fontSize: "14px", background: "#f8fafc", color: "#334155", lineHeight: "1.8" }}>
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
            السؤال الثالث : نظرية فيثاغورس (٣ درجات)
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
              السؤال الثالث : (أ) اكتب معادلة لإيجاد طول الضلع المجهول في المثلث التالي ، ثم أوجد الطول المجهول ؟
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٣</div>
            </div>
          </div>

          <div
            onClick={() => toggleItem("q3_triangle")}
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "20px 24px",
              background: "#ffffff",
              cursor: "pointer",
            }}
          >
            <div style={{ display: "flex", gap: "24px", alignItems: "center", flexWrap: "wrap", justifyContent: "space-around" }}>
              {/* Triangle Drawing */}
              <div style={{ width: "240px", textAlign: "center" }}>
                <RightTriangleSVG />
              </div>

              {/* Solution Box or Blank Lines */}
              <div style={{ flex: 1, minWidth: "280px" }}>
                {(showAllAnswers || revealedItems["q3_triangle"]) ? (
                  <div
                    style={{
                      background: "#f0fdf4",
                      border: "1.5px solid #86efac",
                      borderRadius: "6px",
                      padding: "16px 20px",
                      color: "#166534",
                      fontSize: "15.5px",
                      lineHeight: "1.9",
                    }}
                  >
                    <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "8px" }}>خطوات الحل النموذجية المعتمدة:</div>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                      <b>١. كتابة معادلة فيثاغورس:</b>
                      <span><MathPower base="جـ" exp="٢" /> = <MathPower base="أ" exp="٢" /> + <MathPower base="ب" exp="٢" /></span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                      <b>٢. التعويض بالأطوال المعطاة:</b>
                      <span><MathPower base="جـ" exp="٢" /> = <MathPower base="٨" exp="٢" /> + <MathPower base="٦" exp="٢" /> = ٦٤ + ٣٦ = ١٠٠</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                      <b>٣. إيجاد الجذر التربيعي:</b>
                      <span>جـ = <ArabicRadic val="١٠٠" /> = <b style={{ color: "#dc2626", fontSize: "17px" }}>١٠ سم</b></span>
                    </div>
                    <div style={{ marginTop: "10px", fontWeight: "bold" }}>
                      • طول الضلع المجهول (الوتر) هو: <span style={{ background: "#dcfce7", padding: "4px 14px", borderRadius: "4px", border: "1px solid #16a34a" }}>١٠ سم</span>
                    </div>
                  </div>
                ) : (
                  <div style={{ padding: "10px 0" }}>
                    <div style={{ color: "#64748b", fontWeight: "bold", marginBottom: "8px" }}>مساحة الإجابة:</div>
                    <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "26px" }} />
                    <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "26px" }} />
                    <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "26px" }} />
                    <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "26px" }} />
                  </div>
                )}
              </div>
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
