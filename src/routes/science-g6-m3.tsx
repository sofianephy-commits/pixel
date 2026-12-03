import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/science-g6-m3")({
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
      title: "السؤال الأول: ضع المصطلحات التالية امام ما يناسبها من عبارة:",
      questions: [
        {
          id: "q1",
          type: "WordProblem",
          questionText: "",
          answer: (open) => (
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 0 }}>
              <div>١- (<span style={{ color: open ? "#0078d7" : "inherit", fontWeight: "bold", padding: "0 8px", display: "inline-block", minWidth: "120px", textAlign: "center" }}>{open ? "الخلية" : "....................."}</span>) هي الوحدة الأساسية للمخلوق الحي .</div>
              <div>٢- (<span style={{ color: open ? "#0078d7" : "inherit", fontWeight: "bold", padding: "0 8px", display: "inline-block", minWidth: "120px", textAlign: "center" }}>{open ? "الجهاز الحيوي" : "....................."}</span>) مجموعة أعضاء تعمل معاً لأداء وظائف معينة .</div>
              <div>٣- (<span style={{ color: open ? "#0078d7" : "inherit", fontWeight: "bold", padding: "0 8px", display: "inline-block", minWidth: "120px", textAlign: "center" }}>{open ? "العناصر" : "....................."}</span>) مادة نقية لا يمكن تجزئتها إلى مواد أبسط منها .</div>
              <div>٤- (<span style={{ color: open ? "#0078d7" : "inherit", fontWeight: "bold", padding: "0 8px", display: "inline-block", minWidth: "120px", textAlign: "center" }}>{open ? "المركب" : "....................."}</span>) مادة تتكون من أتحاد عنصرين أو أكثر .</div>
            </div>
          )
        }
      ]
    },
    {
      title: "السؤال الثاني : نصل المجموعة ( أ ) بما يناسبها من المجموعة ( ب ):",
      questions: [
        {
          id: "q2",
          type: "WordProblem",
          questionText: "",
          answer: (open) => (
            <div style={{ marginTop: 0 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", border: "2px solid #7c2d12", textAlign: "center" }}>
                <thead>
                  <tr style={{ background: "#ffedd5" }}>
                    <th style={{ border: "2px solid #7c2d12", padding: "12px", width: "40%" }}>( أ )</th>
                    <th style={{ border: "2px solid #7c2d12", padding: "12px", width: "20%" }}>الرقم</th>
                    <th style={{ border: "2px solid #7c2d12", padding: "12px", width: "40%" }}>( ب )</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { a: "١- نسيج عضلي", b: "يغطي أجزاء الجسم الداخلية", match: "٤" },
                    { a: "٢- نسيج ضام", b: "ينقل الرسائل في الجسم", match: "٣" },
                    { a: "٣- نسيج عصبي", b: "يتكون من ألياف تحرك العظام", match: "١" },
                    { a: "٤- نسيج طلائي", b: "تتكون منه العظام والغضاريف", match: "٢" },
                    { a: "٥- النقل النشط", b: "هو حركة المواد عبر أغشية من دون أن تستخدم طاقة", match: "٨" },
                    { a: "٦- التنفس الخلوي", b: "عملية تقوم بها النباتات فقط لصنع الغذاء باستخدام الشمس", match: "٧" },
                    { a: "٧- البناء الضوئي", b: "تحدث في معظم الخلايا ولا تحتاج ضوء وتستخدم فيها الخلية الطاقة", match: "٦" },
                    { a: "٨- النقل السلبي", b: "هو حركة المواد عبر أغشية وتحتاج إلى طاقة لحدوثه", match: "٥" }
                  ].map((item, idx) => (
                    <tr key={idx}>
                      <td style={{ border: "2px solid #7c2d12", padding: "10px", fontWeight: "bold", textAlign: "right" }}>{item.a}</td>
                      <td style={{ border: "2px solid #7c2d12", padding: "10px", fontSize: 22, fontWeight: "bold", color: open ? "#0078d7" : "transparent" }}>
                        {open ? item.match : "......."}
                      </td>
                      <td style={{ border: "2px solid #7c2d12", padding: "10px", textAlign: "center" }}>{item.b}</td>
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
      title: "السؤال الثالث : اختر الإجابة الصحيحة فيما يلي :",
      questions: [
        {
          id: "q3_1",
          type: "WordProblem",
          questionText: "١- صفة تمنع صفة أخرى من الظهور",
          answer: (open) => (
            <div style={{ marginTop: 12 }}>
              ( 
              <span style={{ margin: "0 8px" }}>صفة متنحية</span> , 
              <span style={{ margin: "0 8px", background: open ? "#0ea5e9" : "transparent", color: open ? "#fff" : "inherit", padding: "2px 8px", borderRadius: 4, fontWeight: open ? "bold" : "normal" }}>صفة سائدة</span> , 
              <span style={{ margin: "0 8px" }}>غريزة</span> 
              )
            </div>
          )
        },
        {
          id: "q3_2",
          type: "WordProblem",
          questionText: "٢- العالم الذي توصل إلى أن الصفات الموروثة تنتقل من الاباء إلى الأبناء هو",
          answer: (open) => (
            <div style={{ marginTop: 12 }}>
              ( 
              <span style={{ margin: "0 8px", background: open ? "#0ea5e9" : "transparent", color: open ? "#fff" : "inherit", padding: "2px 8px", borderRadius: 4, fontWeight: open ? "bold" : "normal" }}>العالم مندل</span> – 
              <span style={{ margin: "0 8px" }}>لفهنيوك</span> – 
              <span style={{ margin: "0 8px" }}>روبرت هوك</span> 
              )
            </div>
          )
        },
        {
          id: "q3_3",
          type: "WordProblem",
          questionText: "٣- هي صفات تحجبها صفة سائدة",
          answer: (open) => (
            <div style={{ marginTop: 12 }}>
              ( 
              <span style={{ margin: "0 8px" }}>الجينات</span> – 
              <span style={{ margin: "0 8px", background: open ? "#0ea5e9" : "transparent", color: open ? "#fff" : "inherit", padding: "2px 8px", borderRadius: 4, fontWeight: open ? "bold" : "normal" }}>المتنحية</span> – 
              <span style={{ margin: "0 8px" }}>السلالة</span> 
              )
            </div>
          )
        },
        {
          id: "q3_4",
          type: "WordProblem",
          questionText: "٤- تتحكم في الصفات تراكيب تسمى",
          answer: (open) => (
            <div style={{ marginTop: 12 }}>
              ( 
              <span style={{ margin: "0 8px" }}>الغريزة</span> – 
              <span style={{ margin: "0 8px" }}>المكتسبة</span> – 
              <span style={{ margin: "0 8px", background: open ? "#0ea5e9" : "transparent", color: open ? "#fff" : "inherit", padding: "2px 8px", borderRadius: 4, fontWeight: open ? "bold" : "normal" }}>الجينات</span> 
              )
            </div>
          )
        }
      ]
    },
    {
      title: "السؤال الرابع : ما اهمية المركبات التالية الموجودة في خلايا المخلوقات الحية ما يلي:",
      questions: [
        {
          id: "q4",
          type: "WordProblem",
          questionText: "",
          answer: (open) => (
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 0 }}>
              <div>١- الكربوهيدرات &nbsp;&nbsp;&nbsp; (<span style={{ color: open ? "#0078d7" : "inherit", fontWeight: "bold", padding: "0 8px", display: "inline-block", minWidth: "250px", textAlign: "center" }}>{open ? "تزود الخلايا بالطاقة" : "..................................."}</span>)</div>
              <div>٢- البروتينات &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; (<span style={{ color: open ? "#0078d7" : "inherit", fontWeight: "bold", padding: "0 8px", display: "inline-block", minWidth: "250px", textAlign: "center" }}>{open ? "ضرورية لنمو الخلايا وتجديدها" : "..................................."}</span>)</div>
              <div>٣- الأحماض النووية &nbsp; (<span style={{ color: open ? "#0078d7" : "inherit", fontWeight: "bold", padding: "0 8px", display: "inline-block", minWidth: "250px", textAlign: "center" }}>{open ? "تساعد الخلايا على بناء بروتينها" : "..................................."}</span>)</div>
              <div>٤- الدهون &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; (<span style={{ color: open ? "#0078d7" : "inherit", fontWeight: "bold", padding: "0 8px", display: "inline-block", minWidth: "250px", textAlign: "center" }}>{open ? "تخزن وتحرر طاقة" : "..................................."}</span>)</div>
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
          pageId="science-g6-m3" 
          subject="العلوم"
          grade="السادس الابتدائي"
          time="ساعة ونصف"
          defaultTitle="اختبار الفترة الأولى علوم النموذج 3 العام الدراسي 1448 هـ"
          coloredTitlePart="النموذج 3"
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
