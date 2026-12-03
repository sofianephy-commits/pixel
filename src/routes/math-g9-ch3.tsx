import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/math-g9-ch3")({
  head: () => ({
    meta: [
      { title: "اختبار مادة الرياضيات: الفصل الثالث الدوال الخطية - ثالث متوسط 1448" },
      {
        name: "description",
        content:
          "اختبار الفصل الثالث: الدوال الخطية في مادة الرياضيات للصف الثالث المتوسط - الفترة الأولى العام الدراسي 1448 هـ",
      },
    ],
  }),
  component: MathG9Ch3Page,
});

/* =========================================================================
   1. DATA & DATA STRUCTURES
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
   2. SVG DRAWINGS FOR QUESTIONS
   ========================================================================= */

// Drawing for Question 1 Item 3 (Line with slope 1/4 and y-intercept -1)
const Q1Item3SVG = ({ width = 160, height = 110 }: { width?: number; height?: number }) => (
  <svg width={width} height={height} viewBox="0 0 200 130" style={{ display: "block", margin: "0 auto" }}>
    {/* Grid lines */}
    {Array.from({ length: 11 }).map((_, i) => (
      <line key={`v-${i}`} x1={10 + 18 * i} y1="10" x2={10 + 18 * i} y2="120" stroke="#e2e8f0" strokeWidth="1" />
    ))}
    {Array.from({ length: 7 }).map((_, i) => (
      <line key={`h-${i}`} x1="10" y1={10 + 18 * i} x2="190" y2={10 + 18 * i} stroke="#e2e8f0" strokeWidth="1" />
    ))}
    {/* Coordinate Axes */}
    <line x1="8" y1="64" x2="192" y2="64" stroke="#475569" strokeWidth="1.8" />
    <line x1="100" y1="122" x2="100" y2="8" stroke="#475569" strokeWidth="1.8" />
    {/* Axis Labels */}
    <text x="186" y="58" fontSize="11" fontWeight="bold" fill="#334155" fontFamily="Calibri">س</text>
    <text x="94" y="16" fontSize="11" fontWeight="bold" fill="#334155" fontFamily="Calibri">ص</text>
    {/* Linear Function Line: passes through (0, -1) -> (100, 82) and (4, 0) -> (172, 64) */}
    <line x1="12" y1="104" x2="188" y2="60" stroke="#2563eb" strokeWidth="2.5" />
    {/* Key points marked */}
    <circle cx="100" cy="82" r="3.5" fill="#dc2626" />
    <circle cx="172" cy="64" r="3.5" fill="#dc2626" />
  </svg>
);

// Drawing for Question 3 Item 5 (Grid with blue line passing through (0,2) and (4,0))
const Q3Item5SVG = ({ width = 170, height = 140 }: { width?: number; height?: number }) => (
  <svg width={width} height={height} viewBox="0 0 180 150" style={{ display: "block", margin: "0 auto" }}>
    {/* Cyan grid matching original image */}
    {Array.from({ length: 11 }).map((_, i) => (
      <line key={`gv-${i}`} x1={15 + 15 * i} y1="10" x2={15 + 15 * i} y2="140" stroke="#67e8f9" strokeWidth="1" />
    ))}
    {Array.from({ length: 9 }).map((_, i) => (
      <line key={`gh-${i}`} x1="15" y1={10 + 15 * i} x2="165" y2={10 + 15 * i} stroke="#67e8f9" strokeWidth="1" />
    ))}
    {/* Green Axes matching original image */}
    <line x1="10" y1="95" x2="170" y2="95" stroke="#16a34a" strokeWidth="2" />
    <line x1="75" y1="145" x2="75" y2="5" stroke="#16a34a" strokeWidth="2" />
    {/* Axis Arrows */}
    <polygon points="172,95 166,92 166,98" fill="#16a34a" />
    <polygon points="10,95 16,92 16,98" fill="#16a34a" />
    <polygon points="75,5 72,11 78,11" fill="#16a34a" />
    <polygon points="75,145 72,139 78,139" fill="#16a34a" />
    {/* Line passing through (0, 2) -> (75, 65) and (4, 0) -> (135, 95) with slope -1/2 */}
    <line x1="45" y1="50" x2="155" y2="105" stroke="#2563eb" strokeWidth="3.5" />
    {/* Line Arrows */}
    <polygon points="42,48 54,48 48,58" fill="#2563eb" />
    <polygon points="158,107 146,107 152,97" fill="#2563eb" />
    {/* Highlight Points */}
    <circle cx="75" cy="65" r="3.5" fill="#ef4444" />
    <circle cx="135" cy="95" r="3.5" fill="#ef4444" />
  </svg>
);

/* =========================================================================
   3. EXAM QUESTIONS DATA (FROM Desktop\33)
   ========================================================================= */

interface McqItem {
  id: number;
  questionText: string;
  questionRender?: React.ReactNode;
  hasFigure?: boolean;
  options: string[];
  optionsRender?: React.ReactNode[];
  correctAnswerIndex: number;
  explanation: string;
  explanationRender?: React.ReactNode;
}

interface TrueFalseItem {
  id: number;
  statement: string;
  statementRender?: React.ReactNode;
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
  hasFigure?: boolean;
}

interface ProblemItem {
  id: string;
  title: string;
  titleRender?: React.ReactNode;
  lawHint?: string;
  steps?: string[];
  stepsRender?: React.ReactNode[];
  finalAnswer?: string;
  subItems?: {
    question: string;
    answer: string;
    explanation: string;
  }[];
}

// Question 1: MCQ (11 items)
const mcqQuestions: McqItem[] = [
  {
    id: 1,
    questionText: "معادلة المستقيم الذي ميله -٣ والمقطع الصادي يساوي ٨ هي :",
    options: ["ص = -٣س + ٨", "ص = ٣س + ٨", "ص = ٨س - ٣", "ص = ٨س + ٤"],
    correctAnswerIndex: 0,
    explanation:
      "صيغة الميل والمقطع هي: ص = م س + ب، حيث م = -٣، والمقطع الصادي ب = ٨. بالتعويض المباشر ينتج: ص = -٣س + ٨.",
  },
  {
    id: 2,
    questionText: "المعادلة الخطية على الصورة أس + ب ص = جـ حيث س و ص متغيرات فإن جـ يسمى :",
    options: ["الحد الثابت", "معامل س", "معامل ص", "الحد الجبري"],
    correctAnswerIndex: 0,
    explanation:
      "في الصورة القياسية للمعادلة الخطية أس + ب ص = جـ، يُسمى المتغيران س و ص، بينما أ هو معامل س، وب هو معامل ص، ويُسمى العدد الثابت جـ بـ «الحد الثابت».",
  },
  {
    id: 3,
    questionText: "معادلة المستقيم المبين في الشكل المجاور هي :",
    hasFigure: true,
    options: [
      "ص = ١/٤ س - ١",
      "ص = ٤س - ١",
      "ص = ٤س + ٤",
      "ص = ١/٤ س + ٤",
    ],
    optionsRender: [
      <span>ص = <MathFraction num="١" den="٤" /> س - ١</span>,
      <span>ص = ٤س - ١</span>,
      <span>ص = ٤س + ٤</span>,
      <span>ص = <MathFraction num="١" den="٤" /> س + ٤</span>,
    ],
    correctAnswerIndex: 0,
    explanation:
      "من الرسم البياني: يقطع المستقيم محور الصادات عند النقطة (٠ ، -١) إذن المقطع الصادي ب = -١. ويمر بالنقطة (٤ ، ٠). نوجد الميل: م = [٠ - (-١)] / [٤ - ٠] = ١/٤. فتكون المعادلة: ص = (١/٤)س - ١.",
    explanationRender: (
      <span>
        من الرسم البياني: يقطع المستقيم محور الصادات عند النقطة (٠ ، -١) إذن المقطع الصادي ب = -١. ويمر بالنقطة (٤ ، ٠). نوجد الميل: م ={" "}
        <MathFraction num="[٠ - (-١)]" den="[٤ - ٠]" /> = <MathFraction num="١" den="٤" />. فتكون المعادلة: ص = <MathFraction num="١" den="٤" />س - ١.
      </span>
    ),
  },
  {
    id: 4,
    questionText: "معادلة المستقيم المار بالنقطة ( -٥ ، ٥ ) ويوازي المستقيم ص = ٣س + ٥ ، هي :",
    options: ["ص = ٣س + ٢٠", "ص = -٣س + ٢٠", "ص = ٣س + ١٥", "ص = ٣س - ٥"],
    correctAnswerIndex: 0,
    explanation:
      "المستقيمان المتوازيان لهما الميل نفسه م = ٣. نعوض بالنقطة (-٥ ، ٥) في صيغة الميل والمقطع ص = م س + ب: ٥ = ٣(-٥) + ب ⇐ ٥ = -١٥ + ب ⇐ ب = ٢٠. فتكون المعادلة: ص = ٣س + ٢٠.",
  },
  {
    id: 5,
    questionText: "معادلة المستقيم المار بالنقطة ( ٠ ، -٥ ) وميله ٢ بصيغة الميل ونقطة، هي :",
    options: ["ص = ٢س + ٥", "ص = ٢(س + ٥)", "ص - ٥ = ٢س", "ص + ٥ = ٢س"],
    correctAnswerIndex: 3,
    explanation:
      "صيغة الميل ونقطة هي: ص - ص١ = م(س - س١). بالتعويض عن س١ = ٠، ص١ = -٥، م = ٢: ص - (-٥) = ٢(س - ٠) ⇐ ص + ٥ = ٢س.",
  },
  {
    id: 6,
    questionText: "ما ميل المستقيم المعامد للمستقيم الذي ميله = -٣/٨ ؟",
    questionRender: (
      <span>ما ميل المستقيم المعامد للمستقيم الذي ميله = <MathFraction num="٣" den="٨" isNegative={true} /> ؟</span>
    ),
    options: ["-٣/٨", "٣/٨", "-٨/٣", "٨/٣"],
    optionsRender: [
      <MathFraction num="٣" den="٨" isNegative={true} />,
      <MathFraction num="٣" den="٨" />,
      <MathFraction num="٨" den="٣" isNegative={true} />,
      <MathFraction num="٨" den="٣" />,
    ],
    correctAnswerIndex: 3,
    explanation:
      "حاصل ضرب ميلي المستقيمين المتعامدين يساوي -١ (م١ × م٢ = -١). إذن ميل المستقيم المعامد هو المعكوس الجمعي لمقلوب الميل المعطى: معكوس مقلوب (-٣/٨) هو +٨/٣.",
    explanationRender: (
      <span>
        حاصل ضرب ميلي المستقيمين المتعامدين يساوي -١ (م١ × م٢ = -١). إذن ميل المستقيم المعامد هو المعكوس الجمعي لمقلوب الميل المعطى: معكوس مقلوب (<MathFraction num="٣" den="٨" isNegative={true} />) هو +<MathFraction num="٨" den="٣" />.
      </span>
    ),
  },
  {
    id: 7,
    questionText:
      "تم تصميم طريقان مستقيمان في حي جديد بحيث الطريق الأول ميله ٣، ويرغب المصمم أن يكون الطريق الثاني موازياً للطريق الأول. ما الميل الذي يجب أن يكون عليه الطريق الثاني؟",
    options: ["-١/٣", "١/٣", "-٣", "٣"],
    optionsRender: [
      <MathFraction num="١" den="٣" isNegative={true} />,
      <MathFraction num="١" den="٣" />,
      <span>-٣</span>,
      <span>٣</span>,
    ],
    correctAnswerIndex: 3,
    explanation:
      "المستقيمات المتوازية لها دائماً نفس الميل. وبما أن ميل الطريق الأول هو ٣، فإن الطريق الثاني الموازي له يجب أن يكون ميله مساوياً لـ ٣.",
  },
  {
    id: 8,
    questionText: "معادلة المستقيم الذي ميله ٣/٤ ومقطعه الصادي = -٨ هي :",
    questionRender: (
      <span>معادلة المستقيم الذي ميله <MathFraction num="٣" den="٤" /> ومقطعه الصادي = -٨ هي :</span>
    ),
    options: ["ص = ٣/٤ س + ٨", "ص = ٣/٤ س - ٨", "٤ص - ٣س = -٨", "٤ص + ٣س = ٣٢"],
    optionsRender: [
      <span>ص = <MathFraction num="٣" den="٤" /> س + ٨</span>,
      <span>ص = <MathFraction num="٣" den="٤" /> س - ٨</span>,
      <span>٤ص - ٣س = -٨</span>,
      <span>٤ص + ٣س = ٣٢</span>,
    ],
    correctAnswerIndex: 1,
    explanation:
      "صيغة الميل والمقطع هي: ص = م س + ب. بالتعويض عن م = ٣/٤، و ب = -٨: ينتج مباشرة ص = (٣/٤)س - ٨.",
    explanationRender: (
      <span>
        صيغة الميل والمقطع هي: ص = م س + ب. بالتعويض عن م = <MathFraction num="٣" den="٤" />، و ب = -٨: ينتج مباشرة ص = (<MathFraction num="٣" den="٤" />)س - ٨.
      </span>
    ),
  },
  {
    id: 9,
    questionText:
      "اشترى خالد أجهزة كهربائية بالتقسيط وسدد مبلغ ٩٥٠ ريالاً كدفعة أولى، ويدفع ١٠٠ ريال كل أسبوع. ما هي معادلة المبلغ الكلي (ل) للأجهزة الذي سيدفعه بعد (س) أسبوعاً؟",
    options: ["ل = ١٠٠س + ٩٥٠", "ل = ٩٥٠س + ١٠٠", "ل = ١٠٠س", "ل = ١٠٠س - ٩٥٠"],
    correctAnswerIndex: 0,
    explanation:
      "المبلغ الكلي (ل) يتكون من: الدفعة الأولى الثابتة (المقطع الصادي = ٩٥٠) مضافاً إليها معدل الدفع الأسبوعي (الميل = ١٠٠) مضروباً في عدد الأسابيع (س): ل = ١٠٠س + ٩٥٠.",
  },
  {
    id: 10,
    questionText: "الصورة القياسية للمعادلة الخطية: ص = ٧(س + ٥) تكتب على الصورة :",
    options: ["ص = ٧س + ٣٥", "ص - ٣٥ = ٧س", "ص = ٧س + ٥", "ص - ٧س = ٣٥"],
    correctAnswerIndex: 3,
    explanation:
      "نفك القوس باستخدام خاصية التوزيع: ص = ٧س + ٣٥. ثم نطرح ٧س من الطرفين لتجميع المتغيرات في الطرف الأيمن: ص - ٧س = ٣٥.",
  },
  {
    id: 11,
    questionText: "مستقيم مقطعه الصادي يساوي -٣ ويعامد المستقيم ص = ٤/٥ س + ٤٢ فإن معادلته تكون على الصورة :",
    questionRender: (
      <span>مستقيم مقطعه الصادي يساوي -٣ ويعامد المستقيم ص = <MathFraction num="٤" den="٥" /> س + ٤٢ فإن معادلته تكون على الصورة :</span>
    ),
    options: ["ص - ٣ = ٤/٥ س", "ص = ٤/٥ س - ٣", "ص = -٥/٤ س - ٣", "ص = -٣س + ٤٢"],
    optionsRender: [
      <span>ص - ٣ = <MathFraction num="٤" den="٥" /> س</span>,
      <span>ص = <MathFraction num="٤" den="٥" /> س - ٣</span>,
      <span>ص = <MathFraction num="٥" den="٤" isNegative={true} /> س - ٣</span>,
      <span>ص = -٣س + ٤٢</span>,
    ],
    correctAnswerIndex: 2,
    explanation:
      "ميل المستقيم المعطى هو ٤/٥. بما أن المستقيم المطلوب يعامده، فإن ميله هو معكوس المقلوب: م = -٥/٤. وبما أن مقطعه الصادي ب = -٣، تصبح معادلته بصيغة الميل والمقطع: ص = -(٥/٤)س - ٣.",
    explanationRender: (
      <span>
        ميل المستقيم المعطى هو <MathFraction num="٤" den="٥" />. بما أن المستقيم المطلوب يعامده، فإن ميله هو معكوس المقلوب: م = <MathFraction num="٥" den="٤" isNegative={true} />. وبما أن مقطعه الصادي ب = -٣، تصبح معادلته بصيغة الميل والمقطع: ص = -(<MathFraction num="٥" den="٤" />)س - ٣.
      </span>
    ),
  },
];

// Question 2: True/False (3 items)
const trueFalseQuestions: TrueFalseItem[] = [
  {
    id: 1,
    statement: "معادلة المستقيم المار بالنقطة ( -٣ ، ٥ ) والموازي للمستقيم ص = ٢س - ٤ هي ص = ٢س + ٥",
    correctAnswer: false,
    explanation:
      "خطأ؛ المستقيم الموازي له الميل نفسه م = ٢. بالتعويض بالنقطة (-٣ ، ٥): ٥ = ٢(-٣) + ب ⇐ ٥ = -٦ + ب ⇐ ب = ١١. إذن المعادلة الصحيحة هي ص = ٢س + ١١ وليست ص = ٢س + ٥.",
  },
  {
    id: 2,
    statement: "الصيغة التي كُتبت بها المعادلة : ص + ٦ = ٢(س - ٤) هي صيغة الميل والمقطع .",
    correctAnswer: false,
    explanation:
      "خطأ؛ المعادلة مكتوبة بـ «صيغة الميل ونقطة» ص - ص١ = م(س - س١) حيث م = ٢ والنقطة هي (٤ ، -٦)، وليست صيغة الميل والمقطع ص = م س + ب.",
  },
  {
    id: 3,
    statement: "معادلة المستقيم الذي ميله : ٢ والمقطع الصادي : ٤ هو ص = ٤س + ٢",
    correctAnswer: false,
    explanation:
      "خطأ؛ الميل م = ٢ والمقطع الصادي ب = ٤، فتكون المعادلة الصحيحة هي ص = ٢س + ٤ (تم عكس موضع الميل والمقطع الصادي في العبارة).",
  },
];

// Question 3: Fill in the Blanks (5 items)
const fillBlankQuestions: FillBlankItem[] = [
  {
    id: 1,
    prompt: "معادلة المستقيم ص - ٣ = ٤(س + ٣) بصيغة الميل والمقطع هي :",
    correctAnswer: "ص = ٤س + ١٥",
    explanation:
      "نفك القوس بخاصية التوزيع: ص - ٣ = ٤س + ١٢. نضيف ٣ للطرفين: ص = ٤س + ١٥.",
  },
  {
    id: 2,
    prompt: "ميل المستقيم العمودي على المستقيم الذي معادلته ص = ٣س - ٥ يساوي :",
    correctAnswer: "-١/٣",
    correctAnswerRender: <MathFraction num="١" den="٣" isNegative={true} />,
    explanation:
      "ميل المستقيم المعطى هو ٣ = ٣/١. ميل العمودي عليه هو معكوس مقلوبه: -١/٣ (حيث ٣ × (-١/٣) = -١).",
    explanationRender: (
      <span>
        ميل المستقيم المعطى هو ٣ = <MathFraction num="٣" den="١" />. ميل العمودي عليه هو معكوس مقلوبه: <MathFraction num="١" den="٣" isNegative={true} /> (حيث ٣ × (<MathFraction num="١" den="٣" isNegative={true} />) = -١).
      </span>
    ),
  },
  {
    id: 3,
    prompt: "ميل المستقيم المعامد للمستقيم ص = ٣س + ٦ هو :",
    correctAnswer: "-١/٣",
    correctAnswerRender: <MathFraction num="١" den="٣" isNegative={true} />,
    explanation:
      "ميل المستقيم المعطى هو ٣، ومعامدته تعني أن ميله هو المعكوس المقلوب: -١/٣.",
    explanationRender: (
      <span>
        ميل المستقيم المعطى هو ٣، ومعامدته تعني أن ميله هو المعكوس المقلوب: <MathFraction num="١" den="٣" isNegative={true} />.
      </span>
    ),
  },
  {
    id: 4,
    prompt: "ميل المستقيم الموازي للمعادلة ص = -٣س - ١٧ هو :",
    correctAnswer: "-٣",
    explanation:
      "المستقيمان المتوازيان لهما الميل نفسه دائماً، وبما أن ميل المستقيم هو -٣، فإن ميل المستقيم الموازي له يساوي -٣.",
  },
  {
    id: 5,
    prompt: "استنتج ميل المستقيم المرسوم في الشكل الآتي :",
    hasFigure: true,
    correctAnswer: "-١/٢",
    correctAnswerRender: <MathFraction num="١" den="٢" isNegative={true} />,
    explanation:
      "من الرسم البياني: نحدد نقطتين يمر بهما المستقيم: النقطة (٠ ، ٢) والنقطة (٤ ، ٠). الميل م = (ص٢ - ص١) / (س٢ - س١) = (٠ - ٢) / (٤ - ٠) = -٢ / ٤ = -١/٢.",
    explanationRender: (
      <span>
        من الرسم البياني: نحدد نقطتين يمر بهما المستقيم: النقطة (٠ ، ٢) والنقطة (٤ ، ٠). الميل م ={" "}
        <MathFraction num="ص٢ - ص١" den="س٢ - س١" /> = <MathFraction num="٠ - ٢" den="٤ - ٠" /> = <MathFraction num="٢" den="٤" isNegative={true} /> = <MathFraction num="١" den="٢" isNegative={true} />.
      </span>
    ),
  },
];

// Question 4: Problem Solving & Applications
const problemQuestions: ProblemItem[] = [
  {
    id: "q4_a",
    title: "أ - اكتب معادلة المستقيم المار بالنقطة ( ٣ ، -٢ ) وميله يساوي ٢ بصيغة الميل ونقطة :",
    lawHint: "ص - ص١ = م(س - س١)",
    steps: [
      "المعطيات: النقطة (س١ ، ص١) = (٣ ، -٢) ، والميل م = ٢",
      "صيغة الميل ونقطة: ص - ص١ = م(س - س١)",
      "بالتعويض: ص - (-٢) = ٢(س - ٣)",
      "المعادلة النهائية: ص + ٢ = ٢(س - ٣)",
    ],
    finalAnswer: "ص + ٢ = ٢(س - ٣)",
  },
  {
    id: "q4_b",
    title: "ب - بيّن ما إذا كانت معادلتا المستقيمين: ص = -٦س + ٨  و  ٣س + ١/٢ ص = -٣ (متوازيين أم متعامدين أم غير ذلك) مع توضيح الخطوات :",
    titleRender: (
      <span>
        ب - بيّن ما إذا كانت معادلتا المستقيمين: ص = -٦س + ٨  و  ٣س + <MathFraction num="١" den="٢" />ص = -٣ (متوازيين أم متعامدين أم غير ذلك) مع توضيح الخطوات :
      </span>
    ),
    steps: [
      "المستقيم الأول: ص = -٦س + ٨ بصيغة الميل والمقطع ⇐ ميله م١ = -٦",
      "المستقيم الثاني: ٣س + (١/٢)ص = -٣ ⇐ (١/٢)ص = -٣س - ٣",
      "بالضرب في ٢ للتخلص من الكسر: ص = -٦س - ٦ ⇐ ميله م٢ = -٦",
      "المقارنة: بما أن م١ = م٢ = -٦ والمقطعان الصاديان مختلفان (٨ ≠ -٦)",
      "النتيجة: المستقيمان متوازيان",
    ],
    stepsRender: [
      <span>المستقيم الأول: ص = -٦س + ٨ بصيغة الميل والمقطع ⇐ ميله م١ = -٦</span>,
      <span>المستقيم الثاني: ٣س + (<MathFraction num="١" den="٢" />)ص = -٣ ⇐ (<MathFraction num="١" den="٢" />)ص = -٣س - ٣</span>,
      <span>بالضرب في ٢ للتخلص من الكسر: ص = -٦س - ٦ ⇐ ميله م٢ = -٦</span>,
      <span>المقارنة: بما أن م١ = م٢ = -٦ والمقطعان الصاديان مختلفان (٨ ≠ -٦)</span>,
      <span>النتيجة: المستقيمان متوازيان</span>,
    ],
    finalAnswer: "المستقيمان متوازيان",
  },
  {
    id: "q4_c",
    title: "جـ - مسألة تطبيقية (أجرة سيارة): أجرة سيارة ٩٠ ريالاً للساعة الواحدة و ٣٠ ريالاً رسوم ثابتة :",
    subItems: [
      {
        question: "١) اكتب معادلة بصيغة الميل والمقطع تبين كلفة تأجير السيارة ( ص ) بعد ( س ) ساعة :",
        answer: "ص = ٩٠س + ٣٠",
        explanation: "الأجرة لكل ساعة هي معدل التغير (الميل = ٩٠)، والرسوم الثابتة هي المقطع الصادي (٣٠). فتكون المعادلة: ص = ٩٠س + ٣٠.",
      },
      {
        question: "٢) استنتج تكلفة استئجار السيارة لمدة ساعتين :",
        answer: "٢١٠ ريالات",
        explanation: "نعوض عن عدد الساعات س = ٢ في المعادلة: ص = ٩٠(٢) + ٣٠ = ١٨٠ + ٣٠ = ٢١٠ ريالات.",
      },
    ],
  },
];

/* =========================================================================
   4. PDF PRINT GENERATION (Exact 2-page A4 Layout with 10mm margins)
   ========================================================================= */

function generateMathG9Ch3PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار.");
    return;
  }

  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-math-g9-ch3-${id}`;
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
  const l2 = getHeaderVal("l2", "الصف: الثالث المتوسط");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const html = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="utf-8">
  <title>${isAnswerKey ? "نموذج الإجابة - اختبار الرياضيات الفصل الثالث" : "اختبار الرياضيات الفصل الثالث"}</title>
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
      font-family: 'Calibri', 'Segoe UI', Tahoma, sans-serif;
      font-size: 13px;
      line-height: 1.35;
      color: #000000;
    }
    .page-container {
      width: 210mm;
      min-height: 297mm;
      padding: 10mm;
      margin: 0 auto;
      box-sizing: border-box;
      position: relative;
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
      margin-bottom: 6px;
      font-size: 11.5px;
    }
    .exam-header-table td {
      vertical-align: middle;
      padding: 1px 4px;
    }
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1.5px solid #000000;
      padding-bottom: 2px;
      margin-top: 6px;
      margin-bottom: 5px;
    }
    .section-title {
      font-size: 13.5px;
      font-weight: bold;
      margin: 0;
      text-decoration: underline;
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
      border-radius: 4px;
      margin-bottom: 4px;
      overflow: hidden;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .mcq-title-row {
      background: #f8fafc;
      padding: 2.5px 6px;
      font-weight: bold;
      border-bottom: 1px solid #cbd5e1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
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
      gap: 3px;
      font-size: 11.5px;
    }
    .mcq-option-cell:not(:first-child) {
      border-right: 1px solid #cbd5e1;
    }
    .badge-circle {
      width: 17px;
      height: 17px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 10px;
      font-weight: bold;
      border: 1px solid #000000;
      background: #ffffff;
      flex-shrink: 0;
    }
    .badge-circle.correct {
      background: #16a34a !important;
      color: #ffffff !important;
      border-color: #16a34a !important;
    }
    .mcq-option-cell.correct-bg {
      background-color: #dcfce7 !important;
      color: #15803d !important;
      font-weight: bold;
    }
    .tf-table {
      width: 100%;
      border-collapse: collapse;
      text-align: center;
      border: 1.5px solid #000000;
      font-size: 12px;
      margin-top: 3px;
    }
    .tf-table th, .tf-table td {
      border: 1px solid #000000;
      padding: 3px 6px;
    }
    .tf-table th {
      background: #f1f5f9;
      font-weight: bold;
    }
    .app-box {
      border: 1px solid #000000;
      border-radius: 4px;
      padding: 5px 8px;
      margin-bottom: 5px;
      background: #ffffff;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .footer-bar {
      border-top: 1px dashed #cbd5e1;
      padding-top: 4px;
      display: flex;
      justify-content: space-between;
      font-size: 10.5px;
      font-weight: bold;
      color: #64748b;
      text-align: center;
    }
    .math-frac {
      display: inline-flex;
      flex-direction: column;
      vertical-align: middle;
      text-align: center;
      line-height: 1;
      margin: 0 2px;
      font-size: 0.9em;
    }
    .math-frac-num {
      border-bottom: 1px solid currentColor;
      padding-bottom: 1px;
    }
    .math-frac-den {
      padding-top: 1px;
    }
  </style>
</head>
<body>

  <!-- ========================================================================= -->
  <!-- PAGE 1 : HEADER + QUESTION 1 (11 MCQs) + QUESTION 2 (TRUE/FALSE)         -->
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

      <div style="border-bottom: 2px solid #000000; margin-bottom: 4px;"></div>

      <!-- Question 1: MCQs (11 items) -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : اختر الإجابة الصحيحة فيما يأتي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">١١</span>
        </div>
      </div>

      ${mcqQuestions.map((q) => {
        const letters = ["أ", "ب", "جـ", "د"];
        let qText = q.questionText;
        if (qText.includes("-٣/٨")) {
          qText = qText.replace("-٣/٨", '-<span class="math-frac"><span class="math-frac-num">٣</span><span class="math-frac-den">٨</span></span>');
        }
        if (qText.includes("٣/٤")) {
          qText = qText.replace("٣/٤", '<span class="math-frac"><span class="math-frac-num">٣</span><span class="math-frac-den">٤</span></span>');
        }
        if (qText.includes("٤/٥")) {
          qText = qText.replace("٤/٥", '<span class="math-frac"><span class="math-frac-num">٤</span><span class="math-frac-den">٥</span></span>');
        }

        return `
          <div class="mcq-box">
            <div class="mcq-title-row">
              <span>${toArabicDigits(q.id)} : ${qText}</span>
              ${q.hasFigure ? `<span style="font-size: 10px; color: #2563eb;">(انظر الرسم المقابل)</span>` : ""}
            </div>
            ${q.hasFigure ? `
              <div style="background: #ffffff; padding: 2px; text-align: center; border-bottom: 1px solid #cbd5e1;">
                <svg width="120" height="48" viewBox="0 0 200 80" style="display: block; margin: 0 auto;">
                  ${Array.from({ length: 9 }).map((_, i) => `<line x1="${20 + 20 * i}" y1="5" x2="${20 + 20 * i}" y2="75" stroke="#e2e8f0" stroke-width="1"/>`).join("")}
                  ${Array.from({ length: 5 }).map((_, i) => `<line x1="20" y1="${15 + 15 * i}" x2="180" y2="${15 + 15 * i}" stroke="#e2e8f0" stroke-width="1"/>`).join("")}
                  <line x1="15" y1="45" x2="185" y2="45" stroke="#475569" stroke-width="1.5" />
                  <line x1="100" y1="75" x2="100" y2="5" stroke="#475569" stroke-width="1.5" />
                  <line x1="20" y1="65" x2="180" y2="25" stroke="#2563eb" stroke-width="2" />
                  <circle cx="100" cy="55" r="3" fill="#dc2626" />
                  <circle cx="140" cy="45" r="3" fill="#dc2626" />
                </svg>
              </div>
            ` : ""}
            <div class="mcq-options-grid">
              ${q.options.map((opt, optIdx) => {
                const isCorrect = isAnswerKey && optIdx === q.correctAnswerIndex;
                let optContent = opt;
                if (opt.includes("١/٤")) {
                  optContent = opt.replace("١/٤", '<span class="math-frac"><span class="math-frac-num">١</span><span class="math-frac-den">٤</span></span>');
                } else if (opt.includes("٣/٤")) {
                  optContent = opt.replace("٣/٤", '<span class="math-frac"><span class="math-frac-num">٣</span><span class="math-frac-den">٤</span></span>');
                } else if (opt.includes("٣/٨")) {
                  optContent = opt.replace("٣/٨", '<span class="math-frac"><span class="math-frac-num">٣</span><span class="math-frac-den">٨</span></span>');
                } else if (opt.includes("٨/٣")) {
                  optContent = opt.replace("٨/٣", '<span class="math-frac"><span class="math-frac-num">٨</span><span class="math-frac-den">٣</span></span>');
                } else if (opt.includes("١/٣")) {
                  optContent = opt.replace("١/٣", '<span class="math-frac"><span class="math-frac-num">١</span><span class="math-frac-den">٣</span></span>');
                } else if (opt.includes("٥/٤")) {
                  optContent = opt.replace("٥/٤", '<span class="math-frac"><span class="math-frac-num">٥</span><span class="math-frac-den">٤</span></span>');
                } else if (opt.includes("٤/٥")) {
                  optContent = opt.replace("٤/٥", '<span class="math-frac"><span class="math-frac-num">٤</span><span class="math-frac-den">٥</span></span>');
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

      <!-- Question 2: True / False (3 items) -->
      <div class="section-header" style="margin-top: 6px;">
        <h3 class="section-title">السؤال الثاني : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      <table class="tf-table">
        <thead>
          <tr>
            <th style="width: 32px;">م</th>
            <th style="text-align: right; padding-right: 8px;">العبارة</th>
            <th style="width: 75px;">العلامة</th>
          </tr>
        </thead>
        <tbody>
          ${trueFalseQuestions.map((tf) => `
            <tr>
              <td>${toArabicDigits(tf.id)}</td>
              <td style="text-align: right; padding-right: 8px; font-weight: bold;">${tf.statement}</td>
              <td style="font-weight: bold; font-size: 14px;">
                ${isAnswerKey ? `<span style="color: ${tf.correctAnswer ? "#16a34a" : "#dc2626"}; font-weight: bold;">( ${tf.correctAnswer ? "✓" : "✗"} )</span>` : "( &nbsp;&nbsp;&nbsp;&nbsp; )"}
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>

    </div>

    <!-- Page 1 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة الرياضيات - الصف الثالث المتوسط - الفصل الثالث: الدوال الخطية</span>
      <span>الصفحة ( ١ ) من ( ٢ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2 : QUESTION 3 (FILL BLANKS + GRAPH) + QUESTION 4 (APPLIED PROBLEMS)  -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- Question 3: Fill Blanks (5 items) -->
      <div class="section-header" style="margin-top: 0;">
        <h3 class="section-title">السؤال الثالث : أكمل الفراغات التالية بما يناسبها :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٥</span>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 4px; margin-bottom: 8px;">
        ${fillBlankQuestions.slice(0, 4).map((fb) => {
          let ansText = fb.correctAnswer;
          if (ansText.includes("١/٣")) {
            ansText = '-<span class="math-frac"><span class="math-frac-num">١</span><span class="math-frac-den">٣</span></span>';
          }
          return `
            <div style="border: 1px solid #000000; border-radius: 4px; padding: 4px 8px; display: flex; justify-content: space-between; align-items: center; font-size: 12px; background: #ffffff;">
              <span style="font-weight: bold;">${toArabicDigits(fb.id)} : ${fb.prompt}</span>
              <span style="min-width: 130px; text-align: center; ${isAnswerKey ? "" : "border-bottom: 1.5px dotted #64748b;"} font-weight: bold; color: ${isAnswerKey ? "#15803d" : "transparent"}; font-size: 13px;">
                ${isAnswerKey ? ansText : ".............................."}
              </span>
            </div>
          `;
        }).join("")}

        <!-- Item 5: Graph slope -->
        <div style="border: 1px solid #000000; border-radius: 4px; padding: 4px 8px; display: flex; align-items: center; justify-content: space-between; background: #ffffff;">
          <div style="font-size: 12px; font-weight: bold;">
            ٥ : استنتج ميل المستقيم المرسوم في الشكل الآتي :
            <div style="margin-top: 4px; font-size: 13px;">
              الميل = 
              <span style="display: inline-block; min-width: 90px; text-align: center; ${isAnswerKey ? "" : "border-bottom: 1.5px dotted #64748b;"} font-weight: bold; color: ${isAnswerKey ? "#15803d" : "transparent"};">
                ${isAnswerKey ? '-<span class="math-frac"><span class="math-frac-num">١</span><span class="math-frac-den">٢</span></span>' : "................"}
              </span>
            </div>
          </div>
          <div style="border: 1px solid #cbd5e1; border-radius: 4px; padding: 2px; background: #f8fafc;">
            <svg width="130" height="75" viewBox="0 0 180 110" style="display: block;">
              ${Array.from({ length: 9 }).map((_, i) => `<line x1="${10 + 20 * i}" y1="5" x2="${10 + 20 * i}" y2="105" stroke="#67e8f9" stroke-width="1"/>`).join("")}
              ${Array.from({ length: 6 }).map((_, i) => `<line x1="10" y1="${10 + 18 * i}" x2="170" y2="${10 + 18 * i}" stroke="#67e8f9" stroke-width="1"/>`).join("")}
              <line x1="5" y1="64" x2="175" y2="64" stroke="#16a34a" stroke-width="2" />
              <line x1="70" y1="105" x2="70" y2="5" stroke="#16a34a" stroke-width="2" />
              <line x1="30" y1="44" x2="150" y2="104" stroke="#2563eb" stroke-width="3" />
              <circle cx="70" cy="64" r="3" fill="#ef4444" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Question 4: Problem Solving -->
      <div class="section-header" style="margin-top: 6px;">
        <h3 class="section-title">السؤال الرابع : أجب عن المسائل والأسئلة التالية :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٦</span>
        </div>
      </div>

      <!-- Problem (A): Point-Slope Equation -->
      <div class="app-box">
        <div style="font-weight: bold; font-size: 12px; margin-bottom: 2px;">
          أ - اكتب معادلة المستقيم المار بالنقطة ( ٣ ، -٢ ) وميله يساوي ٢ بصيغة الميل ونقطة :
          <span style="color: #64748b; font-size: 11px;">[ ص - ص١ = م(س - س١) ]</span>
        </div>
        ${isAnswerKey ? `
          <div style="background: #f0fdf4; border: 1px solid #86efac; border-radius: 4px; padding: 4px 8px; font-size: 11.5px; color: #15803d; line-height: 1.4;">
            <div>• المعطيات: النقطة (س١ ، ص١) = (٣ ، -٢) ، والميل م = ٢</div>
            <div>• التعويض في القانون: ص - (-٢) = ٢(س - ٣)</div>
            <div>• المعادلة المطلوبة: <b>ص + ٢ = ٢(س - ٣)</b></div>
          </div>
        ` : `
          <div style="border-bottom: 1px dotted #94a3b8; height: 16px;"></div>
          <div style="border-bottom: 1px dotted #94a3b8; height: 16px;"></div>
          <div style="border-bottom: 1px dotted #94a3b8; height: 16px;"></div>
        `}
      </div>

      <!-- Problem (B): Parallel or Perpendicular -->
      <div class="app-box">
        <div style="font-weight: bold; font-size: 12px; margin-bottom: 2px;">
          ب - بيّن ما إذا كانت معادلتا المستقيمين: ص = -٦س + ٨  و  ٣س + <span class="math-frac"><span class="math-frac-num">١</span><span class="math-frac-den">٢</span></span> ص = -٣ (متوازيين أم متعامدين أم غير ذلك) مع توضيح الخطوات :
        </div>
        ${isAnswerKey ? `
          <div style="background: #f0fdf4; border: 1px solid #86efac; border-radius: 4px; padding: 4px 8px; font-size: 11.5px; color: #15803d; line-height: 1.4;">
            <div>• ميل المستقيم الأول (م١) من ص = -٦س + ٨ هو: <b>م١ = -٦</b></div>
            <div>• للمستقيم الثاني: (<span class="math-frac"><span class="math-frac-num">١</span><span class="math-frac-den">٢</span></span>)ص = -٣س - ٣  ⇐ بالضرب في ٢: ص = -٦س - ٦ ⇐ ميله <b>م٢ = -٦</b></div>
            <div>• بما أن م١ = م٢ = -٦ والمقطعان الصاديان مختلفان (٨ ≠ -٦) فإن: <b>المستقيمان متوازيان</b></div>
          </div>
        ` : `
          <div style="border-bottom: 1px dotted #94a3b8; height: 16px;"></div>
          <div style="border-bottom: 1px dotted #94a3b8; height: 16px;"></div>
          <div style="border-bottom: 1px dotted #94a3b8; height: 16px;"></div>
        `}
      </div>

      <!-- Problem (C): Car Rental Application -->
      <div class="app-box">
        <div style="font-weight: bold; font-size: 12px; margin-bottom: 2px;">
          جـ - مسألة تطبيقية: أجرة سيارة ٩٠ ريالاً للساعة الواحدة و ٣٠ ريالاً رسوم ثابتة :
        </div>
        <div style="padding-right: 6px; font-size: 11.5px;">
          <div style="margin-bottom: 4px;">
            ١) اكتب معادلة بصيغة الميل والمقطع تبين كلفة تأجير السيارة ( ص ) بعد ( س ) ساعة :
            <div style="margin-top: 2px; font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"};">
              ${isAnswerKey ? "⇐ المعادلة: ص = ٩٠س + ٣٠" : "...................................................................................................."}
            </div>
          </div>
          <div>
            ٢) استنتج تكلفة استئجار السيارة لمدة ساعتين :
            <div style="margin-top: 2px; font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"};">
              ${isAnswerKey ? "⇐ بالتعويض عن س = ٢: ص = ٩٠(٢) + ٣٠ = ١٨٠ + ٣٠ = ٢١٠ ريالات." : "...................................................................................................."}
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Exam Ending Footer Note (AGENTS.md Rule 11) -->
    <div style="margin-top: 8px; padding-top: 4px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 11.5px; font-weight: bold; color: #64748b;">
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
   5. MAIN COMPONENT (METHOD 1 - INTERACTIVE TEST)
   ========================================================================= */

export function MathG9Ch3Page() {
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
        onClick={() => generateMathG9Ch3PDF(true)}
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
        onClick={() => generateMathG9Ch3PDF(false)}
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
          boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
          padding: "36px 40px",
        }}
      >
        {/* Exam Header */}
        <ExamHeader
          pageId="math-g9-ch3"
          subject="الرياضيات"
          grade="الثالث المتوسط"
          time="......"
          defaultTitle="اختبار مادة الرياضيات: الفترة الأولى العام الدراسي 1448 هـ"
          middleTitle="اختبار مادة الرياضيات: الفترة الأولى العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الأولى"
        />

        {/* =================================================================
            السؤال الأول : اختر الإجابة الصحيحة فيما يأتي (١١ فقرة)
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
              <div style={{ padding: "4px 16px" }}>١١</div>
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
                      <Q1Item3SVG />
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
            السؤال الثاني : ضع علامة ( ✓ ) أو ( ✗ ) (٣ درجات)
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
              <div style={{ padding: "4px 16px" }}>٣</div>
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
            السؤال الثالث : أكمل الفراغات التالية (٥ درجات)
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
              <div style={{ padding: "4px 16px" }}>٥</div>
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
                      <span>{fb.prompt}</span>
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

                  {fb.hasFigure && (
                    <div
                      style={{
                        padding: "12px",
                        backgroundColor: "#f8fafc",
                        borderTop: "1px solid #e2e8f0",
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      <Q3Item5SVG />
                    </div>
                  )}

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
            السؤال الرابع : المسائل والأسئلة التطبيقية (٦ درجات)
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
              السؤال الرابع : أجب عن المسائل والأسئلة التالية :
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
              <div style={{ padding: "4px 16px" }}>٦</div>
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
                    الإجابة النهائية المعتمدة:{" "}
                    <span style={{ color: "#15803d" }}>{problemQuestions[0].finalAnswer}</span>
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
                {problemQuestions[1].titleRender || problemQuestions[1].title}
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
                    {(problemQuestions[1].stepsRender || problemQuestions[1].steps)?.map((st, i) => (
                      <li key={i}>{st}</li>
                    ))}
                  </ul>
                  <div style={{ marginTop: "6px", fontWeight: "bold" }}>
                    النتيجة:{" "}
                    <span style={{ color: "#15803d" }}>{problemQuestions[1].finalAnswer}</span>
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

            {/* Problem (C): Car rental */}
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
                  {problemQuestions[2].subItems?.map((si, i) => (
                    <div key={i} style={{ marginBottom: i === 0 ? "8px" : 0 }}>
                      <div style={{ fontWeight: "bold" }}>{si.question}</div>
                      <div style={{ paddingRight: "12px", marginTop: "2px" }}>
                        <b>الإجابة:</b> <span style={{ color: "#15803d", fontWeight: "bold" }}>{si.answer}</span>
                      </div>
                      <div style={{ paddingRight: "12px", fontSize: "13.5px", color: "#166534" }}>
                        💡 <b>التوضيح:</b> {si.explanation}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ padding: "8px 0" }}>
                  <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "22px" }} />
                  <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "22px" }} />
                  <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "22px" }} />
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
