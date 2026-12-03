import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/science-g6-m2")({
  component: ExamPage,
});

/* =========================================
   1. TYPES
   ========================================= */

type MCQData = {
  id: string;
  type: "MCQ";
  questionText?: string;
  options: { letter: string; text: string }[];
  correctLetter: string;
  correctText: string;
  explanation: string;
};

type WordProblemData = {
  id: string;
  type: "WordProblem";
  questionText: string;
  answer: (open: boolean) => React.ReactNode;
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
      title: "السؤال الأول: ضع دائرة حول الحرف الذي يمثل الاختيار الصحيح فيما يلي :",
      questions: [
        {
          id: "q1_1",
          type: "MCQ",
          questionText: "١- أي مما يلي يُعد مركز التحكم في الخلية؟",
          options: [
            { letter: "أ", text: "النواة" },
            { letter: "ب", text: "الميتوكندريا" },
            { letter: "ج", text: "السيتوبلازم" },
            { letter: "د", text: "الفجوات" }
          ],
          correctLetter: "أ",
          correctText: "النواة",
          explanation: "النواة هي العضية التي تتحكم في معظم أنشطة الخلية وتحتوي على المادة الوراثية."
        },
        {
          id: "q1_2",
          type: "MCQ",
          questionText: "٢- أي من العلماء اكتشف المبادئ الأساسية لعلم الوراثة؟",
          options: [
            { letter: "أ", text: "هوك" },
            { letter: "ب", text: "براون" },
            { letter: "ج", text: "مندل" },
            { letter: "د", text: "ليفنهوك" }
          ],
          correctLetter: "ج",
          correctText: "مندل",
          explanation: "العالم جريجور مندل هو مؤسس علم الوراثة واكتشف مبادئها من خلال تجاربه على نبات البازلاء."
        },
        {
          id: "q1_3",
          type: "MCQ",
          questionText: "٣- انتقال المواد عبر الغشاء مع استهلاك طاقة يُسمى:",
          options: [
            { letter: "أ", text: "الأسموزية" },
            { letter: "ب", text: "النقل السلبي" },
            { letter: "ج", text: "الانتشار" },
            { letter: "د", text: "النقل النشط" }
          ],
          correctLetter: "د",
          correctText: "النقل النشط",
          explanation: "النقل النشط يتطلب طاقة لنقل المواد عبر غشاء الخلية ضد تدرج التركيز."
        },
        {
          id: "q1_4",
          type: "MCQ",
          questionText: "٤- أي مما يلي مثال على صفة موروثة؟",
          options: [
            { letter: "أ", text: "لون الشعر" },
            { letter: "ب", text: "الرسم" },
            { letter: "ج", text: "قيادة الدراجة" },
            { letter: "د", text: "السباحة" }
          ],
          correctLetter: "أ",
          correctText: "لون الشعر",
          explanation: "لون الشعر هو صفة موروثة تنتقل من الآباء إلى الأبناء، بينما السباحة والرسم سلوكيات مكتسبة بالتعلم."
        },
        {
          id: "q1_5",
          type: "MCQ",
          questionText: "٥- عدد الخلايا الناتجة من الانقسام المنصف هو:",
          options: [
            { letter: "أ", text: "٤" },
            { letter: "ب", text: "٢" },
            { letter: "ج", text: "٣" },
            { letter: "د", text: "٦" }
          ],
          correctLetter: "أ",
          correctText: "٤",
          explanation: "الانقسام المنصف (الميوزي) ينتج عنه ٤ خلايا، كل منها تحتوي على نصف عدد الكروموسومات للخلية الأصلية."
        },
        {
          id: "q1_6",
          type: "MCQ",
          questionText: "٦- يعد بناء الطائر لعشه:",
          options: [
            { letter: "أ", text: "سلوك مكتسب" },
            { letter: "ب", text: "غريزة" },
            { letter: "ج", text: "صفة سائدة" },
            { letter: "د", text: "صفة متنحية" }
          ],
          correctLetter: "ب",
          correctText: "غريزة",
          explanation: "بناء العش هو سلوك فطري يولد الطائر وهو يعرف كيف يقوم به دون حاجة لتعلمه، لذلك يسمى غريزة (صفة موروثة)."
        }
      ]
    },
    {
      title: "السؤال الثاني: ضع علامة ( ✅ ) أمام العبارة الصحيحة وعلامة ( ❎ ) أمام العبارة الخاطئة فيما يلي:",
      questions: [
        {
          id: "q2",
          type: "WordProblem",
          questionText: "",
          answer: (open) => (
            <div style={{ marginTop: 0 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "right" }} dir="rtl">
                <tbody>
                  {[
                    { t: "١- البلاستيدات الخضراء توجد في الخلية الحيوانية.", a: "❎", r: "خاطئ، البلاستيدات الخضراء توجد في الخلية النباتية فقط لتقوم بالبناء الضوئي." },
                    { t: "٢- الصفة المتنحية صفة تمنع صفة أخرى من الظهور.", a: "❎", r: "خاطئ، الصفة السائدة هي التي تمنع ظهور الصفة الأخرى." },
                    { t: "٣- أول خطوة من خطوات الطريقة العلمية هي ألاحظ.", a: "✅", r: "صحيح، الملاحظة هي دائماً الخطوة الأولى في أي بحث علمي." },
                    { t: "٤- الوراثة تعنى انتقال الصفات الوراثية من الآباء إلى الأبناء.", a: "✅", r: "صحيح، هذا هو التعريف العلمي الدقيق للوراثة." },
                    { t: "٥- الحامل للصفة هو الشخص الذي ورث جين الصفة ولكن الصفة لا تظهر عليه شكليًا.", a: "✅", r: "صحيح، يكون حاملاً للجين المتنحي الذي يختفي بسبب وجود الجين السائد." },
                    { t: "٦- العنصر مادة نقية لا يمكن تجزئتها إلى مواد أبسط منها.", a: "✅", r: "صحيح، هذا هو تعريف العنصر الكيميائي." },
                    { t: "٧- تُسمى العملية المستمرة من النمو والانقسام والتعويض دورة الخلية.", a: "✅", r: "صحيح، دورة الخلية تتضمن جميع هذه المراحل المستمرة." },
                    { t: "٨- الخلية المخصبة تنتج عن اتحاد مشيج مذكر مع مشيج مؤنث.", a: "✅", r: "صحيح، وينتج عن هذا الاتحاد اللاقحة (الزيجوت)." }
                  ].map((item, idx) => (
                    <tr key={idx} style={{ borderBottom: "1px dashed #cbd5e1" }}>
                      <td style={{ padding: "12px 0", width: "50%", fontWeight: "bold" }}>{item.t}</td>
                      <td style={{ padding: "12px 16px", textAlign: "center", fontWeight: "bold", fontSize: 22, width: "15%", whiteSpace: "nowrap" }} dir="ltr">
                        <span style={{ color: "#1e293b" }}>(</span>
                        <span style={{ color: open ? (item.a === "✅" ? "green" : "red") : "inherit", margin: "0 8px", display: "inline-block", minWidth: "40px" }}>
                          {open ? item.a : "....."}
                        </span>
                        <span style={{ color: "#1e293b" }}>)</span>
                      </td>
                      <td style={{ padding: "12px", color: open ? "#475569" : "transparent", fontSize: 14, width: "35%", borderRight: "1px solid #e2e8f0" }}>
                        <strong>توضيح: </strong> {item.r}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }
      ]
    },
    {
      title: "السؤال الثالث: أكمل كلا من الجمل التالية بالعبارة المناسبة:",
      text: (
        <div style={{ display: "flex", justifyContent: "center", gap: 16, marginBottom: 16 }}>
          {["وحيد الخلية", "النواة", "أكسجين", "ماء"].map((word, idx) => (
            <div key={idx} style={{ background: "#e0e7ff", color: "#3730a3", padding: "8px 24px", borderRadius: 8, fontWeight: "bold" }}>
              {word}
            </div>
          ))}
        </div>
      ),
      questions: [
        {
          id: "q3",
          type: "WordProblem",
          questionText: "",
          answer: (open) => (
            <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 0 }}>
              <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                <span>١- ثاني أكسيد الكربون +</span>
                <span style={{ color: open ? "#0078d7" : "inherit", fontWeight: "bold", minWidth: "80px", textAlign: "center" }}>
                  {open ? "ماء" : "....................."}
                </span>
                <span style={{ margin: "0 16px", borderBottom: "2px solid #000", position: "relative", minWidth: "80px", textAlign: "center" }}>
                  <span style={{ position: "absolute", top: -20, left: 0, right: 0, fontSize: 14, fontWeight: "bold" }}>ضوء</span>
                  ←
                </span>
                <span>سكر الجلوكوز +</span>
                <span style={{ color: open ? "#0078d7" : "inherit", fontWeight: "bold", minWidth: "80px", textAlign: "center" }}>
                  {open ? "أكسجين" : "....................."}
                </span>
              </div>
              <div>٢- أكبر عضية في الخلية وتحتوي على المعلومات الوراثية هي <span style={{ color: open ? "#0078d7" : "inherit", fontWeight: "bold", margin: "0 8px" }}>{open ? "النواة" : "....................."}</span> .</div>
              <div>٣- الكائن الحي الذي يتكون جسمه من خلية واحدة فقط يسمى <span style={{ color: open ? "#0078d7" : "inherit", fontWeight: "bold", margin: "0 8px" }}>{open ? "وحيد الخلية" : "....................."}</span> .</div>
            </div>
          )
        }
      ]
    },
    {
      title: "السؤال الرابع: أجب عن الأسئلة الآتية:",
      questions: [
        {
          id: "q4_1",
          type: "WordProblem",
          questionText: "١- ماذا نسمى أطول فترة زمنية يعيشها المخلوق الحي في أفضل الظروف؟",
          answer: (open) => <div style={{ color: open ? "#0078d7" : "inherit", fontWeight: "bold", marginTop: 12, paddingRight: 24 }}>{open ? "مدة الحياة" : "......................................................................................."}</div>
        },
        {
          id: "q4_2",
          type: "WordProblem",
          questionText: "٢- إذا كان عدد الكروموسومات في خلايا الحصان (٦٤) كروموسوما، فما عدد الكروموسومات في المشيج المذكر لهذا الحيوان؟",
          answer: (open) => (
            <div>
              <div style={{ color: open ? "#0078d7" : "inherit", fontWeight: "bold", marginTop: 12, paddingRight: 24 }}>
                {open ? "٣٢ كروموسوماً" : "......................................................................................."}
              </div>
              {open && (
                <div style={{ marginTop: 16, padding: "12px 16px", border: "1px solid #e2e8f0", background: "#fffdf5", fontSize: 15, color: "#1e293b", borderRadius: 4 }}>
                  <strong>توضيح: </strong>
                  لأن المشيج المذكر (أو المؤنث) يحتوي دائماً على نصف عدد الكروموسومات الموجودة في الخلية الجسدية (٦٤ ÷ ٢ = ٣٢ كروموسوماً).
                </div>
              )}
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

function ExamWordProblem({ data }: { data: WordProblemData }) {
  const { open, setOpen } = useInteractive();
  return (
    <div style={{ border: "1px solid #000", padding: "16px", position: "relative", marginBottom: 24 }}>
      <ShowAnswerButton open={open} setOpen={setOpen} />
      <div style={{ fontWeight: "bold", marginBottom: 16, paddingLeft: "110px" }}>{data.questionText}</div>
      <div style={{ minHeight: 40, display: "flex", alignItems: "center", borderTop: "1px dashed #ccc", paddingTop: 16 }}>
        {data.answer(open)}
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
          pageId="science-g6-m2" 
          subject="العلوم"
          grade="السادس الابتدائي"
          time="ساعة ونصف"
          defaultTitle="اختبار الفترة الأولى علوم النموذج 2 العام الدراسي 1448 هـ"
          coloredTitlePart="النموذج 2"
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
      </div>
    </div>
  );
}
