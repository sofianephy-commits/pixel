import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/science-g6-m4")({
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
      title: "السؤال الأول: ضع علامة ( ✅ ) أمام العبارة الصحيحة وعلامة ( ❎ ) أمام العبارة الخاطئة",
      questions: [
        {
          id: "q1",
          type: "WordProblem",
          questionText: "",
          answer: (open) => (
            <div style={{ marginTop: 0 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "right" }} dir="rtl">
                <tbody>
                  {[
                    { t: "١- تحتوي الخلايا الحيوانية على جدار خلوي", a: "❎", r: "الخلايا النباتية هي التي تحتوي على جدار خلوي، بينما تفتقر إليه الخلايا الحيوانية." },
                    { t: "٢- الصفة الموروثة صفة تحجبها صفة سائدة", a: "❎", r: "الصفة المتنحية هي التي تحجبها الصفة السائدة." },
                    { t: "٣- الوراثة هي انتقال الصفات الوراثية من الآباء إلى الأبناء", a: "✅", r: "هذا هو التعريف العلمي الدقيق لمفهوم الوراثة." },
                    { t: "٤- من الصفات الموروثة لون العين", a: "✅", r: "لون العينين يحدد بواسطة الجينات المنتقلة من الآباء." },
                    { t: "٥- العملية المستمرة من النمو والإنقسام والتعويض تسمى بدورة الخلية", a: "✅", r: "دورة الخلية تشمل جميع أطوار حياة الخلية من نمو وانقسام." },
                    { t: "٦- تحتوي النواة على معظم المعلومات الوراثية للخلية", a: "✅", r: "تتركز الكروموسومات التي تحمل المادة الوراثية (DNA) داخل النواة." },
                    { t: "٧- النقل النشط انتقال المواد عبر الأغشية مع وجود طاقة", a: "✅", r: "يتطلب النقل النشط استهلاك طاقة (ATP) لنقل المواد." },
                    { t: "٨- الوحدة الأساسية للمخلوق الحي هي الخلية", a: "✅", r: "الخلية هي وحدة البناء والوظيفة في جميع الكائنات الحية." },
                    { t: "٩- يعد العالم براون مكتشف نواة الخلية", a: "✅", r: "العالم روبرت براون هو من اكتشف ووصف النواة." },
                    { t: "١٠- جميع المخلوقات الحية تتكون من خلية أو أكثر", a: "✅", r: "هذا أحد البنود الأساسية في نظرية الخلية." }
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
      title: "السؤال الثاني: ضلل الإجابة الصحيحة",
      questions: [
        {
          id: "q2_1",
          type: "WordProblem",
          questionText: "١. مركز تحكم الخلية :",
          answer: (open) => (
            <div style={{ marginTop: 12 }}>
              ( 
              <span style={{ margin: "0 8px", background: open ? "#0ea5e9" : "transparent", color: open ? "#fff" : "inherit", padding: "2px 8px", borderRadius: 4, fontWeight: open ? "bold" : "normal" }}>النواة</span> – 
              <span style={{ margin: "0 8px" }}>الميتوكندريا</span> – 
              <span style={{ margin: "0 8px" }}>الفجوات</span> 
              )
            </div>
          )
        },
        {
          id: "q2_2",
          type: "WordProblem",
          questionText: "٢. يحتوي معظم خلايا جسم الإنسان على .......... كروموسوم.",
          answer: (open) => (
            <div style={{ marginTop: 12 }}>
              ( 
              <span style={{ margin: "0 8px", background: open ? "#0ea5e9" : "transparent", color: open ? "#fff" : "inherit", padding: "2px 8px", borderRadius: 4, fontWeight: open ? "bold" : "normal" }}>٤٦</span> – 
              <span style={{ margin: "0 8px" }}>٢٣</span> – 
              <span style={{ margin: "0 8px" }}>٢١</span> 
              )
            </div>
          )
        },
        {
          id: "q2_3",
          type: "WordProblem",
          questionText: "٣. أطول فترة يعيشها المخلوق الحي في أفضل الظروف هي",
          answer: (open) => (
            <div style={{ marginTop: 12 }}>
              ( 
              <span style={{ margin: "0 8px", background: open ? "#0ea5e9" : "transparent", color: open ? "#fff" : "inherit", padding: "2px 8px", borderRadius: 4, fontWeight: open ? "bold" : "normal" }}>مدة الحياة</span> – 
              <span style={{ margin: "0 8px" }}>دورة الخلية</span> – 
              <span style={{ margin: "0 8px" }}>دورة الحياة</span> 
              )
            </div>
          )
        },
        {
          id: "q2_4",
          type: "WordProblem",
          questionText: "٤. سلوك ومهارات تولد مع الإنسان أو الحيوان",
          answer: (open) => (
            <div style={{ marginTop: 12 }}>
              ( 
              <span style={{ margin: "0 8px", background: open ? "#0ea5e9" : "transparent", color: open ? "#fff" : "inherit", padding: "2px 8px", borderRadius: 4, fontWeight: open ? "bold" : "normal" }}>الغريزة</span> – 
              <span style={{ margin: "0 8px" }}>الصفة المكتسبة</span> – 
              <span style={{ margin: "0 8px" }}>الصفة السائدة</span> 
              )
            </div>
          )
        },
        {
          id: "q2_5",
          type: "WordProblem",
          questionText: "٥. مثال للصفة المكتسبة",
          answer: (open) => (
            <div style={{ marginTop: 12 }}>
              ( 
              <span style={{ margin: "0 8px", background: open ? "#0ea5e9" : "transparent", color: open ? "#fff" : "inherit", padding: "2px 8px", borderRadius: 4, fontWeight: open ? "bold" : "normal" }}>الرسم</span> – 
              <span style={{ margin: "0 8px" }}>نسج العنكبوت للشبكة</span> – 
              <span style={{ margin: "0 8px" }}>الطول</span> 
              )
            </div>
          )
        }
      ]
    },
    {
      title: "السؤال الثالث: ماهي مستويات التنظيم في المخلوقات الحية :",
      questions: [
        {
          id: "q3",
          type: "WordProblem",
          questionText: "",
          answer: (open) => (
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: 16, marginTop: 16 }}>
              {["الخلية", "النسيج", "العضو", "جهاز حيوي", "كائن حي"].map((level, idx) => (
                <div key={idx} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ 
                    border: "2px solid #000", 
                    width: 140, 
                    height: 50, 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center",
                    fontWeight: "bold",
                    fontSize: 18,
                    background: open ? "#3b82f6" : "#fff",
                    color: open ? "#fff" : "transparent",
                    transition: "all 0.3s"
                  }}>
                    {level}
                  </div>
                  {idx < 4 && (
                    <div style={{ fontSize: 24, fontWeight: "bold" }}>←</div>
                  )}
                </div>
              ))}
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
          pageId="science-g6-m4" 
          subject="العلوم"
          grade="السادس الابتدائي"
          time="ساعة ونصف"
          defaultTitle="اختبار (منتصف الفصل الدراسي الأول) مادة العلوم للصف السادس لعام ١٤٤٦هـ"
          coloredTitlePart="اختبار (منتصف الفصل الدراسي الأول)"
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
