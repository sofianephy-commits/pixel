import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/loghati-g4-diagnostic-2")({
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
      title: "السؤال الأول : فهم المقروء",
      text: (
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: "bold", marginBottom: 8 }}>
            أ - اقرئي النص التالي قراءةً سليمةً ، ثم أجيبي عن الأسئلة التي تليه -:
          </div>
          <div style={{ background: "#f8fafc", padding: 16, border: "1px solid #cbd5e1", borderRadius: 8, lineHeight: 1.8 }}>
            رأى خالدٌ ولدا يرمي نفايات في البحر رغم وجود حاويات القمامة في كل مكان فتعجب من ذلك قائلا : ما أقبح هذا المنظر يا أبي !<br />
            الأب : أجل يا بني , إن هذه الشواطئ ملك للجميع فعلينا المحافظة على جمالها ورونقها ؛ كي لا يتلوث البحر
          </div>
        </div>
      ),
      questions: [
        {
          id: "q1_a1",
          type: "WordProblem",
          questionText: "1- ما ذا رأى خالد ؟",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>رأى ولدا يرمي نفايات في البحر رغم وجود حاويات القمامة في كل مكان.</div>
        },
        {
          id: "q1_a2",
          type: "WordProblem",
          questionText: "2- ما الواجب تجاه الشواطئ ؟",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>علينا المحافظة على جمالها ورونقها ؛ كي لا يتلوث البحر.</div>
        },
        {
          id: "q1_a3",
          type: "MCQ",
          questionText: "3- خالد اسم :",
          options: [
            { letter: "أ", text: "علم" },
            { letter: "ب", text: "إشارة" },
          ],
          correctLetter: "أ",
          correctText: "علم",
          explanation: "خالد اسم يدل على شخص معين، فهو اسم علم."
        },
        {
          id: "q1_a4",
          type: "MCQ",
          questionText: "4- رمي النفايات في البحار وعلى الشواطئ يدل على :",
          options: [
            { letter: "أ", text: "الإحساس بالمسؤولية" },
            { letter: "ب", text: "سوء الأخلاق وعدم الوعي" },
          ],
          correctLetter: "ب",
          correctText: "سوء الأخلاق وعدم الوعي",
          explanation: "رمي النفايات سلوك خاطئ يدل على عدم الوعي البيئي وسوء الأخلاق."
        },
        {
          id: "q1_a5",
          type: "MCQ",
          questionText: "5- قيم أخلاقية نستخلصها منه :",
          options: [
            { letter: "أ", text: "التعاون في المحافظة على بيئتنا" },
            { letter: "ب", text: "الصدق و التواضع" },
          ],
          correctLetter: "أ",
          correctText: "التعاون في المحافظة على بيئتنا",
          explanation: "النص يحث على المحافظة على الشواطئ والبيئة، مما يعكس قيمة التعاون في حماية البيئة."
        },
        {
          id: "q1_b_title",
          type: "WordProblem",
          questionText: <div style={{ fontWeight: "bold", marginTop: 16 }}>ب - اختاري الإجابة الصحيحة ممّا بين القوسين وفقا للنص السابق :</div>,
          answer: <div></div>
        },
        {
          id: "q1_b1",
          type: "MCQ",
          questionText: "1- معنى كلمة ( رونق ) جمال :",
          options: [
            { letter: "أ", text: "صواب" },
            { letter: "ب", text: "خطا" },
          ],
          correctLetter: "أ",
          correctText: "صواب",
          explanation: "الرونق يعني الحسن والجمال والإشراق."
        },
        {
          id: "q1_b2",
          type: "MCQ",
          questionText: "2- ما نوع التنوين في كلمة ( خالدٌ ) :",
          options: [
            { letter: "أ", text: "تنوين ضم" },
            { letter: "ب", text: "تنوين فتح" },
          ],
          correctLetter: "أ",
          correctText: "تنوين ضم",
          explanation: "كلمة (خالدٌ) تنتهي بضمتين، فهو تنوين ضم."
        },
        {
          id: "q1_b3",
          type: "MCQ",
          questionText: "3 - كلمة ( القمامة ) ختمت بــ :",
          options: [
            { letter: "أ", text: "تاء مفتوحة" },
            { letter: "ب", text: "تاء مربوطة" },
          ],
          correctLetter: "ب",
          correctText: "تاء مربوطة",
          explanation: "كلمة (القمامة) تنتهي بتاء مربوطة (ة) تُنطق هاءً عند الوقف."
        }
      ]
    },
    {
      title: "السؤال الثاني : اختاري الإجابة الصحيحة من بين القوسين :",
      questions: [
        {
          id: "q2_1",
          type: "MCQ",
          questionText: "1- ما نوع المد في كلمة ( سعيد ) :",
          options: [
            { letter: "أ", text: "مد بالواو" },
            { letter: "ب", text: "مد بالياء" },
          ],
          correctLetter: "ب",
          correctText: "مد بالياء",
          explanation: "كلمة (سعيد) تحتوي على حرف الياء الساكن المكسور ما قبله، فهو مد بالياء."
        },
        {
          id: "q2_2",
          type: "MCQ",
          questionText: "2- ما أقبح هذا المنظر يا أبي ! :",
          options: [
            { letter: "أ", text: "استفهام" },
            { letter: "ب", text: "تعجب" },
          ],
          correctLetter: "ب",
          correctText: "تعجب",
          explanation: "يبدأ الأسلوب بـ (ما أقبح) وينتهي بعلامة تعجب (!)، فهو أسلوب تعجب."
        },
        {
          id: "q2_3",
          type: "MCQ",
          questionText: "3- ضد كلمة ( الكسل ) النشاط :",
          options: [
            { letter: "أ", text: "صواب" },
            { letter: "ب", text: "خطا" },
          ],
          correctLetter: "أ",
          correctText: "صواب",
          explanation: "النشاط هو عكس (ضد) الكسل."
        },
        {
          id: "q2_4",
          type: "MCQ",
          questionText: "4- الكلمة التي بها ال قمرية :",
          options: [
            { letter: "أ", text: "النعامة" },
            { letter: "ب", text: "الخيل" },
          ],
          correctLetter: "ب",
          correctText: "الخيل",
          explanation: "في كلمة (الخيل) تُنطق اللام وحرف الخاء من الحروف القمرية، أما (النعامة) فلامها شمسية لا تُنطق."
        },
        {
          id: "q2_5",
          type: "MCQ",
          questionText: "5- ....... سمي نجم البحر بهذا الاسم؟ أداة الاستفهام المناسبة:",
          options: [
            { letter: "أ", text: "لماذا" },
            { letter: "ب", text: "أين" },
          ],
          correctLetter: "أ",
          correctText: "لماذا",
          explanation: "السؤال يستفسر عن السبب، لذا الأداة المناسبة هي (لماذا)."
        }
      ]
    },
    {
      title: "السؤال الثالث : الظواهر الإملائية :",
      questions: [
        {
          id: "q3_1",
          type: "MCQ",
          questionText: "1- اختاري الكلمة التي تنتهي بتاء مربوطة",
          options: [
            { letter: "أ", text: "النحلة" },
            { letter: "ب", text: "النملات" },
          ],
          correctLetter: "أ",
          correctText: "النحلة",
          explanation: "كلمة (النحلة) تنتهي بتاء مربوطة تُنطق هاءً عند الوقف، بينما (النملات) تنتهي بتاء مفتوحة."
        },
        {
          id: "q3_2",
          type: "MCQ",
          questionText: "2- أكمل الكلمة بما يناسبها الحا........ـرين",
          options: [
            { letter: "أ", text: "ضــ" },
            { letter: "ب", text: "طــ" },
          ],
          correctLetter: "أ",
          correctText: "ضــ",
          explanation: "الكلمة الصحيحة هي (الحاضرين) بحرف الضاد."
        },
        {
          id: "q3_3",
          type: "MCQ",
          questionText: "3- أكمل الكلمة بما يناسبها المهنــ........",
          options: [
            { letter: "أ", text: "ـ ــة" },
            { letter: "ب", text: "ت" },
          ],
          correctLetter: "أ",
          correctText: "ـ ــة",
          explanation: "الكلمة هي (المهنة)، وتنتهي بتاء مربوطة."
        },
        {
          id: "q3_4",
          type: "MCQ",
          questionText: "4- أكمل الكلمة بما يناسبها علمــ........",
          options: [
            { letter: "أ", text: "ا" },
            { letter: "ب", text: "اء" },
          ],
          correctLetter: "ب",
          correctText: "اء",
          explanation: "الكلمة الصحيحة هي (علماء) وتنتهي بهمزة على السطر مسبوقة بألف (ممدودة)."
        },
        {
          id: "q3_5",
          type: "MCQ",
          questionText: "5- آخر حرف في كلمة المخلوقا..........",
          options: [
            { letter: "أ", text: "ت" },
            { letter: "ب", text: "ـــة" },
          ],
          correctLetter: "أ",
          correctText: "ت",
          explanation: "الكلمة هي (المخلوقات) وهي جمع مؤنث سالم ينتهي بتاء مفتوحة."
        }
      ]
    },
    {
      title: "السؤال الرابع: الرسم الكتابي",
      questions: [
        {
          id: "q4_1",
          type: "WordProblem",
          questionText: (
            <div>
              اكتبي العبارة الأتية بخط جميل:<br />
              <span style={{ fontSize: 20, color: "#475569" }}>هذه الشواطئ ملك للجميع فعلينا المحافظة عليها</span>
            </div>
          ),
          answer: (
            <div style={{ color: "#0078d7", fontWeight: "bold", fontSize: 20 }}>
              هذه الشواطئ ملك للجميع فعلينا المحافظة عليها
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
        fontFamily: "inherit"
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
        {open && data.answer}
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
        <ExamHeader
          pageId="loghati-g4-diagnostic"
          subject="لغتي"
          grade="الرابع الابتدائي"
          time="45 د"
          defaultTitle="اختبار تشخيصي لغتي رابع ابتدائي للعام الدراسي 1448 هـ"
          coloredTitlePart="لغتي"
        />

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
        
        <div style={{ marginTop: 40, textAlign: "center", fontWeight: "bold", fontSize: 16 }}>
          مع تمنياتي لك بالتوفيق وعام دراسي حافل بالجد والنشاط
          <br /><br />
          معلمة المادة: ....................
        </div>
      </div>
    </div>
  );
}
