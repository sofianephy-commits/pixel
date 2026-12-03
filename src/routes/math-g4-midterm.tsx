import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/math-g4-midterm")({
  head: () => ({
    meta: [
      { title: "Math Exam Worksheet – Interactive" },
      { name: "description", content: "Interactive Arabic Math exam worksheet." },
    ],
  }),
  component: MathExamPage,
});



/* =========================================
   1. TYPESCRIPT INTERFACES
   ========================================= */

type ExplanationType = {
  text: string;
};

type MathMCQData = {
  id: string;
  type: "MCQ";
  number: number | string;
  question: React.ReactNode;
  options: { letter: string; text: string }[];
  correctIndex: number;
  explanation: ExplanationType;
};

type MathFillBlankData = {
  id: string;
  type: "FillBlank";
  label: React.ReactNode;
  questionText: React.ReactNode;
  answer: React.ReactNode;
  explanation?: ExplanationType;
};

type MathOrderingData = {
  id: string;
  type: "Ordering";
  label: React.ReactNode;
  numbers: string[];
  answer: string[];
  explanation?: ExplanationType;
};

type MathComparisonData = {
  id: string;
  type: "Comparison";
  label: React.ReactNode;
  comparisons: {
    left: string;
    right: string;
    answer: string;
  }[];
  explanation?: ExplanationType;
};

type MathPropertiesData = {
  id: string;
  type: "Properties";
  label: React.ReactNode;
  questions: {
    number: number | string;
    equationLeft: React.ReactNode;
    equationBox: string;
    equationRight: React.ReactNode;
    propertyAnswer: string;
  }[];
  explanation?: ExplanationType;
};

type MathVerticalData = {
  id: string;
  type: "Vertical";
  label: React.ReactNode;
  problems: {
    type: "add" | "sub";
    columns: {
      top: string;
      bottom: string;
      ans: string;
      carry?: React.ReactNode;
    }[];
    operator: string;
  }[];
  explanation?: ExplanationType;
};

type MathWordProblemData = {
  id: string;
  type: "WordProblem";
  label: React.ReactNode;
  text: React.ReactNode;
  answer: React.ReactNode;
  explanation?: ExplanationType;
};

type SectionData = {
  id: string;
  sectionTitle: string;
  questions: (
    | MathMCQData
    | MathFillBlankData
    | MathOrderingData
    | MathComparisonData
    | MathPropertiesData
    | MathVerticalData
    | MathWordProblemData
  )[];
};

type QuizData = {
  title: string;
  sections: SectionData[];
};

/* =========================================
   2. MOCK DATA EXTRACTED FROM IMAGES
   ========================================= */

const mathQuizData: QuizData = {
  title: "اختبار منتصف الفترة الأولى - الصف الرابع الابتدائي - الرياضيات",
  sections: [
    {
      id: "sec-1",
      sectionTitle: "السؤال الأول : اختار الإجابة الصحيحة لكل مما يلي بتظليل الحرف الدال عليها:",
      questions: [
        {
          id: "q1",
          type: "MCQ",
          number: "١",
          question: "الصيغة القياسية للعدد خمس مئة وسته وعشرون ألفاً واثنا عشر:",
          options: [
            { letter: "أ", text: "٥٢٦٠١٢" },
            { letter: "ب", text: "٥٢٦١٢" },
            { letter: "ج", text: "١٢٥٢٦" },
            { letter: "د", text: "١٢٠٥٢٦" },
          ],
          correctIndex: 0,
          explanation: { text: "خمس مئة وستة وعشرون ألفاً تكتب في الألوف (٥٢٦)، واثنا عشر تكتب في الآحاد والعشرات مع وضع صفر في المئات، فتصبح ٥٢٦٠١٢." }
        },
        {
          id: "q2",
          type: "MCQ",
          number: "٢",
          question: "العدد ١٥٤٦٢ مقربا لاقرب ألف يساوي:",
          options: [
            { letter: "أ", text: "١٥٠" },
            { letter: "ب", text: "١٥٠٠٠" },
            { letter: "ج", text: "١٥" },
            { letter: "د", text: "١٥٤٦٠" },
          ],
          correctIndex: 1,
          explanation: { text: "عند التقريب لأقرب ألف، ننظر لمنزلة المئات (٤) وهي أقل من ٥، فتبقى الآلاف كما هي (١٥) ونضع أصفاراً: ١٥٠٠٠." }
        },
        {
          id: "q3",
          type: "MCQ",
          number: "٣",
          question: "الصيغة التحليلية للعدد ٣٢٤٠٥ :",
          options: [
            { letter: "أ", text: "٥ + ٤٠٠ + ٢٠٠٠ + ٣٠٠٠٠" },
            { letter: "ب", text: "٤٠ + ٣٠٠ + ٤" },
            { letter: "ج", text: "٤٠ + ٤٠٠ + ٢٠٠٠ + ٣٠٠٠٠" },
            { letter: "د", text: "٢ + ٣ + ٤ + ٥" },
          ],
          correctIndex: 0,
          explanation: { text: "العدد مكون من: ٥ في الآحاد = ٥، المئات ٤ = ٤٠٠، الآلاف ٢ = ٢٠٠٠، عشرات الآلاف ٣ = ٣٠٠٠٠." }
        },
        {
          id: "q4",
          type: "MCQ",
          number: "٤",
          question: "الصيغة القياسية للعدد ( ٥ + ٢٠ + ٢٠٠ + ٦٠٠٠ + ٥٠٠٠٠ + ١٠٠٠٠٠ ) هي:",
          options: [
            { letter: "أ", text: "١٥٦٢٢٥" },
            { letter: "ب", text: "٥٢٢٦٥١" },
            { letter: "ج", text: "٥٢٦١" },
            { letter: "د", text: "٥١٢٥٣٢" },
          ],
          correctIndex: 0,
          explanation: { text: "بجمع القيم لكل منزلة (الآحاد ٥، العشرات ٢، المئات ٢، الألوف ٦، عشرات الألوف ٥، مئات الألوف ١) نحصل على ١٥٦٢٢٥." }
        },
        {
          id: "q5",
          type: "MCQ",
          number: "٥",
          question: "القيمة المنزلية للرقم ٧ في العدد ١٢٧٣٥٥٦٦ هي:",
          options: [
            { letter: "أ", text: "٧٠٠" },
            { letter: "ب", text: "٧٠٠٠٠٠" },
            { letter: "ج", text: "٧٠٠٠" },
            { letter: "د", text: "٧٠" },
          ],
          correctIndex: 1,
          explanation: { text: "الرقم ٧ يقع في منزلة مئات الألوف (وقبله ٥ أرقام)، لذا قيمته المنزلية هي ٧٠٠٠٠٠." }
        },
        {
          id: "q6",
          type: "MCQ",
          number: "٦",
          question: "الرقم الذي يجعل الجملة صحيحة ٢٣ + ( ٧ + ٤ ) = ( [  ] + ٧ ) + ٤ هو:",
          options: [
            { letter: "أ", text: "٨" },
            { letter: "ب", text: "٢٣" },
            { letter: "ج", text: "٧" },
            { letter: "د", text: "١١" },
          ],
          correctIndex: 1,
          explanation: { text: "هذه تمثل (خاصية التجميع) في الجمع، الأعداد تبقى كما هي فقط يتغير ترتيب الأقواس، لذا العدد الناقص هو ٢٣." }
        },
        {
          id: "q7",
          type: "MCQ",
          number: "٧",
          question: "قاعدة الطرح المستخدمة : ٣٩ - ٣٩ = ٠ هي :",
          options: [
            { letter: "أ", text: "العنصر المحايد" },
            { letter: "ب", text: "طرح الصفر من العدد" },
            { letter: "ج", text: "طرح العدد من نفسه" },
            { letter: "د", text: "الابدال" },
          ],
          correctIndex: 2,
          explanation: { text: "عندما نطرح العدد من نفسه (مثل ٣٩ - ٣٩)، يكون الناتج دائماً صفراً. وتسمى (طرح العدد من نفسه)." }
        },
        {
          id: "q8",
          type: "MCQ",
          number: "٨",
          question: "أفضل تقدير للعملية ٣٥ + ٤٢ هو:",
          options: [
            { letter: "أ", text: "٨٠" },
            { letter: "ب", text: "٧٠" },
            { letter: "ج", text: "٧" },
            { letter: "د", text: "٧٧" },
          ],
          correctIndex: 0,
          explanation: { text: "نقرب ٣٥ إلى ٤٠، ونقرب ٤٢ إلى ٤٠. نجمع التقدير: ٤٠ + ٤٠ = ٨٠." }
        },
        {
          id: "q9",
          type: "MCQ",
          number: "٩",
          question: "تستغرق هند ٥ دقائق لتغليف هدية . كم دقيقة تستغرقها لتغليف ١٠ هدايا ؟",
          options: [
            { letter: "أ", text: "٥٠" },
            { letter: "ب", text: "١٥" },
            { letter: "ج", text: "١٠" },
            { letter: "د", text: "٥" },
          ],
          correctIndex: 0,
          explanation: { text: "نضرب الوقت اللازم لتغليف هدية واحدة في عدد الهدايا: ٥ × ١٠ = ٥٠ دقيقة." }
        },
        {
          id: "q10",
          type: "MCQ",
          number: "١٠",
          question: "للتحقق من عملية الطرح استخدم عملية :",
          options: [
            { letter: "أ", text: "الطرح" },
            { letter: "ب", text: "الجمع" },
            { letter: "ج", text: "الضرب" },
            { letter: "د", text: "القسمة" },
          ],
          correctIndex: 1,
          explanation: { text: "عملية الجمع هي العملية العكسية للطرح، لذا نستخدمها للتحقق من صحة ناتج الطرح." }
        }
      ]
    },
    {
      id: "sec-2",
      sectionTitle: "السؤال الثاني : أجب عن المطلوب فيما يلي :",
      questions: [
        {
          id: "q2a",
          type: "Vertical",
          label: "( أ ) أوجد ناتج العمليات التالية:",
          problems: [
            {
              type: "add",
              columns: [
                { top: "٣", bottom: "٥", ans: "٨" },
                { top: "٦", bottom: "٨", ans: "٤" },
                { top: "٤", bottom: "", ans: "٥", carry: "١" },
              ],
              operator: "+",
            },
            {
              type: "sub",
              columns: [
                { top: "٧", bottom: "٩", ans: "٨", carry: "١٧" },
                { top: "٣", bottom: "٢", ans: "٠", carry: "٢" },
                { top: "٩", bottom: "٧", ans: "٢" },
              ],
              operator: "-",
            },
          ],
          explanation: { text: "للجمع (٤٦٣ + ٨٥): نجمع الآحاد ٣+٥=٨. العشرات ٦+٨=١٤ (نكتب ٤ ونحمل ١). المئات ٤+١=٥. للطرح (٩٣٧ - ٧٢٩): نستلف من الـ ٣ لتصبح ٢، وتصبح ٧ في الآحاد ١٧، ثم نطرح." }
        },
        {
          id: "q2b",
          type: "Comparison",
          label: "( ب ) قارن مستعملاً ( > ، < ، = ) :",
          comparisons: [
            { right: "٣٤٢٧", left: "٣٤٧٢", answer: ">" },
            { right: "٢٠٠ + ٧٠ + ٨", left: "٧٠٠ + ٨٠ + ٢", answer: ">" },
            { right: "١٤٦٧١", left: "٣١٢١١٢", answer: ">" },
            { right: "٥٥٦٨", left: "٥٥٦٨", answer: "=" },
          ],
          explanation: { text: "في (١): ٣٤٢٧ أصغر من ٣٤٧٢. في (٢): ٢٧٨ أصغر من ٧٨٢. في (٣): عدد منازل ١٤٦٧١ (خمس منازل) أقل من ٣١٢١١٢ (ست منازل) لذا هو أصغر. في (٤): متساويان." }
        },
        {
          id: "q2c",
          type: "Ordering",
          label: "( ج ) رتب الأعداد التالية من الأكبر إلى الأصغر :",
          numbers: ["٣٤٥٦", "٤٣٥٦", "٣٤٦٥", "٦٥٤٣"],
          answer: ["٦٥٤٣", "٤٣٥٦", "٣٤٦٥", "٣٤٥٦"],
          explanation: { text: "الأكبر هو ٦٥٤٣ لوجود أكبر رقم في الآلاف (٦)، يليه ٤٣٥٦ (٤ في الآلاف)، ثم بين الأعداد المتبقية ٣٤٦٥ أكبر من ٣٤٥٦." }
        },
        {
          id: "q2d",
          type: "FillBlank",
          label: "( د ) اكتب العدد الآتي بالصيغة اللفظية :",
          questionText: "٥٤٦٢١١٢",
          answer: "خمسة ملايين وأربع مئة واثنان وستون ألفا ومئة واثنا عشر",
          explanation: { text: "نقسم العدد إلى دورات: ٥ في الملايين (خمسة ملايين)، ٤٦٢ في الألوف (أربعمئة واثنان وستون ألفاً)، و١١٢ (ومئة واثنا عشر)." }
        }
      ]
    }
  ]
};

/* =========================================
   3. COMPONENTS
   ========================================= */

// Interactive Hook
function useInteractive() {
  const [open, setOpen] = useState(false);
  return { open, setOpen };
}

function ShowAnswerButton({ open, setOpen }: { open: boolean; setOpen: (o: boolean) => void }) {
  return (
    <button
      onClick={() => setOpen(!open)}
      style={{
        fontSize: 12,
        padding: "4px 10px",
        border: "1px solid #cbd5e1",
        background: "#f8fafc",
        borderRadius: 4,
        cursor: "pointer",
        position: "absolute",
        left: 8,
        top: 8,
        fontFamily: "Calibri, sans-serif"
      }}
    >
      {open ? "إخفاء الإجابة ▲" : "عرض الإجابة ▼"}
    </button>
  );
}

// Math Explanation Component (Beige Box)
function MathExplanation({
  open,
  correctLetter,
  correctText,
  explanationText,
}: {
  open: boolean;
  correctLetter: string;
  correctText: string;
  explanationText: string;
}) {
  if (!open) return null;
  return (
    <div
      style={{
        padding: "12px 16px",
        border: "1px solid #e2e8f0",
        background: "#fffdf5",
        fontSize: 15,
        lineHeight: 1.8,
        color: "#1e293b",
        marginTop: -1,
        borderBottom: "1px solid #000",
        borderLeft: "1px solid #000",
        borderRight: "1px solid #000",
      }}
    >
      <p style={{ margin: 0, fontWeight: "bold" }}>
        الإجابة الصحيحة: {correctLetter} - {correctText}
      </p>
      <p style={{ margin: "6px 0 0 0" }}>
        <strong>الشرح:</strong> {explanationText}
      </p>
    </div>
  );
}

function GeneralExplanation({ open, text }: { open: boolean; text?: string }) {
  if (!open || !text) return null;
  return (
    <div
      style={{
        padding: "12px 16px",
        border: "1px solid #e2e8f0",
        background: "#f0f9ff",
        fontSize: 15,
        lineHeight: 1.8,
        color: "#1e293b",
        marginTop: 16,
        borderBottom: "1px solid #0284c7",
        borderLeft: "1px solid #0284c7",
        borderRight: "1px solid #0284c7",
      }}
    >
      <p style={{ margin: 0, fontWeight: "bold", color: "#0284c7" }}>
        الشرح والتوضيح:
      </p>
      <p style={{ margin: "6px 0 0 0" }}>{text}</p>
    </div>
  );
}


// 1. Math MCQ Component
function MathMCQCell({
  letter,
  text,
  highlight,
  onClick,
}: {
  letter: string;
  text: string;
  highlight: boolean;
  onClick: () => void;
}) {
  return (
    <React.Fragment>
      <td
        onClick={onClick}
        style={{
          border: "1px solid #000",
          padding: "6px",
          textAlign: "center",
          fontWeight: "bold",
          width: "5%",
          cursor: "pointer",
        }}
      >
        {letter}
      </td>
      <td
        onClick={onClick}
        style={{
          border: "1px solid #000",
          padding: "6px",
          textAlign: "center",
          width: "20%",
          cursor: "pointer",
          transition: "border 0.2s",
        }}
      >
        <div style={{
          border: highlight ? "3px solid #dc2626" : "3px solid transparent",
          display: "inline-block",
          padding: "2px 8px"
        }}>
          {text}
        </div>
      </td>
    </React.Fragment>
  );
}

function MathMCQ({ data }: { data: MathMCQData }) {
  const { open, setOpen } = useInteractive();
  const [selected, setSelected] = useState<number | null>(null);

  const correctOpt = data.options[data.correctIndex];

  return (
    <div style={{ position: "relative" }}>
      <ShowAnswerButton open={open} setOpen={setOpen} />
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 0 }}>
        <tbody>
          <tr>
            <td colSpan={8} style={{ border: "1px solid #000", padding: "6px 12px", paddingLeft: "110px", fontWeight: "bold" }}>
              {data.number}- {data.question}
            </td>
          </tr>
          <tr>
            {data.options.map((o, i) => (
              <MathMCQCell
                key={i}
                letter={o.letter}
                text={o.text}
                highlight={(open && i === data.correctIndex) || (selected === i && i === data.correctIndex)}
                onClick={() => setSelected(i)}
              />
            ))}
          </tr>
        </tbody>
      </table>
      <MathExplanation
        open={open}
        correctLetter={correctOpt.letter}
        correctText={correctOpt.text}
        explanationText={data.explanation.text}
      />
    </div>
  );
}

// 2. Analytical Form
function MathFillBlank({ data }: { data: MathFillBlankData }) {
  const { open, setOpen } = useInteractive();
  return (
    <div style={{ border: "1px solid #000", padding: "16px", position: "relative", borderTop: "none" }}>
      <ShowAnswerButton open={open} setOpen={setOpen} />
      <div style={{ fontWeight: "bold", marginBottom: 16, paddingLeft: "110px" }}>{data.label}</div>
      <div style={{ textAlign: "center", fontSize: 15.5, marginBottom: 16 }}>{data.questionText}</div>
      <div style={{ borderBottom: "2px dotted #000", height: 32, position: "relative", width: "80%", margin: "0 auto" }}>
        {open && (
          <div style={{ position: "absolute", bottom: 2, width: "100%", textAlign: "center", color: "#9333ea", fontSize: 20, fontWeight: "bold" }}>
            {data.answer}
          </div>
        )}
      </div>
      <GeneralExplanation open={open} text={data.explanation?.text} />
    </div>
  );
}

// 3. Ordering
function MathOrdering({ data }: { data: MathOrderingData }) {
  const { open, setOpen } = useInteractive();
  return (
    <div style={{ border: "1px solid #000", padding: "16px", position: "relative", borderTop: "none" }}>
      <ShowAnswerButton open={open} setOpen={setOpen} />
      <div style={{ fontWeight: "bold", marginBottom: 16, paddingLeft: "110px" }}>{data.label}</div>
      <div style={{ textAlign: "center", fontSize: 15.5, marginBottom: 24, wordSpacing: 16 }}>
        {data.numbers.join(" ، ")}
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 32, fontSize: 15.5 }}>
        {data.answer.map((ans, i) => (
          <div key={i} style={{ borderBottom: "2px dotted #000", minWidth: 80, textAlign: "center", position: "relative", height: 32 }}>
            {open && <span style={{ color: "#9333ea", fontWeight: "bold", position: "absolute", bottom: 2, width: "100%", left: 0 }}>{ans}</span>}
            {i !== data.answer.length - 1 && <span style={{ position: "absolute", left: -24, bottom: 0, color: "#000" }}>،</span>}
          </div>
        ))}
      </div>
      <GeneralExplanation open={open} text={data.explanation?.text} />
    </div>
  );
}

// 4. Comparison
function MathComparison({ data }: { data: MathComparisonData }) {
  const { open, setOpen } = useInteractive();
  const arabicNumbers = ["١", "٢", "٣", "٤", "٥", "٦", "٧", "٨"];
  return (
    <div style={{ border: "1px solid #000", padding: "16px", position: "relative", borderTop: "none" }}>
      <ShowAnswerButton open={open} setOpen={setOpen} />
      <div style={{ fontWeight: "bold", marginBottom: 16, paddingLeft: "110px" }}>{data.label}</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridAutoFlow: "column", gridTemplateRows: "repeat(2, 1fr)", gap: "32px 16px", padding: "16px 32px", direction: "rtl" }}>
        {data.comparisons.map((c, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, fontSize: 20 }}>
            <span style={{ color: "#0078d7", fontWeight: "bold", marginLeft: 16 }}>({arabicNumbers[i]})</span>
            <span style={{ minWidth: 80, textAlign: "left" }} dir="rtl">{c.right}</span>
            <div style={{ width: 40, height: 40, borderRadius: "50%", border: "1px solid #000", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: "bold" }} dir="ltr">
              {open && <span style={{ color: "#dc2626" }}>{c.answer}</span>}
            </div>
            <span style={{ minWidth: 80, textAlign: "right" }} dir="rtl">{c.left}</span>
          </div>
        ))}
      </div>
      <GeneralExplanation open={open} text={data.explanation?.text} />
    </div>
  );
}

// 5. Properties
function MathProperties({ data }: { data: MathPropertiesData }) {
  const { open, setOpen } = useInteractive();
  return (
    <div style={{ border: "1px solid #000", padding: "16px", position: "relative", borderTop: "none" }}>
      <ShowAnswerButton open={open} setOpen={setOpen} />
      <div style={{ fontWeight: "bold", marginBottom: 16, paddingLeft: "110px" }}>{data.label}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingRight: 32 }}>
        {data.questions.map((q) => (
          <div key={q.number} style={{ display: "flex", alignItems: "center", gap: 32 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, width: 250, fontSize: 15.5 }} dir="ltr">
              <span dir="rtl">{q.number}-</span>
              <span>{q.equationRight}</span>
              <div style={{ width: 24, height: 24, background: "#9ca3af", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {open && <span style={{ color: "#9333ea", fontWeight: "bold", fontSize: 20, position: "absolute", top: -8 }}>{q.equationBox}</span>}
              </div>
              <span>{q.equationLeft}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span>خاصية (</span>
              <div style={{ borderBottom: "2px dotted #000", width: 120, textAlign: "center", position: "relative", height: 24 }}>
                {open && <span style={{ color: "#9333ea", fontWeight: "bold", position: "absolute", bottom: 2, width: "100%", left: 0 }}>{q.propertyAnswer}</span>}
              </div>
              <span>)</span>
            </div>
          </div>
        ))}
      </div>
      <GeneralExplanation open={open} text={data.explanation?.text} />
    </div>
  );
}

// 6. Vertical Arithmetic
function MathVerticalProblem({ problem, open }: { problem: MathVerticalData["problems"][0], open: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", fontSize: 24, fontFamily: "Calibri, sans-serif", position: "relative" }} dir="ltr">
      <div style={{ display: "flex", alignItems: "flex-end", gap: 12 }}>
        {/* Operator on the left */}
        <div style={{ width: 24, textAlign: "center", fontWeight: "bold", paddingBottom: 2 }}>
          {problem.operator}
        </div>
        {/* Digits Container */}
        <div style={{ display: "flex", flexDirection: "row-reverse" }}>
          {problem.columns.map((col, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 32 }}>
              {/* Carry Space (Perfectly centered above digit) */}
              <div style={{ height: 24, fontSize: 15.5, color: "#c026d3", fontWeight: "bold", marginBottom: 2 }}>
                {open && col.carry}
              </div>
              {/* Top Row Digit */}
              <div>{col.top}</div>
              {/* Bottom Row Digit */}
              <div>{col.bottom}</div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Divider */}
      <div style={{ borderTop: "2px solid #000", width: "100%", height: 0, margin: "4px 0" }}></div>
      
      {/* Answer Container */}
      <div style={{ display: "flex", flexDirection: "row-reverse" }}>
        {problem.columns.map((col, i) => (
          <div key={i} style={{ width: 32, textAlign: "center", color: "#c026d3", fontWeight: "bold" }}>
            {open ? col.ans : ""}
          </div>
        ))}
      </div>
    </div>
  );
}

function MathVertical({ data }: { data: MathVerticalData }) {
  const { open, setOpen } = useInteractive();
  return (
    <div style={{ border: "1px solid #000", padding: "16px", position: "relative", borderTop: "none" }}>
      <ShowAnswerButton open={open} setOpen={setOpen} />
      <div style={{ fontWeight: "bold", marginBottom: 16, paddingLeft: "110px" }}>{data.label}</div>
      <div style={{ display: "flex", justifyContent: "space-around" }}>
        {data.problems.map((p, i) => (
          <MathVerticalProblem key={i} problem={p} open={open} />
        ))}
      </div>
      <GeneralExplanation open={open} text={data.explanation?.text} />
    </div>
  );
}

// 7. Word Problem
function MathWordProblem({ data }: { data: MathWordProblemData }) {
  const { open, setOpen } = useInteractive();
  return (
    <div style={{ border: "1px solid #000", padding: "16px", position: "relative", borderTop: "none" }}>
      <ShowAnswerButton open={open} setOpen={setOpen} />
      <div style={{ fontWeight: "bold", marginBottom: 8, paddingLeft: "110px" }}>{data.label}</div>
      <div style={{ marginBottom: 24, fontSize: 15.5 }}>{data.text}</div>
      <div style={{ position: "relative", padding: "0 16px", minHeight: 80 }}>
        {/* Background dotted lines */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, pointerEvents: "none" }}>
          <div style={{ borderBottom: "2px dotted #000", height: 38, width: "100%" }}></div>
          <div style={{ borderBottom: "2px dotted #000", height: 44, width: "100%" }}></div>
        </div>
        
        {/* Foreground text */}
        <div style={{ position: "relative", zIndex: 1, paddingTop: 4, visibility: open ? "visible" : "hidden" }}>
          <div style={{ fontSize: 15.5, fontWeight: "bold" }}>{data.answer}</div>
        </div>
      </div>
      <GeneralExplanation open={open} text={data.explanation?.text} />
    </div>
  );
}


/* =========================================
   4. DYNAMIC PAGE RENDERER
   ========================================= */

function MathExamPage() {
  const thStyle: React.CSSProperties = {
    border: "1px solid #000",
    padding: "8px 12px",
    background: "#f1f5f9",
    fontWeight: "bold",
  };

  return (
    <div style={{ background: "#e2e8f0", minHeight: "100vh", padding: "24px 12px" }} dir="rtl">
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          background: "#fff",
          padding: "40px",
          border: "1px solid #000",
          fontFamily: "Calibri, sans-serif",
          color: "#000",
          fontSize: 15.5,
          lineHeight: 1.6,
        }}
      >
        <ExamHeader pageId="math-g4-midterm" subject="الرياضيات" grade="الرابع الابتدائي" time="ساعة ونصف" defaultTitle="اختبار منتصف الفصل الأول رياضيات النموذج 1 العام الدراسي 1448 هـ" coloredTitlePart="النموذج 1" />
        {mathQuizData.sections.map((section) => (
          <div key={section.id} style={{ marginBottom: 24 }}>
            {/* Section Header */}
            <div style={{ ...thStyle }}>{section.sectionTitle}</div>
            
            {/* Render Questions based on type */}
            <div style={{ display: "flex", flexDirection: "column" }}>
              {section.questions.map((q) => {
                switch (q.type) {
                  case "MCQ":
                    return <MathMCQ key={q.id} data={q} />;
                  case "FillBlank":
                    return <MathFillBlank key={q.id} data={q} />;
                  case "Ordering":
                    return <MathOrdering key={q.id} data={q} />;
                  case "Comparison":
                    return <MathComparison key={q.id} data={q} />;
                  case "Properties":
                    return <MathProperties key={q.id} data={q} />;
                  case "Vertical":
                    return <MathVertical key={q.id} data={q} />;
                  case "WordProblem":
                    return <MathWordProblem key={q.id} data={q} />;
                  default:
                    return null;
                }
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
