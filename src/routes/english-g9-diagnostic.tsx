import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

// Emoji to Image helper for missing assets
const createEmojiImg = (emoji: string) => 
  `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${emoji}</text></svg>`;

const shrimpImg = createEmojiImg("🦐");
const ticketImg = createEmojiImg("🎫");
const engineerImg = createEmojiImg("👨‍🔧");

export const Route = createFileRoute("/english-g9-diagnostic")({
  head: () => ({
    meta: [
      { title: "اختبار تشخيصي - الصف الثالث متوسط" },
      { name: "description", content: "Interactive English diagnostic exam worksheet for Grade 9." },
    ],
  }),
  component: ExamPage,
});

/* =========================================
   1. TYPESCRIPT INTERFACES
   ========================================= */

type ExplanationType = {
  correctText: string;
};

type MCQQuestionData = {
  id: string;
  type: "MCQ";
  number: number | string;
  question: React.ReactNode;
  options: { label: string; text: string }[];
  correctIndex: number;
  explanation: ExplanationType;
};

type MissingLetterQuestionData = {
  id: string;
  type: "MissingLetter";
  items: {
    img: string;
    prefix: string;
    suffix: string;
    correctLetter: string;
    options: string[];
    explanationText: string;
  }[];
  explanation: ExplanationType;
};

type SectionData = {
  id: string;
  sectionTitle: string;
  marksBadge?: string;
  subHeader?: React.ReactNode;
  questions: (MCQQuestionData | MissingLetterQuestionData)[];
};

type QuizData = {
  title: string;
  sections: SectionData[];
};

/* =========================================
   2. DATA DEFINITION
   ========================================= */

const quizData: QuizData = {
  title: "English Diagnostic Exam - Grade 9",
  sections: [
    {
      id: "sec-a",
      sectionTitle: "A- Read then answer the questions :",
      subHeader: (
        <div style={{ padding: 12, lineHeight: 1.6, background: "#f1f5f9", border: "1px solid #cbd5e1", borderRadius: 4, marginBottom: 16 }}>
          Every year on 22nd April in the city of Toronto and all over Canada , people celebrate Earth
          Day. Lots of activities take place on that day. It's a time to celebrate the environment, learn
          about the city's problems and do something to help. Over 6 million Canadians take part in Earth
          Day. Families and friends get together and clean parts in the city. Everyone is welcome to help
          plant trees. On that day, people can also enjoy walking, riding bikes
        </div>
      ),
      questions: [
        {
          id: "a-q1",
          type: "MCQ",
          number: "1-",
          question: <>When do the Canadians celebrate Earth Day?</>,
          options: [
            { label: "a-", text: "22nd April" },
            { label: "b-", text: "22nd January" },
            { label: "c-", text: "22nd May" }
          ],
          correctIndex: 0,
          explanation: { correctText: "ذكر في النص: Every year on 22nd April" }
        },
        {
          id: "a-q2",
          type: "MCQ",
          number: "2-",
          question: <>How many Canadians take part in Earth Day?</>,
          options: [
            { label: "a-", text: "Over 11 million" },
            { label: "b-", text: "Over 6 million" },
            { label: "c-", text: "Over 27 million" }
          ],
          correctIndex: 1,
          explanation: { correctText: "ذكر في النص: Over 6 million Canadians take part in Earth Day" }
        },
        {
          id: "a-q3",
          type: "MCQ",
          number: "3-",
          question: <>The Canadian Earth Day takes place in……………….</>,
          options: [
            { label: "a-", text: "Ottawa" },
            { label: "b-", text: "Montreal" },
            { label: "c-", text: "Toronto" }
          ],
          correctIndex: 2,
          explanation: { correctText: "ذكر في النص: in the city of Toronto" }
        },
        {
          id: "a-q4",
          type: "MCQ",
          number: "4-",
          question: <>On Earth Day, people can enjoy riding………………</>,
          options: [
            { label: "a-", text: "camels" },
            { label: "b-", text: "bikes" },
            { label: "c-", text: "elephants" }
          ],
          correctIndex: 1,
          explanation: { correctText: "ذكر في النص: enjoy walking, riding bikes" }
        }
      ]
    },
    {
      id: "sec-b",
      sectionTitle: "B- Choose the correct answer.",
      questions: [
        {
          id: "b-q1",
          type: "MCQ",
          number: "1-",
          question: <>Riyadh ( is – are – am ) in Saudi Arabia.</>,
          options: [
            { label: "", text: "is" },
            { label: "", text: "are" },
            { label: "", text: "am" }
          ],
          correctIndex: 0,
          explanation: { correctText: "Riyadh مفرد، لذا نستخدم الفعل المساعد (is)." }
        },
        {
          id: "b-q2",
          type: "MCQ",
          number: "2-",
          question: <>( open – opening – opened ) the book please.</>,
          options: [
            { label: "", text: "open" },
            { label: "", text: "opening" },
            { label: "", text: "opened" }
          ],
          correctIndex: 0,
          explanation: { correctText: "صيغة الأمر تبدأ بالفعل في المصدر (open)." }
        },
        {
          id: "b-q3",
          type: "MCQ",
          number: "3-",
          question: <>Omar ( work – works – working ) at hospital.</>,
          options: [
            { label: "", text: "work" },
            { label: "", text: "works" },
            { label: "", text: "working" }
          ],
          correctIndex: 1,
          explanation: { correctText: "مع الفاعل المفرد الغائب (Omar) في المضارع البسيط، نضيف (s) للفعل." }
        },
        {
          id: "b-q4",
          type: "MCQ",
          number: "4-",
          question: <>A doctor is a someone ( who – which – where ) treats sick people.</>,
          options: [
            { label: "", text: "who" },
            { label: "", text: "which" },
            { label: "", text: "where" }
          ],
          correctIndex: 0,
          explanation: { correctText: "نستخدم ضمير الوصل (who) للعاقل." }
        },
        {
          id: "b-q5",
          type: "MCQ",
          number: "5-",
          question: <>Ali usually ( play – plays – playing ) videogames.</>,
          options: [
            { label: "", text: "play" },
            { label: "", text: "plays" },
            { label: "", text: "playing" }
          ],
          correctIndex: 1,
          explanation: { correctText: "كلمة (usually) تدل على المضارع البسيط، ومع الفاعل المفرد (Ali) نضيف (s) للفعل." }
        },
        {
          id: "b-q6",
          type: "MCQ",
          number: "6-",
          question: <>it will ( rain – rains – raining ) tomorrow.</>,
          options: [
            { label: "", text: "rain" },
            { label: "", text: "rains" },
            { label: "", text: "raining" }
          ],
          correctIndex: 0,
          explanation: { correctText: "بعد الفعل المساعد (will) يأتي الفعل في المصدر." }
        }
      ]
    },
    {
      id: "sec-c",
      sectionTitle: "C- Write the missing letter for each picture.",
      questions: [
        {
          id: "c-letters",
          type: "MissingLetter",
          items: [
            { img: shrimpImg, prefix: "Shri", suffix: "p", correctLetter: "m", options: ["n", "m"], explanationText: "روبيان (Shrimp)." },
            { img: ticketImg, prefix: "Ticke", suffix: "", correctLetter: "t", options: ["t", "d"], explanationText: "تذكرة (Ticket)." },
            { img: engineerImg, prefix: "En", suffix: "ineer", correctLetter: "g", options: ["g", "j"], explanationText: "مهندس (Engineer)." }
          ],
          explanation: { correctText: "اختر الحرف الناقص لتكملة الكلمة الصحيحة." }
        }
      ]
    },
    {
      id: "sec-d",
      sectionTitle: "D- Choose the correct answer",
      questions: [
        {
          id: "d-q1",
          type: "MCQ",
          number: "1-",
          question: <>He had a ( book - windy - snack ) of chips and chocolate.</>,
          options: [
            { label: "", text: "book" },
            { label: "", text: "windy" },
            { label: "", text: "snack" }
          ],
          correctIndex: 2,
          explanation: { correctText: "رقائق البطاطس والشوكولاتة تعتبر وجبة خفيفة (snack)." }
        },
        {
          id: "d-q2",
          type: "MCQ",
          number: "2-",
          question: <>Where are my sunglasses? It’s really ( snowy - sunny - cloudy ) today.</>,
          options: [
            { label: "", text: "snowy" },
            { label: "", text: "sunny" },
            { label: "", text: "cloudy" }
          ],
          correctIndex: 1,
          explanation: { correctText: "نحتاج إلى النظارات الشمسية (sunglasses) عندما يكون الجو مشمساً (sunny)." }
        }
      ]
    }
  ]
};

/* =========================================
   3. REUSABLE COMPONENTS
   ========================================= */

function Explanation({
  open,
  onToggle,
  correctAnswer,
  correctText,
}: {
  open: boolean;
  onToggle: (next: boolean) => void;
  correctAnswer?: React.ReactNode;
  correctText: string;
}) {
  return (
    <div style={{ margin: "6px 0 10px 0", fontFamily: "Calibri, sans-serif" }} dir="rtl">
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>
        <button
          onClick={() => onToggle(!open)}
          style={{
            fontSize: 12,
            padding: "4px 10px",
            border: "1px solid #cbd5e1",
            background: "#f8fafc",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          {open ? "إخفاء الإجابة ▲" : "عرض الإجابة ▼"}
        </button>
      </div>
      {open && (
        <div
          style={{
            marginTop: 6,
            padding: "10px 12px",
            border: "1px solid #e2e8f0",
            background: "#fffdf5",
            borderRadius: 4,
            fontSize: 15.5,
            lineHeight: 1.8,
            color: "#1e293b",
            textAlign: "right",
          }}
        >
          {correctAnswer && (
            <p style={{ margin: 0 }}>
              <strong>الإجابة الصحيحة:</strong> <span dir="ltr" style={{ display: "inline-block" }}>{correctAnswer}</span>
            </p>
          )}
          {correctText && (
            <p style={{ margin: "6px 0 0 0" }}>
              <strong>الشرح:</strong> {correctText}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function MCQQuestion({ data }: { data: MCQQuestionData }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const correctOpt = data.options[data.correctIndex];

  return (
    <>
      <tr>
        <td colSpan={data.options.length} style={{ border: "1px solid #000", padding: "6px 10px", fontWeight: 700, fontFamily: "Calibri, sans-serif" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ marginRight: "6px", whiteSpace: "nowrap" }}>{data.number}</span>
            <div style={{ flex: 1 }}>{data.question}</div>
          </div>
        </td>
      </tr>
      <tr>
        {data.options.map((o, i) => {
          let bg = "transparent";
          if (open && i === data.correctIndex) bg = "#fff275";
          else if (selected === i) {
            bg = i === data.correctIndex ? "#fff275" : "#fca5a5";
          }

          return (
            <td
              key={i}
              onClick={() => setSelected(i)}
              style={{
                border: "1px solid #000",
                padding: "6px 8px",
                background: bg,
                verticalAlign: "middle",
                textAlign: "center",
                width: `${100 / data.options.length}%`,
                cursor: "pointer",
                transition: "background-color 0.2s",
                fontWeight: "bold",
                fontFamily: "Calibri, sans-serif"
              }}
            >
              {o.label} {o.text}
            </td>
          );
        })}
      </tr>
      <tr>
        <td colSpan={data.options.length} style={{ border: "1px solid #000", padding: "4px 8px" }}>
          <Explanation
            open={open}
            onToggle={setOpen}
            correctAnswer={<>{correctOpt.label} {correctOpt.text}</>}
            correctText={data.explanation.correctText}
          />
        </td>
      </tr>
    </>
  );
}

function MissingLetterCell({
  img,
  prefix,
  suffix,
  options,
  correctLetter,
  explanationText,
}: {
  img: string;
  prefix: string;
  suffix: string;
  options: string[];
  correctLetter: string;
  explanationText: string;
}) {
  const [open, setOpen] = useState(false);
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const showCorrect = open || selectedLetter === correctLetter;

  return (
    <td style={{ border: "1px solid #000", padding: 0, verticalAlign: "top", width: "33.33%" }}>
      <div style={{ padding: "12px 8px", borderBottom: "1px solid #000", textAlign: "center", height: 120, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center" }}>
        <img src={img} alt="" width={60} height={60} style={{ objectFit: "contain", marginBottom: 8 }} loading="lazy" />
        <div style={{ fontSize: 18, fontWeight: 700, fontFamily: "Calibri, sans-serif", marginBottom: 4 }}>
          {prefix}
          {showCorrect ? (
            <span style={{ color: "#c026d3", fontWeight: 700 }}>{correctLetter}</span>
          ) : (
            <span>_</span>
          )}
          {suffix}
        </div>
      </div>
      <div style={{ display: "flex", width: "100%", borderBottom: "1px solid #000" }}>
        {options.map((letter, i) => {
          const isCorrect = letter === correctLetter;
          const isHighlighted = open && isCorrect;
          
          let bg = "transparent";
          if (isHighlighted) bg = "#fff275";
          else if (selectedLetter === letter) {
            bg = isCorrect ? "#fff275" : "#fca5a5";
          }

          return (
            <div
              key={i}
              onClick={() => setSelectedLetter(letter)}
              style={{
                flex: 1,
                padding: "6px",
                fontWeight: 700,
                textAlign: "center",
                borderRight: i < options.length - 1 ? "1px solid #000" : "none",
                background: bg,
                cursor: "pointer",
                transition: "background-color 0.2s",
              }}
            >
              {letter}
            </div>
          );
        })}
      </div>
      <div style={{ padding: "8px" }}>
        <Explanation
          open={open}
          onToggle={setOpen}
          correctAnswer={correctLetter}
          correctText={explanationText}
        />
      </div>
    </td>
  );
}

/* =========================================
   4. MAIN EXAM PAGE COMPONENT
   ========================================= */

function ExamPage() {
  return (
    <div style={{ background: "#e2e8f0", minHeight: "100vh", padding: "20px 0", fontFamily: "Calibri, sans-serif", fontSize: 15.5 }} dir="ltr">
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

        <ExamHeader pageId="english-g9-diagnostic" subject="اللغة الإنجليزية" grade="الثالث متوسط" time="ساعة ونصف" defaultTitle="اختبار تشخيصي لغة إنجليزية" coloredTitlePart="" />
        
        <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #000" }}>
          <tbody>
            {quizData.sections.map((section) => (
              <React.Fragment key={section.id}>
                {/* Section Header */}
                <tr>
                  <td colSpan={3} style={{ border: "1px solid #000", padding: "12px", textAlign: "left", background: "#f8fafc" }}>
                    <div style={{ display: "inline-block", padding: "4px 8px", fontWeight: "bold", fontSize: 18 }}>
                      {section.sectionTitle}
                    </div>
                  </td>
                </tr>
                
                {/* Section SubHeader (e.g. Reading passage) */}
                {section.subHeader && (
                  <tr>
                    <td colSpan={3} style={{ border: "1px solid #000", padding: "12px" }}>
                      {section.subHeader}
                    </td>
                  </tr>
                )}

                {/* Render MCQ Questions */}
                {section.questions.filter(q => q.type === "MCQ").map(q => (
                  <MCQQuestion key={q.id} data={q as MCQQuestionData} />
                ))}

                {/* Render Missing Letters */}
                {section.questions.some(q => q.type === "MissingLetter") && (
                  <tr>
                    <td colSpan={3} style={{ border: "1px solid #000", padding: 0 }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", borderTop: "none", borderLeft: "none", borderRight: "none", borderBottom: "none" }}>
                        <tbody>
                          <tr>
                            {(section.questions.find(q => q.type === "MissingLetter") as MissingLetterQuestionData).items.map((item, i) => (
                              <MissingLetterCell
                                key={i}
                                img={item.img}
                                prefix={item.prefix}
                                suffix={item.suffix}
                                options={item.options}
                                correctLetter={item.correctLetter}
                                explanationText={item.explanationText}
                              />
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                )}

              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
