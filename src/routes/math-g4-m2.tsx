import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/math-g4-m2")({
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
  title: "نموذج 2 - الصف الرابع الابتدائي - الرياضيات",
  sections: [
    {
      id: "sec-1",
      sectionTitle: "السؤال الأول : اختر الإجابة الصحيحة فيما يلي :",
      questions: [
        {
          id: "q1",
          type: "MCQ",
          number: "١",
          question: "القيمة المنزلية للرقم ٢  في العدد ٨٢٠١٨٤٩ هي :",
          options: [
            { letter: "أ", text: "٢٠٠" },
            { letter: "ب", text: "٢٠٠٠" },
            { letter: "ج", text: "٢٠٠٠٠" },
            { letter: "د", text: "٢٠٠٠٠٠" },
          ],
          correctIndex: 3,
          explanation: { text: "الرقم ٢ يقع في منزلة مئات الألوف، لذا قيمته المنزلية هي ٢٠٠٠٠٠." }
        },
        {
          id: "q2",
          type: "MCQ",
          number: "٢",
          question: "تكتب \" سبعة ملايين وثلاث مئة وواحد وثمانون ألفا \" بالصيغة القياسية :",
          options: [
            { letter: "أ", text: "٧٨٣١٠٠٠" },
            { letter: "ب", text: "٨١٣٧٠٠٠" },
            { letter: "ج", text: "٧٣١٨٠٠٠" },
            { letter: "د", text: "٧٣٨١٠٠٠" },
          ],
          correctIndex: 3,
          explanation: { text: "سبعة ملايين تعني ٧ في الملايين، وثلاث مئة وواحد وثمانون ألفاً تعني ٣٨١ في الألوف. فيكون العدد ٧٣٨١٠٠٠." }
        },
        {
          id: "q3",
          type: "MCQ",
          number: "٣",
          question: "زارت فاطمة حديقة الحيوانات مع أبيها وأمها، فإذا كان ثمن تذكرة الدخول ٤ ريالات للكبار، وريالين للصغار، فكم ريال دفع والد فاطمة ثمناً لتذاكر الدخول ؟",
          options: [
            { letter: "أ", text: "٤" },
            { letter: "ب", text: "٦" },
            { letter: "ج", text: "٨" },
            { letter: "د", text: "١٠" },
          ],
          correctIndex: 3,
          explanation: { text: "الأب والأم (كبار) = ٤ + ٤ = ٨ ريالات. فاطمة (صغار) = ٢ ريال. المجموع = ٨ + ٢ = ١٠ ريالات." }
        }
      ]
    },
    {
      id: "sec-2",
      sectionTitle: "السؤال الثاني : أجب عن المطلوب فيما يلي :",
      questions: [
        {
          id: "q2a",
          type: "FillBlank",
          label: "أ ) اكتب العدد التالي بالصيغة التحليلية :",
          questionText: "٩٠١٢٦٥",
          answer: "٥ + ٦٠ + ٢٠٠ + ١٠٠٠ + ٠ + ٩٠٠٠٠٠",
          explanation: { text: "الصيغة التحليلية تعني كتابة العدد كمجموع لقيم أرقامه. ٥ في الآحاد = ٥، ٦ في العشرات = ٦٠، وهكذا حتى نصل لمئات الألوف." }
        },
        {
          id: "q2b",
          type: "Ordering",
          label: "ب ) رتب الأعداد التالية من الأصغر إلى الأكبر :",
          numbers: ["٦٥٤٣", "٣٤٦٥", "٤٣٥٦", "٣٤٥٦"],
          answer: ["٣٤٥٦", "٣٤٦٥", "٤٣٥٦", "٦٥٤٣"],
          explanation: { text: "نبدأ بمقارنة منزلة الآلاف. الأصغر هما ٣٤٥٦ و ٣٤٦٥. بمقارنة منزلة العشرات نجد أن ٣٤٥٦ أصغر. يليه ٤٣٥٦ ثم الأكبر ٦٥٤٣." }
        },
        {
          id: "q2c",
          type: "Comparison",
          label: "ج ) قارن بين العددين مستعملا ( > ، < ، = ) :",
          comparisons: [
            { right: "٩١٠٥", left: "٩٠١٥", answer: ">" },
            { right: "٧٠٠٨٩", left: "٧٠٨٠٩", answer: "<" },
            { right: "٢٠٣٠٠١٨٩", left: "٢٠٣٠٠١٨٩", answer: "=" },
          ],
          explanation: { text: "عند المقارنة، نبدأ بأكبر منزلة (من اليسار). ٩١٠٥ أكبر من ٩٠١٥ لأن المئات (١) أكبر من المئات (٠). وفي العددين ٧٠٠٨٩ و ٧٠٨٠٩، منزلة المئات (٨) أكبر من (٠)." }
        },
        {
          id: "q2d",
          type: "Properties",
          label: "د ) اكتب العدد المناسب في الفراغ وحدد الخاصية :",
          questions: [
            {
              number: "١",
              equationRight: "٥ = ٥ +",
              equationBox: "٠",
              equationLeft: "",
              propertyAnswer: "العنصر المحايد",
            },
            {
              number: "٢",
              equationRight: "١٨ + ٤٥ =",
              equationBox: "١٨",
              equationLeft: "+ ٤٥",
              propertyAnswer: "الإبدال",
            },
            {
              number: "٣",
              equationRight: "( ٤ + ٢ ) + ٩ = ٢ + (",
              equationBox: "٤",
              equationLeft: "+ ٩ )",
              propertyAnswer: "التجميع",
            },
          ],
          explanation: { text: "الخاصية التي تضيف الصفر للعدد ولا تغير قيمته هي (العنصر المحايد). تغيير ترتيب الأعداد يسمى (الإبدال). وتغيير مكان الأقواس مع الحفاظ على الترتيب يسمى (التجميع)." }
        },
        {
          id: "q2e1",
          type: "FillBlank",
          label: "هـ ) قرب إلى أقرب عشرة :",
          questionText: "٧٦٢١",
          answer: "٧٦٢٠",
          explanation: { text: "ننظر إلى الآحاد (١)، بما أنه أصغر من ٥، يبقى العدد في العشرات كما هو (٢) ونضع صفراً في الآحاد لتصبح ٧٦٢٠." }
        },
        {
          id: "q2e2",
          type: "FillBlank",
          label: "و ) قرب إلى أقرب مئة :",
          questionText: "٨٩١",
          answer: "٩٠٠",
          explanation: { text: "ننظر إلى العشرات (٩)، أكبر من ٥، لذلك نضيف ١ للمئات لتصبح ٩، ونضع أصفاراً في الآحاد والعشرات لتصبح ٩٠٠." }
        },
        {
          id: "q2e3",
          type: "FillBlank",
          label: "ز ) قرب إلى أقرب ألف :",
          questionText: "٨١٢",
          answer: "١٠٠٠",
          explanation: { text: "ننظر إلى المئات (٨)، أكبر من ٥، فنضيف ١ إلى الآلاف (التي كانت ٠) لتصبح ١٠٠٠." }
        },
        {
          id: "q2h",
          type: "FillBlank",
          label: "ح ) قدر الناتج بالتقريب إلى أقرب مئة :",
          questionText: "٥٦١ + ٢٣١",
          answer: "٦٠٠ + ٢٠٠ = ٨٠٠",
          explanation: { text: "العدد ٥٦١ يقرب إلى ٦٠٠، والعدد ٢٣١ يقرب إلى ٢٠٠. وعند جمعهما (٦٠٠ + ٢٠٠) يعطينا ٨٠٠." }
        },
        {
          id: "q2i",
          type: "Vertical",
          label: "ط ) أوجد الناتج :",
          problems: [
            {
              type: "sub",
              columns: [
                { top: "٧", bottom: "٤", ans: "٣" },
                { top: "٢", bottom: "٤", ans: "٨", carry: "١٢" },
                { top: "٦", bottom: "٣", ans: "٢", carry: "٥" },
                { top: "٨", bottom: "", ans: "٨" },
              ],
              operator: "-",
            },
            {
              type: "add",
              columns: [
                { top: "٧", bottom: "٢", ans: "٩" },
                { top: "٦", bottom: "٧", ans: "٣" },
                { top: "١", bottom: "", ans: "٢", carry: "١" },
              ],
              operator: "+",
            },
          ],
          explanation: { text: "في عملية الطرح، إذا كان العدد العلوي أصغر، نستلف من المنزلة المجاورة. وفي الجمع، إذا كان الناتج ١٠ أو أكثر، نرفع العشرات كـ (حمل) للمنزلة المجاورة." }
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
        <ExamHeader pageId="math-g4-m2" subject="الرياضيات" grade="الرابع الابتدائي" time="ساعة ونصف" defaultTitle="اختبار الفترة الأولى رياضيات النموذج 2 العام الدراسي 1448 هـ" coloredTitlePart="النموذج 2" />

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
