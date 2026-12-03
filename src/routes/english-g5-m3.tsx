import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

// Assets
import comicBook from "@/assets/comic_book.png";
import tiredChild from "@/assets/tired_child.png";
import mountain from "@/assets/mountain.png";
import rainbow from "@/assets/rainbow.png";
import snail from "@/assets/snail.png";
import tallGiraffe from "@/assets/tall_giraffe.png";
import calendarImg from "@/assets/calendar_april.png";
import lionImg from "@/assets/lion.png";
import foodFestivalImg from "@/assets/food-festival.png";
import sleepingBoyImg from "@/assets/sleeping_boy.png";
import readingBoyImg from "@/assets/reading_boy.png";

export const Route = createFileRoute("/english-g5-m3")({
  head: () => ({
    meta: [
      { title: "English Exam Worksheet - Grade 5 Period 1 Model 3" },
      { name: "description", content: "Interactive English exam worksheet for Grade 5 Period 1." },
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

type MatchingQuestionData = {
  id: string;
  type: "Matching";
  questions: { id: string; num: number; text: string }[];
  answers: { id: string; label: string; text: string }[];
  correctPairs: Record<string, string>; // qId -> aId
  explanation: ExplanationType;
};

type TrueFalseQuestionData = {
  id: string;
  type: "TrueFalse";
  text: string;
  img: string;
  isTrue: boolean;
  explanation: ExplanationType;
};

type RearrangeQuestionData = {
  id: string;
  type: "Rearrange";
  number: number | string;
  words: string[];
  instruction: string;
  correctOrder: string[];
  explanation: ExplanationType;
};

type ImageWordBankQuestionData = {
  id: string;
  type: "ImageWordBank";
  words: string[];
  images: string[];
  correctMatches: string[];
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
  questions: (MCQQuestionData | MatchingQuestionData | TrueFalseQuestionData | RearrangeQuestionData | ImageWordBankQuestionData | MissingLetterQuestionData)[];
};

type QuizData = {
  title: string;
  sections: SectionData[];
};

/* =========================================
   2. DATA DEFINITION
   ========================================= */

const quizData: QuizData = {
  title: "English Exam - Grade 5 - Period 1 (Model 3)",
  sections: [
    {
      id: "sec-general",
      sectionTitle: "❖ General questions",
      marksBadge: "marks 4 \\......",
      subHeader: <>A. <u>Answer the questions:</u></>,
      questions: [
        {
          id: "general-match",
          type: "Matching",
          questions: [
            { id: "q1", num: 1, text: "When is the food festival this year?" },
            { id: "q2", num: 2, text: "How long does it take to get there?" },
            { id: "q3", num: 3, text: "How many classes do you have on Wednesdays?" },
            { id: "q4", num: 4, text: "Which month is your birthday in?" },
          ],
          answers: [
            { id: "a1", label: "أ", text: "My birthday is in October." },
            { id: "a2", label: "ب", text: "I have five classes on Wednesdays!" },
            { id: "a3", label: "ج", text: "About two minutes." },
            { id: "a4", label: "د", text: "It's on November 16th." },
          ],
          correctPairs: {
            q1: "a4",
            q2: "a3",
            q3: "a2",
            q4: "a1",
          },
          explanation: {
            correctText: "التوصيل الصحيح: (1 مع د: It's on November 16th)، (2 مع ج: About two minutes)، (3 مع ب: I have five classes on Wednesdays!)، (4 مع أ: My birthday is in October).",
          }
        }
      ]
    },
    {
      id: "sec-writing",
      sectionTitle: "❖ Controlled Writing",
      marksBadge: "marks 1 \\......",
      subHeader: <>A- <u>reorder</u></>,
      questions: [
        {
          id: "reorder-1",
          type: "Rearrange",
          number: 1,
          words: ["students", "are", "How many", "in", "your class"],
          instruction: "(reorder)",
          correctOrder: ["How many", "students", "are", "in", "your class"],
          explanation: {
            correctText: "",
          }
        }
      ]
    },
    {
      id: "sec-reading",
      sectionTitle: "❖ Reading short sentence",
      marksBadge: "marks 7 \\......",
      subHeader: <span dir="ltr" style={{ color: "red", fontWeight: "bold" }}>A- <u>Put ( ✔ ) or ( ✗ )</u></span>,
      questions: [
        {
          id: "tf1",
          type: "TrueFalse",
          text: "1 - He went for a walk last night",
          img: foodFestivalImg,
          isTrue: false,
          explanation: {
            correctText: "الصورة تظهر مهرجاناً ولا تظهر شخصاً يمارس المشي (walk). العبارة خاطئة ✗.",
          }
        },
        {
          id: "tf2",
          type: "TrueFalse",
          text: "2 - He read his favorite book yesterday",
          img: readingBoyImg,
          isTrue: true,
          explanation: {
            correctText: "الصورة تظهر شخصاً يقرأ كتابه المفضّل (read his favorite book). العبارة صحيحة ✓.",
          }
        },
        {
          id: "mcq-b1",
          type: "MCQ",
          number: "1-",
          question: <>February is the shortest ......... of the year</>,
          options: [
            { label: "", text: "month" },
            { label: "", text: "hour" },
            { label: "", text: "day" }
          ],
          correctIndex: 0,
          explanation: {
            correctText: "شهر فبراير هو أقصر شهر (month) في السنة.",
          }
        },
        {
          id: "mcq-b2",
          type: "MCQ",
          number: "2-",
          question: <>........... I marked my party on the</>,
          options: [
            { label: "", text: "calendar" },
            { label: "", text: "date" },
            { label: "", text: "time" }
          ],
          correctIndex: 0,
          explanation: {
            correctText: "نحدد التواريخ والمناسبات على التقويم (calendar).",
          }
        },
        {
          id: "mcq-b3",
          type: "MCQ",
          number: "3-",
          question: <>Be quick! We're ........ for class</>,
          options: [
            { label: "", text: "late" },
            { label: "", text: "past" },
            { label: "", text: "early" }
          ],
          correctIndex: 0,
          explanation: {
            correctText: "التعبير الصحيح هو (late for class) أي متأخرون عن الحصة.",
          }
        },
        {
          id: "mcq-b4",
          type: "MCQ",
          number: "4-",
          question: <>I hate getting up ......... in the morning</>,
          options: [
            { label: "", text: "early" },
            { label: "", text: "late" },
            { label: "", text: "past" }
          ],
          correctIndex: 0,
          explanation: {
            correctText: "التعبير الصحيح هو (getting up early) أي الاستيقاظ مبكراً.",
          }
        },
        {
          id: "mcq-b5",
          type: "MCQ",
          number: "5-",
          question: <>........Mom and Dad left the house an hour</>,
          options: [
            { label: "", text: "ago" },
            { label: "", text: "past" },
            { label: "", text: "time" }
          ],
          correctIndex: 0,
          explanation: {
            correctText: "نستخدم (an hour ago) للتعبير عن مضي ساعة في الماضي.",
          }
        }
      ]
    },
    {
      id: "sec-grammar",
      sectionTitle: "❖ Grammar",
      marksBadge: "marks 6 \\......",
      subHeader: <>A- <u>Choose the correct answer</u></>,
      questions: [
        {
          id: "g1",
          type: "MCQ",
          number: "1-",
          question: <>I (waking up – woke up – wake up) yesterday at 8 a.m</>,
          options: [
            { label: "", text: "waking up" },
            { label: "", text: "woke up" },
            { label: "", text: "wake up" }
          ],
          correctIndex: 1,
          explanation: {
            correctText: "وجود كلمة (yesterday) تدل على الماضي، لذا نختار الفعل الماضي (woke up).",
          }
        },
        {
          id: "g2",
          type: "MCQ",
          number: "2-",
          question: <>She (relax – relaxed – relaxes) at home last day</>,
          options: [
            { label: "", text: "relax" },
            { label: "", text: "relaxed" },
            { label: "", text: "relaxes" }
          ],
          correctIndex: 1,
          explanation: {
            correctText: "وجود (last day) يتطلب فعل ماضي (relaxed).",
          }
        },
        {
          id: "g3",
          type: "MCQ",
          number: "3-",
          question: <>He (ate – eat – eating) pancakes with eggs for breakfast in the morning</>,
          options: [
            { label: "", text: "ate" },
            { label: "", text: "eat" },
            { label: "", text: "eating" }
          ],
          correctIndex: 0,
          explanation: {
            correctText: "الفعل الماضي هو (ate).",
          }
        },
        {
          id: "g4",
          type: "MCQ",
          number: "4-",
          question: <>They (fell – fall – falling) asleep last night</>,
          options: [
            { label: "", text: "fell" },
            { label: "", text: "fall" },
            { label: "", text: "falling" }
          ],
          correctIndex: 0,
          explanation: {
            correctText: "وجود (last night) يتطلب فعل ماضي (fell).",
          }
        },
        {
          id: "g5",
          type: "MCQ",
          number: "5-",
          question: <>This is the (large – largest – larger) class at 8 a.m</>,
          options: [
            { label: "", text: "large" },
            { label: "", text: "largest" },
            { label: "", text: "larger" }
          ],
          correctIndex: 1,
          explanation: {
            correctText: "لوجود (the) نستخدم صيغة التفضيل العليا (largest).",
          }
        },
        {
          id: "g6",
          type: "MCQ",
          number: "6-",
          question: <>She (funniest – funny – funnier) at home last day</>,
          options: [
            { label: "", text: "funniest" },
            { label: "", text: "funny" },
            { label: "", text: "funnier" }
          ],
          correctIndex: 0,
          explanation: {
            correctText: "صيغة التفضيل الصحيحة هي (funniest).",
          }
        }
      ]
    },
    {
      id: "sec-vocab",
      sectionTitle: "❖ Vocabulary",
      marksBadge: "marks 5 \\......",
      subHeader: <>A. <u>write the correct word under each picture</u></>,
      questions: [
        {
          id: "vocab-wb",
          type: "ImageWordBank",
          words: ["comic book", "tired child", "mountain", "rainbow", "snail"],
          images: [comicBook, tiredChild, mountain, rainbow, snail],
          correctMatches: ["comic book", "tired child", "mountain", "rainbow", "snail"],
          explanation: {
            correctText: "مطابقة الكلمات مع الصور: مجلة مصورة (comic book)، طفل متعب (tired child)، جبل (mountain)، قوس قزح (rainbow)، حلزون (snail).",
          }
        }
      ]
    },
    {
      id: "sec-orthography",
      sectionTitle: "❖ Orthography",
      marksBadge: "marks 2 \\......",
      subHeader: <>A. <u>Fill in the missing letters</u></>,
      questions: [
        {
          id: "ortho-ml",
          type: "MissingLetter",
          items: [
            { img: tallGiraffe, prefix: "", suffix: "all", correctLetter: "t", options: ["c", "t", "f"], explanationText: "الكلمة الصحيحة هي (tall) وتعني طويل." },
            { img: snail, prefix: "", suffix: "nail", correctLetter: "s", options: ["b", "j", "s"], explanationText: "الكلمة الصحيحة هي (snail) وتعني حلزون." },
            { img: calendarImg, prefix: "d", suffix: "te", correctLetter: "a", options: ["u", "a", "i"], explanationText: "الكلمة الصحيحة هي (date) وتعني تاريخ/موعد." },
            { img: lionImg, prefix: "L", suffix: "on", correctLetter: "i", options: ["a", "i", "e"], explanationText: "الكلمة الصحيحة هي (Lion) وتعني أسد." }
          ],
          explanation: {
            correctText: "",
          }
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
            fontSize: 13,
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
        <td colSpan={3} style={{ border: "1px solid #000", padding: "6px 10px", fontWeight: 700, fontFamily: "Calibri, sans-serif" }}>
          {data.number} {data.question}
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
                verticalAlign: "top",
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
        <td colSpan={3} style={{ border: "1px solid #000", padding: "4px 8px" }}>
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

function MatchingQuestion({ data }: { data: MatchingQuestionData }) {
  // Map of answerId -> questionId (the question number the user selected for this answer)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [open, setOpen] = useState(false);

  const handleSelect = (aId: string, qId: string) => {
    if (open) return;
    setSelectedAnswers(prev => ({ ...prev, [aId]: qId }));
  };

  // Reverse correctPairs to be answerId -> questionId
  const correctAnswersByAnswerId: Record<string, string> = {};
  Object.keys(data.correctPairs).forEach(qId => {
    correctAnswersByAnswerId[data.correctPairs[qId]] = qId;
  });

  return (
    <>
      <tr>
        <td colSpan={3} style={{ border: "1px solid #000", padding: 8 }}>
          <table dir="ltr" style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #000", fontFamily: "Calibri, sans-serif" }}>
            <tbody>
              {data.answers.map((a, i) => {
                const q = data.questions[i];
                const userSelectedQId = selectedAnswers[a.id];
                const correctQId = correctAnswersByAnswerId[a.id];
                const correctQIndex = data.questions.findIndex(q => q.id === correctQId);
                const correctQNumber = correctQIndex !== -1 ? correctQIndex + 1 : "";
                
                let selectedQIndex = data.questions.findIndex(q => q.id === userSelectedQId);
                let displayVal = open ? correctQNumber : (selectedQIndex !== -1 ? selectedQIndex + 1 : "");

                let bgColor = "transparent";
                if (open) bgColor = "#fff275"; // highlight correct answers
                else if (userSelectedQId) {
                  bgColor = userSelectedQId === correctQId ? "#fff275" : "#fca5a5";
                }

                return (
                  <tr key={i}>
                    <td style={{ border: "1px solid #000", padding: "8px", width: "45%", fontSize: 16 }}>
                      {a.text}
                    </td>
                    <td style={{ border: "1px solid #000", padding: "4px", width: "10%", textAlign: "center", background: bgColor }}>
                      {open ? (
                        <span style={{ fontWeight: "bold", fontSize: 18 }}>{displayVal}</span>
                      ) : (
                        <select
                          disabled={open}
                          value={userSelectedQId || ""}
                          onChange={(e) => handleSelect(a.id, e.target.value)}
                          style={{ padding: "4px", width: "100%", fontFamily: "Calibri, sans-serif", fontSize: 16, textAlign: "center", cursor: "pointer" }}
                        >
                          <option value=""></option>
                          {data.questions.map((q, j) => (
                            <option key={q.id} value={q.id}>{j + 1}</option>
                          ))}
                        </select>
                      )}
                    </td>
                    <td style={{ border: "1px solid #000", padding: "8px", width: "45%", fontSize: 16 }}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span>{q.text}</span>
                        <span>{i + 1}</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </td>
      </tr>
      <tr>
        <td colSpan={3} style={{ border: "1px solid #000", padding: "4px 8px" }}>
          <Explanation
            open={open}
            onToggle={setOpen}
            correctText=""
          />
        </td>
      </tr>
    </>
  );
}

function TrueFalseRow({ data }: { data: TrueFalseQuestionData }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<boolean | null>(null);

  const toggleSelection = () => {
    if (selected === null) setSelected(true);
    else if (selected === true) setSelected(false);
    else setSelected(null);
  };

  let mark = "";
  if (open) {
    mark = data.isTrue ? "✔" : "✗";
  } else if (selected !== null) {
    mark = selected ? "✔" : "✗";
  }
  
  let markColor = "blue";
  if (open) {
    markColor = "blue";
  } else if (selected !== null) {
    markColor = selected === data.isTrue ? "blue" : "red";
  }

  return (
    <React.Fragment>
      <tr dir="ltr" style={{ border: "1px solid #000" }}>
        <td style={{ border: "1px solid #000", width: "160px", textAlign: "center", padding: "0" }}>
          <img src={data.img} alt="" style={{ width: 120, height: 80, objectFit: "contain", display: "block", margin: "0 auto" }} loading="lazy" />
        </td>
        <td style={{ border: "1px solid #000", padding: "12px", fontSize: 24, fontWeight: "bold", fontFamily: "Calibri, sans-serif" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
             <span>{data.text}</span>
             <span style={{ margin: "0 4px" }}>.</span>
             <span>(</span>
             <span 
               onClick={!open ? toggleSelection : undefined} 
               style={{ width: "24px", textAlign: "center", color: mark ? markColor : "transparent", cursor: !open ? "pointer" : "default" }}
             >
               {mark || "✗"}
             </span>
             <span>)</span>
          </div>
        </td>
      </tr>
      <tr>
        <td colSpan={2} style={{ padding: "8px", border: "1px solid #000" }}>
          <Explanation
            open={open}
            onToggle={setOpen}
            correctAnswer={data.isTrue ? "✔ (صح)" : "✗ (خطأ)"}
            correctText={data.explanation.correctText}
          />
        </td>
      </tr>
    </React.Fragment>
  );
}

function RearrangeQuestion({ data }: { data: RearrangeQuestionData }) {
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  const toggleWord = (word: string) => {
    if (selectedWords.includes(word)) {
      setSelectedWords(selectedWords.filter(w => w !== word));
    } else {
      setSelectedWords([...selectedWords, word]);
    }
  };

  return (
    <>
      <tr>
        <td colSpan={3} style={{ border: "1px solid #000", padding: "12px", position: "relative" }}>
          <div style={{ marginBottom: 12, fontWeight: "bold", display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap", fontFamily: "Calibri, sans-serif" }}>
            <span>{data.number}</span>
            {data.words.map((w, i) => (
              <React.Fragment key={i}>
                <button
                  onClick={() => toggleWord(w)}
                  disabled={selectedWords.includes(w) || open}
                  style={{
                    opacity: selectedWords.includes(w) ? 0.3 : 1,
                    cursor: selectedWords.includes(w) || open ? "default" : "pointer",
                    border: "1px solid #000",
                    background: "#fff",
                    padding: "2px 8px",
                    fontWeight: "bold",
                    fontSize: 15.5
                  }}
                >
                  {w}
                </button>
                {i < data.words.length - 1 && <span>\</span>}
              </React.Fragment>
            ))}
            <span style={{ color: "red", marginLeft: 8 }}>{data.instruction}</span>
          </div>

          <div style={{ borderBottom: "1px dotted #000", minHeight: 28, marginBottom: 4, display: "flex", gap: "8px", paddingBottom: "4px", alignItems: "center", fontFamily: "Calibri, sans-serif" }}>
             {open ? (
               <span style={{ fontWeight: "bold", color: "blue", fontSize: 18 }}>{data.correctOrder.join(" ")} ?</span>
             ) : (
               <>
                 {selectedWords.map((w, i) => (
                   <span key={i} onClick={() => toggleWord(w)} style={{ cursor: "pointer", background: "#e2e8f0", padding: "2px 6px", borderRadius: "4px", fontWeight: "bold" }}>{w}</span>
                 ))}
                 {selectedWords.length > 0 && <span style={{ fontWeight: "bold", fontSize: 18 }}>?</span>}
               </>
             )}
          </div>
        </td>
      </tr>
      <tr>
        <td colSpan={3} style={{ border: "1px solid #000", padding: "4px 8px" }}>
          <Explanation
            open={open}
            onToggle={setOpen}
            correctAnswer={data.correctOrder.join(" ") + " ?"}
            correctText={data.explanation.correctText}
          />
        </td>
      </tr>
    </>
  );
}

function ImageWordBankCell({
  img,
  word,
  correctMatch,
  open,
  selectedWord,
  onSelectWord,
}: {
  img: string;
  word: string;
  correctMatch: string;
  open: boolean;
  selectedWord: string | null;
  onSelectWord: () => void;
}) {
  let bg = "transparent";
  if (open) bg = "#fff275";
  else if (selectedWord) bg = selectedWord === correctMatch ? "#fff275" : "#fca5a5";

  return (
    <td style={{ border: "1px solid #000", padding: 8, verticalAlign: "top", width: "20%" }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 8, height: 90 }}>
        <img src={img} alt="" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} loading="lazy" />
      </div>
      <div
        onClick={onSelectWord}
        style={{
          padding: "4px 2px",
          background: bg,
          fontSize: 15.5,
          cursor: "pointer",
          textAlign: "center",
          fontWeight: "bold",
          border: "1px solid #000",
          minHeight: "32px",
          color: open ? "blue" : "#000"
        }}
      >
        {open ? correctMatch : selectedWord}
      </div>
    </td>
  );
}

function ImageWordBankQuestion({ data }: { data: ImageWordBankQuestionData }) {
  const [selectedWords, setSelectedWords] = useState<(string|null)[]>(data.images.map(() => null));
  const [open, setOpen] = useState(false);

  const handleSelectWord = (imgIndex: number) => {
    if (open) return;
    if (selectedWords[imgIndex] !== null) {
      const newSelected = [...selectedWords];
      newSelected[imgIndex] = null;
      setSelectedWords(newSelected);
      return;
    }
    const nextWord = data.words.find(w => !selectedWords.includes(w));
    if (nextWord) {
      const newSelected = [...selectedWords];
      newSelected[imgIndex] = nextWord;
      setSelectedWords(newSelected);
    }
  };

  return (
    <tr>
      <td colSpan={3} style={{ border: "1px solid #000", padding: 8 }}>
        <div style={{ textAlign: "center", border: "1px solid #000", padding: "8px", margin: "0 auto 16px auto", width: "80%", fontWeight: "bold" }}>
            {data.words.map((w, i) => (
              <button 
                key={i} 
                disabled={selectedWords.includes(w) || open}
                style={{ 
                  background: "transparent", 
                  border: "none", 
                  cursor: selectedWords.includes(w) || open ? "default" : "pointer", 
                  opacity: selectedWords.includes(w) ? 0.3 : 1,
                  margin: "0 8px",
                  fontWeight: "bold",
                  fontSize: 15.5
                }}
              >
                {w} {i < data.words.length - 1 ? " -" : ""}
              </button>
            ))}
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            <tr>
              {data.images.map((img, i) => (
                <ImageWordBankCell
                  key={i}
                  img={img}
                  word={data.words[i]}
                  correctMatch={data.correctMatches[i]}
                  open={open}
                  selectedWord={selectedWords[i]}
                  onSelectWord={() => handleSelectWord(i)}
                />
              ))}
            </tr>
          </tbody>
        </table>
        <div style={{ marginTop: 8 }}>
          <Explanation
            open={open}
            onToggle={setOpen}
            correctText={data.explanation.correctText}
          />
        </div>
      </td>
    </tr>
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
    <td style={{ border: "1px solid #000", padding: 0, verticalAlign: "top", width: "25%" }}>
      <div style={{ padding: "12px 8px", borderBottom: "1px solid #000", textAlign: "center", height: 160, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center" }}>
        <img src={img} alt="" width={100} height={100} style={{ objectFit: "contain", marginBottom: 12 }} loading="lazy" />
        <div style={{ fontSize: 15.5, fontWeight: 700, fontFamily: "Calibri, sans-serif", marginBottom: 4 }}>
          {prefix}
          {showCorrect ? (
            <span style={{ color: "#c026d3", fontWeight: 700 }}>{correctLetter}</span>
          ) : (
            <span>__</span>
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
        <ExamHeader pageId="english-g5-m3" subject="اللغة الإنجليزية" grade="الخامس الابتدائي" time="ساعة ونصف" defaultTitle="اختبار الفترة الأولى لغة إنجليزية النموذج 3 العام الدراسي 1448 هـ" coloredTitlePart="النموذج 3" />
        <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #000" }}>
          <tbody>
            {quizData.sections.map((section) => (
              <React.Fragment key={section.id}>
                {/* Section Header */}
                <tr>
                  <td colSpan={3} style={{ border: "1px solid #000", padding: "12px 10px 4px 10px", fontWeight: "bold" }}>
                    <div style={{ display: "flex", justifyContent: "between", alignItems: "center" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        <strong style={{ fontSize: 18, textDecoration: "underline" }}>
                          {section.sectionTitle}
                        </strong>
                        {section.subHeader && (
                          <div style={{ marginLeft: "10px", fontWeight: "bold", fontSize: 16, color: "red" }}>
                            {section.subHeader}
                          </div>
                        )}
                      </div>
                      {section.marksBadge && (
                        <div style={{ border: "1px solid #000", padding: "2px 8px", fontSize: 14, marginLeft: "auto" }}>
                          {section.marksBadge}
                        </div>
                      )}
                    </div>
                  </td>
                </tr>

                {/* Render Matching Questions */}
                {section.questions.some(q => q.type === "Matching") && (
                  <MatchingQuestion data={section.questions.find(q => q.type === "Matching") as MatchingQuestionData} />
                )}

                {/* Render Rearrange Questions */}
                {section.questions.filter(q => q.type === "Rearrange").map(q => (
                  <RearrangeQuestion key={q.id} data={q as RearrangeQuestionData} />
                ))}

                {/* Render MCQ Questions */}
                {section.questions.filter(q => q.type === "MCQ").map(q => (
                  <MCQQuestion key={q.id} data={q as MCQQuestionData} />
                ))}

                {/* Group TrueFalse in a row */}
                {section.questions.some(q => q.type === "TrueFalse") && (
                  <tr>
                    <td colSpan={3} style={{ border: "1px solid #000", padding: 0 }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", borderStyle: "hidden" }}>
                        <tbody>
                            {section.questions.filter(q => q.type === "TrueFalse").map(q => (
                              <TrueFalseRow key={q.id} data={q as TrueFalseQuestionData} />
                            ))}
                        </tbody>
                      </table>
                    </td>
                  </tr>
                )}

                {/* Render Image Word Bank */}
                {section.questions.some(q => q.type === "ImageWordBank") && (
                  <ImageWordBankQuestion data={section.questions.find(q => q.type === "ImageWordBank") as ImageWordBankQuestionData} />
                )}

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
