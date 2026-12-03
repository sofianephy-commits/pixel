import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g8-m2")({
  head: () => ({
    meta: [
      { title: "اختبار رياضيات ثاني متوسط الفترة الثانية 1448 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة الرياضيات للصف الثاني المتوسط - الفترة الثانية - الفصل الدراسي الأول للعام 1448 هـ - التناسب والتشابه، القياس غير المباشر، النسبة المئوية والتمدد مع الشرح والحلول النموذجية",
      },
    ],
  }),
  component: MathG8M2Page,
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

// Drawing for Question 3 Item 3: Similar Triangles (المثلثان المتشابهان)
const SimilarTrianglesSVG = () => (
  <svg
    width="190"
    height="65"
    viewBox="0 0 210 70"
    style={{ display: "inline-block", verticalAlign: "middle", margin: "2px 8px" }}
  >
    {/* Large Triangle (left in RTL, right in Cartesian): Base right at x=105, angle at (10, 60), (105, 10), (105, 60) */}
    <polygon points="15,60 105,15 105,60" fill="#f8fafc" stroke="#000000" strokeWidth="1.8" />
    {/* Hypotenuse label: 10 */}
    <text x="55" y="32" fontSize="12" fontWeight="bold" fontFamily="Calibri">١٠</text>
    {/* Right side label: س */}
    <text x="112" y="42" fontSize="13" fontWeight="bold" fill="#dc2626" fontFamily="Calibri">س</text>
    {/* Right angle symbol */}
    <polyline points="97,60 97,52 105,52" fill="none" stroke="#000000" strokeWidth="1.2" />

    {/* Small Triangle: (130, 60), (185, 37), (185, 60) */}
    <polygon points="130,60 185,37 185,60" fill="#f8fafc" stroke="#000000" strokeWidth="1.8" />
    {/* Hypotenuse label: 5 */}
    <text x="153" y="45" fontSize="11" fontWeight="bold" fontFamily="Calibri">٥</text>
    {/* Right side label: 2 */}
    <text x="192" y="52" fontSize="12" fontWeight="bold" fontFamily="Calibri">٢</text>
    {/* Right angle symbol */}
    <polyline points="179,60 179,54 185,54" fill="none" stroke="#000000" strokeWidth="1.2" />
  </svg>
);

// Drawing for Question 3 Item 4: Intersecting Streets (تقاطعات أربع شوارع)
const IntersectingStreetsSVG = () => (
  <svg
    width="160"
    height="95"
    viewBox="0 0 180 110"
    style={{ display: "inline-block", verticalAlign: "middle", margin: "2px 8px" }}
  >
    {/* Outer Big Triangle: (15, 90), (160, 10), (160, 90) */}
    <polygon points="15,90 160,10 160,90" fill="#f8fafc" stroke="#000000" strokeWidth="2" />
    
    {/* Inner Segment (Street intersection): from (88, 90) to (160, 50) */}
    <line x1="88" y1="90" x2="160" y2="50" stroke="#000000" strokeWidth="2" />

    {/* Labels */}
    {/* Hypotenuse full: أ */}
    <text x="75" y="40" fontSize="15" fontWeight="bold" fill="#dc2626" fontFamily="Calibri">أ</text>
    {/* Inner street hypotenuse: 5 كلم */}
    <text x="115" y="65" fontSize="11" fontWeight="bold" fontFamily="Calibri">٥ كلم</text>

    {/* Base segments */}
    {/* Segment 1: 3 كلم */}
    <text x="45" y="105" fontSize="11" fontWeight="bold" fontFamily="Calibri">٣ كلم</text>
    {/* Segment 2: 3 كلم */}
    <text x="118" y="105" fontSize="11" fontWeight="bold" fontFamily="Calibri">٣ كلم</text>

    {/* Right angle symbol at (160, 90) */}
    <polyline points="150,90 150,80 160,80" fill="none" stroke="#000000" strokeWidth="1.2" />
    {/* Inner right angle at (160, 50) */}
    <polyline points="150,50 150,42 160,42" fill="none" stroke="#000000" strokeWidth="1.2" />
  </svg>
);

// Drawing for Question 4 Item ج: Dilation Grid (عامل مقياس التمدد والتصنيف)
const DilationGridSVG = ({ isAnswerKey = false }: { isAnswerKey?: boolean }) => {
  const step = 16;
  const originX = 24;
  const originY = 130;

  return (
    <svg
      width="190"
      height="145"
      viewBox="0 0 200 150"
      style={{
        display: "block",
        margin: "0 auto",
        background: "#ffffff",
        border: "1.5px solid #000000",
      }}
    >
      <defs>
        <marker
          id="d-arrow"
          viewBox="0 0 10 10"
          refX="5"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#000000" />
        </marker>
      </defs>

      {/* Grid Lines */}
      {Array.from({ length: 12 }).map((_, i) => (
        <React.Fragment key={i}>
          <line
            x1={originX + i * step}
            y1="8"
            x2={originX + i * step}
            y2={originY}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
          <line
            x1={originX}
            y1={originY - i * step}
            x2="194"
            y2={originY - i * step}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        </React.Fragment>
      ))}

      {/* Axes */}
      <line
        x1={originX}
        y1={originY}
        x2="196"
        y2={originY}
        stroke="#000000"
        strokeWidth="2"
        markerEnd="url(#d-arrow)"
      />
      <text x="188" y={originY + 12} fontSize="11" fontWeight="bold" fontFamily="Calibri">س</text>

      <line
        x1={originX}
        y1={originY}
        x2={originX}
        y2="4"
        stroke="#000000"
        strokeWidth="2"
        markerEnd="url(#d-arrow)"
      />
      <text x={originX - 14} y="14" fontSize="11" fontWeight="bold" fontFamily="Calibri">ص</text>

      {/* Original Rectangle: أ(1, 1), ب(2, 4), جـ(5, 4), د(5, 1) */}
      {/* Coordinates in SVG:
          x_svg = originX + x * step
          y_svg = originY - y * step
      */}
      {/* Original (Blue):
          أ: (1, 1) -> (40, 114)
          ب: (2, 4) -> (56, 66)
          جـ: (6, 4) -> (120, 66)
          د: (6, 1) -> (120, 114)
      */}
      <rect
        x="40"
        y="66"
        width="80"
        height="48"
        fill="rgba(37, 99, 235, 0.08)"
        stroke="#2563eb"
        strokeWidth="2"
      />
      <circle cx="56" cy="66" r="3.5" fill="#2563eb" />
      <text x="44" y="60" fontSize="10" fontWeight="bold" fill="#2563eb" fontFamily="Calibri">ب(٢، ٤)</text>

      {/* Dilated Rectangle (Red / Orange):
          With scale factor 1.5:
          بَ: (3, 6) -> (72, 34)
          Image Rect: x from 1*1.5=1.5 -> (48), width = 80*1.5 = 120 -> to 168
          y from 6 -> (34), height = 48*1.5 = 72 -> to 106
      */}
      <rect
        x="48"
        y="34"
        width="120"
        height="72"
        fill="none"
        stroke="#dc2626"
        strokeWidth="2"
        strokeDasharray="4 2"
      />
      <circle cx="72" cy="34" r="3.5" fill="#dc2626" />
      <text x="76" y="30" fontSize="10" fontWeight="bold" fill="#dc2626" fontFamily="Calibri">بَ(٣، ٦)</text>

      {isAnswerKey && (
        <text x="110" y="142" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#15803d" fontFamily="Calibri">
          ك = ٣ / ٢ &gt; ١ (تكبير)
        </text>
      )}
    </svg>
  );
};

/* =========================================================================
   3. EXAM QUESTIONS & EXPLANATIONS (Scope: Math includes explanations)
   ========================================================================= */

// Question 1: MCQs (8 questions - 8 marks)
const mathMCQs = [
  {
    id: 1,
    questionText: (
      <span>
        ١- حل التناسب:{" "}
        <MathFraction num="٣" den="٤" /> = <MathFraction num="٩" den="س" /> هو:
      </span>
    ),
    options: ["١٠", "١١", "٣٦", "١٢"],
    correctAnswer: "١٢",
    explanation:
      "باستعمال الضرب التبادلي: ٣ × س = ٤ × ٩ ← ٣ س = ٣٦ ← س = ٣٦ ÷ ٣ = ١٢.",
  },
  {
    id: 2,
    questionText: "٢- ما العدد الذي ٤٠ ٪ منه تساوي ٥٠ :",
    options: ["٣٠٠", "١٢٥", "١٢٠", "٢٠٠"],
    correctAnswer: "١٢٥",
    explanation:
      "المعادلة المئوية: الجزء = النسبة المئوية × الكل ← ٥٠ = ٠٫٤٠ × ك ← ك = ٥٠ ÷ ٠٫٤٠ = ١٢٥.",
  },
  {
    id: 3,
    questionText:
      "٣- «بلغت درجة حرارة مدينة ١٢ سْ عند الساعة الخامسة صباحاً، وعند الساعة الثامنة صباحاً بلغت ٢١ سْ». معدل التغير في درجة الحرارة من الساعة الخامسة إلى الثامنة هو:",
    options: [
      "٣ درجات / ساعة",
      "٩ درجات / ساعة",
      "٥ درجات / ساعة",
      "٦ درجات / ساعة",
    ],
    correctAnswer: "٣ درجات / ساعة",
    explanation: (
      <span>
        معدل التغير ={" "}
        <MathFraction num="التغير في درجة الحرارة" den="التغير في الزمن" /> ={" "}
        <MathFraction num="٢١ - ١٢" den="٨ - ٥" /> ={" "}
        <MathFraction num="٩" den="٣" /> = ٣ درجات / ساعة.
      </span>
    ),
  },
  {
    id: 4,
    questionText:
      "٤- إذا كان طول ظل إشارة المرور ٣ م، وطول ظل برج الهاتف النقال في الوقت نفسه ٢١ م، وإذا كان ارتفاع إشارة المرور مترين، فما ارتفاع برج الهاتف النقال؟",
    options: ["١٤ م", "١٥ م", "١٦ م", "١٧ م"],
    correctAnswer: "١٤ م",
    explanation: (
      <span>
        باستعمال القياس غير المباشر والتناسب:{" "}
        <MathFraction num="ارتفاع الإشارة" den="ظل الإشارة" /> ={" "}
        <MathFraction num="ارتفاع البرج (ل)" den="ظل البرج" /> ←{" "}
        <MathFraction num="٢" den="٣" /> = <MathFraction num="ل" den="٢١" /> ←
        ٣ ل = ٢ × ٢١ = ٤٢ ← ل = ٤٢ ÷ ٣ = ١٤ م.
      </span>
    ),
  },
  {
    id: 5,
    questionText: "٥- حساب ١٠ ٪ من ٣٥٠ ذهنياً يساوي:",
    options: ["٣٥", "١٥", "٦", "٥"],
    correctAnswer: "٣٥",
    explanation:
      "لحساب ١٠ ٪ من أي عدد ذهنياً، نحرك الفاصلة العشرية منزلة واحدة إلى اليسار (أو نقسم على ١٠): ٣٥٠ ÷ ١٠ = ٣٥.",
  },
  {
    id: 6,
    questionText: "٦- تقدير النسبة المئوية لـ ٩ من ٢٥ يساوي:",
    options: ["١٠ ٪", "٢٠ ٪", "٢٥ ٪", "٤٠ ٪"],
    correctAnswer: "٤٠ ٪",
    explanation: (
      <span>
        نقرّب ٩ إلى ١٠: النسبة التقريبية ={" "}
        <MathFraction num="١٠" den="٢٥" /> ={" "}
        <MathFraction num="٤٠" den="١٠٠" /> = ٤٠ ٪ (أو القيمة الفعلية: ٩ ÷ ٢٥ =
        ٣٦ ٪ وهي الأقرب إلى ٤٠ ٪ بين الخيارات المعطاة).
      </span>
    ),
  },
  {
    id: 7,
    questionText:
      "٧- يكسب عامل ٥٢ ريالاً إذا عمل ٤ ساعات في اليوم، إذا استمر بهذا المعدل من الكسب، فكم ساعة يحتاج لكسب ٩٧٥ ريالاً؟",
    options: ["٢٤٣٫٧٥ ساعة", "٧٥ ساعة", "١٨٫٧٥ ساعة", "١٣ ساعة"],
    correctAnswer: "٧٥ ساعة",
    explanation:
      "أجرة الساعة الواحدة = ٥٢ ÷ ٤ = ١٣ ريالاً/ساعة. عدد الساعات المطلوبة = ٩٧٥ ÷ ١٣ = ٧٥ ساعة عمل.",
  },
  {
    id: 8,
    questionText: "٨- ما ثمن بيع ثوب بمبلغ ٦٠ ريالاً وربح ٣٥ ٪ ؟",
    options: ["٧٠ ريالاً", "٨١ ريالاً", "٩٠ ريالاً", "٥٩ ريالاً"],
    correctAnswer: "٨١ ريالاً",
    explanation:
      "مقدار الربح = ٠٫٣٥ × ٦٠ = ٢١ ريالاً. ثمن البيع = ثمن الشراء + الربح = ٦٠ + ٢١ = ٨١ ريالاً.",
  },
];

// Question 2: True/False Questions (4 items - 4 marks)
const mathTrueFalse = [
  {
    id: 1,
    statement: "٨٥ ٪ من ٩٢٠ تساوي ٧٨٢.",
    isCorrect: true, // ( ✓ )
    explanation: "٠٫٨٥ × ٩٢٠ = ٧٨٢. العبارة صحيحة ( ✓ ).",
  },
  {
    id: 2,
    statement: "إذا كان Δ أ ب جـ ≅ Δ س ص ع فإن ق∠أ ≅ ق∠ع.",
    isCorrect: false, // ( ✗ )
    explanation:
      "في المثلثين المتطابقين، تتطابق الزوايا المتناظرة بالترتيب: ق∠أ ≅ ق∠س، بينما ق∠جـ ≅ ق∠ع. العبارة خاطئة ( ✗ ).",
  },
  {
    id: 3,
    statement: "إذا كانت الكميتان متناسبتين فإن النسبة بينهما ثابتة.",
    isCorrect: true, // ( ✓ )
    explanation:
      "تعريف التناسب هو تساوي نسبتين أو أكثر، وبالتالي ثبات معدل التناسب بين الكميتين المتناسبتين. العبارة صحيحة ( ✓ ).",
  },
  {
    id: 4,
    statement: (
      <span>
        التمدد الذي عامل مقياسه <MathFraction num="٣" den="٤" /> يؤدي إلى
        تصغير.
      </span>
    ),
    isCorrect: true, // ( ✓ )
    explanation: (
      <span>
        بما أن عامل المقياس ك يقع بين ٠ و ١ (٠ &lt; ك &lt; ١)، حيث{" "}
        <MathFraction num="٣" den="٤" /> = ٠٫٧٥ &lt; ١، فإن التمدد يكون تصغيراً.
        العبارة صحيحة ( ✓ ).
      </span>
    ),
  },
];

// Question 3: Matching Association Items (4 items - 4 marks)
const matchingItems = [
  {
    id: 1,
    prompt: "ثمن بيع كتاب ٨٠ ريالاً يصبح ثمنه إذا ربح ٢٠ ٪ يساوي:",
    correctChoiceLetter: "جـ",
    correctVal: "٩٦",
    explanation: "مقدار الربح = ٠٫٢٠ × ٨٠ = ١٦ ريالاً. ثمن البيع = ٨٠ + ١٦ = ٩٦ ريالاً.",
  },
  {
    id: 2,
    prompt: (
      <span>
        حل التناسب <MathFraction num="١٤" den="س" /> ={" "}
        <MathFraction num="٥" den="٢" /> يساوي:
      </span>
    ),
    correctChoiceLetter: "أ",
    correctVal: <MathFraction num="٢٨" den="٥" />,
    explanation: (
      <span>
        الضرب التبادلي: ٥ س = ١٤ × ٢ = ٢٨ ⇐ س ={" "}
        <MathFraction num="٢٨" den="٥" /> (أو ٥٫٦).
      </span>
    ),
  },
  {
    id: 3,
    prompt: "إذا كان المضلعان المجاوران متشابهين، فإن قيمة س تساوي:",
    hasSVG: "similar",
    correctChoiceLetter: "د",
    correctVal: "٤",
    explanation: (
      <span>
        تناسب الأضلاع المتناظرة: <MathFraction num="س" den="٢" /> ={" "}
        <MathFraction num="١٠" den="٥" /> ⇐ <MathFraction num="س" den="٢" /> =
        ٢ ⇐ س = ٢ × ٢ = ٤.
      </span>
    ),
  },
  {
    id: 4,
    prompt:
      "الشكل المجاور يمثل تقاطعات أربع شوارع، فإن طول الشارع (أ) يساوي بالكيلومتر:",
    hasSVG: "streets",
    correctChoiceLetter: "ب",
    correctVal: "١٠",
    explanation: (
      <span>
        القاعدة الكلية للمثلث الكبير = ٣ + ٣ = ٦ كلم. بتناسب المثلثين
        المتشابهين: <MathFraction num="أ" den="٥" /> ={" "}
        <MathFraction num="٦" den="٣" /> = ٢ ⇐ أ = ٥ × ٢ = ١٠ كلم.
      </span>
    ),
  },
];

/* =========================================================================
   4. HIGH-PRECISION PDF EXPORT (2 BALANCED A4 PAGES)
   ========================================================================= */

function generateMathG8M2PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  // Dynamic header lookup: reads active edits from DOM and localStorage for math-g8-m2
  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-math-g8-m2-${id}`;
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
  const l2 = getHeaderVal("l2", "الصف: الثاني المتوسط");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة الرياضيات - الفترة الثانية - ثاني متوسط 1448</title>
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

    /* Tables */
    .math-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 6px;
      font-size: 9.5pt;
    }
    .math-table th, .math-table td {
      border: 1.5px solid #000;
      padding: 4px 6px;
      text-align: right;
    }
    .math-table th {
      background: #f1f5f9;
      text-align: center;
      font-weight: bold;
    }

    /* Step Box */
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

    .exp-box {
      background: #f0fdf4;
      border-top: 1px dashed #86efac;
      padding: 2px 8px;
      font-size: 8.5pt;
      color: #166534;
      line-height: 1.25;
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
       PAGE 1: Official Header + Q1 (8 MCQs - 8 marks) + Q2 (T/F - 4 marks)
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

    <!-- السؤال الأول: الاختيار من متعدد (٨ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الأول : اختر الإجابة الصحيحة فيما يأتي بتظليل الحرف المناسب:</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٨</span>
      </div>
    </div>

    <!-- 8 MCQs -->
    ${mathMCQs
      .map((q) => {
        let qText = "";
        if (q.id === 1) {
          qText = '١- حل التناسب: <span class="frac"><span class="frac-top">٣</span><span class="frac-bot">٤</span></span> = <span class="frac"><span class="frac-top">٩</span><span class="frac-bot">س</span></span> هو:';
        } else if (typeof q.questionText === "string") {
          qText = q.questionText;
        }

        return `
        <div class="mcq-box">
          <div class="mcq-q">${qText}</div>
          <div class="mcq-opts">
            ${q.options
              .map((opt, i) => {
                const letter = ["أ", "ب", "جـ", "د"][i];
                const isCorrect = isAnswerKey && opt === q.correctAnswer;
                return `
                <div class="mcq-opt ${isCorrect ? "correct" : ""}">
                  <span class="opt-badge">${letter}</span>
                  <span>${opt}</span>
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
                q.id === 3
                  ? "معدل التغير = (٢١ - ١٢) ÷ (٨ - ٥) = ٩ ÷ ٣ = ٣ درجات / ساعة."
                  : q.id === 4
                  ? "الارتفاع ÷ الظل = ٢ ÷ ٣ = ل ÷ ٢١ ← ٣ ل = ٤٢ ← ل = ١٤ م."
                  : q.id === 6
                  ? "النسبة التقريبية = ١٠ ÷ ٢٥ = ٤٠ ٪ (أو القيمة الدقيقة ٩ ÷ ٢٥ = ٣٦ ٪ وأقرب خيار هو ٤٠ ٪)."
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

    <div style="border-bottom: 1.5px dotted #94a3b8; margin: 6px 0;"></div>

    <!-- السؤال الثاني: صح أو خطأ (٤ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الثاني : ضع إشارة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة:</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٤</span>
      </div>
    </div>

    <table class="math-table">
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
          <td>٨٥ ٪ من ٩٢٠ تساوي ٧٨٢.</td>
          <td style="text-align: center; font-weight: bold; font-size: 13pt; color: #15803d;">
            ${isAnswerKey ? "( ✓ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٢</td>
          <td>إذا كان Δ أ ب جـ ≅ Δ س ص ع فإن ق∠أ ≅ ق∠ع.</td>
          <td style="text-align: center; font-weight: bold; font-size: 13pt; color: #dc2626;">
            ${isAnswerKey ? "( ✗ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٣</td>
          <td>إذا كانت الكميتان متناسبتين فإن النسبة بينهما ثابتة.</td>
          <td style="text-align: center; font-weight: bold; font-size: 13pt; color: #15803d;">
            ${isAnswerKey ? "( ✓ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٤</td>
          <td>التمدد الذي عامل مقياسه <span class="frac"><span class="frac-top">٣</span><span class="frac-bot">٤</span></span> يؤدي إلى تصغير.</td>
          <td style="text-align: center; font-weight: bold; font-size: 13pt; color: #15803d;">
            ${isAnswerKey ? "( ✓ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
      </tbody>
    </table>

    ${
      isAnswerKey
        ? `
      <div style="background: #f0fdf4; border: 1px dashed #86efac; border-radius: 4px; padding: 4px 8px; font-size: 8.5pt; color: #166534; margin-top: 4px;">
        <strong>توضيح حلول الصح والخطأ:</strong><br>
        • (١) ٠٫٨٥ × ٩٢٠ = ٧٨٢ (صحيحة ✓).<br>
        • (٢) الزوايا المتناظرة: ق∠أ ≅ ق∠س وليس ق∠ع (خاطئة ✗).<br>
        • (٣) التناسب هو تساوي النسب وثبات معدل التناسب بين الكميتين (صحيحة ✓).<br>
        • (٤) عامل المقياس ك = <span class="frac"><span class="frac-top">٣</span><span class="frac-bot">٤</span></span> يقع بين ٠ و ١ (٠ &lt; ك &lt; ١) فهو تصغير (صحيحة ✓).
      </div>
    `
        : ""
    }

  </div>

  <!-- =====================================================================
       PAGE 2: Q3 (Matching - 4 marks) + Q4 (Applied - 4 marks) + Footer
       ===================================================================== -->
  <div class="page-container page-break">

    <!-- السؤال الثالث: المزاوجة (٤ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الثالث : اختر من العمود (الأول) ما يناسبه من العمود (الثاني):</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٤</span>
      </div>
    </div>

    <table class="math-table" style="margin-bottom: 8px;">
      <thead>
        <tr>
          <th style="width: 8%;">م</th>
          <th style="width: 62%;">العمود (الأول)</th>
          <th style="width: 14%;">الاختيار</th>
          <th style="width: 16%;">العمود (الثاني)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="text-align: center; font-weight: bold;">١</td>
          <td>ثمن بيع كتاب ٨٠ ريالاً يصبح ثمنه إذا ربح ٢٠ ٪ يساوي:</td>
          <td style="text-align: center; font-weight: bold; font-size: 11pt; color: #15803d;">
            ${isAnswerKey ? "[ جـ ] ٩٦" : "[ &nbsp;&nbsp;&nbsp;&nbsp; ]"}
          </td>
          <td style="text-align: center; font-weight: bold;">[ أ ] <span class="frac"><span class="frac-top">٢٨</span><span class="frac-bot">٥</span></span></td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٢</td>
          <td>حل التناسب <span class="frac"><span class="frac-top">١٤</span><span class="frac-bot">س</span></span> = <span class="frac"><span class="frac-top">٥</span><span class="frac-bot">٢</span></span> يساوي:</td>
          <td style="text-align: center; font-weight: bold; font-size: 11pt; color: #15803d;">
            ${isAnswerKey ? '[ أ ] <span class="frac"><span class="frac-top">٢٨</span><span class="frac-bot">٥</span></span>' : "[ &nbsp;&nbsp;&nbsp;&nbsp; ]"}
          </td>
          <td style="text-align: center; font-weight: bold;">[ ب ] ١٠</td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٣</td>
          <td>
            إذا كان المضلعان المجاوران متشابهين، فإن قيمة س تساوي:
            <div style="text-align: center; margin-top: 2px;">
              <svg width="150" height="42" viewBox="0 0 210 70">
                <polygon points="15,60 105,15 105,60" fill="#f8fafc" stroke="#000" stroke-width="2" />
                <text x="55" y="32" font-size="13" font-weight="bold" font-family="Calibri">١٠</text>
                <text x="112" y="42" font-size="14" font-weight="bold" fill="#dc2626" font-family="Calibri">س</text>
                <polygon points="130,60 185,37 185,60" fill="#f8fafc" stroke="#000" stroke-width="2" />
                <text x="153" y="45" font-size="12" font-weight="bold" font-family="Calibri">٥</text>
                <text x="192" y="52" font-size="13" font-weight="bold" font-family="Calibri">٢</text>
              </svg>
            </div>
          </td>
          <td style="text-align: center; font-weight: bold; font-size: 11pt; color: #15803d;">
            ${isAnswerKey ? "[ د ] ٤" : "[ &nbsp;&nbsp;&nbsp;&nbsp; ]"}
          </td>
          <td style="text-align: center; font-weight: bold;">[ جـ ] ٩٦</td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٤</td>
          <td>
            الشكل المجاور يمثل تقاطعات أربع شوارع، فإن طول الشارع (أ) يساوي بالكيلومتر:
            <div style="text-align: center; margin-top: 2px;">
              <svg width="130" height="60" viewBox="0 0 180 110">
                <polygon points="15,90 160,10 160,90" fill="#f8fafc" stroke="#000" stroke-width="2" />
                <line x1="88" y1="90" x2="160" y2="50" stroke="#000" stroke-width="2" />
                <text x="75" y="40" font-size="16" font-weight="bold" fill="#dc2626" font-family="Calibri">أ</text>
                <text x="115" y="65" font-size="12" font-weight="bold" font-family="Calibri">٥ كلم</text>
                <text x="45" y="105" font-size="12" font-weight="bold" font-family="Calibri">٣ كلم</text>
                <text x="118" y="105" font-size="12" font-weight="bold" font-family="Calibri">٣ كلم</text>
              </svg>
            </div>
          </td>
          <td style="text-align: center; font-weight: bold; font-size: 11pt; color: #15803d;">
            ${isAnswerKey ? "[ ب ] ١٠" : "[ &nbsp;&nbsp;&nbsp;&nbsp; ]"}
          </td>
          <td style="text-align: center; font-weight: bold;">[ د ] ٤<br><span style="font-size: 8pt; color: #64748b;">[ هـ ] <span class="frac"><span class="frac-top">٧</span><span class="frac-bot">٢٠</span></span></span></td>
        </tr>
      </tbody>
    </table>

    <div style="border-bottom: 1.5px dotted #94a3b8; margin: 6px 0;"></div>

    <!-- السؤال الرابع: الأسئلة التطبيقية (٤ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الرابع : أجب عن الأسئلة التالية موضحاً خطوات الحل:</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٤</span>
      </div>
    </div>

    <!-- فقرة أ: مسألة الفيل والتناسب -->
    <div class="step-box">
      <div style="font-weight: bold;">أ- يشرب الفيل البالغ ٢٢٥ لتراً من الماء كل يوم تقريباً. هل يتناسب عدد الأيام مع عدد لترات الماء التي يشربها الفيل؟ (بفرض أن عدد الأيام ٤).</div>
      <div style="margin-top: 3px;">
        ${
          isAnswerKey
            ? `
          <div><strong>خطوات الحل:</strong></div>
          <div>• اليوم الأول: <span class="frac"><span class="frac-top">٢٢٥</span><span class="frac-bot">١</span></span> = ٢٢٥ لتر/يوم.</div>
          <div>• اليوم الثاني: <span class="frac"><span class="frac-top">٤٥٠</span><span class="frac-bot">٢</span></span> = ٢٢٥ لتر/يوم.</div>
          <div>• اليوم الثالث: <span class="frac"><span class="frac-top">٦٧٥</span><span class="frac-bot">٣</span></span> = ٢٢٥ لتر/يوم.</div>
          <div>• اليوم الرابع: <span class="frac"><span class="frac-top">٩٠٠</span><span class="frac-bot">٤</span></span> = ٢٢٥ لتر/يوم.</div>
          <div>النتيجة: <span class="ans-tag">نعم، تتناسب كمية الماء مع عدد الأيام</span> لأن النسبة بينهما ثابتة وتساوي ٢٢٥.</div>
        `
            : `
          <div style="height: 38px; border-bottom: 1px dashed #cbd5e1;"></div>
        `
        }
      </div>
    </div>

    <!-- فقرة ب: مسألة حوض الماء والتناسب -->
    <div class="step-box">
      <div style="font-weight: bold;">ب- حوض سعته ٥٠٠ لتر، يصب فيه الماء بمقدار ٢٠ لتراً كل ٦ دقائق. ما عدد الدقائق اللازمة لملء الحوض؟</div>
      <div style="margin-top: 3px;">
        ${
          isAnswerKey
            ? `
          <div><strong>خطوات الحل:</strong></div>
          <div>كتابة التناسب: <span class="frac"><span class="frac-top">٢٠</span><span class="frac-bot">٦</span></span> = <span class="frac"><span class="frac-top">٥٠٠</span><span class="frac-bot">س</span></span></div>
          <div>الضرب التبادلي: ٢٠ × س = ٥٠٠ × ٦ &lArr; ٢٠ س = ٣٠٠٠</div>
          <div>س = ٣٠٠٠ &divide; ٢٠ = <span class="ans-tag">١٥٠ دقيقة</span> (أي ساعتان ونصف).</div>
        `
            : `
          <div style="height: 38px; border-bottom: 1px dashed #cbd5e1;"></div>
        `
        }
      </div>
    </div>

    <!-- فقرة ج: مسألة عامل مقياس التمدد -->
    <div class="step-box">
      <div style="font-weight: bold;">ج- إذا علمت أن أحد المضلعين في الرسم المجاور هو تمدد للمضلع الآخر، فأوجد عامل مقياس التمدد وصنّفه فيما إذا كان تكبيراً أم تصغيراً:</div>
      <div style="display: flex; gap: 8px; align-items: center; margin-top: 3px;">
        <div style="flex: 1;">
          ${
            isAnswerKey
              ? `
            <div><strong>خطوات الحل:</strong></div>
            <div>نأخذ إحداثيات النقطة ب(٢ ، ٤) وصورتها الناتجة عن التمدد بَ(٣ ، ٦).</div>
            <div>عامل مقياس التمدد (ك) = <span class="frac"><span class="frac-top">الإحداثي في الصورة</span><span class="frac-bot">الإحداثي في الأصل</span></span> = <span class="frac"><span class="frac-top">٣</span><span class="frac-bot">٢</span></span> = <span class="ans-tag">١٫٥</span></div>
            <div>التصنيف: بما أن عامل المقياس ك &gt; ١ (ك = ١٫٥) فإن التمدد هو <span class="ans-tag">تكبير</span>.</div>
          `
              : `
            <div style="height: 48px; border-bottom: 1px dashed #cbd5e1;"></div>
          `
          }
        </div>
        <div style="width: 140px; height: 95px; flex-shrink: 0;">
          <svg width="140" height="95" viewBox="0 0 200 150" style="display: block; margin: 0 auto; border: 1px solid #000; background: #fff;">
            ${Array.from({ length: 12 })
              .map(
                (_, i) => `
              <line x1="${24 + i * 16}" y1="8" x2="${24 + i * 16}" y2="130" stroke="#e2e8f0" stroke-width="1" />
              <line x1="24" y1="${130 - i * 16}" x2="194" y2="${130 - i * 16}" stroke="#e2e8f0" stroke-width="1" />
            `
              )
              .join("")}
            <line x1="24" y1="130" x2="196" y2="130" stroke="#000" stroke-width="2" />
            <line x1="24" y1="130" x2="24" y2="4" stroke="#000" stroke-width="2" />
            <rect x="40" y="66" width="80" height="48" fill="rgba(37, 99, 235, 0.08)" stroke="#2563eb" stroke-width="2" />
            <circle cx="56" cy="66" r="3.5" fill="#2563eb" />
            <text x="44" y="60" font-size="10" font-weight="bold" fill="#2563eb" font-family="Calibri">ب(٢، ٤)</text>
            <rect x="48" y="34" width="120" height="72" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2" />
            <circle cx="72" cy="34" r="3.5" fill="#dc2626" />
            <text x="76" y="30" font-size="10" font-weight="bold" fill="#dc2626" font-family="Calibri">بَ(٣، ٦)</text>
          </svg>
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

function MathG8M2Page() {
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
        onClick={() => generateMathG8M2PDF(true)}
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
        onClick={() => generateMathG8M2PDF(false)}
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
          pageId="math-g8-m2"
          grade="الصف الثاني المتوسط"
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
            السؤال الأول : الاختيار من متعدد (٨ درجات)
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
              <div style={{ padding: "4px 16px" }}>٨</div>
            </div>
          </div>

          {/* 8 MCQ Items */}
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
                  }}
                >
                  {q.questionText}
                </div>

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
                        isRevealed && option === q.correctAnswer;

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

                {/* Explanation */}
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
            السؤال الثالث : المزاوجة (٤ درجات)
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
              السؤال الثالث : اختر من العمود (الأول) ما يناسبه من العمود (الثاني):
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
                      padding: "8px 10px",
                      width: "6%",
                      textAlign: "center",
                    }}
                  >
                    م
                  </th>
                  <th
                    style={{
                      border: "1px solid #cbd5e1",
                      padding: "8px 12px",
                      width: "60%",
                    }}
                  >
                    العمود (الأول)
                  </th>
                  <th
                    style={{
                      border: "1px solid #cbd5e1",
                      padding: "8px 12px",
                      width: "16%",
                      textAlign: "center",
                    }}
                  >
                    الاختيار
                  </th>
                  <th
                    style={{
                      border: "1px solid #cbd5e1",
                      padding: "8px 12px",
                      width: "18%",
                      textAlign: "center",
                    }}
                  >
                    العمود (الثاني)
                  </th>
                </tr>
              </thead>
              <tbody>
                {matchingItems.map((item) => {
                  const isRevealed =
                    showAllAnswers || revealedItems[`match-${item.id}`];

                  return (
                    <React.Fragment key={item.id}>
                      <tr
                        onClick={() => toggleItem(`match-${item.id}`)}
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
                            padding: "10px",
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
                          }}
                        >
                          <div>{item.prompt}</div>
                          {item.hasSVG === "similar" && (
                            <div style={{ marginTop: "4px" }}>
                              <SimilarTrianglesSVG />
                            </div>
                          )}
                          {item.hasSVG === "streets" && (
                            <div style={{ marginTop: "4px" }}>
                              <IntersectingStreetsSVG />
                            </div>
                          )}
                        </td>
                        <td
                          style={{
                            border: "1px solid #cbd5e1",
                            padding: "10px",
                            textAlign: "center",
                            fontWeight: "bold",
                            fontSize: "15px",
                            color: "#15803d",
                          }}
                        >
                          {isRevealed ? (
                            <span
                              style={{
                                backgroundColor: "#dcfce7",
                                padding: "4px 10px",
                                borderRadius: "4px",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "6px",
                              }}
                            >
                              <span>[ {item.correctChoiceLetter} ]</span>
                              <span>{item.correctVal}</span>
                            </span>
                          ) : (
                            <span style={{ color: "#94a3b8" }}>
                              [ &nbsp;&nbsp;&nbsp;&nbsp; ]
                            </span>
                          )}
                        </td>
                        <td
                          style={{
                            border: "1px solid #cbd5e1",
                            padding: "10px",
                            textAlign: "center",
                            fontWeight: "bold",
                            fontSize: "14px",
                          }}
                        >
                          {item.id === 1 && (
                            <span>
                              [ أ ] <MathFraction num="٢٨" den="٥" />
                            </span>
                          )}
                          {item.id === 2 && <span>[ ب ] ١٠</span>}
                          {item.id === 3 && <span>[ جـ ] ٩٦</span>}
                          {item.id === 4 && (
                            <div>
                              <div>[ د ] ٤</div>
                              <div
                                style={{
                                  fontSize: "12px",
                                  color: "#64748b",
                                  marginTop: "4px",
                                }}
                              >
                                [ هـ ] <MathFraction num="٧" den="٢٠" />
                              </div>
                            </div>
                          )}
                        </td>
                      </tr>
                      {isRevealed && (
                        <tr>
                          <td
                            colSpan={4}
                            style={{
                              backgroundColor: "#f0fdf4",
                              border: "1px solid #cbd5e1",
                              padding: "6px 14px",
                              fontSize: "13.5px",
                              color: "#166534",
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
            السؤال الرابع : الأسئلة التطبيقية والمقالية (٤ درجات)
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
              السؤال الرابع : أجب عن الأسئلة التالية موضحاً خطوات الحل:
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

          {/* فقرة أ: مسألة الفيل */}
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
                  أ- يشرب الفيل البالغ ٢٢٥ لتراً من الماء كل يوم تقريباً. هل
                  يتناسب عدد الأيام مع عدد لترات الماء التي يشربها الفيل؟ (بفرض
                  أن عدد الأيام ٤).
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
                      <strong>خطوات التحقق من التناسب:</strong>
                    </div>
                    <div>
                      • اليوم الأول: <MathFraction num="٢٢٥" den="١" /> = ٢٢٥
                      لتر/يوم.
                    </div>
                    <div>
                      • اليوم الثاني: <MathFraction num="٤٥٠" den="٢" /> = ٢٢٥
                      لتر/يوم.
                    </div>
                    <div>
                      • اليوم الثالث: <MathFraction num="٦٧٥" den="٣" /> = ٢٢٥
                      لتر/يوم.
                    </div>
                    <div>
                      • اليوم الرابع: <MathFraction num="٩٠٠" den="٤" /> = ٢٢٥
                      لتر/يوم.
                    </div>
                    <div style={{ marginTop: "4px" }}>
                      <strong>النتيجة: </strong>
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontWeight: "bold",
                        }}
                      >
                        نعم، عدد الأيام يتناسب مع عدد لترات الماء (علاقة تناسبية)
                      </span>{" "}
                      لأن النسبة بينهما ثابتة لجميع الأيام وتساوي ٢٢٥ لتراً لكل يوم.
                    </div>
                  </div>
                ) : (
                  <div
                    style={{
                      height: "40px",
                      borderBottom: "1px dashed #cbd5e1",
                    }}
                  />
                )}
              </div>
            );
          })()}

          {/* فقرة ب: مسألة حوض الماء والتناسب */}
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
                    marginBottom: "8px",
                  }}
                >
                  ب- حوض سعته ٥٠٠ لتر، يصب فيه الماء بمقدار ٢٠ لتراً كل ٦ دقائق.
                  ما عدد الدقائق اللازمة لملء الحوض؟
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
                      <strong>كتابة التناسب والحل:</strong>
                    </div>
                    <div>
                      <MathFraction num="٢٠" den="٦" /> ={" "}
                      <MathFraction num="٥٠٠" den="س" />
                    </div>
                    <div>
                      بالضرب التبادلي: ٢٠ × س = ٥٠٠ × ٦ ⇐ ٢٠ س = ٣٠٠٠
                    </div>
                    <div>
                      س = ٣٠٠٠ ÷ ٢٠ ={" "}
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontWeight: "bold",
                        }}
                      >
                        ١٥٠ دقيقة
                      </span>{" "}
                      (أي ساعتان ونصف).
                    </div>
                  </div>
                ) : (
                  <div
                    style={{
                      height: "40px",
                      borderBottom: "1px dashed #cbd5e1",
                    }}
                  />
                )}
              </div>
            );
          })()}

          {/* فقرة ج: عامل مقياس التمدد */}
          {(() => {
            const isRevealed =
              showAllAnswers || revealedItems["app-step3"];

            return (
              <div
                onClick={() => toggleItem("app-step3")}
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
                  ج- إذا علمت أن أحد المضلعين في الرسم المجاور هو تمدد للمضلع
                  الآخر، فأوجد عامل مقياس التمدد وصنّفه فيما إذا كان تكبيراً أم
                  تصغيراً:
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 210px",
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
                          <strong>خطوات الحل:</strong>
                        </div>
                        <div>
                          نحدد نقطة أصلية وصورتها من الرسم: النقطة ب(٢ ، ٤) وصورتها
                          بَ(٣ ، ٦).
                        </div>
                        <div>
                          عامل مقياس التمدد (ك) ={" "}
                          <MathFraction
                            num="الإحداثي في الصورة"
                            den="الإحداثي في الأصل"
                          />{" "}
                          = <MathFraction num="٣" den="٢" /> ={" "}
                          <span
                            style={{
                              backgroundColor: "#dcfce7",
                              padding: "2px 8px",
                              borderRadius: "4px",
                              fontWeight: "bold",
                            }}
                          >
                            ١٫٥
                          </span>
                        </div>
                        <div style={{ marginTop: "4px" }}>
                          التصنيف: بما أن عامل المقياس ك &gt; ١ (ك = ١٫٥)، فإن التمدد
                          هو{" "}
                          <span
                            style={{
                              backgroundColor: "#dcfce7",
                              padding: "2px 8px",
                              borderRadius: "4px",
                              fontWeight: "bold",
                            }}
                          >
                            تكبير
                          </span>
                          .
                        </div>
                      </div>
                    ) : (
                      <div
                        style={{
                          height: "80px",
                          borderBottom: "1px dashed #cbd5e1",
                        }}
                      />
                    )}
                  </div>
                  <div>
                    <DilationGridSVG isAnswerKey={isRevealed} />
                  </div>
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

