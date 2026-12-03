import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

import sealImg from "@/assets/seal_3d_1785012912594.png";
import schoolBusImg from "@/assets/bus_3d_1785012926400.png";
import clock7Img from "@/assets/clock_7_3d_1785012939747.png";
import whaleImg from "@/assets/whale_3d_1785012952866.png";
import mathImg from "@/assets/math_3d_1785012970283.png";
import alarmImg from "@/assets/alarm_3d_1785012989575.png";
import firefighterImg from "@/assets/firefighter_3d_1785013009229.png";
import headacheImg from "@/assets/headache_3d_1785013030605.png";
import starfishImg from "@/assets/starfish_3d_1785013054322.png";
import inkImg from "@/assets/ink_3d_1785013074377.png";
import rightTurnImg from "@/assets/right_turn_3d_1785013094450.png";
import carImg from "@/assets/car_3d_1785013107540.png";
import mouseImg from "@/assets/mouse_3d_1785013117522.png";
import lionImg from "@/assets/lion.png";

// Emoji to Image helper for missing assets
const createEmojiImg = (emoji: string) => 
  `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${emoji}</text></svg>`;

const burgerImg = createEmojiImg("🍔");

export const Route = createFileRoute("/english-g4-diagnostic")({
  head: () => ({
    meta: [
      { title: "اختبار تشخيصي فترة 1 - الصف الرابع" },
      { name: "description", content: "Interactive English diagnostic exam worksheet for Grade 4." },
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
  questions: (MCQQuestionData | TrueFalseQuestionData | RearrangeQuestionData | ImageWordBankQuestionData | MissingLetterQuestionData)[];
};

type QuizData = {
  title: string;
  sections: SectionData[];
};

/* =========================================
   2. DATA DEFINITION
   ========================================= */

const quizData: QuizData = {
  title: "English Diagnostic Exam - Grade 4 - Period 1",
  sections: [
    {
      id: "sec-i",
      sectionTitle: "I. Choose",
      questions: [
        {
          id: "q1",
          type: "MCQ",
          number: "1.",
          question: <>How many students are there in your school?</>,
          options: [
            { label: "A.", text: "No, I am not ." },
            { label: "B.", text: "About 500" }
          ],
          correctIndex: 1,
          explanation: { correctText: "السؤال يسأل عن عدد الطلاب (How many)، لذا الإجابة الصحيحة هي العدد (About 500)." }
        },
        {
          id: "q2",
          type: "MCQ",
          number: "2.",
          question: <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span>What is that?</span>
            <img src={sealImg} alt="seal" style={{height: 60}} loading="lazy" />
          </div>,
          options: [
            { label: "A.", text: "Lion" },
            { label: "B.", text: "Seal ." }
          ],
          correctIndex: 1,
          explanation: { correctText: "الصورة تظهر فقمة (Seal) وليس أسد (Lion)." }
        }
      ]
    },
    {
      id: "sec-ii",
      sectionTitle: "II. Choose ✔ OR ✘",
      questions: [
        {
          id: "tf1",
          type: "TrueFalse",
          text: "Our school has a school bus .",
          img: schoolBusImg,
          isTrue: true,
          explanation: { correctText: "الصورة تظهر حافلة مدرسية (school bus)، لذا العبارة صحيحة." }
        },
        {
          id: "tf2",
          type: "TrueFalse",
          text: "It is seven o'clock.",
          img: clock7Img,
          isTrue: true,
          explanation: { correctText: "الساعة تشير إلى السابعة تماماً (07:00)، لذا العبارة صحيحة." }
        },
        {
          id: "tf3",
          type: "TrueFalse",
          text: "The whale is small.",
          img: whaleImg,
          isTrue: false,
          explanation: { correctText: "الحوت (whale) ضخم جداً وليس صغيراً (small)، لذا العبارة خاطئة." }
        }
      ]
    },
    {
      id: "sec-iii",
      sectionTitle: "III. Do as shown between brackets:",
      questions: [
        {
          id: "rearrange",
          type: "Rearrange",
          number: "1-",
          instruction: "( rearrange )",
          words: ["in", "live", "I", "Riyadh", "."],
          correctOrder: ["I", "live", "in", "Riyadh", "."],
          explanation: { correctText: "الترتيب الصحيح هو: الفاعل (I) ثم الفعل (live) ثم حرف الجر (in) ثم المكان (Riyadh)." }
        },
        {
          id: "choose-num",
          type: "MCQ",
          number: "2-",
          question: <>One _______. <span style={{color: 'red', fontWeight: 'bold', fontSize: 24, margin: '0 10px'}}>100</span> ( choose )</>,
          options: [
            { label: "", text: "thousand" },
            { label: "", text: "hundred" },
            { label: "", text: "thirty" }
          ],
          correctIndex: 1,
          explanation: { correctText: "الرقم 100 يقرأ بالإنجليزية One hundred." }
        }
      ]
    },
    {
      id: "sec-iv",
      sectionTitle: "IV. Choose :",
      questions: [
        {
          id: "iv-q1",
          type: "MCQ",
          number: "1 -",
          question: <>I _______ shopping.</>,
          options: [
            { label: "", text: "go" },
            { label: "", text: "goes" },
            { label: "", text: "going" }
          ],
          correctIndex: 0,
          explanation: { correctText: "مع الضمير (I) نستخدم الفعل في المصدر بدون إضافات (go)." }
        },
        {
          id: "iv-q2",
          type: "MCQ",
          number: "2.",
          question: <>I _______ a box</>,
          options: [
            { label: "", text: "is" },
            { label: "", text: "has" },
            { label: "", text: "have" }
          ],
          correctIndex: 2,
          explanation: { correctText: "للضمير (I) نستخدم (have) للملكية." }
        },
        {
          id: "iv-q3",
          type: "MCQ",
          number: "3-",
          question: <>yesterday, I _______ home at 1:00 .</>,
          options: [
            { label: "", text: "come" },
            { label: "", text: "came" },
            { label: "", text: "go" }
          ],
          correctIndex: 1,
          explanation: { correctText: "بوجود كلمة (yesterday) التي تدل على الماضي، نستخدم التصريف الثاني للفعل (came)." }
        }
      ]
    },
    {
      id: "sec-v",
      sectionTitle: "V. Choose :",
      questions: [
        {
          id: "v-vocab",
          type: "ImageWordBank",
          words: ["Math", "Clock", "Doctor", "Headache", "Starfish", "Engilsh", "Book", "Firefighter", "toothache", "Crab"],
          images: [mathImg, alarmImg, firefighterImg, headacheImg, starfishImg],
          correctMatches: ["Math", "Clock", "Firefighter", "Headache", "Starfish"],
          explanation: { correctText: "رياضيات (Math)، ساعة (Clock)، إطفائي (Firefighter)، صداع (Headache)، نجم البحر (Starfish)." }
        }
      ]
    },
    {
      id: "sec-vi",
      sectionTitle: "VI. Choose the correct letters :",
      questions: [
        {
          id: "vi-letters",
          type: "MissingLetter",
          items: [
            { img: inkImg, prefix: "I", suffix: "", correctLetter: "nk", options: ["ng", "nk"], explanationText: "حبر (Ink)." },
            { img: rightTurnImg, prefix: "Ri", suffix: "t", correctLetter: "gh", options: ["ai", "gh"], explanationText: "يمين (Right)." },
            { img: carImg, prefix: "C", suffix: "", correctLetter: "ar", options: ["er", "ar"], explanationText: "سيارة (Car)." },
            { img: mouseImg, prefix: "M", suffix: "se", correctLetter: "ou", options: ["ou", "ow"], explanationText: "فأر (Mouse)." },
            { img: burgerImg, prefix: "b", suffix: "ger", correctLetter: "ur", options: ["ar", "ur"], explanationText: "برغر (burger)." }
          ],
          explanation: { correctText: "اختر الحروف الناقصة لكل صورة." }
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
              colSpan={data.options.length === 2 && i === 1 ? 2 : 1}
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

function TrueFalseRow({ data }: { data: TrueFalseQuestionData }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<boolean | null>(null);

  const toggleSelection = (val: boolean) => {
    setSelected(val);
  };

  let checkBg = "transparent";
  let crossBg = "transparent";
  
  if (open) {
    if (data.isTrue) checkBg = "#fff275";
    else crossBg = "#fff275";
  } else if (selected !== null) {
    if (selected) checkBg = data.isTrue ? "#fff275" : "#fca5a5";
    if (!selected) crossBg = !data.isTrue ? "#fff275" : "#fca5a5";
  }

  return (
    <React.Fragment>
      <tr dir="ltr" style={{ border: "1px solid #000" }}>
        <td style={{ border: "1px solid #000", padding: "12px", fontSize: 18, fontWeight: "bold", fontFamily: "Calibri, sans-serif", width: "40%" }}>
          {data.text}
        </td>
        <td style={{ border: "1px solid #000", width: "30%", textAlign: "center", padding: "8px" }}>
          <img src={data.img} alt="" style={{ height: 60, objectFit: "contain", display: "inline-block" }} loading="lazy" />
        </td>
        <td style={{ border: "1px solid #000", width: "30%", textAlign: "center", padding: 0 }}>
          <div style={{ display: "flex", height: "100%", minHeight: 60 }}>
             <div onClick={() => toggleSelection(true)} style={{ flex: 1, borderRight: "1px solid #000", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, cursor: "pointer", background: checkBg, color: "green" }}>
               ✔
             </div>
             <div onClick={() => toggleSelection(false)} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, cursor: "pointer", background: crossBg, color: "red" }}>
               ✘
             </div>
          </div>
        </td>
      </tr>
      <tr>
        <td colSpan={3} style={{ padding: "8px", border: "1px solid #000" }}>
          <Explanation
            open={open}
            onToggle={setOpen}
            correctAnswer={data.isTrue ? "✔" : "✘"}
            correctText={data.explanation.correctText}
          />
        </td>
      </tr>
    </React.Fragment>
  );
}

function RearrangeQuestion({ data }: { data: RearrangeQuestionData }) {
  const [userOrder, setUserOrder] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  const availableWords = data.words.filter((_, i) => !userOrder.includes(i.toString()));

  const handleWordClick = (indexStr: string) => {
    if (open) return;
    setUserOrder([...userOrder, indexStr]);
  };

  const handleRemoveWord = (indexStr: string) => {
    if (open) return;
    setUserOrder(userOrder.filter(i => i !== indexStr));
  };

  return (
    <>
      <tr>
        <td colSpan={3} style={{ border: "1px solid #000", padding: "12px", fontFamily: "Calibri, sans-serif" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <span style={{ fontWeight: "bold", fontSize: 18 }}>{data.number}</span>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", flex: 1 }}>
              {data.words.map((w, i) => (
                <button
                  key={i}
                  disabled={userOrder.includes(i.toString()) || open}
                  onClick={() => handleWordClick(i.toString())}
                  style={{
                    padding: "6px 12px",
                    border: "1px solid #cbd5e1",
                    borderRadius: 4,
                    background: userOrder.includes(i.toString()) ? "#f1f5f9" : "#fff",
                    color: userOrder.includes(i.toString()) ? "#94a3b8" : "#0f172a",
                    fontWeight: "bold",
                    fontSize: 16,
                    cursor: userOrder.includes(i.toString()) || open ? "default" : "pointer",
                  }}
                >
                  {w}
                </button>
              ))}
            </div>
            <span style={{ color: "red", fontWeight: "bold" }}>{data.instruction}</span>
          </div>

          <div style={{ border: "2px dashed #94a3b8", padding: 12, minHeight: 56, display: "flex", gap: 8, flexWrap: "wrap", borderRadius: 4 }}>
            {open ? (
              <span style={{ fontSize: 18, fontWeight: "bold", color: "#16a34a" }}>
                {data.correctOrder.join(" ")}
              </span>
            ) : (
              userOrder.map((indexStr, i) => (
                <span
                  key={i}
                  onClick={() => handleRemoveWord(indexStr)}
                  style={{
                    padding: "6px 12px",
                    background: "#e2e8f0",
                    borderRadius: 4,
                    fontWeight: "bold",
                    fontSize: 16,
                    cursor: "pointer",
                  }}
                >
                  {data.words[parseInt(indexStr)]}
                </span>
              ))
            )}
          </div>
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
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 8, height: 70 }}>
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
    <td style={{ border: "1px solid #000", padding: 0, verticalAlign: "top", width: "20%" }}>
      <div style={{ padding: "12px 8px", borderBottom: "1px solid #000", textAlign: "center", height: 120, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center" }}>
        <img src={img} alt="" width={60} height={60} style={{ objectFit: "contain", marginBottom: 8 }} loading="lazy" />
        <div style={{ fontSize: 18, fontWeight: 700, fontFamily: "Calibri, sans-serif", marginBottom: 4 }}>
          {prefix}
          {showCorrect ? (
            <span style={{ color: "#c026d3", fontWeight: 700 }}>{correctLetter}</span>
          ) : (
            <span>_ _</span>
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

        <ExamHeader pageId="english-g4-diagnostic" subject="اللغة الإنجليزية" grade="الرابع الابتدائي" time="ساعة ونصف" defaultTitle="اختبار تشخيصي لغة إنجليزية النموذج 1 العام الدراسي 1448 هـ" coloredTitlePart="النموذج 1" />
        <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #000" }}>
          <tbody>
            {quizData.sections.map((section) => (
              <React.Fragment key={section.id}>
                {/* Section Header */}
                <tr>
                  <td colSpan={3} style={{ border: "1px solid #000", padding: "12px", textAlign: "center", background: "#f8fafc" }}>
                    <div style={{ display: "inline-block", border: "1px solid #000", padding: "4px 16px", borderRadius: 8, background: "#fff", fontWeight: "bold" }}>
                      {section.sectionTitle}
                    </div>
                  </td>
                </tr>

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
                          <tr>
                            <td style={{ border: "1px solid #000", padding: "12px", width: "40%", fontWeight: "bold", textAlign: "center" }}>Statement</td>
                            <td style={{ border: "1px solid #000", padding: "12px", width: "30%", fontWeight: "bold", textAlign: "center" }}>Picture</td>
                            <td style={{ border: "1px solid #000", padding: "0", width: "30%" }}>
                               <div style={{ display: "flex" }}>
                                  <div style={{ flex: 1, padding: "12px", textAlign: "center", borderRight: "1px solid #000", fontWeight: "bold" }}>✔</div>
                                  <div style={{ flex: 1, padding: "12px", textAlign: "center", fontWeight: "bold" }}>✘</div>
                               </div>
                            </td>
                          </tr>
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
