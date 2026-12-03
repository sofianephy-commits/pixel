import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g5-ch4")({
  head: () => ({
    meta: [
      { title: "اختبار مادة الرياضيات: الفصل الرابع القسمة - خامس ابتدائي 1448" },
      {
        name: "description",
        content:
          "اختبار الفصل الرابع: القسمة في مادة الرياضيات للصف الخامس الابتدائي - الفترة الأولى العام الدراسي 1448 هـ",
      },
    ],
  }),
  component: MathG5Ch4Page,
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

// SVG Drawing for Problem 4(B) - School Books Distribution Box
const BooksDistributionBoxSVG = ({ width = 420, height = 135 }: { width?: number; height?: number }) => (
  <svg
    width="100%"
    height={height}
    viewBox="0 0 420 135"
    style={{ display: "block", margin: "0 auto", maxWidth: width, overflow: "visible" }}
  >
    <defs>
      <linearGradient id="boxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="100%" stopColor="#e2e8f0" />
      </linearGradient>
      <marker id="arrow-blue-end" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M 0 2 L 10 5 L 0 8 z" fill="#0284c7" />
      </marker>
      <marker id="arrow-green-end" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M 0 2 L 10 5 L 0 8 z" fill="#16a34a" />
      </marker>
    </defs>

    {/* Big Warehouse Container Box */}
    <rect x="25" y="25" width="130" height="85" rx="6" fill="#f0fdf4" stroke="#16a34a" strokeWidth="2" />
    <text x="90" y="52" fontSize="12" fontWeight="bold" fill="#15803d" textAnchor="middle" fontFamily="'Calibri', sans-serif">
      إجمالي الكتب
    </text>
    <text x="90" y="78" fontSize="18" fontWeight="bold" fill="#166534" textAnchor="middle" fontFamily="'Calibri', sans-serif">
      ٥٧٦ كتاباً
    </text>

    {/* Division Arrow */}
    <line x1="165" y1="67" x2="235" y2="67" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arrow-blue-end)" />
    <rect x="175" y="42" width="50" height="20" rx="4" fill="#ffffff" stroke="#0284c7" strokeWidth="1" />
    <text x="200" y="56" fontSize="11" fontWeight="bold" fill="#0284c7" textAnchor="middle" fontFamily="'Calibri', sans-serif">
      ÷ ٢٤ فصلاً
    </text>

    {/* Resulting Classroom Pack Box */}
    <rect x="250" y="25" width="145" height="85" rx="6" fill="#eff6ff" stroke="#0284c7" strokeWidth="2" />
    <text x="322.5" y="52" fontSize="12" fontWeight="bold" fill="#1d4ed8" textAnchor="middle" fontFamily="'Calibri', sans-serif">
      نصيب كل فصل دراسي
    </text>
    <text x="322.5" y="78" fontSize="18" fontWeight="bold" fill="#1e40af" textAnchor="middle" fontFamily="'Calibri', sans-serif">
      ؟ = ٢٤ كتاباً
    </text>
    <text x="322.5" y="98" fontSize="10.5" fontWeight="bold" fill="#059669" textAnchor="middle" fontFamily="'Calibri', sans-serif">
      التحقق: ٢٤ × ٢٤ = ٥٧٦
    </text>
  </svg>
);

/* =========================================================================
   3. EXAM QUESTIONS DATA (Original Wording - Grade 5 Chapter 4: Division)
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
    questionText: "ناتج قسمة: ٢٤٠٠ ÷ ٦ ذهنياً باستعمال الحقائق الأساسية للقسمة والأنماط يساوي :",
    options: ["٤٠٠", "٤٠", "٤٠٠٠", "٤"],
    correctAnswerIndex: 0,
    explanation:
      "الحقيقة الأساسية هي: ٢٤ ÷ ٦ = ٤ ⇐ ٢٤٠٠ ÷ ٦ = ٤٠٠ (بإنزال الصفرين على يمين الناتج).",
    explanationRender: (
      <span>
        الحقيقة الأساسية هي: ٢٤ ÷ ٦ = ٤ ⇐ ٢٤٠٠ ÷ ٦ = ٤٠٠ (بإنزال الصفرين على يمين الناتج).
      </span>
    ),
  },
  {
    id: 2,
    questionText: "أفضل تقدير لناتج قسمة: ٣١٨ ÷ ٨ باستعمال الأعداد المتناغمة هو :",
    options: ["٤٠", "٣٠", "٥٠", "٦٠"],
    correctAnswerIndex: 0,
    explanation:
      "العدد المتناغم القريب من ٣١٨ والذي يقبل القسمة على ٨ بسهولة هو ٣٢٠ ⇐ ٣٢٠ ÷ ٨ = ٤٠.",
    explanationRender: (
      <span>
        العدد المتناغم القريب من ٣١٨ والذي يقبل القسمة على ٨ بسهولة هو ٣٢٠ ⇐ ٣٢٠ ÷ ٨ = ٤٠.
      </span>
    ),
  },
  {
    id: 3,
    questionText: "في جملة القسمة: ٥٦ ÷ ٧ = ٨ ، يُسمى العدد ٥٦ :",
    options: ["المقسوم", "المقسوم عليه", "ناتج القسمة", "باقي القسمة"],
    correctAnswerIndex: 0,
    explanation:
      "في جملة القسمة: المقسوم ÷ المقسوم عليه = ناتج القسمة ⇐ العدد الأول ٥٦ هو المقسوم.",
    explanationRender: (
      <span>
        في جملة القسمة: المقسوم ÷ المقسوم عليه = ناتج القسمة ⇐ العدد الأول ٥٦ هو المقسوم.
      </span>
    ),
  },
  {
    id: 4,
    questionText: "ناتج قسمة: ٨٤ ÷ ٤ يساوي :",
    options: ["٢١", "٢٢", "١٢", "٢٤"],
    correctAnswerIndex: 0,
    explanation:
      "نقسم العشرات أولاً: ٨ ÷ ٤ = ٢، ثم الآحاد: ٤ ÷ ٤ = ١ ⇐ الناتج = ٢١ (دون باقٍ).",
    explanationRender: (
      <span>
        نقسم العشرات أولاً: ٨ ÷ ٤ = ٢، ثم الآحاد: ٤ ÷ ٤ = ١ ⇐ الناتج = ٢١ (دون باقٍ).
      </span>
    ),
  },
  {
    id: 5,
    questionText: "ناتج وباقي قسمة: ٤٧ ÷ ٥ هو :",
    options: ["٩ والباقي ٢", "٨ والباقي ٧", "٩ والباقي ٣", "٨ والباقي ٢"],
    correctAnswerIndex: 0,
    explanation:
      "أقرب مضاعف للعدد ٥ هو ٤٥ (٥ × ٩ = ٤٥) ⇐ الباقي = ٤٧ - ٤٥ = ٢ ⇐ الناتج = ٩ والباقي ٢.",
    explanationRender: (
      <span>
        أقرب مضاعف للعدد ٥ هو ٤٥ (٥ × ٩ = ٤٥) ⇐ الباقي = ٤٧ - ٤٥ = ٢ ⇐ الناتج = ٩ والباقي ٢.
      </span>
    ),
  },
  {
    id: 6,
    questionText: "للتحقق من صحة عملية القسمة، نستخدم المعادلة الرياضية: (ناتج القسمة × المقسوم عليه) + [ ... ] = المقسوم :",
    options: ["باقي القسمة", "الصفر", "العدد ١", "ناتج الجمع"],
    correctAnswerIndex: 0,
    explanation:
      "القاعدة الأساسية للتحقق من صحة القسمة: المقسوم = (ناتج القسمة × المقسوم عليه) + باقي القسمة.",
    explanationRender: (
      <span>
        القاعدة الأساسية للتحقق من صحة القسمة: المقسوم = (ناتج القسمة × المقسوم عليه) + باقي القسمة.
      </span>
    ),
  },
  {
    id: 7,
    questionText: "ناتج قسمة: ٣٦٩ ÷ ٣ يساوي :",
    options: ["١٢٣", "١٣٢", "١٢١", "١٣٣"],
    correctAnswerIndex: 0,
    explanation:
      "نقسم المنازل من اليسار: ٣ ÷ ٣ = ١ ، ٦ ÷ ٣ = ٢ ، ٩ ÷ ٣ = ٣ ⇐ الناتج = ١٢٣.",
    explanationRender: (
      <span>
        نقسم المنازل من اليسار: ٣ ÷ ٣ = ١ ، ٦ ÷ ٣ = ٢ ، ٩ ÷ ٣ = ٣ ⇐ الناتج = ١٢٣.
      </span>
    ),
  },
  {
    id: 8,
    questionText: "ناتج قسمة: ٤٥٠ ÷ ٥٠ يساوي :",
    options: ["٩", "٩٠", "٩٠٠", "٥"],
    correctAnswerIndex: 0,
    explanation:
      "بحذف صفر من المقسوم وصفر من المقسوم عليه ⇐ ٤٥ ÷ ٥ = ٩.",
    explanationRender: (
      <span>
        بحذف صفر من المقسوم وصفر من المقسوم عليه ⇐ ٤٥ ÷ ٥ = ٩.
      </span>
    ),
  },
  {
    id: 9,
    questionText: "ناتج قسمة: ٣٠٠ ÷ ١٥ يساوي :",
    options: ["٢٠", "٢", "٣٠", "١٥"],
    correctAnswerIndex: 0,
    explanation:
      "نقسم: ٣٠ ÷ ١٥ = ٢، ثم نضع الصفر المتبقي ⇐ الناتج = ٢٠.",
    explanationRender: (
      <span>
        نقسم: ٣٠ ÷ ١٥ = ٢، ثم نضع الصفر المتبقي ⇐ الناتج = ٢٠.
      </span>
    ),
  },
  {
    id: 10,
    questionText: "وزع معلم ٢٦ طالباً في مجموعات متساوية بحيث تضم كل مجموعة ٤ طلاب، كم طالباً سيبقى دون مجموعة؟ :",
    options: ["طالبان (٢)", "طالب واحد (١)", "٣ طلاب", "لا يبقى أحد"],
    correctAnswerIndex: 0,
    explanation:
      "٢٦ ÷ ٤ = ٦ مجموعات والباقي ٢ ⇐ عدد الطلاب المتبقين دون مجموعة كاملة هو طالبان (٢).",
    explanationRender: (
      <span>
        ٢٦ ÷ ٤ = ٦ مجموعات والباقي ٢ ⇐ عدد الطلاب المتبقين دون مجموعة كاملة هو طالبان (٢).
      </span>
    ),
  },
];

// Question 2: True/False (4 items - 4 marks)
const trueFalseQuestions: TrueFalseItem[] = [
  {
    id: 1,
    statement: "في أي عملية قسمة حسابية، يجب أن يكون باقي القسمة دائماً أصغر من المقسوم عليه.",
    correctAnswer: true,
    explanation:
      "إذا كان باقي القسمة مساوياً أو أكبر من المقسوم عليه، فهذا يعني أن عملية القسمة لم تكتمل ويمكن زيادة الناتج.",
  },
  {
    id: 2,
    statement: "ناتج قسمة ٦٣٠ ÷ ٧ يساوي ٩.",
    correctAnswer: false,
    explanation:
      "الحقيقة الأساسية ٦٣ ÷ ٧ = ٩ ⇐ ٦٣٠ ÷ ٧ = ٩٠ (وليس ٩).",
    explanationRender: (
      <span>
        الحقيقة الأساسية ٦٣ ÷ ٧ = ٩ ⇐ ٦٣٠ ÷ ٧ = ٩٠ (وليس ٩).
      </span>
    ),
  },
  {
    id: 3,
    statement: "قسمة العدد ٠ على أي عدد غير الصفر تساوي دائماً ٠ (مثل: ٠ ÷ ٩ = ٠).",
    correctAnswer: true,
    explanation:
      "صفر مقسوماً على أي عدد لا يساوي صفراً ينتج عنه صفر دائماً.",
  },
  {
    id: 4,
    statement: "أفضل تقدير لناتج قسمة ٢٨٢ ÷ ٧ باستعمال الأعداد المتناغمة هو ٣٠.",
    correctAnswer: false,
    explanation:
      "العدد القريب من ٢٨٢ والمتناغم مع ٧ هو ٢٨٠ ⇐ ٢٨٠ ÷ ٧ = ٤٠ (وليس ٣٠).",
    explanationRender: (
      <span>
        العدد القريب من ٢٨٢ والمتناغم مع ٧ هو ٢٨٠ ⇐ ٢٨٠ ÷ ٧ = ٤٠ (وليس ٣٠).
      </span>
    ),
  },
];

// Question 3: Fill in the Blanks (3 items - 3 marks)
const fillBlankQuestions: FillBlankItem[] = [
  {
    id: 1,
    prompt: "ناتج قسمة: ٤٨٠٠ ÷ ٨٠ يساوي",
    correctAnswer: "٦٠",
    explanation:
      "بحذف صفر من المقسوم والمقسوم عليه ⇐ ٤٨٠ ÷ ٨ = ٦٠.",
    explanationRender: (
      <span>
        بحذف صفر من المقسوم والمقسوم عليه ⇐ ٤٨٠ ÷ ٨ = ٦٠.
      </span>
    ),
  },
  {
    id: 2,
    prompt: "إذا كان المقسوم = ٧٥ ، والمقسوم عليه = ٨ ، فإن ناتج القسمة يساوي ٩ والباقي يساوي",
    correctAnswer: "٣",
    explanation:
      "٨ × ٩ = ٧٢ ⇐ الباقي = ٧٥ - ٧٢ = ٣.",
    explanationRender: (
      <span>
        ٨ × ٩ = ٧٢ ⇐ الباقي = ٧٥ - ٧٢ = ٣.
      </span>
    ),
  },
  {
    id: 3,
    prompt: "إذا وُزعت ٦٤ قطعة حلوى بالتساوي على ٤ أطفال، فإن نصيب كل طفل يساوي",
    correctAnswer: "١٦ قطعة",
    explanation:
      "نصيب كل طفل = ٦٤ ÷ ٤ = ١٦ قطعة حلوى.",
    explanationRender: (
      <span>
        نصيب كل طفل = <MathFraction num="٦٤" den="٤" /> = ١٦ قطعة حلوى.
      </span>
    ),
  },
];

// Question 4: Applied Word Problems (3 items - 3 marks)
const problemQuestions: ProblemItem[] = [
  {
    id: "prob-1",
    title: "ادخر أحمد مبلغ ٨٤٠ ريالاً خلال ٦ أشهر بالتساوي. احسب المبلغ الذي كان يدخره أحمد في الشهر الواحد.",
    lawHint: "المبلغ الشهري = المبلغ الإجمالي ÷ عدد الأشهر",
    steps: [
      "المبلغ المدخر شهرياً = ٨٤٠ ÷ ٦",
      "٨ ÷ ٦ = ١ والباقي ٢ ⇐ ٢٤ ÷ ٦ = ٤ ⇐ ننزل الصفر ليصبح الناتج ١٤٠ ريالاً.",
    ],
    stepsRender: [
      <span key="s1">
        المبلغ المدخر شهرياً = <MathFraction num="٨٤٠" den="٦" /> = ١٤٠ ريالاً.
      </span>,
      <span key="s2">
        التحقق باستعمال الضرب: ١٤٠ × ٦ = ٨٤٠ ريالاً ⇐ الإجابة صحيحة.
      </span>,
    ],
    finalAnswer: "المبلغ المدخر في الشهر الواحد = ١٤٠ ريالاً",
  },
  {
    id: "prob-2",
    title: "قامت إدارة المدرسة بتوزيع ٥٧٦ كتاباً دراسياً على ٢٤ فصلاً بالتساوي (كما في المخطط التوضيحي المجاور):",
    lawHint: "نصيب كل فصل = إجمالي الكتب ÷ عدد الفصول",
    steps: [
      "أ) نصيب كل فصل = ٥٧٦ ÷ ٢٤ = ٢٤ كتاباً.",
      "ب) التحقق باستعمال الضرب: ٢٤ × ٢٤ = ٥٧٦ كتاباً.",
    ],
    stepsRender: [
      <span key="s1">
        أ) نصيب كل فصل دراسي = <MathFraction num="٥٧٦" den="٢٤" /> = ٢٤ كتاباً.
      </span>,
      <span key="s2">
        ب) التحقق باستعمال عملية الضرب: ٢٤ × ٢٤ = ٥٧٦ كتاباً ⇐ الحل صحيح ومؤكد.
      </span>,
    ],
    finalAnswer: "نصيب كل فصل = ٢٤ كتاباً",
    hasFigure: true,
  },
  {
    id: "prob-3",
    title: "اشترك ٩٥ طالباً في رحلة مدرسية، فإذا كانت الحافلة الواحدة تتسع لـ ٢٠ راكباً فقط:",
    lawHint: "تفسير باقي القسمة: ٩٥ ÷ ٢٠ = ٤ حافلات والباقي ١٥ طالباً",
    steps: [
      "أ) عدد الحافلات الممتلئة بالكامل = ٤ حافلات (٢٠ × ٤ = ٨٠ طالباً).",
      "ب) عدد الحافلات الكلي المطلوب لنقل جميع الطلاب = ٥ حافلات؛ لأن الطلاب الـ ١٥ المتبقين يحتاجون إلى حافلة إضافية.",
    ],
    stepsRender: [
      <span key="s1">
        أ) عدد الحافلات الممتلئة بالكامل = ٤ حافلات (لأن ٤ × ٢٠ = ٨٠ طالباً).
      </span>,
      <span key="s2">
        ب) عدد الحافلات الكلي لنقل جميع الطلاب = ٥ حافلات؛ لأن الطلاب الـ ١٥ المتبقين يحتاجون حافلة إضافية حتى لا يُترك أحد.
      </span>,
    ],
    finalAnswer: "٤ حافلات ممتلئة بالكامل ، وإجمالي ٥ حافلات لنقل جميع الطلاب",
  },
];

/* =========================================================================
   4. HIGH-PRECISION PDF EXPORT (2 BALANCED A4 PAGES)
   ========================================================================= */

function generateMathG5Ch4PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  // Dynamic header lookup: reads active edits from DOM and localStorage
  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-math-g5-ch4-${id}`;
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
  const l2 = getHeaderVal("l2", "الصف: الخامس الابتدائي");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة الرياضيات - الفصل الرابع: القسمة - خامس ابتدائي 1448</title>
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
      <span>اختبار مادة الرياضيات - الصف الخامس الابتدائي - الفصل الرابع: القسمة</span>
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

      <!-- Problem 1: Savings Division -->
      <div class="prob-box">
        <div class="prob-title">
          (أ) ${problemQuestions[0].title}
        </div>
        ${isAnswerKey ? `
          <div class="prob-answer-key">
            <div><strong>خطوات الحل:</strong></div>
            <div>• المبلغ المدخر شهرياً = المبلغ الإجمالي ÷ عدد الأشهر = 
              <span class="math-frac"><span class="math-frac-num">٨٤٠</span><span class="math-frac-den">٦</span></span> = ١٤٠ ريالاً.
            </div>
            <div>• التحقق باستعمال عملية الضرب: ١٤٠ × ٦ = ٨٤٠ ريالاً.</div>
            <div style="margin-top: 2px; font-weight: bold; border-top: 1px dashed #86efac; padding-top: 1px;">
              الناتج النهائي: المبلغ المدخر في الشهر الواحد = ١٤٠ ريالاً.
            </div>
          </div>
        ` : `
          <div style="height: 46px; border: 1px dashed #cbd5e1; border-radius: 3px; background: #fafafa; display: flex; align-items: flex-end; padding: 4px 8px; font-size: 10px; color: #94a3b8;">
            مكان الإجابة: .........................................................................................................................................................................................................................
          </div>
        `}
      </div>

      <!-- Problem 2: Books Distribution with SVG -->
      <div class="prob-box">
        <div class="prob-title">
          (ب) ${problemQuestions[1].title}
        </div>

        <!-- High-Precision SVG Diagram for Print -->
        <div style="margin: 3px 0; text-align: center;">
          <svg width="340" height="95" viewBox="0 0 420 130" style="display: block; margin: 0 auto; overflow: visible;">
            <defs>
              <marker id="print-arr-blue" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 2 L 10 5 L 0 8 z" fill="#0284c7" />
              </marker>
            </defs>
            <rect x="25" y="20" width="130" height="85" rx="5" fill="#f0fdf4" stroke="#16a34a" stroke-width="2" />
            <text x="90" y="48" font-size="12" font-weight="bold" fill="#15803d" text-anchor="middle">إجمالي الكتب</text>
            <text x="90" y="74" font-size="18" font-weight="bold" fill="#166534" text-anchor="middle">٥٧٦ كتاباً</text>

            <line x1="165" y1="62" x2="235" y2="62" stroke="#0284c7" stroke-width="2" marker-end="url(#print-arr-blue)" />
            <text x="200" y="52" font-size="11" font-weight="bold" fill="#0284c7" text-anchor="middle">÷ ٢٤ فصلاً</text>

            <rect x="250" y="20" width="145" height="85" rx="5" fill="#eff6ff" stroke="#0284c7" stroke-width="2" />
            <text x="322.5" y="48" font-size="12" font-weight="bold" fill="#1d4ed8" text-anchor="middle">نصيب كل فصل دراسي</text>
            <text x="322.5" y="74" font-size="18" font-weight="bold" fill="#1e40af" text-anchor="middle">٢٤ كتاباً</text>
            <text x="322.5" y="93" font-size="10" font-weight="bold" fill="#059669" text-anchor="middle">التحقق: ٢٤ × ٢٤ = ٥٧٦</text>
          </svg>
        </div>

        ${isAnswerKey ? `
          <div class="prob-answer-key">
            <div><strong>خطوات الحل:</strong></div>
            <div>• أ) نصيب كل فصل دراسي = ٥٧٦ ÷ ٢٤ = ٢٤ كتاباً.</div>
            <div>• ب) التحقق باستعمال الضرب: ٢٤ × ٢٤ = ٥٧٦ كتاباً.</div>
            <div style="margin-top: 2px; font-weight: bold; border-top: 1px dashed #86efac; padding-top: 1px;">
              الناتج النهائي: يحصل كل فصل على ٢٤ كتاباً.
            </div>
          </div>
        ` : `
          <div style="height: 48px; border: 1px dashed #cbd5e1; border-radius: 3px; background: #fafafa; display: flex; align-items: flex-end; padding: 4px 8px; font-size: 10px; color: #94a3b8;">
            أ) نصيب كل فصل = ............................................................. &nbsp;&nbsp;&nbsp;&nbsp; ب) التحقق بالضرب = .............................................................
          </div>
        `}
      </div>

      <!-- Problem 3: Bus Remainder Interpretation -->
      <div class="prob-box">
        <div class="prob-title">
          (جـ) ${problemQuestions[2].title}
        </div>
        ${isAnswerKey ? `
          <div class="prob-answer-key">
            <div><strong>خطوات الحل وتفسير الباقي:</strong></div>
            <div>• ٩٥ ÷ ٢٠ = ٤ حافلات والباقي ١٥ طالباً (لأن ٤ × ٢٠ = ٨٠ طالباً).</div>
            <div>• أ) عدد الحافلات الممتلئة بالكامل = ٤ حافلات.</div>
            <div>• ب) عدد الحافلات الكلي المطلوب لنقل جميع الطلاب = ٥ حافلات (لأن الـ ١٥ طالباً المتبقين يحتاجون حافلة إضافية).</div>
            <div style="margin-top: 2px; font-weight: bold; border-top: 1px dashed #86efac; padding-top: 1px;">
              الناتج النهائي: ٤ حافلات ممتلئة بالكامل ، وإجمالي ٥ حافلات لنقل جميع الطلاب.
            </div>
          </div>
        ` : `
          <div style="height: 46px; border: 1px dashed #cbd5e1; border-radius: 3px; background: #fafafa; display: flex; align-items: flex-end; padding: 4px 8px; font-size: 10px; color: #94a3b8;">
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
      <span>اختبار مادة الرياضيات - الصف الخامس الابتدائي - الفصل الرابع: القسمة</span>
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
   5. INTERACTIVE REACT COMPONENT (SCREEN VIEW - UNIFIED WITH G6 / G7 / G8)
   ========================================================================= */

function MathG5Ch4Page() {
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
        onClick={() => generateMathG5Ch4PDF(true)}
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
        onClick={() => generateMathG5Ch4PDF(false)}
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
          pageId="math-g5-ch4"
          subject="الرياضيات"
          grade="الخامس الابتدائي"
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

                  {/* SVG Figure for Books Distribution in Problem 2 */}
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
                      <BooksDistributionBoxSVG />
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

