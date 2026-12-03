import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/loghati-g6-diagnostic")({
  component: ExamPage,
});

/* =========================================
   1. TYPES
   ========================================= */

type MCQData = {
  id: string;
  type: "MCQ";
  questionText?: string | React.ReactNode;
  options: { letter: string; text: string }[];
  correctLetter: string;
  correctText: string;
  explanation: string;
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
      title: "أختار الإجابة الصحيحة مما يلي :",
      questions: [
        {
          id: "q1_1",
          type: "MCQ",
          questionText: "١- فاز الطلاب نوع الجمع في كلمة ( الطلاب )",
          options: [
            { letter: "أ", text: "جمع مذكر سالم" },
            { letter: "ب", text: "جمع تكسير" },
            { letter: "جـ", text: "جمع مؤنث سالم" }
          ],
          correctLetter: "ب",
          correctText: "جمع تكسير",
          explanation: "كلمة (الطلاب) دلت على أكثر من اثنين وتغيرت صورة مفردها (طالب)."
        },
        {
          id: "q1_2",
          type: "MCQ",
          questionText: "٢- حضر المعلمون إلا معلما (نوع الأسلوب في الجملة أسلوب )",
          options: [
            { letter: "أ", text: "تعجب" },
            { letter: "ب", text: "نفي" },
            { letter: "جـ", text: "استثناء" }
          ],
          correctLetter: "جـ",
          correctText: "استثناء",
          explanation: "الجملة تحتوي على أداة الاستثناء (إلا) لاستثناء المعلم من الحضور."
        },
        {
          id: "q1_3",
          type: "MCQ",
          questionText: "٣- المهندسون مجدون (تعرب كلمة المهندسون )",
          options: [
            { letter: "أ", text: "مبتدأ مرفوع بالواو" },
            { letter: "ب", text: "خبر مرفوع بالواو" },
            { letter: "جـ", text: "فاعل مرفوع بالواو" }
          ],
          correctLetter: "أ",
          correctText: "مبتدأ مرفوع بالواو",
          explanation: "كلمة (المهندسون) اسم جاء في أول الجملة الاسمية فهو مبتدأ، وهو جمع مذكر سالم فيرفع بالواو."
        },
        {
          id: "q1_4",
          type: "MCQ",
          questionText: "٤- كرم المدير الطالبين ( الطالبين : منصوب وعلامة نصبه الياء لأنه.... )",
          options: [
            { letter: "أ", text: "جمع تكسير" },
            { letter: "ب", text: "مثنى" },
            { letter: "جـ", text: "مفرد" }
          ],
          correctLetter: "ب",
          correctText: "مثنى",
          explanation: "لأنه دل على اثنين بزيادة ياء ونون، والمثنى ينصب بالياء."
        },
        {
          id: "q1_5",
          type: "MCQ",
          questionText: "٥- وقف العصفور على الغصن ( الاسم المجرور في الجملة هو .... )",
          options: [
            { letter: "أ", text: "وقف" },
            { letter: "ب", text: "العصفور" },
            { letter: "جـ", text: "الغصن" }
          ],
          correctLetter: "جـ",
          correctText: "الغصن",
          explanation: "لأنه سبق بحرف الجر (على)."
        },
        {
          id: "q1_6",
          type: "MCQ",
          questionText: "٦- من علامات الإعراب الفرعية",
          options: [
            { letter: "أ", text: "الواو" },
            { letter: "ب", text: "الضمة" },
            { letter: "جـ", text: "الكسرة" }
          ],
          correctLetter: "أ",
          correctText: "الواو",
          explanation: "الضمة والكسرة علامات أصلية في الغالب، بينما الواو علامة فرعية لرفع جمع المذكر السالم والأسماء الخمسة."
        },
        {
          id: "q1_7",
          type: "MCQ",
          questionText: "٧- أبوك رجل كريم ( كلمة أبوك من ... )",
          options: [
            { letter: "أ", text: "جمع مذكر سالم" },
            { letter: "ب", text: "الافعال الخمسة" },
            { letter: "جـ", text: "الاسماء الخمسة" }
          ],
          correctLetter: "جـ",
          correctText: "الاسماء الخمسة",
          explanation: "كلمة (أب) هي من الأسماء الخمسة: أب، أخ، حم، فو، ذو."
        },
        {
          id: "q1_8",
          type: "MCQ",
          questionText: "٨- الجنود يدافعون عن الوطن ( يدافعون فعل مضارع من ...... )",
          options: [
            { letter: "أ", text: "الأفعال الخمسة" },
            { letter: "ب", text: "الاسماء الخمسة" },
            { letter: "جـ", text: "جمع مذكر سالم" }
          ],
          correctLetter: "أ",
          correctText: "الأفعال الخمسة",
          explanation: "لأنه فعل مضارع اتصلت به واو الجماعة، فهو من الأفعال الخمسة."
        }
      ]
    },
    {
      title: "أحدد نوع الهمزة في كل كلمة من الكلمات التالية :",
      questions: [
        {
          id: "q2_1",
          type: "WordProblem",
          questionText: "١- أحمد",
          answer: <div style={{ color: "#16a34a", fontWeight: "bold", fontSize: 18 }}>همزة قطع</div>
        },
        {
          id: "q2_2",
          type: "WordProblem",
          questionText: "٢- استقبل",
          answer: <div style={{ color: "#16a34a", fontWeight: "bold", fontSize: 18 }}>همزة وصل</div>
        },
        {
          id: "q2_3",
          type: "WordProblem",
          questionText: "٣- عبء",
          answer: <div style={{ color: "#16a34a", fontWeight: "bold", fontSize: 18 }}>همزة متطرفة (على السطر)</div>
        },
        {
          id: "q2_4",
          type: "WordProblem",
          questionText: "٤- سأل",
          answer: <div style={{ color: "#16a34a", fontWeight: "bold", fontSize: 18 }}>همزة متوسطة (على الألف)</div>
        },
        {
          id: "q2_5",
          type: "WordProblem",
          questionText: "٥- مئذنة",
          answer: <div style={{ color: "#16a34a", fontWeight: "bold", fontSize: 18 }}>همزة متوسطة (على الياء / نبرة)</div>
        }
      ]
    },
    {
      title: "أبين نوع الاسم حسب الحرف الأخير :",
      questions: [
        {
          id: "q3_1",
          type: "WordProblem",
          questionText: "١- فتى",
          answer: <div style={{ color: "#16a34a", fontWeight: "bold", fontSize: 18 }}>اسم مقصور</div>
        },
        {
          id: "q3_2",
          type: "WordProblem",
          questionText: "٢- قاضي",
          answer: <div style={{ color: "#16a34a", fontWeight: "bold", fontSize: 18 }}>اسم منقوص</div>
        },
        {
          id: "q3_3",
          type: "WordProblem",
          questionText: "٣- سماء",
          answer: <div style={{ color: "#16a34a", fontWeight: "bold", fontSize: 18 }}>اسم ممدود</div>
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

// Explanation Component (Beige Box)
function ExamExplanation({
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
                text={opt.text}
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
    <div style={{ border: "1px solid #000", padding: "16px", position: "relative", marginBottom: 24 }}>
      <ShowAnswerButton open={open} setOpen={setOpen} />
      <div style={{ fontWeight: "bold", marginBottom: 16, paddingLeft: "110px" }}>{data.questionText}</div>
      <div style={{ minHeight: 40, display: "flex", alignItems: "center", borderTop: "1px dashed #ccc", paddingTop: 16 }}>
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
        <ExamHeader pageId="loghati-g6-diagnostic" subject="لغتي" grade="السادس الابتدائي" time="ساعة" defaultTitle="اختبار تشخيصي" coloredTitlePart="لغتي" />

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
