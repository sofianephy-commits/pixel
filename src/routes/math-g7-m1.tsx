import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g7-m1")({
  head: () => ({
    meta: [
      { title: "اختبار رياضيات أول متوسط الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة الرياضيات للصف الأول المتوسط - الفترة الأولى - الفصل الدراسي الأول للعام الدراسي 1448 هـ" },
    ],
  }),
  component: MathG7M1Page,
});

/* =========================================================================
   1. MATHEMATICAL COMPONENTS & PRECISION SVG DRAWINGS
   ========================================================================= */

// Component for horizontal fractions in Math (AGENTS.md mandatory standard)
const MathFraction = ({ num, den }: { num: React.ReactNode; den: React.ReactNode }) => (
  <span style={{ display: "inline-flex", flexDirection: "column", verticalAlign: "middle", textAlign: "center", padding: "0 4px", fontSize: "0.95em", lineHeight: "1.1" }}>
    <span style={{ borderBottom: "1.5px solid currentColor", paddingBottom: "1px", display: "block" }}>{num}</span>
    <span style={{ paddingTop: "1px", display: "block" }}>{den}</span>
  </span>
);

// Component for Powers: Base is strictly on the text baseline, Exponent elevated to the LEFT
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

// High-Precision Vector SVG for the Coordinate Plane (المستوى الإحداثي)
const CoordinatePlaneSVG = ({ size = 200 }: { size?: number }) => {
  const cellSize = 18;
  const gridCount = 10; // 10 cells (-5 to +5)
  const center = (gridCount * cellSize) / 2; // 90
  const width = gridCount * cellSize + 20; // 200
  const height = gridCount * cellSize + 20; // 200
  const originX = width / 2; // 100
  const originY = height / 2; // 100

  // Points based on original exam image:
  // جـ at (-1, 4): x = originX - 1*cellSize = 82, y = originY - 4*cellSize = 28
  // ب at Quadrant III (-4, -3): x = originX - 4*cellSize = 28, y = originY + 3.5*cellSize = 163
  // د at Quadrant IV (4, -2): x = originX + 4*cellSize = 172, y = originY + 2*cellSize = 136

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${width} ${height}`}
      style={{ display: "block", margin: "0 auto", background: "#ffffff", border: "1px solid #94a3b8", borderRadius: "4px" }}
    >
      <defs>
        <marker id="arrow-right" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1e293b" />
        </marker>
        <marker id="arrow-left" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 8 1.5 L 0 5 L 8 8.5 z" fill="#1e293b" />
        </marker>
        <marker id="arrow-up" viewBox="0 0 10 10" refX="5" refY="2" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1.5 8 L 5 0 L 8.5 8 z" fill="#1e293b" />
        </marker>
        <marker id="arrow-down" viewBox="0 0 10 10" refX="5" refY="6" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1.5 0 L 5 8 L 8.5 0 z" fill="#1e293b" />
        </marker>
      </defs>

      {/* Grid Lines */}
      {Array.from({ length: gridCount + 1 }).map((_, i) => {
        const pos = 10 + i * cellSize;
        return (
          <React.Fragment key={i}>
            <line x1={pos} y1={10} x2={pos} y2={height - 10} stroke="#e2e8f0" strokeWidth="1" />
            <line x1={10} y1={pos} x2={width - 10} y2={pos} stroke="#e2e8f0" strokeWidth="1" />
          </React.Fragment>
        );
      })}

      {/* Axes */}
      {/* Horizontal Axis: س */}
      <line
        x1={6}
        y1={originY}
        x2={width - 6}
        y2={originY}
        stroke="#1e293b"
        strokeWidth="1.8"
        markerStart="url(#arrow-left)"
        markerEnd="url(#arrow-right)"
      />
      {/* Vertical Axis: ص */}
      <line
        x1={originX}
        y1={height - 6}
        x2={originX}
        y2={6}
        stroke="#1e293b"
        strokeWidth="1.8"
        markerStart="url(#arrow-down)"
        markerEnd="url(#arrow-up)"
      />

      {/* Axis Labels */}
      <text x={width - 14} y={originY - 6} fontSize="14" fontWeight="bold" fontFamily="Calibri" fill="#1e293b">
        س
      </text>
      <text x={originX + 6} y={16} fontSize="14" fontWeight="bold" fontFamily="Calibri" fill="#1e293b">
        ص
      </text>
      <text x={originX - 14} y={originY + 16} fontSize="13" fontWeight="bold" fontFamily="Calibri" fill="#64748b">
        م
      </text>

      {/* Point جـ at (-1, 4) */}
      <circle cx={originX - cellSize} cy={originY - 4 * cellSize} r="4.5" fill="#0284c7" stroke="#0369a1" strokeWidth="1.2" />
      <text x={originX - cellSize} y={originY - 4 * cellSize + 15} fontSize="13.5" fontWeight="bold" fontFamily="Calibri" fill="#000000" textAnchor="middle">
        جـ
      </text>

      {/* Point ب at Quadrant III (-4, -3) */}
      <circle cx={originX - 4 * cellSize} cy={originY + 3.2 * cellSize} r="4.5" fill="#0284c7" stroke="#0369a1" strokeWidth="1.2" />
      <text x={originX - 3.4 * cellSize} y={originY + 3.1 * cellSize - 4} fontSize="13.5" fontWeight="bold" fontFamily="Calibri" fill="#000000" textAnchor="middle">
        ب
      </text>

      {/* Point د at Quadrant IV (4, -2) */}
      <circle cx={originX + 4 * cellSize} cy={originY + 2 * cellSize} r="4.5" fill="#0284c7" stroke="#0369a1" strokeWidth="1.2" />
      <text x={originX + 3.5 * cellSize} y={originY + 2 * cellSize - 4} fontSize="13.5" fontWeight="bold" fontFamily="Calibri" fill="#000000" textAnchor="middle">
        د
      </text>
    </svg>
  );
};

/* =========================================================================
   2. EXAM DATA (GRADE 7 MATHEMATICS - PERIOD 1)
   ========================================================================= */

interface MCQItem {
  id: number;
  questionText: React.ReactNode;
  options: (string | React.ReactNode)[];
  correctAnswer: string;
  correctIndex: number;
  explanation: React.ReactNode;
}

const mathG7MCQs: MCQItem[] = [
  {
    id: 1,
    questionText: (
      <span>
        ١/ قيمة <MathPower base="١" exp="٣" /> =
      </span>
    ),
    options: ["٣", "١", "٢", "٤"],
    correctAnswer: "١",
    correctIndex: 1,
    explanation: (
      <span>
        الأس يعني تكرار ضرب الأساس في نفسه: <MathPower base="١" exp="٣" /> = ١ × ١ × ١ = ١.
      </span>
    ),
  },
  {
    id: 2,
    questionText: "٢/ قيمة العبارة بترتيب العمليات ١٠ ÷ ( ٦ - ٤ ) =",
    options: ["٥", "٢", "٧", "٦"],
    correctAnswer: "٥",
    correctIndex: 0,
    explanation: (
      <span>
        وفق ترتيب العمليات نجري ما بداخل الأقواس أولاً: ٦ - ٤ = ٢، ثم نقسم: ١٠ ÷ ٢ = ٥.
      </span>
    ),
  },
  {
    id: 3,
    questionText: "٣/ الصيغة الأسية للعبارة ٣ × ٣ × ٣ × ٣ =",
    options: [
      <span>٣ × ٤</span>,
      <span><MathPower base="٣" exp="٤" /></span>,
      <span>٣ + ٤</span>,
      <span><MathPower base="٤" exp="٣" /></span>,
    ],
    correctAnswer: "٣^٤",
    correctIndex: 1,
    explanation: (
      <span>
        العدد المضروب (الأساس) هو ٣، وعدد مرات التكرار (الأس) هو ٤، فالصيغة الأسية هي: <MathPower base="٣" exp="٤" />.
      </span>
    ),
  },
  {
    id: 4,
    questionText: "٤/ ناتج -٥ + ( -٦ ) =",
    options: ["-١", "١١", "١", "-١١"],
    correctAnswer: "-١١",
    correctIndex: 3,
    explanation: (
      <span>
        عند جمع عددين صحيحين سالبين (لهما نفس الإشارة)، نجمع القيمتين المطلقتين ونضع الإشارة السالبة: -(٥ + ٦) = -١١.
      </span>
    ),
  },
  {
    id: 5,
    questionText: "٥/ قيمة العبارة ٤ ( ٣ + ٢ ) =",
    options: ["٢٠", "٢٥", "١٠", "١٥"],
    correctAnswer: "٢٠",
    correctIndex: 0,
    explanation: (
      <span>
        نحسب ما داخل القوس أولاً: ٣ + ٢ = ٥، ثم نضرب: ٤ × ٥ = ٢٠ (أو باستعمال خاصية التوزيع: ٤×٣ + ٤×٢ = ١٢ + ٨ = ٢٠).
      </span>
    ),
  },
  {
    id: 6,
    questionText: "٦/ ناتج -٣ - ٤ =",
    options: ["٧", "١", "-٧", "-١"],
    correctAnswer: "-٧",
    correctIndex: 2,
    explanation: (
      <span>
        طرح عدد يعني جمع نظيره الجمعي: -٣ - ٤ = -٣ + (-٤) = -٧.
      </span>
    ),
  },
  {
    id: 7,
    questionText: "٧/ من الشكل المقابل إحداثيات النقطة جـ هي :",
    options: ["( -١ ، ٤ )", "( ٤ ، ١ )", "( -٢ ، ٣ )", "( ٥ ، -٢ )"],
    correctAnswer: "( -١ ، ٤ )",
    correctIndex: 0,
    explanation: (
      <span>
        بالانطلاق من نقطة الأصل (م): نتحرك وحدة واحدة لليسار على محور السينات (س = -١) ثم ٤ وحدات لأعلى على محور الصادات (ص = ٤)، فالإحداثيات هي ( -١ ، ٤ ).
      </span>
    ),
  },
  {
    id: 8,
    questionText: "٨/ من الشكل المقابل النقطة ب تقع في الربع :",
    options: ["الأول", "الثاني", "الثالث", "الرابع"],
    correctAnswer: "الثالث",
    correctIndex: 2,
    explanation: (
      <span>
        تقع النقطة ب في الجزء السفلي الأيسر من المستوى الإحداثي حيث س سالب وص سالب، وهو الربع الثالث.
      </span>
    ),
  },
];

// Question 2: True/False (6 items)
const mathG7TrueFalse = [
  {
    id: 1,
    statement: "الخطوات الأربع لحل المسألة هي : ١- افهم  ٢- خطط  ٣- حل  ٤- تحقق .",
    correctAnswer: true,
    explanation: "صحيحة: هذه هي الخطوات الأربع المعتمدة والممنهجة لحل المسائل الرياضية في المنهج السعودي.",
  },
  {
    id: 2,
    statement: "٥ + ( -٥ ) = ١٠ .",
    correctAnswer: false,
    explanation: "خاطئة: مجموع أي عدد صحيح مع نظيره الجمعي (معكوسه) يساوي صفراً: ٥ + (-٥) = ٠.",
  },
  {
    id: 3,
    statement: "يسمى المقدار ن + ٢ عبارة جبرية .",
    correctAnswer: true,
    explanation: "صحيحة: المقدار يحتوي على متغير (ن) وعدد (٢) وعملية جمع، ولا يحتوي على إشارة مساواة، فهو عبارة جبرية.",
  },
  {
    id: 4,
    statement: "٣ ( س + ٤ ) = ٣ س + ١٢ .",
    correctAnswer: true,
    explanation: "صحيحة: تطبيق مباشر لخاصية التوزيع: ضرب العدد ٣ في كل حد داخل القوس: (٣ × س) + (٣ × ٤) = ٣س + ١٢.",
  },
  {
    id: 5,
    statement: "خسارة ٣ ريال تكتب كعدد صحيح +٣ .",
    correctAnswer: false,
    explanation: "خاطئة: الخسارة تدل على النقصان وتكتب دائماً بعدد سالب: -٣ ريال.",
  },
  {
    id: 6,
    statement: "في جدول الدالة تسمى مجموعة قيم المدخلات بالمدى .",
    correctAnswer: false,
    explanation: "خاطئة: تسمى مجموعة قيم المدخلات بـ (المجال)، بينما مجموعة قيم المخرجات تسمى بـ (المدى).",
  },
];

/* =========================================================================
   3. PDF GENERATION LOGIC (EXACT 2 BALANCED PAGES)
   ========================================================================= */

function generateMathG7M1PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار.");
    return;
  }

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

  const renderCoordinatePlaneHTML = () => `
    <svg width="170" height="170" viewBox="0 0 200 200" style="display:block; margin:0 auto; background:#ffffff; border:1px solid #94a3b8; border-radius:4px;">
      <defs>
        <marker id="pdf-arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1e293b" />
        </marker>
      </defs>
      <!-- Grid -->
      ${Array.from({ length: 11 })
        .map((_, i) => `<line x1="${10 + i * 18}" y1="10" x2="${10 + i * 18}" y2="190" stroke="#e2e8f0" stroke-width="1" />
                        <line x1="10" y1="${10 + i * 18}" x2="190" y2="${10 + i * 18}" stroke="#e2e8f0" stroke-width="1" />`)
        .join("")}
      <!-- Axes -->
      <line x1="8" y1="100" x2="192" y2="100" stroke="#1e293b" stroke-width="1.8" />
      <line x1="100" y1="192" x2="100" y2="8" stroke="#1e293b" stroke-width="1.8" />
      <!-- Labels -->
      <text x="186" y="95" font-size="13" font-weight="bold" font-family="'Calibri', sans-serif" fill="#1e293b">س</text>
      <text x="105" y="18" font-size="13" font-weight="bold" font-family="'Calibri', sans-serif" fill="#1e293b">ص</text>
      <text x="88" y="114" font-size="12" font-weight="bold" font-family="'Calibri', sans-serif" fill="#64748b">م</text>
      <!-- Point جـ -->
      <circle cx="82" cy="28" r="4.5" fill="#0284c7" stroke="#0369a1" stroke-width="1.2" />
      <text x="82" y="42" font-size="13" font-weight="bold" font-family="'Calibri', sans-serif" fill="#000000" text-anchor="middle">جـ</text>
      <!-- Point ب -->
      <circle cx="28" cy="158" r="4.5" fill="#0284c7" stroke="#0369a1" stroke-width="1.2" />
      <text x="36" y="152" font-size="13" font-weight="bold" font-family="'Calibri', sans-serif" fill="#000000" text-anchor="middle">ب</text>
      <!-- Point د -->
      <circle cx="172" cy="136" r="4.5" fill="#0284c7" stroke="#0369a1" stroke-width="1.2" />
      <text x="164" y="130" font-size="13" font-weight="bold" font-family="'Calibri', sans-serif" fill="#000000" text-anchor="middle">د</text>
    </svg>
  `;

  const html = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>اختبار رياضيات أول متوسط - الفترة الأولى - ${titleSuffix}</title>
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
      line-height: 1.4;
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
      margin-top: 4px;
      margin-bottom: 4px;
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
      margin-bottom: 4px;
      page-break-inside: avoid;
      break-inside: avoid;
      overflow: hidden;
    }
    .mcq-question-bar {
      background: #f1f5f9;
      padding: 3px 8px;
      font-weight: bold;
      font-size: 12.5px;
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
      padding: 3px 4px;
      font-size: 12px;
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
      margin: 4px 0;
      font-size: 12px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .custom-table th, .custom-table td {
      border: 1px solid #000000;
      padding: 4px 6px;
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
      padding: 6px 10px;
    }
  </style>
</head>
<body>

  <!-- ========================================================================= -->
  <!-- PAGE 1: EXAM HEADER + QUESTION 1 (MCQ 1 TO 8 WITH COORDINATE PLANE)       -->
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
            <div style="font-size: 13px; font-weight: bold; color: #1e293b;">الصف الأول المتوسط</div>
            <div style="font-size: 11.5px;">الفصل الدراسي الأول - الفترة الأولى ١٤٤٨ هـ</div>
            <div style="display: inline-block; margin-top: 2px; padding: 2px 12px; border: 1.2px solid #000000; font-weight: bold; border-radius: 3px; background: ${isAnswerKey ? "#dcfce7" : "#f8fafc"}; color: ${isAnswerKey ? "#15803d" : "#000000"}; font-size: 11.5px;">
              ${isAnswerKey ? "[ نموذج الإجابة ]" : "الزمن: ساعة ونصف"}
            </div>
          </td>
          <td style="width: 32%; text-align: left; line-height: 1.35;">
            <div>اسم الطالب: ....................................</div>
            <div>رقم الجلوس: ....................................</div>
            <div>الصف: أول متوسط / ......</div>
            <div>الدرجة الكلية: ( ٢٠ ) درجة</div>
          </td>
        </tr>
      </table>

      <div style="border-bottom: 1.5px solid #000000; margin-bottom: 4px;"></div>

      <!-- Question 1 Header -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : اختر الإجابة الصحيحة لما يلي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٨</span>
        </div>
      </div>

      <!-- Items 1 to 6 (Standard MCQs) -->
      ${mathG7MCQs.slice(0, 6).map((q) => {
        let titleHtml = "";
        if (q.id === 1) titleHtml = "١/ قيمة " + renderPowerHTML("١", "٣") + " =";
        else if (q.id === 2) titleHtml = "٢/ قيمة العبارة بترتيب العمليات ١٠ ÷ ( ٦ - ٤ ) =";
        else if (q.id === 3) titleHtml = "٣/ الصيغة الأسية للعبارة ٣ × ٣ × ٣ × ٣ =";
        else if (q.id === 4) titleHtml = "٤/ ناتج -٥ + ( -٦ ) =";
        else if (q.id === 5) titleHtml = "٥/ قيمة العبارة ٤ ( ٣ + ٢ ) =";
        else if (q.id === 6) titleHtml = "٦/ ناتج -٣ - ٤ =";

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
              let displayText = typeof opt === "string" ? opt : "";
              if (q.id === 3) {
                if (idx === 0) displayText = "٣ × ٤";
                if (idx === 1) displayText = renderPowerHTML("٣", "٤");
                if (idx === 2) displayText = "٣ + ٤";
                if (idx === 3) displayText = renderPowerHTML("٤", "٣");
              }
              return `
                <div class="mcq-option" style="
                  border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                  background: ${optHighlight ? "#dcfce7" : "transparent"};
                  color: ${optHighlight ? "#15803d" : "#000000"};
                  font-weight: ${optHighlight ? "bold" : "normal"};
                ">
                  ${renderBadgeSVGHTML(letter, optHighlight, 16)}
                  <span>${displayText}</span>
                </div>
              `;
            }).join("")}
          </div>
        </div>
        `;
      }).join("")}

      <!-- Items 7 & 8 with Precision Coordinate Plane Graph Layout -->
      <div style="display: flex; gap: 8px; margin-top: 4px; align-items: stretch;">
        <!-- Right Column: Questions 7 and 8 -->
        <div style="flex: 1; display: flex; flex-direction: column; justify-content: space-between;">
          <!-- Item 7 -->
          <div class="mcq-box" style="margin-bottom: 6px;">
            <div class="mcq-question-bar">
              <span>٧/ من الشكل المقابل إحداثيات النقطة جـ هي :</span>
            </div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(4, 1fr);">
              ${mathG7MCQs[6].options.map((opt, idx) => {
                const isCorrect = idx === mathG7MCQs[6].correctIndex;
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

          <!-- Item 8 -->
          <div class="mcq-box" style="margin-bottom: 0;">
            <div class="mcq-question-bar">
              <span>٨/ من الشكل المقابل النقطة ب تقع في الربع :</span>
            </div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(4, 1fr);">
              ${mathG7MCQs[7].options.map((opt, idx) => {
                const isCorrect = idx === mathG7MCQs[7].correctIndex;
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
        </div>

        <!-- Left Column: Precision Coordinate Plane Graph -->
        <div style="width: 175px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; border: 1px solid #000000; border-radius: 4px; background: #ffffff; padding: 2px;">
          ${renderCoordinatePlaneHTML()}
        </div>
      </div>

    </div>

    <!-- Page 1 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة الرياضيات - الصف الأول المتوسط - الفصل الدراسي الأول</span>
      <span>الصفحة ( ١ ) من ( ٢ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: QUESTION 2 (TRUE/FALSE) + QUESTION 3 (A & B)                      -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- Question 2: True/False Header -->
      <div class="section-header" style="margin-top: 0;">
        <h3 class="section-title">السؤال الثاني : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٦</span>
        </div>
      </div>

      <!-- Question 2 Table -->
      <table class="custom-table" style="margin-bottom: 8px;">
        <tr>
          <th style="width: 5%;">م</th>
          <th style="width: 83%;">العبارة</th>
          <th style="width: 12%;">العلامة</th>
        </tr>
        ${mathG7TrueFalse.map((tf) => `
          <tr>
            <td>${tf.id}</td>
            <td style="text-align: right; padding-right: 8px;">${tf.statement}</td>
            <td style="font-weight: bold; font-size: 13px; color: ${isAnswerKey ? (tf.correctAnswer ? "#15803d" : "#dc2626") : "#000000"};">
              ${isAnswerKey ? (tf.correctAnswer ? "✓" : "✗") : "( &nbsp;&nbsp; )"}
            </td>
          </tr>
        `).join("")}
      </table>

      <!-- Question 3 Header -->
      <div class="section-header" style="margin-top: 6px;">
        <h3 class="section-title">السؤال الثالث :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٦</span>
        </div>
      </div>

      <!-- Question 3 (أ): Evaluating Algebraic Expressions -->
      <div class="prompt-box" style="margin-bottom: 8px;">
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 6px; border-bottom: 1px solid #cbd5e1; padding-bottom: 3px;">
          ( أ ) - احسب قيمة العبارات التالية ، إذا كانت : أ = -٥ ، ب = ٤
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; direction: rtl;">
          <!-- Item 1 (Right): (أ - ب) / 3 -->
          <div style="border: 1px dashed #94a3b8; border-radius: 4px; padding: 6px 10px; background: #f8fafc;">
            <div style="text-align: center; font-weight: bold; font-size: 14px; margin-bottom: 6px;">
              <span class="math-frac"><span class="math-frac-num">أ - ب</span><span class="math-frac-den">٣</span></span>
            </div>
            ${isAnswerKey ? `
              <div style="background: #dcfce7; border: 1px solid #86efac; border-radius: 3px; padding: 4px 8px; color: #166534; font-size: 11.5px; line-height: 1.6;">
                <div>• بالتعويض: <span class="math-frac"><span class="math-frac-num">-٥ - ٤</span><span class="math-frac-den">٣</span></span></div>
                <div>• التبسيط: <span class="math-frac"><span class="math-frac-num">-٩</span><span class="math-frac-den">٣</span></span> = <b>-٣</b></div>
              </div>
            ` : `
              <div style="color: #64748b; font-size: 11px;">خطوات الحل:</div>
              <div style="border-bottom: 1.2px dotted #94a3b8; height: 18px;"></div>
              <div style="border-bottom: 1.2px dotted #94a3b8; height: 18px;"></div>
            `}
          </div>

          <!-- Item 2 (Left): -2 ب -->
          <div style="border: 1px dashed #94a3b8; border-radius: 4px; padding: 6px 10px; background: #f8fafc;">
            <div style="text-align: center; font-weight: bold; font-size: 14px; margin-bottom: 6px;">
              -٢ ب
            </div>
            ${isAnswerKey ? `
              <div style="background: #dcfce7; border: 1px solid #86efac; border-radius: 3px; padding: 4px 8px; color: #166534; font-size: 11.5px; line-height: 1.6;">
                <div>• بالتعويض عن قيمة ب = ٤:</div>
                <div>• -٢ × ( ٤ ) = <b>-٨</b></div>
              </div>
            ` : `
              <div style="color: #64748b; font-size: 11px;">خطوات الحل:</div>
              <div style="border-bottom: 1.2px dotted #94a3b8; height: 18px;"></div>
              <div style="border-bottom: 1.2px dotted #94a3b8; height: 18px;"></div>
            `}
          </div>
        </div>
      </div>

      <!-- Question 3 (ب): Inequalities and Absolute Value -->
      <div class="prompt-box">
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 8px; border-bottom: 1px solid #cbd5e1; padding-bottom: 3px;">
          ( ب ) - ضع إشارة &gt; أو &lt; أو = لتصبح الجمل التالية صحيحة :
        </div>

        <div style="display: flex; justify-content: space-around; align-items: center; padding: 10px 0; direction: rtl;">
          <!-- Comparison 1 (Right): | 8 | vs | -6 | -->
          <div style="display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: bold;">
            <span>| ٨ |</span>
            <span style="width: 32px; height: 32px; border: 1.8px solid #000; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: ${isAnswerKey ? "#dcfce7" : "#ffffff"}; color: ${isAnswerKey ? "#16a34a" : "#000000"}; font-size: 18px;">
              ${isAnswerKey ? "&gt;" : ""}
            </span>
            <span>| -٦ |</span>
          </div>

          <!-- Comparison 2 (Middle): -4 vs 4 -->
          <div style="display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: bold;">
            <span>-٤</span>
            <span style="width: 32px; height: 32px; border: 1.8px solid #000; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: ${isAnswerKey ? "#dcfce7" : "#ffffff"}; color: ${isAnswerKey ? "#16a34a" : "#000000"}; font-size: 18px;">
              ${isAnswerKey ? "&lt;" : ""}
            </span>
            <span>٤</span>
          </div>

          <!-- Comparison 3 (Left): | -3 | vs 3 -->
          <div style="display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: bold;">
            <span>| -٣ |</span>
            <span style="width: 32px; height: 32px; border: 1.8px solid #000; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: ${isAnswerKey ? "#dcfce7" : "#ffffff"}; color: ${isAnswerKey ? "#16a34a" : "#000000"}; font-size: 18px;">
              ${isAnswerKey ? "=" : ""}
            </span>
            <span>٣</span>
          </div>
        </div>

        ${isAnswerKey ? `
          <div style="margin-top: 6px; padding: 4px 8px; background: #f0fdf4; border-radius: 3px; font-size: 11px; color: #166534;">
            <b>توضيح الحل:</b> • | ٨ | = ٨ و | -٦ | = ٦ (٨ &gt; ٦) &nbsp;|&nbsp; • أي عدد سالب أصغر من الموجب (-٤ &lt; ٤) &nbsp;|&nbsp; • | -٣ | = ٣ (٣ = ٣).
          </div>
        ` : ""}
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

function MathG7M1Page() {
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
        onClick={() => generateMathG7M1PDF(true)}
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
        onClick={() => generateMathG7M1PDF(false)}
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

      {/* Main Exam Container */}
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
          title="اختبار مادة الرياضيات - الصف الأول المتوسط"
          subtitle="الفترة الأولى - الفصل الدراسي الأول للعام الدراسي ١٤٤٨ هـ"
          grade="الدرجة الكلية: ( ٢٠ ) درجة"
        />

        {/* Separator Line */}
        <div style={{ borderBottom: "2px solid #000000", margin: "20px 0" }} />

        {/* =================================================================
            السؤال الأول : اختر الإجابة الصحيحة لما يلي (٨ درجات)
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
              السؤال الأول : اختر الإجابة الصحيحة لما يلي :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٨</div>
            </div>
          </div>

          {/* 8 MCQs */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
            {/* Items 1 to 6 */}
            {mathG7MCQs.slice(0, 6).map((q) => {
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

            {/* Items 7 and 8 Side-by-Side with Coordinate Plane Graph */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 240px", gap: "16px", alignItems: "stretch", marginTop: "4px" }}>
              {/* Questions 7 & 8 */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", justifyContent: "space-between" }}>
                {/* Item 7 */}
                {[mathG7MCQs[6], mathG7MCQs[7]].map((q) => {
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
                      }}
                    >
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

                      {isRevealed && (
                        <div
                          style={{
                            backgroundColor: "#ecfdf5",
                            borderTop: "1px solid #a7f3d0",
                            padding: "8px 14px",
                            fontSize: "14px",
                            color: "#065f46",
                            lineHeight: "1.7",
                          }}
                        >
                          <span style={{ fontWeight: "bold" }}>💡 الشرح: </span>
                          <span>{q.explanation}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* High-Precision Coordinate Plane Drawing Box */}
              <div
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "12px",
                  background: "#ffffff",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "14px", color: "#1e293b", marginBottom: "8px" }}>المستوى الإحداثي:</div>
                <CoordinatePlaneSVG size={200} />
              </div>
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثاني : ضع علامة صح أو خطأ (٦ درجات)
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
              <div style={{ padding: "4px 16px" }}>٦</div>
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
                {mathG7TrueFalse.map((tf) => {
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
            السؤال الثالث : المسائل والتطبيقات الرياضية (٦ درجات)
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
              السؤال الثالث :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٦</div>
            </div>
          </div>

          {/* الفقرة (أ) */}
          <div
            onClick={() => toggleItem("q3_part_a")}
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "18px 22px",
              background: "#ffffff",
              marginBottom: "16px",
              cursor: "pointer",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "12px", borderBottom: "1.5px solid #e2e8f0", paddingBottom: "6px" }}>
              ( أ ) - احسب قيمة العبارات التالية ، إذا كانت : أ = -٥ ، ب = ٤
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px", direction: "rtl" }}>
              {/* Item 1: (أ - ب) / 3 */}
              <div style={{ border: "1.5px solid #cbd5e1", borderRadius: "6px", padding: "14px", background: "#f8fafc" }}>
                <div style={{ textAlign: "center", fontWeight: "bold", fontSize: "17px", marginBottom: "12px" }}>
                  <MathFraction num="أ - ب" den="٣" />
                </div>
                {(showAllAnswers || revealedItems["q3_part_a"]) ? (
                  <div style={{ background: "#f0fdf4", border: "1.5px solid #86efac", borderRadius: "6px", padding: "10px 14px", color: "#166534", fontSize: "14.5px", lineHeight: "1.8" }}>
                    <div style={{ fontWeight: "bold", marginBottom: "4px" }}>خطوات الحل:</div>
                    <div>• بالتعويض: <MathFraction num="-٥ - ٤" den="٣" /></div>
                    <div>• التبسيط: <MathFraction num="-٩" den="٣" /> = <b style={{ color: "#dc2626", fontSize: "16px" }}>-٣</b></div>
                  </div>
                ) : (
                  <div>
                    <div style={{ color: "#64748b", fontSize: "13px", marginBottom: "6px" }}>خطوات الحل:</div>
                    <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "24px" }} />
                    <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "24px" }} />
                  </div>
                )}
              </div>

              {/* Item 2: -2 ب */}
              <div style={{ border: "1.5px solid #cbd5e1", borderRadius: "6px", padding: "14px", background: "#f8fafc" }}>
                <div style={{ textAlign: "center", fontWeight: "bold", fontSize: "17px", marginBottom: "12px" }}>
                  -٢ ب
                </div>
                {(showAllAnswers || revealedItems["q3_part_a"]) ? (
                  <div style={{ background: "#f0fdf4", border: "1.5px solid #86efac", borderRadius: "6px", padding: "10px 14px", color: "#166534", fontSize: "14.5px", lineHeight: "1.8" }}>
                    <div style={{ fontWeight: "bold", marginBottom: "4px" }}>خطوات الحل:</div>
                    <div>• بالتعويض عن قيمة ب = ٤:</div>
                    <div>• -٢ × ( ٤ ) = <b style={{ color: "#dc2626", fontSize: "16px" }}>-٨</b></div>
                  </div>
                ) : (
                  <div>
                    <div style={{ color: "#64748b", fontSize: "13px", marginBottom: "6px" }}>خطوات الحل:</div>
                    <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "24px" }} />
                    <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "24px" }} />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* الفقرة (ب) */}
          <div
            onClick={() => toggleItem("q3_part_b")}
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "18px 22px",
              background: "#ffffff",
              cursor: "pointer",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "14px", borderBottom: "1.5px solid #e2e8f0", paddingBottom: "6px" }}>
              ( ب ) - ضع إشارة &gt; أو &lt; أو = لتصبح الجمل التالية صحيحة :
            </div>

            <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", padding: "14px 0", direction: "rtl", flexWrap: "wrap", gap: "16px" }}>
              {/* Item 1: | 8 | vs | -6 | */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "18px", fontWeight: "bold" }}>
                <span>| ٨ |</span>
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    border: "2px solid #000000",
                    borderRadius: "50%",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: (showAllAnswers || revealedItems["q3_part_b"]) ? "#dcfce7" : "#ffffff",
                    color: (showAllAnswers || revealedItems["q3_part_b"]) ? "#16a34a" : "#000000",
                    fontSize: "22px",
                    fontWeight: "bold",
                    transition: "all 0.15s ease",
                  }}
                >
                  {(showAllAnswers || revealedItems["q3_part_b"]) ? ">" : ""}
                </span>
                <span>| -٦ |</span>
              </div>

              {/* Item 2: -4 vs 4 */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "18px", fontWeight: "bold" }}>
                <span>-٤</span>
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    border: "2px solid #000000",
                    borderRadius: "50%",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: (showAllAnswers || revealedItems["q3_part_b"]) ? "#dcfce7" : "#ffffff",
                    color: (showAllAnswers || revealedItems["q3_part_b"]) ? "#16a34a" : "#000000",
                    fontSize: "22px",
                    fontWeight: "bold",
                    transition: "all 0.15s ease",
                  }}
                >
                  {(showAllAnswers || revealedItems["q3_part_b"]) ? "<" : ""}
                </span>
                <span>٤</span>
              </div>

              {/* Item 3: | -3 | vs 3 */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "18px", fontWeight: "bold" }}>
                <span>| -٣ |</span>
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    border: "2px solid #000000",
                    borderRadius: "50%",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: (showAllAnswers || revealedItems["q3_part_b"]) ? "#dcfce7" : "#ffffff",
                    color: (showAllAnswers || revealedItems["q3_part_b"]) ? "#16a34a" : "#000000",
                    fontSize: "22px",
                    fontWeight: "bold",
                    transition: "all 0.15s ease",
                  }}
                >
                  {(showAllAnswers || revealedItems["q3_part_b"]) ? "=" : ""}
                </span>
                <span>٣</span>
              </div>
            </div>

            {(showAllAnswers || revealedItems["q3_part_b"]) && (
              <div style={{ marginTop: "12px", padding: "10px 16px", background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "6px", fontSize: "14px", color: "#166534", lineHeight: "1.8" }}>
                <b>💡 توضيح الحل والشرح:</b>
                <div>• | ٨ | = ٨ ، و | -٦ | = ٦ ، وبما أن ٨ &gt; ٦ فإن الإشارة الصحيحة هي ( <b>&gt;</b> ).</div>
                <div>• أي عدد سالب أصغر دائماً من أي عدد موجب، إذن -٤ &lt; ٤ فالإشارة الصحيحة هي ( <b>&lt;</b> ).</div>
                <div>• القيمة المطلقة للعدد السالب تعطي دائماً عدداً موجباً: | -٣ | = ٣ ، وبما أن ٣ = ٣ فإن الإشارة الصحيحة هي ( <b>=</b> ).</div>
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
