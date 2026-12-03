import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

// Assets
import angryPeople from "@/assets/angry_people.png";
import welcomeMat from "@/assets/welcome_mat.png";
import origami from "@/assets/origami.png";
import oven from "@/assets/oven.png";
import noisyGirl from "@/assets/noisy_girl.png";
import bookShelf from "@/assets/book_shelf.png";
import slide from "@/assets/slide.png";
import excitedBoy from "@/assets/excited_boy.png";
import gate from "@/assets/gate.png";
import amazedFace from "@/assets/amazed_face.png";
import cushion from "@/assets/cushion.png";

export const Route = createFileRoute("/english-g5-m4")({
  head: () => ({
    meta: [
      { title: "English Exam Worksheet - Grade 5 Period 1 Model 4" },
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
  title: "English Exam - Grade 5 - Period 1 (Model 4)",
  sections: [
    {
      id: "sec-general",
      sectionTitle: "❖ General questions",
      marksBadge: "......\\ 4 marks",
      subHeader: <>A. <span style={{ color: "red" }}>Answer the questions</span></>,
      questions: [
        {
          id: "general-match",
          type: "Matching",
          questions: [
            { id: "q1", num: 1, text: "What special interest do you have?" },
            { id: "q2", num: 2, text: "What does she do?" },
            { id: "q3", num: 3, text: "What are you going to do after school?" },
            { id: "q4", num: 4, text: "Who designs houses?" },
          ],
          answers: [
            { id: "a1", label: "أ", text: "She's a writer." },
            { id: "a2", label: "ب", text: "an architect" },
            { id: "a3", label: "ج", text: "My special interest is origami." },
            { id: "a4", label: "د", text: "I am going to play tennis" },
          ],
          correctPairs: {
            q1: "a3",
            q2: "a1",
            q3: "a4",
            q4: "a2",
          },
          explanation: {
            correctText: "التوصيل الصحيح: (1 مع ج: My special interest is origami.)، (2 مع أ: She's a writer.)، (3 مع د: I am going to play tennis)، (4 مع ب: an architect).",
          }
        }
      ]
    },
    {
      id: "sec-writing",
      sectionTitle: "❖ Controlled Writing",
      marksBadge: "......\\ 1 marks",
      subHeader: <><span style={{ color: "red", fontWeight: "bold" }}>A-reorder.</span></>,
      questions: [
        {
          id: "reorder-1",
          type: "MCQ",
          number: "1-",
          question: <>horrible \ The \ is \ monster</>,
          options: [
            { label: "a-", text: "The monster is horrible." },
            { label: "b-", text: "horrible is the monster." }
          ],
          correctIndex: 0,
          explanation: {
            correctText: "الترتيب الصحيح للجملة هو (The monster is horrible.)",
          }
        }
      ]
    },
    {
      id: "sec-reading",
      sectionTitle: "❖ Reading short sentence",
      marksBadge: "......\\ 4 marks",
      subHeader: <span dir="ltr" style={{ color: "red", fontWeight: "bold" }}>A-Put ( ✔ ) or ( X )</span>,
      questions: [
        {
          id: "tf1",
          type: "TrueFalse",
          text: "1- They look angry at the fair.",
          img: angryPeople,
          isTrue: true,
          explanation: {
            correctText: "الصورة تظهر شخصين يبدوان غاضبين في المهرجان (angry at the fair). العبارة صحيحة ✔.",
          }
        },
        {
          id: "tf2",
          type: "TrueFalse",
          text: "2- The key is under the mat",
          img: welcomeMat,
          isTrue: false,
          explanation: {
            correctText: "الصورة تظهر السجادة (mat) مكتوب عليها Welcome، ولكن لا يظهر أي مفتاح (key) تحتها. في بعض النصوص قد تعتبر صحيحة كجملة مرتبطة، لكن بناءً على الصورة فقط العبارة خاطئة X.",
          }
        },
        {
          id: "mcq-b1",
          type: "MCQ",
          number: "1-",
          question: <>My hair is………… . I need to brush it.</>,
          options: [
            { label: "a-", text: "messy" },
            { label: "b-", text: "unkind" },
            { label: "c-", text: "friendly" }
          ],
          correctIndex: 0,
          explanation: {
            correctText: "بما أنه يحتاج لتسريح شعره (brush it)، فهذا يعني أن شعره فوضوي (messy).",
          }
        },
        {
          id: "mcq-b2",
          type: "MCQ",
          number: "2-",
          question: <>The………… password is AB@1234</>,
          options: [
            { label: "a-", text: "else" },
            { label: "b-", text: "mat" },
            { label: "c-", text: "Wi-Fi" }
          ],
          correctIndex: 2,
          explanation: {
            correctText: "كلمة المرور تستخدم لشبكة الواي فاي (Wi-Fi password).",
          }
        }
      ]
    },
    {
      id: "sec-grammar",
      sectionTitle: "❖ Grammar",
      marksBadge: "......\\ 4 marks",
      subHeader: <><span style={{ color: "red", fontWeight: "bold" }}>A-Choose the correct answer.</span></>,
      questions: [
        {
          id: "g1",
          type: "MCQ",
          number: "1-",
          question: <>He is ……..in his notebook.</>,
          options: [
            { label: "a-", text: "write" },
            { label: "b-", text: "writes" },
            { label: "c-", text: "writing" }
          ],
          correctIndex: 2,
          explanation: {
            correctText: "بعد الفعل المساعد (is) نستخدم الفعل مضافاً إليه ing (writing).",
          }
        },
        {
          id: "g2",
          type: "MCQ",
          number: "2-",
          question: <>You didn’t …….pizza for lunch.</>,
          options: [
            { label: "a-", text: "eats" },
            { label: "b-", text: "ate" },
            { label: "c-", text: "eat" }
          ],
          correctIndex: 2,
          explanation: {
            correctText: "بعد (didn't) يجب أن يكون الفعل في المصدر بدون إضافات (eat).",
          }
        },
        {
          id: "g3",
          type: "MCQ",
          number: "3-",
          question: <>I won’t ………. to the park.</>,
          options: [
            { label: "a-", text: "go" },
            { label: "b-", text: "goes" },
            { label: "c-", text: "going" }
          ],
          correctIndex: 0,
          explanation: {
            correctText: "بعد (won't) نستخدم الفعل في المصدر (go).",
          }
        },
        {
          id: "g4",
          type: "MCQ",
          number: "4-",
          question: <>Khalid is going to……book this evening.</>,
          options: [
            { label: "a-", text: "read" },
            { label: "b-", text: "reads" },
            { label: "c-", text: "reading" }
          ],
          correctIndex: 0,
          explanation: {
            correctText: "بعد (going to) نستخدم الفعل في المصدر (read).",
          }
        }
      ]
    },
    {
      id: "sec-vocab",
      sectionTitle: "❖ Vocabulary",
      marksBadge: "......\\ 5 marks",
      subHeader: <><span style={{ color: "red", fontWeight: "bold" }}>A.Choose the correct word under each picture</span></>,
      questions: [
        {
          id: "vocab-wb",
          type: "ImageWordBank",
          words: ["television", "fridge", "noisy", "corner", "slide", "origami", "oven", "unlucky", "Shelf", "house"],
          images: [origami, oven, noisyGirl, bookShelf, slide],
          correctMatches: ["origami", "oven", "noisy", "Shelf", "slide"],
          explanation: {
            correctText: "مطابقة الكلمات مع الصور: أوريغامي (origami)، فرن (oven)، مزعج (noisy)، رف (Shelf)، زحلوقة (slide).",
          }
        }
      ]
    },
    {
      id: "sec-orthography",
      sectionTitle: "❖ Orthography",
      marksBadge: "......\\ 2 marks",
      subHeader: <><span style={{ color: "red", fontWeight: "bold" }}>A. Fill in the missing letters</span></>,
      questions: [
        {
          id: "ortho-ml",
          type: "MissingLetter",
          items: [
            { img: excitedBoy, prefix: "ex", suffix: "ited", correctLetter: "c", options: ["c", "r", "y"], explanationText: "الكلمة الصحيحة هي (excited) وتعني متحمس، الحرف الناقص هو (c)." },
            { img: gate, prefix: "", suffix: "ate", correctLetter: "g", options: ["u", "g", "p"], explanationText: "الكلمة الصحيحة هي (gate) وتعني بوابة، الحرف الناقص هو (g)." },
            { img: amazedFace, prefix: "ama", suffix: "ing", correctLetter: "z", options: ["z", "r", "l"], explanationText: "الكلمة الصحيحة هي (amazing) وتعني مدهش، الحرف الناقص هو (z)." },
            { img: cushion, prefix: "cus", suffix: "ion", correctLetter: "h", options: ["i", "v", "h"], explanationText: "الكلمة الصحيحة هي (cushion) وتعني وسادة، الحرف الناقص هو (h)." }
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
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [open, setOpen] = useState(false);

  const handleSelect = (aId: string, qId: string) => {
    if (open) return;
    setSelectedAnswers(prev => ({ ...prev, [aId]: qId }));
  };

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
            correctText={data.explanation.correctText}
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
        <div style={{ textAlign: "center", border: "1px solid #000", padding: "8px", margin: "0 auto 16px auto", width: "90%", fontWeight: "bold", display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
            {data.words.map((w, i) => (
              <button 
                key={i} 
                disabled={selectedWords.includes(w) || open}
                style={{ 
                  background: "transparent", 
                  border: "none", 
                  cursor: selectedWords.includes(w) || open ? "default" : "pointer", 
                  opacity: selectedWords.includes(w) ? 0.3 : 1,
                  margin: "4px 8px",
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
            <span>.....</span>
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
        <ExamHeader pageId="english-g5-m4" subject="اللغة الإنجليزية" grade="الخامس الابتدائي" time="ساعة ونصف" defaultTitle="اختبار الفترة الأولى لغة إنجليزية النموذج 4 العام الدراسي 1448 هـ" coloredTitlePart="النموذج 4" />
        <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #000" }}>
          <tbody>
            {quizData.sections.map((section) => (
              <React.Fragment key={section.id}>
                {/* Section Header */}
                <tr>
                  <td colSpan={3} style={{ border: "1px solid #000", padding: "12px 10px 4px 10px", fontWeight: "bold" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        <strong style={{ fontSize: 18 }}>
                          {section.sectionTitle}
                        </strong>
                        {section.subHeader && (
                          <div style={{ marginLeft: "10px", fontWeight: "bold", fontSize: 16, color: "red" }}>
                            {section.subHeader}
                          </div>
                        )}
                      </div>
                      {section.marksBadge && (
                        <div style={{ border: "1px solid #000", padding: "4px 12px", fontSize: 14 }}>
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
