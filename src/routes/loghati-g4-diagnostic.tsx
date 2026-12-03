import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/loghati-g4-diagnostic")({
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
      title: "صنفي الكلمات التالية حسب نوعها في الجدول الاتي :",
      text: <div style={{ marginBottom: 16, fontSize: 18, fontWeight: "bold", textAlign: "center" }}>رحل – من – الشتاء – في – تشرق – الربيع</div>,
      questions: [
        {
          id: "q1_1",
          type: "WordProblem",
          questionText: "تصنيف الكلمات إلى (اسم - فعل - حرف)",
          answer: (
            <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #000", textAlign: "center" }}>
              <thead>
                <tr style={{ background: "#f8fafc" }}>
                  <th style={{ border: "1px solid #000", padding: "8px" }}>اسم</th>
                  <th style={{ border: "1px solid #000", padding: "8px" }}>فعل</th>
                  <th style={{ border: "1px solid #000", padding: "8px" }}>حرف</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ border: "1px solid #000", padding: "8px", color: "#0078d7", fontWeight: "bold" }}>الشتاء ، الربيع</td>
                  <td style={{ border: "1px solid #000", padding: "8px", color: "#0078d7", fontWeight: "bold" }}>رحل ، تشرق</td>
                  <td style={{ border: "1px solid #000", padding: "8px", color: "#0078d7", fontWeight: "bold" }}>من ، في</td>
                </tr>
              </tbody>
            </table>
          )
        }
      ]
    },
    {
      title: "حولي الجملة الاسمية الى جملة فعلية ؟",
      questions: [
        {
          id: "q2_1",
          type: "WordProblem",
          questionText: "١ – السماء صافية .................",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>تصفو السماء. (أو صفت السماء)</div>
        }
      ]
    },
    {
      title: "السؤال الثاني : ضعي في الفراغ خبرا مناسبا لكل مبتدأ فيما يلي",
      questions: [
        {
          id: "q3_1",
          type: "WordProblem",
          questionText: "١ – الربيع .................",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>الربيعُ جميلٌ.</div>
        },
        {
          id: "q3_2",
          type: "WordProblem",
          questionText: "٢ – الصيف .................",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>الصيفُ حارٌ.</div>
        }
      ]
    },
    {
      title: "أكملي المطلوب :",
      questions: [
        {
          id: "q4_1",
          type: "WordProblem",
          questionText: "- ............جميل ( ضعي في الفراغ مبتدأ واضبطيه بالشكل )",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>الجوُّ جميلٌ.</div>
        },
        {
          id: "q4_2",
          type: "WordProblem",
          questionText: "- تتكون الجملة الفعلية من .................و .....................",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>من فعل و فاعل.</div>
        },
        {
          id: "q4_3",
          type: "WordProblem",
          questionText: "- تتكون الجملة الاسمية من ..................و .................",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>من مبتدأ و خبر.</div>
        },
        {
          id: "q4_4",
          type: "WordProblem",
          questionText: "- ينقسم الفعل إلى ............أقسام فعل ...........وفعل ...............وفعل ..............",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>إلى ثلاثة أقسام: فعل ماض وفعل مضارع وفعل أمر.</div>
        },
        {
          id: "q4_5",
          type: "WordProblem",
          questionText: "- علامة الرفع الاصلية هي - .................",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>الضمة.</div>
        },
        {
          id: "q4_6",
          type: "WordProblem",
          questionText: "- تنقسم الجملة إلى جملة ........................وجملة ....................",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>إلى جملة اسمية وجملة فعلية.</div>
        },
        {
          id: "q4_7",
          type: "WordProblem",
          questionText: "- قرأ ...............الدرس (ضعي في الفراغ فاعلا واضبطيه بالشكل )",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>قرأ الطالبُ الدرس.</div>
        },
        {
          id: "q4_8",
          type: "WordProblem",
          questionText: "- ( بارك الله فيك ) أسلوب ....................",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>دعاء.</div>
        },
        {
          id: "q4_9",
          type: "WordProblem",
          questionText: "- ( لا تكتب على الجدار ) أسلوب ..................",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>نهي.</div>
        },
        {
          id: "q4_10",
          type: "WordProblem",
          questionText: "- ( ليس البيت بعيدا ) أسلوب ......................",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>نفي.</div>
        }
      ]
    },
    {
      title: "أعربي الجملة التالية إعرابا تاما : ( أقبل الربيع )",
      questions: [
        {
          id: "q5_1",
          type: "WordProblem",
          questionText: "إعراب الجملة:",
          answer: (
            <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #000", textAlign: "right" }} dir="rtl">
              <thead>
                <tr style={{ background: "#f8fafc" }}>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "20%" }}>الكلمة</th>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "80%" }}>إعرابها</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }}>أقبل</td>
                  <td style={{ border: "1px solid #000", padding: "8px", color: "#0078d7", fontWeight: "bold" }}>فعل ماض مبني على الفتح.</td>
                </tr>
                <tr>
                  <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }}>الربيع</td>
                  <td style={{ border: "1px solid #000", padding: "8px", color: "#0078d7", fontWeight: "bold" }}>فاعل مرفوع وعلامة رفعه الضمة الظاهرة على آخره.</td>
                </tr>
              </tbody>
            </table>
          )
        }
      ]
    },
    {
      title: "حددي الفعل في كل جملة وبيني نوعه",
      questions: [
        {
          id: "q6_1",
          type: "WordProblem",
          questionText: "استخراج الأفعال وبيان نوعها:",
          answer: (
            <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #000", textAlign: "center" }} dir="rtl">
              <thead>
                <tr style={{ background: "#f8fafc" }}>
                  <th style={{ border: "1px solid #000", padding: "8px" }}>الجملة</th>
                  <th style={{ border: "1px solid #000", padding: "8px" }}>الفعل</th>
                  <th style={{ border: "1px solid #000", padding: "8px" }}>نوعه</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ border: "1px solid #000", padding: "8px" }}>زار عمر المدينة</td>
                  <td style={{ border: "1px solid #000", padding: "8px", color: "#0078d7", fontWeight: "bold" }}>زار</td>
                  <td style={{ border: "1px solid #000", padding: "8px", color: "#0078d7", fontWeight: "bold" }}>ماض</td>
                </tr>
                <tr>
                  <td style={{ border: "1px solid #000", padding: "8px" }}>تساعد هند والدتها</td>
                  <td style={{ border: "1px solid #000", padding: "8px", color: "#0078d7", fontWeight: "bold" }}>تساعد</td>
                  <td style={{ border: "1px solid #000", padding: "8px", color: "#0078d7", fontWeight: "bold" }}>مضارع</td>
                </tr>
                <tr>
                  <td style={{ border: "1px solid #000", padding: "8px" }}>قم للصلاة</td>
                  <td style={{ border: "1px solid #000", padding: "8px", color: "#0078d7", fontWeight: "bold" }}>قم</td>
                  <td style={{ border: "1px solid #000", padding: "8px", color: "#0078d7", fontWeight: "bold" }}>أمر</td>
                </tr>
              </tbody>
            </table>
          )
        }
      ]
    },
    {
      title: "ادخلي ( ال ) على الكلمات التالية",
      questions: [
        {
          id: "q7_1",
          type: "WordProblem",
          questionText: "لحم ...... | لبن....... | لذيذ .........",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>اللحم | اللبن | اللذيذ</div>
        }
      ]
    },
    {
      title: "أكملي الكلمة بالحرف الصحيح ( ة - ت - ــــة )",
      questions: [
        {
          id: "q8_1",
          type: "WordProblem",
          questionText: "- هذه شجر..... كبيرة",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>هذه شجرة كبيرة.</div>
        },
        {
          id: "q8_2",
          type: "WordProblem",
          questionText: "- نظم محمد الوقـ ـ ـ ـ ـ ـ...... جيدا",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>نظم محمد الوقت جيدا.</div>
        },
        {
          id: "q8_3",
          type: "WordProblem",
          questionText: "- قرأ..... فاطمـ..... كتابا مفيدا",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>قرأت فاطمة كتابا مفيدا.</div>
        }
      ]
    },
    {
      title: "حددي كل كلمة حذفت الألف من وسطها في كل جملة من الجمل التالية :",
      questions: [
        {
          id: "q9_1",
          type: "WordProblem",
          questionText: "- الله خالق الكون ..............",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>الله</div>
        },
        {
          id: "q9_2",
          type: "WordProblem",
          questionText: "- هذا طالب مجد ..............",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>هذا</div>
        },
        {
          id: "q9_3",
          type: "WordProblem",
          questionText: "- كرم المدير هؤلاء الطلاب ................",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>هؤلاء</div>
        }
      ]
    },
    {
      title: "استخرجي كل كلمة مبدوءة بهمزة وصل أو همزة قطع من الجملة التالية واكتبيها في الجدول :",
      text: <div style={{ marginBottom: 16, fontSize: 18, fontWeight: "bold", textAlign: "center" }}>أشرقت الشمس وأرسلت أشعتها الذهبية ، انظر لجمال خلق الله في الكون</div>,
      questions: [
        {
          id: "q10_1",
          type: "WordProblem",
          questionText: "استخراج همزة القطع والوصل:",
          answer: (
            <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #000", textAlign: "center" }} dir="rtl">
              <thead>
                <tr style={{ background: "#f8fafc" }}>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "50%" }}>كلمات مبدوءة بهمزة قطع</th>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "50%" }}>كلمات مبدوءة بهمزة وصل</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ border: "1px solid #000", padding: "8px", color: "#0078d7", fontWeight: "bold" }}>أشرقت ، أرسلت ، أشعتها</td>
                  <td style={{ border: "1px solid #000", padding: "8px", color: "#0078d7", fontWeight: "bold" }}>الشمس ، الذهبية ، انظر ، الله ، الكون</td>
                </tr>
              </tbody>
            </table>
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
        <ExamHeader pageId="loghati-g4-diagnostic" subject="لغتي" grade="الرابع الابتدائي" time="ساعة" defaultTitle="اختبار تشخيصي لغتي" coloredTitlePart="لغتي" />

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
