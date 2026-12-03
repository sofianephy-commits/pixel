import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/math-g7-diagnostic")({
  component: ExamPage,
});

/* =========================================
   1. TYPES
   ========================================= */

type MCQData = {
  id: string;
  type: "MCQ";
  questionText?: string | React.ReactNode;
  options: { letter: string; text: React.ReactNode }[];
  correctLetter: string;
  correctText: React.ReactNode;
  explanation: React.ReactNode;
};

type WordProblemData = {
  id: string;
  type: "WordProblem";
  questionText: string | React.ReactNode;
  answer: React.ReactNode;
};

type ExamQuestion = MCQData | WordProblemData;

type ExamSection = {
  title: string;
  text?: React.ReactNode;
  questions: ExamQuestion[];
};

type ExamData = {
  sections: ExamSection[];
};

/* =========================================
   2. EXAM DATA
   ========================================= */

const examData: ExamData = {
  sections: [
    {
      title: "(أ) اختر الإجابة الصحيحة مما بين القوسين :",
      questions: [
        {
          id: "q1",
          type: "MCQ",
          questionText: "١- أي عددين مما يلي القاسم المشترك الأكبر لهما ٣ :",
          options: [
            { letter: "أ", text: "١ ، ٢" },
            { letter: "ب", text: "٢ ، ٣" },
            { letter: "جـ", text: "٦ ، ١٥" },
            { letter: "د", text: "٦ ، ٨" }
          ],
          correctLetter: "جـ",
          correctText: "٦ ، ١٥",
          explanation: "قواسم العدد ٦ هي (١، ٢، ٣، ٦)، وقواسم ١٥ هي (١، ٣، ٥، ١٥). القاسم المشترك الأكبر هو ٣."
        },
        {
          id: "q2",
          type: "MCQ",
          questionText: <>٢- أبسط صورة للكسر <Fraction num="٨" den="١٢" /> :</>,
          options: [
            { letter: "أ", text: <Fraction num="٢" den="٣" /> },
            { letter: "ب", text: <Fraction num="٤" den="٦" /> },
            { letter: "جـ", text: <Fraction num="٣" den="٤" /> },
            { letter: "د", text: "٤" }
          ],
          correctLetter: "أ",
          correctText: <Fraction num="٢" den="٣" />,
          explanation: <>بقسمة البسط والمقام على القاسم المشترك الأكبر (٤)، ينتج <Fraction num="٢" den="٣" />.</>
        },
        {
          id: "q3",
          type: "MCQ",
          questionText: "٣- عند كتابة الكسر العشري ٠,٣ على صورة كسر اعتيادي يكون الكسر :",
          options: [
            { letter: "أ", text: <Fraction num="٤" den="١٠" /> },
            { letter: "ب", text: <Fraction num="٣" den="١٠" /> },
            { letter: "جـ", text: <Fraction num="٣" den="١٠٠" /> },
            { letter: "د", text: <Fraction num="١" den="٣" /> }
          ],
          correctLetter: "ب",
          correctText: <Fraction num="٣" den="١٠" />,
          explanation: <>العدد ٠,٣ يقرأ ثلاثة من عشرة، ولذلك يكتب بصورة كسر اعتيادي <Fraction num="٣" den="١٠" />.</>
        },
        {
          id: "q4",
          type: "MCQ",
          questionText: <>٤- ناتج : <Fraction num="٣" den="٥" /> + <Fraction num="١" den="٥" /> =</>,
          options: [
            { letter: "أ", text: <Fraction num="٤" den="٥" /> },
            { letter: "ب", text: <Fraction num="٣" den="٥" /> },
            { letter: "جـ", text: <Fraction num="٢" den="٥" /> },
            { letter: "د", text: <Fraction num="١" den="٥" /> }
          ],
          correctLetter: "أ",
          correctText: <Fraction num="٤" den="٥" />,
          explanation: "بما أن المقامات موحدة، نجمع البسوط مباشرة: ٣ + ١ = ٤، والمقام يبقى ٥."
        },
        {
          id: "q5",
          type: "MCQ",
          questionText: <>٥- ناتج : <span style={{ display: "inline-flex", alignItems: "center", margin: "0 4px" }}><span>٥</span><Fraction num="٣" den="٤" /></span> - <span style={{ display: "inline-flex", alignItems: "center", margin: "0 4px" }}><span>٢</span><Fraction num="١" den="٤" /></span> =</>,
          options: [
            { letter: "أ", text: <span style={{ display: "inline-flex", alignItems: "center" }}><span>٣</span><Fraction num="٢" den="٤" /></span> },
            { letter: "ب", text: <span style={{ display: "inline-flex", alignItems: "center" }}><span>٣</span><Fraction num="١" den="٤" /></span> },
            { letter: "جـ", text: <span style={{ display: "inline-flex", alignItems: "center" }}><span>٥</span><Fraction num="٢" den="٤" /></span> },
            { letter: "د", text: <span style={{ display: "inline-flex", alignItems: "center" }}><span>٥</span><Fraction num="١" den="٤" /></span> }
          ],
          correctLetter: "أ",
          correctText: <span style={{ display: "inline-flex", alignItems: "center" }}><span>٣</span><Fraction num="٢" den="٤" /></span>,
          explanation: <>نطرح الأعداد الصحيحة: ٥ - ٢ = ٣، ونطرح الكسور: <Fraction num="٣" den="٤" /> - <Fraction num="١" den="٤" /> = <Fraction num="٢" den="٤" />. الناتج <span style={{ display: "inline-flex", alignItems: "center", margin: "0 4px" }}><span>٣</span><Fraction num="٢" den="٤" /></span> (والتي تبسط إلى <span style={{ display: "inline-flex", alignItems: "center", margin: "0 4px" }}><span>٣</span><Fraction num="١" den="٢" /></span>).</>
        },
        {
          id: "q6",
          type: "MCQ",
          questionText: <>٦- ناتج ضرب الكسرين : <Fraction num="١" den="٣" /> × <Fraction num="٤" den="٥" /> =</>,
          options: [
            { letter: "أ", text: <Fraction num="٥" den="٨" /> },
            { letter: "ب", text: <Fraction num="٣" den="٢" /> },
            { letter: "جـ", text: <Fraction num="٤" den="١٥" /> },
            { letter: "د", text: <Fraction num="٥" den="١٥" /> }
          ],
          correctLetter: "جـ",
          correctText: <Fraction num="٤" den="١٥" />,
          explanation: "نضرب البسط في البسط (١ × ٤ = ٤) والمقام في المقام (٣ × ٥ = ١٥)."
        },
        {
          id: "q7",
          type: "MCQ",
          questionText: <>٧- الكسر <Fraction num="٣" den="٤" /> يكتب على صورة نسبة مئوية كالتالي :</>,
          options: [
            { letter: "أ", text: "٢٥٪" },
            { letter: "ب", text: "٥٠٪" },
            { letter: "جـ", text: "٧٥٪" },
            { letter: "د", text: "٩٠٪" }
          ],
          correctLetter: "جـ",
          correctText: "٧٥٪",
          explanation: "لتحويل الكسر إلى نسبة مئوية نضرب المقام والبسط في ٢٥ ليصبح المقام ١٠٠. ٣×٢٥ = ٧٥."
        },
        {
          id: "q8",
          type: "MCQ",
          questionText: "٨- ناتج : ٥,٢ × ٤,١ =",
          options: [
            { letter: "أ", text: "٢٠,٢" },
            { letter: "ب", text: "٢١,٣٢" },
            { letter: "جـ", text: "٢١٣٢" },
            { letter: "د", text: "٢,٠٢" }
          ],
          correctLetter: "ب",
          correctText: "٢١,٣٢",
          explanation: "نضرب ٥٢ × ٤١ = ٢١٣٢، ثم نضع الفاصلة بعد منزلتين عشريتين ليكون الناتج ٢١,٣٢."
        },
        {
          id: "q9",
          type: "MCQ",
          questionText: <>٩- ناتج : <Fraction num="٣" den="٥" /> ÷ <Fraction num="٣" den="٥" /> =</>,
          options: [
            { letter: "أ", text: "١" },
            { letter: "ب", text: "٥" },
            { letter: "جـ", text: "صفر" },
            { letter: "د", text: "١٥" }
          ],
          correctLetter: "أ",
          correctText: "١",
          explanation: "قسمة أي عدد أو كسر على نفسه (ما عدا الصفر) تساوي ١."
        },
        {
          id: "q10",
          type: "MCQ",
          questionText: <>١٠- قارن بين الكسرين بوضع العلامة المناسبة: <Fraction num="١" den="٤" /> ....... <Fraction num="٢" den="٨" /></>,
          options: [
            { letter: "أ", text: "> (أكبر من)" },
            { letter: "ب", text: "< (أصغر من)" },
            { letter: "جـ", text: "= (يساوي)" },
            { letter: "د", text: "لا يمكن المقارنة" }
          ],
          correctLetter: "جـ",
          correctText: "= (يساوي)",
          explanation: <>الكسر <Fraction num="٢" den="٨" /> عند تبسيطه بقسمة البسط والمقام على ٢ يصبح <Fraction num="١" den="٤" />، إذن الكسران متساويان.</>
        }
      ]
    },
    {
      title: "(ب) ضع علامة (✔) أو (✘) :",
      questions: [
        {
          id: "q_tf_1",
          type: "MCQ",
          questionText: <>١- الكسر <Fraction num="١" den="١٢" /> مقربا إلى أقرب نصف = صفر</>,
          options: [
            { letter: "أ", text: <span style={{ color: "#16a34a", fontWeight: "bold" }}>✔ صح</span> },
            { letter: "ب", text: <span style={{ color: "#dc2626", fontWeight: "bold" }}>✘ خطأ</span> }
          ],
          correctLetter: "أ",
          correctText: <span style={{ color: "#16a34a", fontWeight: "bold" }}>✔ صح</span>,
          explanation: <>الكسر <Fraction num="١" den="١٢" /> قريب جداً من الصفر، لذلك يقرب إلى صفر.</>
        },
        {
          id: "q_tf_2",
          type: "MCQ",
          questionText: <>٢- ناتج جمع: <Fraction num="٥" den="٣" /> + <Fraction num="٢" den="٣" /> = <Fraction num="٨" den="٣" /></>,
          options: [
            { letter: "أ", text: <span style={{ color: "#16a34a", fontWeight: "bold" }}>✔ صح</span> },
            { letter: "ب", text: <span style={{ color: "#dc2626", fontWeight: "bold" }}>✘ خطأ</span> }
          ],
          correctLetter: "ب",
          correctText: <span style={{ color: "#dc2626", fontWeight: "bold" }}>✘ خطأ</span>,
          explanation: <>الناتج الصحيح هو <Fraction num="٧" den="٣" />، لأننا نجمع البسوط (٥ + ٢ = ٧) ونبقي المقام كما هو (٣).</>
        },
        {
          id: "q_tf_3",
          type: "MCQ",
          questionText: <>٣- ناتج ضرب: <Fraction num="٩" den="١٠" /> × <Fraction num="١" den="٣" /> = <Fraction num="١٢" den="١٠" /></>,
          options: [
            { letter: "أ", text: <span style={{ color: "#16a34a", fontWeight: "bold" }}>✔ صح</span> },
            { letter: "ب", text: <span style={{ color: "#dc2626", fontWeight: "bold" }}>✘ خطأ</span> }
          ],
          correctLetter: "ب",
          correctText: <span style={{ color: "#dc2626", fontWeight: "bold" }}>✘ خطأ</span>,
          explanation: <>الناتج الصحيح لعملية الضرب هو <Fraction num="٩" den="٣٠" />، وبعد التبسيط يصبح <Fraction num="٣" den="١٠" /> وليس <Fraction num="١٢" den="١٠" />.</>
        },
        {
          id: "q_tf_4",
          type: "MCQ",
          questionText: <>٤- مقلوب الكسر <Fraction num="٨" den="٩" /> هو <Fraction num="٨" den="٩" /></>,
          options: [
            { letter: "أ", text: <span style={{ color: "#16a34a", fontWeight: "bold" }}>✔ صح</span> },
            { letter: "ب", text: <span style={{ color: "#dc2626", fontWeight: "bold" }}>✘ خطأ</span> }
          ],
          correctLetter: "ب",
          correctText: <span style={{ color: "#dc2626", fontWeight: "bold" }}>✘ خطأ</span>,
          explanation: <>مقلوب الكسر <Fraction num="٨" den="٩" /> هو <Fraction num="٩" den="٨" /> (تبديل البسط والمقام).</>
        }
      ]
    },
    {
      title: "(ج) أوجد ناتج كل مما يأتي :",
      questions: [
        {
          id: "q_wp_1",
          type: "WordProblem",
          questionText: "١) ٤ × ٣,٥٦ =",
          answer: (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 24px)", textAlign: "center", fontSize: 24, fontFamily: "Calibri", direction: "ltr", width: "max-content" }}>
              <div style={{ color: "#c026d3", fontSize: 16 }}></div>
              <div style={{ color: "#c026d3", fontSize: 16 }}>٢</div>
              <div style={{ color: "#c026d3", fontSize: 16 }}></div>
              <div style={{ color: "#c026d3", fontSize: 16 }}>٢</div>
              <div style={{ color: "#c026d3", fontSize: 16 }}></div>

              <div></div>
              <div>٣</div>
              <div>,</div>
              <div>٥</div>
              <div>٦</div>

              <div>×</div>
              <div></div>
              <div></div>
              <div></div>
              <div>٤</div>

              <div style={{ gridColumn: "1 / -1", borderBottom: "2px solid #000", margin: "4px 0" }}></div>

              <div style={{ color: "#c026d3", fontWeight: "bold" }}>١</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٤</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>,</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٢</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٤</div>
            </div>
          )
        },
        {
          id: "q_wp_2",
          type: "WordProblem",
          questionText: "٢) ١٢,٩٧٦ + ٣٥,٤٩٥ =",
          answer: (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 24px)", textAlign: "center", fontSize: 24, fontFamily: "Calibri", direction: "ltr", width: "max-content" }}>
              <div></div>
              <div></div>
              <div style={{ color: "#c026d3", fontSize: 16 }}>١</div>
              <div></div>
              <div style={{ color: "#c026d3", fontSize: 16 }}>١</div>
              <div style={{ color: "#c026d3", fontSize: 16 }}>١</div>
              <div></div>

              <div></div>
              <div>١</div>
              <div>٢</div>
              <div>,</div>
              <div>٩</div>
              <div>٧</div>
              <div>٦</div>

              <div>+</div>
              <div>٣</div>
              <div>٥</div>
              <div>,</div>
              <div>٤</div>
              <div>٩</div>
              <div>٥</div>

              <div style={{ gridColumn: "1 / -1", borderBottom: "2px solid #000", margin: "4px 0" }}></div>

              <div style={{ color: "#c026d3", fontWeight: "bold" }}></div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٤</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٨</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>,</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٤</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٧</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>١</div>
            </div>
          )
        },
        {
          id: "q_wp_3",
          type: "WordProblem",
          questionText: "٣) ٨٩,٤ ÷ ٣ =",
          answer: (
            <div style={{ display: "grid", gridTemplateColumns: "30px 2px 20px 24px 24px 12px 24px", textAlign: "center", fontSize: 24, fontFamily: "Calibri", direction: "ltr", width: "max-content", margin: "0 24px" }}>
              {/* Answer */}
              <div></div><div></div><div></div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٢</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٩</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>,</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٨</div>

              {/* Bracket Top */}
              <div style={{ gridColumn: "3 / -1", borderTop: "2px solid #000" }}></div>

              {/* Dividend & Divisor */}
              <div style={{ paddingRight: 8 }}>٣</div>
              <div style={{ backgroundColor: "#000", width: 2, height: "100%" }}></div>
              <div></div>
              <div>٨</div>
              <div>٩</div>
              <div>,</div>
              <div>٤</div>

              {/* Step 1 */}
              <div></div><div></div>
              <div>-</div>
              <div style={{ borderBottom: "2px solid #000" }}>٦</div>
              <div></div><div></div><div></div>

              {/* Step 2 */}
              <div></div><div></div><div></div>
              <div>٢</div>
              <div>٩</div>
              <div></div><div></div>

              {/* Step 3 */}
              <div></div><div></div>
              <div>-</div>
              <div>٢</div>
              <div style={{ borderBottom: "2px solid #000" }}>٧</div>
              <div></div><div></div>

              {/* Step 4 */}
              <div></div><div></div><div></div>
              <div></div>
              <div>٢</div>
              <div></div>
              <div>٤</div>

              {/* Step 5 */}
              <div></div><div></div>
              <div></div>
              <div>-</div>
              <div>٢</div>
              <div></div>
              <div style={{ borderBottom: "2px solid #000" }}>٤</div>

              {/* Remainder */}
              <div></div><div></div><div></div>
              <div></div>
              <div>٠</div>
              <div></div>
              <div>٠</div>
            </div>
          )
        },
        {
          id: "q_wp_4",
          type: "WordProblem",
          questionText: "٤) ٣٤٧,٥٠ - ١٣٢,١٩ =",
          answer: (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 24px)", textAlign: "center", fontSize: 24, fontFamily: "Calibri", direction: "ltr", width: "max-content" }}>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div style={{ color: "#c026d3", fontSize: 16 }}>٤</div>
              <div style={{ color: "#c026d3", fontSize: 16 }}>١٠</div>

              <div></div>
              <div>٣</div>
              <div>٤</div>
              <div>٧</div>
              <div>,</div>
              <div style={{ textDecoration: "line-through", color: "#64748b" }}>٥</div>
              <div style={{ textDecoration: "line-through", color: "#64748b" }}>٠</div>

              <div>-</div>
              <div>١</div>
              <div>٣</div>
              <div>٢</div>
              <div>,</div>
              <div>١</div>
              <div>٩</div>

              <div style={{ gridColumn: "1 / -1", borderBottom: "2px solid #000", margin: "4px 0" }}></div>

              <div style={{ color: "#c026d3", fontWeight: "bold" }}></div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٢</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>١</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٥</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>,</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٣</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>١</div>
            </div>
          )
        }
      ]
    }
  ]
};

/* =========================================
   3. COMPONENTS
   ========================================= */

// Interactive Hook
function Fraction({ num, den }: { num: React.ReactNode, den: React.ReactNode }) {
  return (
    <span style={{ display: "inline-flex", flexDirection: "column", verticalAlign: "middle", alignItems: "center", margin: "0 4px", fontSize: "0.85em", lineHeight: 1.2 }}>
      <span style={{ borderBottom: "1px solid #000", padding: "0 2px" }}>{num}</span>
      <span style={{ padding: "0 2px" }}>{den}</span>
    </span>
  );
}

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

// Explanation Component
function ExamExplanation({
  open,
  correctLetter,
  correctText,
  explanationText,
}: {
  open: boolean;
  correctLetter: string;
  correctText: React.ReactNode;
  explanationText: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      style={{
        padding: "12px 16px",
        border: "1px solid #e2e8f0",
        background: "#fffdf5",
        fontSize: 15.5,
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

// MCQ Component
function ExamMCQCell({
  letter,
  text,
  isCorrect,
  open,
  totalOptions,
}: {
  letter: string;
  text: string;
  isCorrect: boolean;
  open: boolean;
  totalOptions: number;
}) {
  const isHighlighted = open && isCorrect;
  return (
    <td style={{ border: "1px solid #000", padding: "8px 16px", width: `${100 / totalOptions}%`, verticalAlign: "middle" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ fontWeight: "bold" }}>{letter}</span>
        <div
          style={{
            flex: 1,
            textAlign: "center",
            padding: "4px 8px",
            border: isHighlighted ? "2px solid #dc2626" : "2px solid transparent",
            color: isHighlighted ? "#dc2626" : "inherit",
            fontWeight: isHighlighted ? "bold" : "normal",
          }}
        >
          {text}
        </div>
      </div>
    </td>
  );
}

function ExamMCQ({ data }: { data: MCQData }) {
  const { open, setOpen } = useInteractive();
  
  return (
    <div style={{ marginBottom: 24, position: "relative" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #000", textAlign: "right" }} dir="rtl">
        <tbody>
          <tr>
            <td
              colSpan={data.options.length}
              style={{ border: "1px solid #000", padding: "16px", background: "#f8fafc", position: "relative" }}
            >
              <div style={{ paddingLeft: "100px", fontWeight: "bold" }}>{data.questionText}</div>
              <ShowAnswerButton open={open} setOpen={setOpen} />
            </td>
          </tr>
          <tr>
            {data.options.map((opt, i) => (
              <ExamMCQCell
                key={i}
                letter={opt.letter}
                text={opt.text as React.ReactNode}
                isCorrect={opt.letter === data.correctLetter}
                open={open}
                totalOptions={data.options.length}
              />
            ))}
          </tr>
        </tbody>
      </table>
      <ExamExplanation
        open={open}
        correctLetter={data.correctLetter}
        correctText={data.correctText}
        explanationText={data.explanation}
      />
    </div>
  );
}

// Word Problem Component
function ExamWordProblem({ data }: { data: WordProblemData }) {
  const { open, setOpen } = useInteractive();
  return (
    <div style={{ border: "1px solid #000", padding: "16px", position: "relative", marginBottom: 24, background: "#fff" }}>
      <ShowAnswerButton open={open} setOpen={setOpen} />
      <div style={{ fontWeight: "bold", marginBottom: 16, paddingLeft: "110px", fontSize: 18 }} dir="ltr" className="text-right flex justify-end">
        {data.questionText}
      </div>
      <div style={{ minHeight: 40, display: "flex", alignItems: "center", borderTop: "1px dashed #ccc", paddingTop: 16, justifyContent: "flex-end" }} dir="ltr">
        {open ? data.answer : <span style={{ color: "#94a3b8" }}>.....................................</span>}
      </div>
    </div>
  );
}

/* =========================================
   4. MAIN EXAM PAGE COMPONENT
   ========================================= */

function ExamPage() {
  return (
    <div style={{ background: "#e2e8f0", minHeight: "100vh", padding: "20px 0", fontFamily: "Calibri, sans-serif", fontSize: 15.5 }} dir="rtl">
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          background: "#fff",
          padding: "40px",
          border: "2px solid #000",
          color: "#000",
        }}
      >
        <ExamHeader pageId="math-g7-diagnostic" subject="الرياضيات" grade="الأول المتوسط" time="ساعة" defaultTitle="اختبار تشخيصي" coloredTitlePart="رياضيات" />

        {examData.sections.map((section, sIdx) => (
          <div key={sIdx} style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: 18, fontWeight: "bold", background: "#f1f5f9", padding: "8px 16px", border: "1px solid #000", marginBottom: 16 }}>
              {section.title}
            </h2>
            
            {section.text && (
              <div style={{ padding: "0 16px 16px 16px" }}>
                {section.text}
              </div>
            )}

            {section.questions.map((q, qIdx) => {
              if (q.type === "MCQ") return <ExamMCQ key={qIdx} data={q as MCQData} />;
              if (q.type === "WordProblem") return <ExamWordProblem key={qIdx} data={q as WordProblemData} />;
              return null;
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
