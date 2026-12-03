import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g9-m2")({
  head: () => ({
    meta: [
      { title: "اختبار رياضيات ثالث متوسط الفترة الثانية 1448 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة الرياضيات للصف الثالث المتوسط - الفترة الثانية - الفصل الدراسي الأول للعام 1448 هـ - معادلات الخط المستقيم، المتباينات الخطية وأنظمتها مع الشرح والحلول النموذجية",
      },
    ],
  }),
  component: MathG9M2Page,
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
   2. HIGH-PRECISION SVG GRAPHICAL DRAWINGS
   ========================================================================= */

// High-precision Number Line for Question 11
const Q11NumberLineSVG = () => {
  const ticks = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
  const startX = 25;
  const step = 25;

  return (
    <svg
      width="280"
      height="45"
      viewBox="0 0 300 45"
      style={{ display: "block", margin: "2px auto" }}
    >
      <defs>
        <marker
          id="q11-arrow-left"
          viewBox="0 0 10 10"
          refX="1"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path d="M 9 1.5 L 1 5 L 9 8.5 z" fill="#000000" />
        </marker>
        <marker
          id="q11-arrow-right"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#000000" />
        </marker>
      </defs>

      {/* Main Axis Line */}
      <line
        x1="8"
        y1="18"
        x2="292"
        y2="18"
        stroke="#000000"
        strokeWidth="2"
        markerStart="url(#q11-arrow-left)"
        markerEnd="url(#q11-arrow-right)"
      />

      {/* Solution Rays: left from -2, right from 3 */}
      {/* -2 is index 3: x = 25 + 3*25 = 100 */}
      <line
        x1="100"
        y1="18"
        x2="10"
        y2="18"
        stroke="#2563eb"
        strokeWidth="3.5"
      />
      {/* 3 is index 8: x = 25 + 8*25 = 225 */}
      <line
        x1="225"
        y1="18"
        x2="290"
        y2="18"
        stroke="#2563eb"
        strokeWidth="3.5"
      />

      {/* Ticks and Numbers */}
      {ticks.map((val, idx) => {
        const x = startX + idx * step;
        const arabicText = val < 0 ? `${Math.abs(val)}-` : String(val);
        const isCircle = val === -2 || val === 3;

        return (
          <React.Fragment key={val}>
            <line
              x1={x}
              y1="12"
              x2={x}
              y2="24"
              stroke="#000000"
              strokeWidth="1.5"
            />
            <text
              x={x}
              y="38"
              textAnchor="middle"
              fontSize="11"
              fontWeight="bold"
              fontFamily="Calibri"
            >
              {toArabicDigits(arabicText)}
            </text>
            {isCircle && (
              <circle
                cx={x}
                cy="18"
                r="4.5"
                fill="#2563eb"
                stroke="#000000"
                strokeWidth="1.5"
              />
            )}
          </React.Fragment>
        );
      })}
    </svg>
  );
};

// High-precision Number Line for Question 3 Item 1: t < 2 OR t >= 9
const Q3Item1NumberLineSVG = ({
  isAnswerKey = false,
}: {
  isAnswerKey?: boolean;
}) => {
  const ticks = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const startX = 35;
  const step = 38;

  return (
    <svg
      width="100%"
      height="55"
      viewBox="0 0 380 55"
      style={{ display: "block", margin: "6px auto 0 auto" }}
    >
      <defs>
        <marker
          id="q3-1-arr-l"
          viewBox="0 0 10 10"
          refX="1"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path d="M 9 1.5 L 1 5 L 9 8.5 z" fill="#000000" />
        </marker>
        <marker
          id="q3-1-arr-r"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#000000" />
        </marker>
      </defs>

      {/* Main Axis Line */}
      <line
        x1="10"
        y1="22"
        x2="370"
        y2="22"
        stroke="#000000"
        strokeWidth="2"
        markerStart="url(#q3-1-arr-l)"
        markerEnd="url(#q3-1-arr-r)"
      />

      {/* Highlighted Rays if Answer Key / Solved */}
      {isAnswerKey && (
        <>
          {/* t < 2: from 2 (x=73) to left (x=12) */}
          <line
            x1="73"
            y1="22"
            x2="12"
            y2="22"
            stroke="#2563eb"
            strokeWidth="4"
          />
          {/* t >= 9: from 9 (x=339) to right (x=368) */}
          <line
            x1="339"
            y1="22"
            x2="368"
            y2="22"
            stroke="#ea580c"
            strokeWidth="4"
          />
        </>
      )}

      {/* Ticks and Numbers */}
      {ticks.map((val, idx) => {
        const x = startX + idx * step;

        return (
          <React.Fragment key={val}>
            <line
              x1={x}
              y1="16"
              x2={x}
              y2="28"
              stroke="#000000"
              strokeWidth="1.5"
            />
            <text
              x={x}
              y="44"
              textAnchor="middle"
              fontSize="13"
              fontWeight="bold"
              fontFamily="Calibri"
            >
              {toArabicDigits(val)}
            </text>
          </React.Fragment>
        );
      })}

      {/* Solution Markers */}
      {isAnswerKey && (
        <>
          {/* Open circle at 2 (x = 73) */}
          <circle
            cx="73"
            cy="22"
            r="5"
            fill="#ffffff"
            stroke="#2563eb"
            strokeWidth="2.5"
          />
          {/* Closed circle at 9 (x = 339) */}
          <circle
            cx="339"
            cy="22"
            r="5"
            fill="#ea580c"
            stroke="#000000"
            strokeWidth="1.5"
          />
        </>
      )}
    </svg>
  );
};

// High-precision Coordinate Grid for Question 3 Item 2: Point (2, -1) and Slope m = -3
const Q3Item2CoordinatePlaneSVG = ({
  isAnswerKey = false,
}: {
  isAnswerKey?: boolean;
}) => {
  const step = 16;
  const originX = 112; // x = 0 (column 7)
  const originY = 112; // y = 0 (row 7)

  return (
    <svg
      width="224"
      height="224"
      viewBox="0 0 224 224"
      style={{
        display: "block",
        margin: "0 auto",
        background: "#ffffff",
        border: "1.5px solid #000000",
      }}
    >
      <defs>
        <marker
          id="grid-arrow"
          viewBox="0 0 10 10"
          refX="5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#000000" />
        </marker>
        <marker
          id="slope-arrow"
          viewBox="0 0 10 10"
          refX="5"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 2 L 6 5 L 0 8 z" fill="#ea580c" />
        </marker>
      </defs>

      {/* Grid Lines */}
      {Array.from({ length: 15 }).map((_, i) => (
        <React.Fragment key={i}>
          <line
            x1={i * step}
            y1="0"
            x2={i * step}
            y2="224"
            stroke="#e2e8f0"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1={i * step}
            x2="224"
            y2={i * step}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        </React.Fragment>
      ))}

      {/* Main Axes */}
      <line
        x1="6"
        y1={originY}
        x2="218"
        y2={originY}
        stroke="#000000"
        strokeWidth="2"
        markerStart="url(#grid-arrow)"
        markerEnd="url(#grid-arrow)"
      />
      <text
        x="212"
        y={originY - 4}
        fontSize="11"
        fontWeight="bold"
        fontFamily="Calibri"
      >
        س
      </text>

      <line
        x1={originX}
        y1="218"
        x2={originX}
        y2="6"
        stroke="#000000"
        strokeWidth="2"
        markerStart="url(#grid-arrow)"
        markerEnd="url(#grid-arrow)"
      />
      <text
        x={originX + 4}
        y="14"
        fontSize="11"
        fontWeight="bold"
        fontFamily="Calibri"
      >
        ص
      </text>

      {/* Solution Elements */}
      {isAnswerKey && (
        <>
          {/* Point (2, -1): x = 112 + 2*16 = 144, y = 112 - (-1)*16 = 128 */}
          <circle cx="144" cy="128" r="4.5" fill="#2563eb" />
          <text
            x="152"
            y="126"
            fontSize="10"
            fontWeight="bold"
            fill="#2563eb"
            fontFamily="Calibri"
          >
            (٢ ، -١)
          </text>

          {/* Slope step: down 3 units (dy = +48) to (144, 176), then right 1 unit (dx = +16) to (160, 176) */}
          <line
            x1="144"
            y1="128"
            x2="144"
            y2="174"
            stroke="#ea580c"
            strokeWidth="2"
            markerEnd="url(#slope-arrow)"
          />
          <line
            x1="144"
            y1="176"
            x2="158"
            y2="176"
            stroke="#ea580c"
            strokeWidth="2"
            markerEnd="url(#slope-arrow)"
          />

          {/* Point (3, -4): x = 160, y = 176 */}
          <circle cx="160" cy="176" r="4.5" fill="#16a34a" />
          <text
            x="166"
            y="188"
            fontSize="10"
            fontWeight="bold"
            fill="#16a34a"
            fontFamily="Calibri"
          >
            (٣ ، -٤)
          </text>

          {/* Line: y + 1 = -3(x - 2) => y = -3x + 5.
              Passes through (1, 2) -> (128, 80), (2, -1) -> (144, 128), (3, -4) -> (160, 176) */}
          <line
            x1="124"
            y1="68"
            x2="170"
            y2="206"
            stroke="#dc2626"
            strokeWidth="2.5"
          />
        </>
      )}
    </svg>
  );
};

/* =========================================================================
   3. EXAM QUESTIONS & EXPLANATIONS (Scope: Math includes explanations)
   ========================================================================= */

// Question 1: MCQs (12 questions - 12 marks)
const mathMCQs = [
  {
    id: 1,
    questionText:
      "١- معادلة المستقيم الذي ميله = ٥ ومقطعه الصادي = ٨ (بصيغة الميل والمقطع) هي:",
    options: [
      "ص = ٥ س + ٨",
      "ص - ٥ = س + ٨",
      "ص + ٥ س = ٨",
      "٥ ص = س - ٨",
    ],
    correctAnswer: "ص = ٥ س + ٨",
    explanation:
      "صيغة الميل والمقطع هي: ص = م س + ب، حيث م = الميل = ٥، وب = المقطع الصادي = ٨. بالتعويض المباشر: ص = ٥ س + ٨.",
  },
  {
    id: 2,
    questionText:
      "٢- معادلة المستقيم المار بالنقطتين (-٧ ، -٣) ، (-٣ ، ٥) هي:",
    options: [
      "ص = ١١ س + ٢",
      "ص = ٢ س + ١١",
      "ص = س + ١١",
      "ص = ٢ س + ٢",
    ],
    correctAnswer: "ص = ٢ س + ١١",
    explanation: (
      <span>
        أولاً نحسب الميل: م ={" "}
        <MathFraction num="ص₂ - ص₁" den="س₂ - س₁" /> ={" "}
        <MathFraction num="٥ - (-٣)" den="-٣ - (-٧)" /> ={" "}
        <MathFraction num="٨" den="٤" /> = ٢.<br />
        ثانياً نستعمل صيغة الميل ونقطة مع النقطة (-٣ ، ٥): ص - ٥ = ٢(س - (-٣))
        = ٢(س + ٣) = ٢س + ٦.<br />
        بإضافة ٥ للطرفين: ص = ٢ س + ١١.
      </span>
    ),
  },
  {
    id: 3,
    questionText:
      "٣- تكتب المعادلة ص + ٧ = -٥(س + ٣) بالصورة القياسية كالتالي:",
    options: [
      "٥ س + ص = ٢٢",
      "س + ٥ ص = -٢٢",
      "٥ س + ص = -٢٢",
      "س + ٥ ص = ٢٢",
    ],
    correctAnswer: "٥ س + ص = -٢٢",
    explanation:
      "نفك القوس أولاً: ص + ٧ = -٥س - ١٥. ننقل -٥س إلى الطرف الأيمن وننقل ٧ إلى الطرف الأيسر: ٥س + ص = -١٥ - ٧، إذن: ٥ س + ص = -٢٢ (وهي على الصورة القياسية أس + ب ص = جـ مع أ ≥ ٠).",
  },
  {
    id: 4,
    questionText:
      "٤- معادلة المستقيم المار بالنقطة (٠ ، ٤) والموازي للمستقيم ص = -٤س + ٥ هي:",
    options: [
      "ص = ٤ س + ٤",
      "ص = ٤ س - ٤",
      "ص = -٤ س + ٤",
      "ص = -٤ س - ٤",
    ],
    correctAnswer: "ص = -٤ س + ٤",
    explanation:
      "المستقيمان المتوازيان لهما نفس الميل. بما أن ميل المستقيم المعطى هو -٤، فإن ميل المستقيم المطلوب م = -٤. وبما أنه يمر بالنقطة (٠ ، ٤) فإن مقطعه الصادي ب = ٤. إذن المعادلة هي: ص = -٤ س + ٤.",
  },
  {
    id: 5,
    questionText:
      "٥- ميل المستقيم المار بالنقطتين (-٤ ، ٣) ، (-٢ ، ١) هو:",
    options: ["١", "-١", "٢", "-٣"],
    correctAnswer: "-١",
    explanation: (
      <span>
        قانون الميل: م = <MathFraction num="ص₂ - ص₁" den="س₂ - س₁" /> ={" "}
        <MathFraction num="١ - ٣" den="-٢ - (-٤)" /> ={" "}
        <MathFraction num="-٢" den="٢" /> = -١.
      </span>
    ),
  },
  {
    id: 6,
    questionText:
      "٦- المستقيمان ص = -٢س ، ٢س + ص = ٣ هما مستقيمان:",
    options: ["متقاطعان", "متوازيان", "متعامدان", "غير ذلك"],
    correctAnswer: "متوازيان",
    explanation:
      "معادلة الأول: ص = -٢س (ميله م₁ = -٢). معادلة الثاني بعد الترتيب: ص = -٢س + ٣ (ميله م₂ = -٢). بما أن م₁ = م₂ والمقطعان الصاديان مختلفان (٠ ≠ ٣)، فهما مستقيمان متوازيان.",
  },
  {
    id: 7,
    questionText:
      "٧- تكتب المتباينة التي تعبر عن: «ناتج جمع عدد وخمسة لا يزيد عن تسعة»:",
    options: [
      "س + ٥ > ٩",
      "س + ٥ < ٩",
      "س + ٥ ≥ ٩",
      "س + ٥ ≤ ٩",
    ],
    correctAnswer: "س + ٥ ≤ ٩",
    explanation:
      "ناتج جمع عدد وخمسة يُمثّل بـ (س + ٥). عبارة «لا يزيد عن» تعني «أصغر من أو يساوي (≤)». إذن المتباينة هي: س + ٥ ≤ ٩.",
  },
  {
    id: 8,
    questionText: "٨- حل المتباينة | ٢ جـ - ٥ | < -٣ هو:",
    options: ["جـ ≤ ١", "جـ > ١", "∅", "جـ > ٨"],
    correctAnswer: "∅",
    explanation:
      "القيمة المطلقة لأي مقدار حقيقي هي دائماً غير سالبة (|س| ≥ ٠)، ولا يمكن بأي حال أن تكون أصغر تماماً من عدد سالب (-٣). لذلك لا يوجد حل ومجموعة الحل هي المجموعة الخالية ∅.",
  },
  {
    id: 9,
    questionText:
      "٩- تم تصميم طريقان مستقيمان في حي جديد بحيث الطريق الأول ميله ٣ ويرغب المصمم أن يكون الطريق الثاني موازيًا للطريق الأول. ما الميل الذي يجب أن يكون عليه الطريق الثاني؟",
    options: [
      <span><MathFraction num="١" den="-٣" /></span>,
      <span><MathFraction num="١" den="٣" /></span>,
      "-٣",
      "٣",
    ],
    correctAnswer: "٣",
    explanation:
      "المستقيمان المتوازيان لهما الميل نفسه تماماً (م₁ = م₂). بما أن ميل الطريق الأول هو ٣، فإن ميل الطريق الثاني الموازي له يجب أن يكون ٣.",
  },
  {
    id: 10,
    questionText:
      "١٠- ملك خالد ٧٥ ريالاً، ويريد أن يدخر جزءًا منها ويصرف الباقي. إذا أراد ألا يقل ما يدخره عن ٢٠ ريالاً، فما المبلغ س الذي يمكن أن يصرفه؟",
    options: ["س ≥ ٥٥", "س > ٥٥", "س ≤ ٥٥", "س ≤ ٢٠"],
    correctAnswer: "س ≤ ٥٥",
    explanation:
      "المبلغ المدخر = ٧٥ - س. بما أنه أراد ألا يقل ما يدخره عن ٢٠ ريالاً: ٧٥ - س ≥ ٢٠. بطرح ٧٥ من الطرفين: -س ≥ -٥٥. بالقسمة على -١ وعكس إشارة المتباينة نحصل على: س ≤ ٥٥ ريالاً.",
  },
  {
    id: 11,
    questionText: "١١- المتباينة المركبة التي تعبر عن التمثيل البياني المجاور هي:",
    options: [
      "-٢ ≤ س < ٣",
      "س ≤ -٢ أو س ≥ ٣",
      "س < -٢ أو س ≥ ٣",
      "٢ < س ≥ ٣",
    ],
    correctAnswer: "س ≤ -٢ أو س ≥ ٣",
    hasCustomImage: true,
    explanation:
      "التمثيل البياني يوضح دائرة مغلقة عند -٢ مع سهم متجه لليسار (س ≤ -٢)، ودائرة مغلقة عند ٣ مع سهم متجه لليمين (س ≥ ٣). وبما أن السهمين في اتجاهين متعاكسين (اتحاد)، فإن المتباينة المركبة هي: س ≤ -٢ أو س ≥ ٣.",
  },
  {
    id: 12,
    questionText: "١٢- مجموعة حل المتباينة ٤ت + ٢ > ٨ت - (٦ت - ١٠) هي:",
    options: [
      "{ ت | ت > ٦ }",
      "{ ت | ت < ٦ }",
      "{ ت | ت > ٤ }",
      "{ ت | ت < ٤ }",
    ],
    correctAnswer: "{ ت | ت > ٤ }",
    explanation:
      "نبسط الطرف الأيسر بفك القوس: ٤ت + ٢ > ٨ت - ٦ت + ١٠ ⇐ ٤ت + ٢ > ٢ت + ١٠. نطرح ٢ت من الطرفين: ٢ت + ٢ > ١٠. نطرح ٢ من الطرفين: ٢ت > ٨. نقسم على ٢: ت > ٤. إذن مجموعة الحل هي: { ت | ت > ٤ }.",
  },
];

// Question 2: True/False Questions (4 items - 4 marks)
const mathTrueFalse = [
  {
    id: 1,
    statement: (
      <span>
        معادلة المستقيم المار بالنقطة (٤ ، ٢) وميله{" "}
        <MathFraction num="١" den="٢" /> هي: ص ={" "}
        <MathFraction num="١" den="٢" /> س.
      </span>
    ),
    isCorrect: true, // ( ✓ )
    explanation: (
      <span>
        صيغة الميل ونقطة: ص - ص₁ = م(س - س₁) ⇐ ص - ٢ ={" "}
        <MathFraction num="١" den="٢" />(س - ٤) ⇐ ص - ٢ ={" "}
        <MathFraction num="١" den="٢" /> س - ٢ ⇐ ص ={" "}
        <MathFraction num="١" den="٢" /> س. إذن العبارة صحيحة ( ✓ ).
      </span>
    ),
  },
  {
    id: 2,
    statement:
      "تستعمل القسمة لحل المتباينة التي تتضمن عملية الضرب، مثل ٩ ت > ٢٧.",
    isCorrect: true, // ( ✓ )
    explanation:
      "لحساب قيمة المجهول ت المضروب في العدد ٩، نقسم طرفي المتباينة على ٩، فالقسمة هي العملية العكسية للضرب. إذن العبارة صحيحة ( ✓ ).",
  },
  {
    id: 3,
    statement:
      "إذا كانت س < ٠ ، فأي عدد حقيقي سالب يحقق المتباينة: س + ٢ > ١.",
    isCorrect: false, // ( ✗ )
    explanation:
      "حل المتباينة س + ٢ > ١ هو س > -١. إذن الأعداد السالبة التي تحقق المتباينة هي فقط الأعداد الواقعة بين -١ و ٠ (مثل -٠٫٥). أما الأعداد السالبة الأصغر من أو تساوي -١ (مثل -٢ أو -٥) فلا تحققها؛ لأن -٥ + ٢ = -٣ ليس أكبر من ١. إذن العبارة خاطئة ( ✗ ).",
  },
  {
    id: 4,
    statement: "حل المتباينة ٧ + س < ٥ هو س < ٢.",
    isCorrect: false, // ( ✗ )
    explanation:
      "بحل المتباينة بطرح ٧ من الطرفين: س < ٥ - ٧ ⇐ س < -٢ (وليس س < ٢). إذن العبارة خاطئة ( ✗ ).",
  },
];

/* =========================================================================
   4. HIGH-PRECISION PDF EXPORT (2 BALANCED A4 PAGES)
   ========================================================================= */

function generateMathG9M2PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  // Dynamic header lookup: reads active edits from DOM and localStorage for math-g9-m2
  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-math-g9-m2-${id}`;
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
  const l2 = getHeaderVal("l2", "الصف: الثالث المتوسط");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة الرياضيات - الفترة الثانية - ثالث متوسط 1448</title>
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
      line-height: 1.3;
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
      display: flex;
      justify-content: space-between;
      align-items: center;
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

    /* Explanation Box (Math only) */
    .exp-box {
      background: #f0fdf4;
      border-top: 1px dashed #86efac;
      padding: 2px 8px;
      font-size: 8.5pt;
      color: #166534;
      line-height: 1.25;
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

    /* True/False Table */
    .tf-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 6px;
      font-size: 9.5pt;
    }
    .tf-table th, .tf-table td {
      border: 1.5px solid #000;
      padding: 4px 6px;
      text-align: right;
    }
    .tf-table th {
      background: #f1f5f9;
      text-align: center;
      font-weight: bold;
    }

    /* Question 3 Multi-step Box */
    .step-box {
      border: 1px solid #94a3b8;
      border-radius: 4px;
      padding: 5px 8px;
      margin-bottom: 5px;
      background: #ffffff;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
      font-size: 9.5pt;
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
       PAGE 1: Official Header + Q1 (12 MCQs)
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

    <!-- السؤال الأول: الاختيار من متعدد (١٢ درجة) -->
    <div class="section-title">
      <div class="section-heading">السؤال الأول : اختر الإجابة الصحيحة فيما يأتي بتظليل الحرف المناسب:</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">١٢</span>
      </div>
    </div>

    <!-- 12 MCQs for Page 1 -->
    ${mathMCQs
      .map((q) => {
        return `
        <div class="mcq-box">
          <div class="mcq-q">
            <span>${q.questionText}</span>
          </div>

          ${
            q.hasCustomImage
              ? `
            <div style="text-align: center; padding: 2px;">
              <svg width="250" height="36" viewBox="0 0 300 36" style="display: block; margin: 0 auto;">
                <defs>
                  <marker id="pdf-arr-l" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                    <path d="M 9 1.5 L 1 5 L 9 8.5 z" fill="#000000" />
                  </marker>
                  <marker id="pdf-arr-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                    <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#000000" />
                  </marker>
                </defs>
                <line x1="8" y1="15" x2="292" y2="15" stroke="#000" stroke-width="2" marker-start="url(#pdf-arr-l)" marker-end="url(#pdf-arr-r)" />
                <line x1="100" y1="15" x2="10" y2="15" stroke="#2563eb" stroke-width="3.5" />
                <line x1="225" y1="15" x2="290" y2="15" stroke="#2563eb" stroke-width="3.5" />
                ${[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]
                  .map((val, idx) => {
                    const x = 25 + idx * 25;
                    const arabicTxt = val < 0 ? `${Math.abs(val)}-` : String(val);
                    return `
                    <line x1="${x}" y1="10" x2="${x}" y2="20" stroke="#000" stroke-width="1.5" />
                    <text x="${x}" y="32" text-anchor="middle" font-size="10" font-weight="bold" font-family="Calibri">${toArabicDigits(arabicTxt)}</text>
                    ${val === -2 || val === 3 ? `<circle cx="${x}" cy="15" r="4" fill="#2563eb" stroke="#000" stroke-width="1.5" />` : ""}
                  `;
                  })
                  .join("")}
              </svg>
            </div>
          `
              : ""
          }

          <div class="mcq-opts">
            ${q.options
              .map((opt, i) => {
                const letter = ["أ", "ب", "جـ", "د"][i];
                let optString = typeof opt === "string" ? opt : "";
                if (!optString && q.id === 9) {
                  if (i === 0)
                    optString =
                      '<span class="frac"><span class="frac-top">١</span><span class="frac-bot">-٣</span></span>';
                  else if (i === 1)
                    optString =
                      '<span class="frac"><span class="frac-top">١</span><span class="frac-bot">٣</span></span>';
                }
                const isCorrect = isAnswerKey && (opt === q.correctAnswer || (q.id === 9 && i === 3));

                return `
                <div class="mcq-opt ${isCorrect ? "correct" : ""}">
                  <span class="opt-badge">${letter}</span>
                  <span>${optString || opt}</span>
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
                q.id === 2
                  ? `أولاً نحسب الميل: م = <span class="frac"><span class="frac-top">٥ - (-٣)</span><span class="frac-bot">-٣ - (-٧)</span></span> = <span class="frac"><span class="frac-top">٨</span><span class="frac-bot">٤</span></span> = ٢. ثم بالتعويض في صيغة الميل ونقطة: ص - ٥ = ٢(س + ٣) &lArr; ص = ٢س + ١١.`
                  : q.id === 5
                  ? `قانون الميل: م = <span class="frac"><span class="frac-top">١ - ٣</span><span class="frac-bot">-٢ - (-٤)</span></span> = <span class="frac"><span class="frac-top">-٢</span><span class="frac-bot">٢</span></span> = -١.`
                  : typeof q.explanation === "string"
                  ? q.explanation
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

  </div>

  <!-- =====================================================================
       PAGE 2: Q2 (True/False - 4 marks) + Q3 (Multi-step - 4 marks) + Footer
       ===================================================================== -->
  <div class="page-container page-break">

    <!-- السؤال الثاني: ضع علامة صح أو خطأ (٤ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الثاني : ضع إشارة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة:</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٤</span>
      </div>
    </div>

    <table class="tf-table">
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
          <td>معادلة المستقيم المار بالنقطة (٤ ، ٢) وميله <span class="frac"><span class="frac-top">١</span><span class="frac-bot">٢</span></span> هي: ص = <span class="frac"><span class="frac-top">١</span><span class="frac-bot">٢</span></span> س.</td>
          <td style="text-align: center; font-weight: bold; font-size: 13pt; color: #15803d;">
            ${isAnswerKey ? "( ✓ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٢</td>
          <td>تستعمل القسمة لحل المتباينة التي تتضمن عملية الضرب، مثل ٩ ت > ٢٧.</td>
          <td style="text-align: center; font-weight: bold; font-size: 13pt; color: #15803d;">
            ${isAnswerKey ? "( ✓ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٣</td>
          <td>إذا كانت س < ٠ ، فأي عدد حقيقي سالب يحقق المتباينة: س + ٢ > ١.</td>
          <td style="text-align: center; font-weight: bold; font-size: 13pt; color: #dc2626;">
            ${isAnswerKey ? "( ✗ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٤</td>
          <td>حل المتباينة ٧ + س < ٥ هو س < ٢.</td>
          <td style="text-align: center; font-weight: bold; font-size: 13pt; color: #dc2626;">
            ${isAnswerKey ? "( ✗ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
      </tbody>
    </table>

    ${
      isAnswerKey
        ? `
      <div style="background: #f0fdf4; border: 1px dashed #86efac; border-radius: 4px; padding: 4px 8px; font-size: 8.5pt; color: #166534; margin-bottom: 8px;">
        <strong>توضيح حلول الصح والخطأ:</strong><br>
        • (١) ص - ٢ = <span class="frac"><span class="frac-top">١</span><span class="frac-bot">٢</span></span>(س - ٤) &lArr; ص - ٢ = <span class="frac"><span class="frac-top">١</span><span class="frac-bot">٢</span></span> س - ٢ &lArr; ص = <span class="frac"><span class="frac-top">١</span><span class="frac-bot">٢</span></span> س (صحيحة ✓).<br>
        • (٢) القسمة هي العملية العكسية لضرب ٩ في ت فتستعمل لحساب قيمة ت (صحيحة ✓).<br>
        • (٣) حل المتباينة س > -١، وبالتالي الأعداد السالبة الأصغر من -١ مثل -٥ لا تحققها: -٥ + ٢ = -٣ ليس أكبر من ١ (خاطئة ✗).<br>
        • (٤) ٧ + س < ٥ &lArr; س < ٥ - ٧ &lArr; س < -٢ وليس ٢ (خاطئة ✗).
      </div>
    `
        : ""
    }

    <!-- السؤال الثالث: الأسئلة التطبيقية (٤ درجات) -->
    <div class="section-title" style="margin-top: 6px;">
      <div class="section-heading">السؤال الثالث : أجب عن الأسئلة التالية موضحاً خطوات الحل:</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٤</span>
      </div>
    </div>

    <!-- فقرة 1: حل نظام المتباينتين وبيانياً -->
    <div class="step-box">
      <div style="font-weight: bold;">١- حل نظام المتباينتين المركبتين ثم مثّل مجموعة الحل بيانياً: ت ≥ ٩ أو ٣ + ٤ ت < ١١</div>
      <div style="margin-top: 3px;">
        ${
          isAnswerKey
            ? `
          <div><strong>خطوات الحل:</strong></div>
          <div>المتباينة الأولى: <span class="ans-tag">ت ≥ ٩</span></div>
          <div>المتباينة الثانية: ٣ + ٤ت &lt; ١١ &lArr; ٤ت &lt; ١١ - ٣ &lArr; ٤ت &lt; ٨ &lArr; <span class="ans-tag">ت &lt; ٢</span></div>
          <div>مجموعة الحل: <span class="ans-tag">{ ت | ت &lt; ٢ أو ت &ge; ٩ }</span></div>
          <div style="text-align: center; margin-top: 4px;">
            <svg width="280" height="35" viewBox="0 0 380 35" style="display: block; margin: 0 auto;">
              <line x1="10" y1="14" x2="370" y2="14" stroke="#000" stroke-width="2" />
              <line x1="73" y1="14" x2="12" y2="14" stroke="#2563eb" stroke-width="4" />
              <line x1="339" y1="14" x2="368" y2="14" stroke="#ea580c" stroke-width="4" />
              ${[1, 2, 3, 4, 5, 6, 7, 8, 9]
                .map((val, idx) => {
                  const x = 35 + idx * 38;
                  return `
                  <line x1="${x}" y1="9" x2="${x}" y2="19" stroke="#000" stroke-width="1.5" />
                  <text x="${x}" y="31" text-anchor="middle" font-size="11" font-weight="bold" font-family="Calibri">${toArabicDigits(val)}</text>
                `;
                })
                .join("")}
              <circle cx="73" cy="14" r="4.5" fill="#fff" stroke="#2563eb" stroke-width="2" />
              <circle cx="339" cy="14" r="4.5" fill="#ea580c" stroke="#000" stroke-width="1" />
            </svg>
          </div>
        `
            : `
          <div style="height: 48px; border-bottom: 1px dashed #cbd5e1; margin: 4px 0;"></div>
          <div style="text-align: center; color: #64748b; font-size: 9pt;">[ ارسم خط الأعداد ومثّل عليه مجموعة الحل ]</div>
        `
        }
      </div>
    </div>

    <!-- فقرة 2: صيغة الميل ونقطة وبيانياً -->
    <div class="step-box">
      <div style="font-weight: bold;">٢- اكتب معادلة المستقيم المار بالنقطة (٢ ، -١) وميله = -٣ (بصيغة الميل ونقطة) ثم مثلها بيانياً:</div>
      <div style="display: flex; gap: 8px; align-items: center; margin-top: 3px;">
        <div style="flex: 1;">
          ${
            isAnswerKey
              ? `
            <div>صيغة الميل ونقطة: ص - ص₁ = م(س - س₁)</div>
            <div>ص - (-١) = -٣(س - ٢)</div>
            <div>المعادلة: <span class="ans-tag">ص + ١ = -٣(س - ٢)</span></div>
            <div style="font-size: 8.5pt; color: #475569; margin-top: 3px;">
              <strong>التمثيل البياني:</strong> نعين النقطة (٢ ، -١)، وبما أن الميل = -٣ (أي <span class="frac"><span class="frac-top">-٣</span><span class="frac-bot">١</span></span>)، نتحرك من النقطة ٣ وحدات لأسفل ووحدة لليمين فنصل إلى (٣ ، -٤)، ونصل بينهما بمستقيم.
            </div>
          `
              : `
            <div style="height: 45px; border-bottom: 1px dashed #cbd5e1;"></div>
          `
          }
        </div>
        <div style="width: 110px; height: 110px; flex-shrink: 0;">
          <svg width="110" height="110" viewBox="0 0 224 224" style="display: block; margin: 0 auto; border: 1px solid #000; background: #fff;">
            ${Array.from({ length: 15 })
              .map(
                (_, i) => `
              <line x1="${i * 16}" y1="0" x2="${i * 16}" y2="224" stroke="#e2e8f0" stroke-width="1" />
              <line x1="0" y1="${i * 16}" x2="224" y2="${i * 16}" stroke="#e2e8f0" stroke-width="1" />
            `
              )
              .join("")}
            <line x1="4" y1="112" x2="220" y2="112" stroke="#000" stroke-width="2" />
            <line x1="112" y1="220" x2="112" y2="4" stroke="#000" stroke-width="2" />
            ${
              isAnswerKey
                ? `
              <circle cx="144" cy="128" r="4.5" fill="#2563eb" />
              <circle cx="160" cy="176" r="4.5" fill="#16a34a" />
              <line x1="124" y1="68" x2="170" y2="206" stroke="#dc2626" stroke-width="2.5" />
            `
                : ""
            }
          </svg>
        </div>
      </div>
    </div>

    <!-- فقرة 3: الصورة القياسية -->
    <div class="step-box">
      <div style="font-weight: bold;">٣- اكتب المعادلة الخطية التالية بالصورة القياسية: س = ص - ٥</div>
      <div style="margin-top: 2px;">
        ${
          isAnswerKey
            ? `
          <div>الصورة القياسية هي: أس + ب ص = جـ (مع أ &ge; ٠).</div>
          <div>بنقل ص إلى الطرف الأيمن: <span class="ans-tag">س - ص = -٥</span></div>
        `
            : `
          <div>الحل: ................................................................................................................................</div>
        `
        }
      </div>
    </div>

    <!-- فقرة 4: مسألة أجرة السيارة -->
    <div class="step-box">
      <div style="font-weight: bold;">٤- إذا علمت أن تكلفة أجرة سيارة ٩٠ ريالاً للساعة الواحدة و ٣٠ ريالاً رسوم:</div>
      <div style="margin-top: 2px;">
        <div>أ- اكتب معادلة بصيغة الميل والمقطع تبين كلفة تأجير السيارة ( ص ):</div>
        <div style="margin-top: 1px;">
          ${
            isAnswerKey
              ? `ص = م س + ب &lArr; <span class="ans-tag">ص = ٩٠ س + ٣٠</span>`
              : `المعادلة: ..........................................................................................................................`
          }
        </div>
        <div style="margin-top: 3px;">ب- استنتج تكلفة استئجار السيارة لمدة ساعتين:</div>
        <div style="margin-top: 1px;">
          ${
            isAnswerKey
              ? `بالتعويض عن س = ٢: ص = ٩٠(٢) + ٣٠ = ١٨٠ + ٣٠ = <span class="ans-tag">٢١٠ ريالات</span>`
              : `التكلفة = .........................................................................................................................`
          }
        </div>
      </div>
    </div>

    <!-- Mandatory Page Footer Note (Rule 11) -->
    <div class="exam-footer-note">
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
   5. REACT INTERACTIVE SCREEN VIEW COMPONENT
   ========================================================================= */

function MathG9M2Page() {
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
        onClick={() => generateMathG9M2PDF(true)}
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
        onClick={() => generateMathG9M2PDF(false)}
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
          pageId="math-g9-m2"
          grade="الصف الثالث المتوسط"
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
            السؤال الأول : الاختيار من متعدد (١٢ درجة)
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
              <div style={{ padding: "4px 16px" }}>١٢</div>
            </div>
          </div>

          {/* 12 MCQ Items */}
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
                </div>

                {/* Question 11 Number Line Graphic */}
                {q.hasCustomImage && (
                  <div
                    style={{
                      padding: "8px 12px",
                      backgroundColor: "#fafafa",
                      borderBottom: "1px solid #cbd5e1",
                    }}
                  >
                    <Q11NumberLineSVG />
                  </div>
                )}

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
                        isRevealed &&
                        (option === q.correctAnswer ||
                          (q.id === 9 && idx === 3));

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

                {/* Explanation (Math Scope) */}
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
            السؤال الثاني : ضع إشارة ( ✓ ) أو ( ✗ ) (٤ درجات)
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
              <div style={{ padding: "4px 16px" }}>٤</div>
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
            السؤال الثالث : الأسئلة التطبيقية والمقالية (٤ درجات)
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
              <div style={{ padding: "4px 16px" }}>٤</div>
            </div>
          </div>

          {/* فقرة 1: حل نظام المتباينتين المركبتين */}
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
                  ١- حل نظام المتباينتين المركبتين ثم مثّل مجموعة الحل بيانياً:
                  ت ≥ ٩ أو ٣ + ٤ ت &lt; ١١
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
                      المتباينة الأولى محلولة مباشرة:{" "}
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontWeight: "bold",
                        }}
                      >
                        ت ≥ ٩
                      </span>
                    </div>
                    <div>
                      المتباينة الثانية: ٣ + ٤ت &lt; ١١ ⇐ ٤ت &lt; ١١ - ٣
                      ⇐ ٤ت &lt; ٨ ⇐{" "}
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontWeight: "bold",
                        }}
                      >
                        ت &lt; ٢
                      </span>
                    </div>
                    <div>
                      مجموعة الحل:{" "}
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontWeight: "bold",
                        }}
                      >
                        &#123; ت | ت &lt; ٢ أو ت ≥ ٩ &#125;
                      </span>
                    </div>
                    <div style={{ marginTop: "10px" }}>
                      <strong>التمثيل البياني على خط الأعداد:</strong>
                      <Q3Item1NumberLineSVG isAnswerKey={true} />
                    </div>
                  </div>
                ) : (
                  <div>
                    <div
                      style={{
                        height: "40px",
                        borderBottom: "1px dashed #cbd5e1",
                      }}
                    />
                    <div style={{ marginTop: "8px" }}>
                      <Q3Item1NumberLineSVG isAnswerKey={false} />
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {/* فقرة 2: صيغة الميل ونقطة مع التمثيل البياني */}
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
                    marginBottom: "10px",
                  }}
                >
                  ٢- اكتب معادلة المستقيم المار بالنقطة (٢ ، -١) وميله = -٣
                  (بصيغة الميل ونقطة) ثم مثلها بيانياً:
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 230px",
                    gap: "16px",
                    alignItems: "center",
                  }}
                >
                  <div>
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
                          <strong>صيغة الميل ونقطة:</strong> ص - ص₁ = م(س - س₁)
                        </div>
                        <div>
                          بالتعويض: ص - (-١) = -٣(س - ٢)
                        </div>
                        <div>
                          المعادلة:{" "}
                          <span
                            style={{
                              backgroundColor: "#dcfce7",
                              padding: "2px 8px",
                              borderRadius: "4px",
                              fontWeight: "bold",
                            }}
                          >
                            ص + ١ = -٣(س - ٢)
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: "13.5px",
                            color: "#475569",
                            marginTop: "6px",
                          }}
                        >
                          <strong>خطوات التمثيل البياني:</strong> نبدأ بتعيين
                          النقطة المعلومة (٢ ، -١). بما أن الميل = -٣ (أي{" "}
                          <MathFraction num="-٣" den="١" />
                          )، نتحرك رأسياً لأسفل بمقدار ٣ وحدات، وأفقياً لليمين
                          بمقدار وحدة واحدة لنصل للنقطة (٣ ، -٤)، ونصل بينهما
                          بمستقيم.
                        </div>
                      </div>
                    ) : (
                      <div
                        style={{
                          height: "90px",
                          borderBottom: "1px dashed #cbd5e1",
                        }}
                      />
                    )}
                  </div>
                  <div>
                    <Q3Item2CoordinatePlaneSVG isAnswerKey={isRevealed} />
                  </div>
                </div>
              </div>
            );
          })()}

          {/* فقرة 3: المعادلة بالصورة القياسية */}
          {(() => {
            const isRevealed =
              showAllAnswers || revealedItems["app-step3"];

            return (
              <div
                onClick={() => toggleItem("app-step3")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "14px 18px",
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
                  ٣- اكتب المعادلة الخطية التالية بالصورة القياسية: س = ص - ٥
                </div>

                {isRevealed ? (
                  <div
                    style={{
                      backgroundColor: "#f0fdf4",
                      padding: "8px 12px",
                      borderRadius: "4px",
                      border: "1px dashed #86efac",
                      color: "#166534",
                    }}
                  >
                    الصورة القياسية هي: أس + ب ص = جـ (حيث أ ≥ ٠). بنقل ص للطرف
                    الأيمن نحصل على:{" "}
                    <span
                      style={{
                        backgroundColor: "#dcfce7",
                        padding: "2px 8px",
                        borderRadius: "4px",
                        fontWeight: "bold",
                      }}
                    >
                      س - ص = -٥
                    </span>
                  </div>
                ) : (
                  <div style={{ color: "#64748b" }}>
                    الحل: ............................................................................................................................
                  </div>
                )}
              </div>
            );
          })()}

          {/* فقرة 4: مسألة تكلفة أجرة السيارة */}
          {(() => {
            const isRevealed =
              showAllAnswers || revealedItems["app-step4"];

            return (
              <div
                onClick={() => toggleItem("app-step4")}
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
                    marginBottom: "10px",
                  }}
                >
                  ٤- إذا علمت أن تكلفة أجرة سيارة ٩٠ ريالاً للساعة الواحدة و ٣٠
                  ريالاً رسوم:
                </div>

                <div style={{ marginBottom: "8px" }}>
                  <div>
                    أ- اكتب معادلة بصيغة الميل والمقطع تبين كلفة تأجير السيارة
                    ( ص ):
                  </div>
                  {isRevealed ? (
                    <div
                      style={{
                        backgroundColor: "#f0fdf4",
                        padding: "4px 10px",
                        borderRadius: "4px",
                        color: "#166534",
                        marginTop: "2px",
                      }}
                    >
                      الميل م = ٩٠ ، المقطع ب = ٣٠ ⇐{" "}
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontWeight: "bold",
                        }}
                      >
                        ص = ٩٠ س + ٣٠
                      </span>
                    </div>
                  ) : (
                    <div style={{ color: "#64748b", marginTop: "2px" }}>
                      المعادلة: ......................................................................................................................
                    </div>
                  )}
                </div>

                <div>
                  <div>ب- استنتج تكلفة استئجار السيارة لمدة ساعتين:</div>
                  {isRevealed ? (
                    <div
                      style={{
                        backgroundColor: "#f0fdf4",
                        padding: "4px 10px",
                        borderRadius: "4px",
                        color: "#166534",
                        marginTop: "2px",
                      }}
                    >
                      بالتعويض عن س = ٢: ص = ٩٠(٢) + ٣٠ = ١٨٠ + ٣٠ ={" "}
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontWeight: "bold",
                        }}
                      >
                        ٢١٠ ريالات
                      </span>
                    </div>
                  ) : (
                    <div style={{ color: "#64748b", marginTop: "2px" }}>
                      التكلفة = ......................................................................................................................
                    </div>
                  )}
                </div>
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
