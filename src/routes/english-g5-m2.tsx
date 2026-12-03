import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

// Images
import exerciseBoy from "@/assets/exercise_boy.png";
import sleepingBoy from "@/assets/sleeping_boy.png";
import tvScreen from "@/assets/tv_screen.png";
import reporter from "@/assets/reporter.png";
import lion from "@/assets/lion.png";
import fridge from "@/assets/fridge.png";
import bikeGirl from "@/assets/bike_girl.png";
import origami from "@/assets/origami.png";
import wakingUpBoy from "@/assets/waking_up_boy.png";

export const Route = createFileRoute("/english-g5-m2")({
  head: () => ({
    meta: [
      { title: "English Exam Worksheet – Interactive" },
      { name: "description", content: "Interactive English exam worksheet with instant feedback and Arabic explanations." },
    ],
  }),
  component: ExamPage,
});



/* =========================================
   1. TYPESCRIPT INTERFACES
   ========================================= */

type ExplanationType = {
  correctText: string;
  wrongText: string;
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
  img?: string;
  isCustomImage?: boolean;
  customImageContent?: React.ReactNode;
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

type RewriteQuestionData = {
  id: string;
  type: "Rewrite";
  number: number | string;
  words: string[];
  prefix: string;
  correctAnswers: string[];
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
  }[];
  lettersBank: string[];
  explanation: ExplanationType;
};

type SectionData = {
  id: string;
  sectionNumber: string;
  sectionTitle: string;
  subHeader?: React.ReactNode;
  questions: (MCQQuestionData | TrueFalseQuestionData | RearrangeQuestionData | RewriteQuestionData | ImageWordBankQuestionData | MissingLetterQuestionData)[];
};

type QuizData = {
  title: string;
  sections: SectionData[];
};

/* =========================================
   2. DATA
   ========================================= */

const quizData: QuizData = {
  title: "English Exam - Grade 5 - Model 2",
  sections: [
    {
      id: "sec-choose-1",
      sectionNumber: "I.",
      sectionTitle: "CHOOSE:",
      subHeader: <>A- <u>Choose the correct answer:</u></>,
      questions: [
        {
          id: "c1",
          type: "MCQ",
          number: 1,
          question: <>What is your favorite interest?</>,
          options: [
            { label: "A.", text: "playing video games." },
            { label: "B.", text: "Yes, I like it ." }
          ],
          correctIndex: 0,
          explanation: {
            correctText: "السؤال يسأل عن (interest) أي الاهتمام أو الهواية المفضلة، والإجابة المناسبة هي (playing video games).",
            wrongText: "الإجابة B هي رد على سؤال يبدأ بـ Do you."
          }
        },
        {
          id: "c2",
          type: "MCQ",
          number: 2,
          question: <>Who designs houses?</>,
          options: [
            { label: "A.", text: "A pilot." },
            { label: "B.", text: "An architect." }
          ],
          correctIndex: 1,
          explanation: {
            correctText: "الذي يصمم المنازل (designs houses) هو المهندس المعماري (An architect).",
            wrongText: "الطيار (A pilot) يقود الطائرات ولا يصمم المنازل."
          }
        }
      ]
    },
    {
      id: "sec-true-false",
      sectionNumber: "2.",
      sectionTitle: "CHOOSE ✓ OR ✗:",
      subHeader: <>A- <u>Read the sentences then choose ✓ or ✗:</u></>,
      questions: [
        {
          id: "tf1",
          type: "TrueFalse",
          text: "One hundred twenty two.",
          isCustomImage: true,
          customImageContent: <span style={{ fontSize: 32, fontWeight: "bold", color: "#000" }}>122</span>,
          isTrue: true,
          explanation: {
            correctText: "العبارة One hundred twenty two تعني 122، وهو ما يطابق الصورة.",
            wrongText: ""
          }
        },
        {
          id: "tf2",
          type: "TrueFalse",
          text: "I do exercise .",
          img: exerciseBoy,
          isTrue: true,
          explanation: {
            correctText: "الصورة توضح ولداً يمارس التمارين الرياضية (exercise)، وهو مطابق للعبارة.",
            wrongText: ""
          }
        },
        {
          id: "tf3",
          type: "TrueFalse",
          text: "I'll dance down here!",
          img: sleepingBoy,
          isTrue: false,
          explanation: {
            correctText: "الصورة توضح ولداً نائماً (sleeping)، وليس يرقص (dance). العبارة خاطئة.",
            wrongText: ""
          }
        }
      ]
    },
    {
      id: "sec-do-as-shown",
      sectionNumber: "3.",
      sectionTitle: "DO AS SHOWN BETWEEN BRACKETS:",
      questions: [
        {
          id: "das1",
          type: "Rearrange",
          number: 1,
          words: ["April", "march", "February", "January"],
          instruction: "(Rearrange)",
          correctOrder: ["January", "February", "march", "April"],
          explanation: {
            correctText: "الترتيب الصحيح للأشهر هو: January, February, March, April.",
            wrongText: "تذكر ترتيب أشهر السنة الميلادية باللغة الإنجليزية."
          }
        },
        {
          id: "das2",
          type: "Rewrite",
          number: "1-",
          words: ["lucky", "clean", "happy"],
          prefix: "un",
          correctAnswers: ["unlucky", "unclean", "unhappy"],
          explanation: {
            correctText: "بإضافة البادئة (un) نعكس معنى الكلمات لتصبح: unlucky, unclean, unhappy.",
            wrongText: "البادئة (un) تضاف في بداية الكلمة."
          }
        }
      ]
    },
    {
      id: "sec-choose-4",
      sectionNumber: "4.",
      sectionTitle: "CHOOSE:",
      subHeader: <>A- <u>Choose the correct answer:</u></>,
      questions: [
        {
          id: "c4-1",
          type: "MCQ",
          number: "1-",
          question: <>........ students are in your class ?</>,
          options: [
            { label: "", text: "How long" },
            { label: "", text: "How many" }
          ],
          correctIndex: 1,
          explanation: {
            correctText: "نسأل عن العدد (الطلاب) باستخدام (How many).",
            wrongText: "(How long) تسأل عن المدة الزمنية أو الطول."
          }
        },
        {
          id: "c4-2",
          type: "MCQ",
          number: "2-",
          question: <>She ........ an amazing landscap yesterday.</>,
          options: [
            { label: "", text: "paints" },
            { label: "", text: "painted" }
          ],
          correctIndex: 1,
          explanation: {
            correctText: "وجود كلمة (yesterday) يعني أن الزمن ماضي، لذا نستخدم الفعل في الماضي (painted).",
            wrongText: "الفعل (paints) في الزمن المضارع ولا يتناسب مع yesterday."
          }
        }
      ]
    },
    {
      id: "sec-choose-5",
      sectionNumber: "5.",
      sectionTitle: "CHOOSE:",
      subHeader: <>A- <u>Read the sentences then match them with the correct pictures:</u></>,
      questions: [
        {
          id: "wb1",
          type: "ImageWordBank",
          words: ["lion", "screen", "reporter"],
          images: [tvScreen, reporter, lion],
          correctMatches: ["screen", "reporter", "lion"],
          explanation: {
            correctText: "الصورة الأولى هي شاشة (screen)، والثانية مذيع (reporter)، والثالثة أسد (lion).",
            wrongText: "تأكد من مطابقة كل كلمة لمعناها الصحيح في الصور."
          }
        }
      ]
    },
    {
      id: "sec-choose-letter",
      sectionNumber: "VI.",
      sectionTitle: "Orthography:",
      subHeader: <>A- <u>Choose the correct missing letters:</u></>,
      questions: [
        {
          id: "ml1",
          type: "MissingLetter",
          lettersBank: ["k", "r", "g", "d"],
          items: [
            { img: fridge, prefix: "F", suffix: "idge", correctLetter: "r" },
            { img: bikeGirl, prefix: "ri", suffix: "e a bike", correctLetter: "d" },
            { img: origami, prefix: "ori", suffix: "ami", correctLetter: "g" },
            { img: wakingUpBoy, prefix: "Wa", suffix: "e up", correctLetter: "k" }
          ],
          explanation: {
            correctText: "الكلمات الصحيحة هي: Fridge (ثلاجة), ride a bike (يركب دراجة), origami (أوريغامي), Wake up (يستيقظ).",
            wrongText: "تذكر تهجئة الكلمات من خلال الصور المرفقة."
          }
        }
      ]
    }
  ]
};

/* =========================================
   3. COMPONENTS
   ========================================= */

function Explanation({
  open,
  onToggle,
  correctAnswer,
  correctText,
  wrongText,
}: {
  open: boolean;
  onToggle: (next: boolean) => void;
  correctAnswer: React.ReactNode;
  correctText: string;
  wrongText: string;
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

function MCQCell({
  label,
  text,
  highlight,
  status,
  onClick,
  isHalfWidth = false,
}: {
  label: string;
  text: React.ReactNode;
  highlight: boolean;
  status: "correct" | "incorrect" | "none";
  onClick: () => void;
  isHalfWidth?: boolean;
}) {
  let bg = "transparent";
  if (highlight) bg = "#fff275";
  else if (status === "correct") bg = "#fff275";
  else if (status === "incorrect") bg = "#fca5a5";

  return (
    <td
      colSpan={isHalfWidth ? 1 : undefined}
      onClick={onClick}
      style={{
        border: "1px solid #000",
        padding: "6px 8px",
        background: bg,
        verticalAlign: "top",
        width: isHalfWidth ? "50%" : "33.33%",
        cursor: "pointer",
        transition: "background-color 0.2s",
      }}
    >
      {label} {text}
    </td>
  );
}

function MCQQuestion({ data }: { data: MCQQuestionData }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const correctOpt = data.options[data.correctIndex];
  const isTwoOptions = data.options.length === 2;

  return (
    <>
      <tr>
        <td colSpan={3} style={{ border: "1px solid #000", padding: "6px 10px", fontWeight: 700 }}>
          {data.number}- {data.question}
        </td>
      </tr>
      <tr>
        {isTwoOptions ? (
          <>
            <MCQCell
              label={data.options[0].label}
              text={data.options[0].text}
              highlight={open && 0 === data.correctIndex}
              status={selected === 0 ? (0 === data.correctIndex ? "correct" : "incorrect") : "none"}
              onClick={() => setSelected(0)}
              isHalfWidth={true}
            />
            <MCQCell
              label={data.options[1].label}
              text={data.options[1].text}
              highlight={open && 1 === data.correctIndex}
              status={selected === 1 ? (1 === data.correctIndex ? "correct" : "incorrect") : "none"}
              onClick={() => setSelected(1)}
              isHalfWidth={true}
            />
            <td style={{ border: "1px solid #000", padding: 0, width: "0%" }}></td>
          </>
        ) : (
          data.options.map((o, i) => (
            <MCQCell
              key={i}
              label={o.label}
              text={o.text}
              highlight={open && i === data.correctIndex}
              status={selected === i ? (i === data.correctIndex ? "correct" : "incorrect") : "none"}
              onClick={() => setSelected(i)}
            />
          ))
        )}
      </tr>
      <tr>
        <td colSpan={3} style={{ border: "1px solid #000", padding: "4px 8px" }}>
          <Explanation
            open={open}
            onToggle={setOpen}
            correctAnswer={<>{correctOpt.label} {correctOpt.text}</>}
            correctText={data.explanation.correctText}
            wrongText={data.explanation.wrongText}
          />
        </td>
      </tr>
    </>
  );
}

function TrueFalseCell({
  data
}: {
  data: TrueFalseQuestionData;
}) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<boolean | null>(null);

  let trueBg = "transparent";
  let falseBg = "transparent";

  if (open) {
    if (data.isTrue) trueBg = "#fff275";
    else falseBg = "#fff275";
  } else if (selected !== null) {
    if (selected === true) trueBg = data.isTrue ? "#fff275" : "#fca5a5";
    if (selected === false) falseBg = !data.isTrue ? "#fff275" : "#fca5a5";
  }

  return (
    <td style={{ border: "1px solid #000", padding: 8, verticalAlign: "top", width: "33.33%" }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 8, height: 100, alignItems: "center" }}>
        {data.isCustomImage ? data.customImageContent : <img src={data.img} alt="" style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }} loading="lazy" />}
      </div>
      <div style={{ marginBottom: 12, fontWeight: "bold", textAlign: "center" }}>
        {data.text}
      </div>
      <div style={{ display: "flex", border: "1px solid #000" }}>
        <div 
          onClick={() => setSelected(true)}
          style={{ flex: 1, textAlign: "center", borderRight: "1px solid #000", background: trueBg, cursor: "pointer", padding: "4px 0", fontSize: 20, fontWeight: "bold" }}>
          ✓
        </div>
        <div 
          onClick={() => setSelected(false)}
          style={{ flex: 1, textAlign: "center", background: falseBg, cursor: "pointer", padding: "4px 0", fontSize: 20, fontWeight: "bold" }}>
          ✗
        </div>
      </div>
      <Explanation
        open={open}
        onToggle={setOpen}
        correctAnswer={data.isTrue ? "✓ (صح)" : "✗ (خطأ)"}
        correctText={data.explanation.correctText}
        wrongText={data.explanation.wrongText}
      />
    </td>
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
          <div style={{ marginBottom: 12, fontWeight: "bold", display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
            <span>{data.number}-</span>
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
                {i < data.words.length - 1 && <span>–</span>}
              </React.Fragment>
            ))}
            <span style={{ color: "red", marginLeft: 8 }}>{data.instruction}</span>
          </div>

          <div style={{ borderBottom: "1px dotted #000", minHeight: 28, marginBottom: 4, display: "flex", gap: "8px", paddingBottom: "4px", alignItems: "center" }}>
             {open ? (
               <span style={{ fontWeight: "bold" }}>{data.correctOrder.join(" – ")}</span>
             ) : (
               selectedWords.map((w, i) => (
                 <span key={i} onClick={() => toggleWord(w)} style={{ cursor: "pointer", background: "#e2e8f0", padding: "2px 6px", borderRadius: "4px", fontWeight: "bold" }}>{w}</span>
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
            correctAnswer={data.correctOrder.join(" – ")}
            correctText={data.explanation.correctText}
            wrongText={data.explanation.wrongText}
          />
        </td>
      </tr>
    </>
  );
}

function RewriteQuestion({ data }: { data: RewriteQuestionData }) {
  const [answers, setAnswers] = useState<string[]>(data.words.map(() => ""));
  const [open, setOpen] = useState(false);

  return (
    <>
      <tr>
        <td colSpan={3} style={{ border: "1px solid #000", padding: "12px", position: "relative" }}>
          <div style={{ marginBottom: 16 }}>
             <strong>{data.number}</strong> <span style={{ color: "red", fontWeight: "bold" }}>(Rewrite the words using <u>{data.prefix}</u>)</span>
             <span style={{ fontWeight: "bold", marginLeft: 8 }}>{data.words.join(" - ")}</span>
          </div>

          <div style={{ display: "flex", gap: "32px", paddingLeft: "16px" }}>
            {data.words.map((w, i) => (
              <div key={i}>
                <input 
                  type="text" 
                  value={open ? data.correctAnswers[i] : answers[i]} 
                  onChange={e => {
                    const newAnswers = [...answers];
                    newAnswers[i] = e.target.value;
                    setAnswers(newAnswers);
                  }}
                  disabled={open}
                  style={{ border: "none", borderBottom: "1px dotted #000", outline: "none", width: "120px", textAlign: "center", background: "transparent", color: "#000", fontWeight: open ? "bold" : "normal" }} 
                  placeholder="..................."
                />
              </div>
            ))}
          </div>
        </td>
      </tr>
      <tr>
        <td colSpan={3} style={{ border: "1px solid #000", padding: "4px 8px" }}>
          <Explanation
            open={open}
            onToggle={setOpen}
            correctAnswer={data.correctAnswers.join(" - ")}
            correctText={data.explanation.correctText}
            wrongText={data.explanation.wrongText}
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
    <td style={{ border: "1px solid #000", padding: 8, verticalAlign: "top", width: "33.33%" }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
        <img src={img} alt="" width={140} height={140} style={{ objectFit: "contain" }} loading="lazy" />
      </div>
      <div
        onClick={onSelectWord}
        style={{
          padding: "3px 2px",
          background: bg,
          fontSize: 15.5,
          cursor: "pointer",
          textAlign: "center",
          fontWeight: "bold",
          border: "1px solid #000",
          minHeight: "28px"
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
        <div style={{ textAlign: "center", border: "1px solid #000", padding: "8px", margin: "0 auto 16px auto", width: "60%", fontWeight: "bold" }}>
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
                  fontWeight: "bold"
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
            correctAnswer={null}
            correctText={data.explanation.correctText}
            wrongText={data.explanation.wrongText}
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
  correctId,
  explanation,
}: {
  img: string;
  prefix: string;
  suffix: string;
  options: { id: string; letter: string }[];
  correctId: string;
  explanation: ExplanationType;
}) {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const correctOption = options.find((o) => o.id === correctId);
  const showCorrectWord = open || selectedId === correctId;

  return (
    <td style={{ border: "1px solid #000", padding: 0, verticalAlign: "top", width: "25%" }}>
      <div style={{ padding: "12px 8px", borderBottom: "1px solid #000", textAlign: "center", height: 160, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center" }}>
        <img src={img} alt="" width={100} height={100} style={{ objectFit: "contain", marginBottom: 12 }} loading="lazy" />
        <div style={{ fontSize: 15.5, fontWeight: 700, fontFamily: "Calibri, sans-serif", marginBottom: 4 }}>
          {prefix}
          {showCorrectWord ? (
            <span style={{ color: "#c026d3", fontWeight: 700 }}>{correctOption?.letter}</span>
          ) : (
            <span>__</span>
          )}
          {suffix}
        </div>
      </div>
      <div style={{ display: "flex", width: "100%", borderBottom: "1px solid #000" }}>
        {options.map((o, i) => {
          const isCorrect = o.id === correctId;
          const isHighlighted = open && isCorrect;
          
          let bg = "transparent";
          if (isHighlighted) bg = "#fff275";
          else if (selectedId === o.id) {
            bg = isCorrect ? "#fff275" : "#fca5a5";
          }

          return (
            <div
              key={o.id}
              onClick={() => setSelectedId(o.id)}
              style={{
                flex: 1,
                padding: "6px",
                fontWeight: 700,
                textAlign: "center",
                borderRight: i === 0 ? "1px solid #000" : "none",
                background: bg,
                cursor: "pointer",
                transition: "background-color 0.2s",
              }}
            >
              {o.letter}
            </div>
          );
        })}
      </div>
      <div style={{ padding: "8px" }}>
        <Explanation
          open={open}
          onToggle={setOpen}
          correctAnswer={correctOption?.letter}
          correctText={explanation.correctText}
          wrongText={explanation.wrongText}
        />
      </div>
    </td>
  );
}

/* =========================================
   4. MAIN EXAM COMPONENT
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
          border: "1px solid #000",
          color: "#000",
        }}
      >
        <ExamHeader pageId="english-g5-m2" subject="اللغة الإنجليزية" grade="الخامس الابتدائي" time="ساعة ونصف" defaultTitle="اختبار الفترة الأولى لغة إنجليزية النموذج 2 العام الدراسي 1448 هـ" coloredTitlePart="النموذج 2" />
        <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #000" }}>
          <tbody>
            {quizData.sections.map((section) => (
              <React.Fragment key={section.id}>
                {/* Section Header */}
                <tr>
                  <td colSpan={3} style={{ border: "1px solid #000", padding: "15px 10px 5px 10px", fontWeight: "bold" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <strong style={{ fontSize: 18, textDecoration: "underline" }}>
                        {section.sectionNumber} {section.sectionTitle}
                      </strong>
                      {section.subHeader && (
                        <div style={{ marginLeft: "20px", fontWeight: "bold", fontSize: 17, textDecoration: "underline" }}>
                          {section.subHeader}
                        </div>
                      )}
                    </div>
                  </td>
                </tr>

                {/* Render Questions by Type */}
                {section.questions.map((q) => {
                  if (q.type === "MCQ") {
                    return <MCQQuestion key={q.id} data={q} />;
                  }
                  if (q.type === "Rearrange") {
                    return <RearrangeQuestion key={q.id} data={q} />;
                  }
                  if (q.type === "Rewrite") {
                    return <RewriteQuestion key={q.id} data={q} />;
                  }
                  return null;
                })}

                {/* Group TrueFalse in a single row if present */}
                {section.questions.some(q => q.type === "TrueFalse") && (
                  <tr>
                    <td colSpan={3} style={{ border: "1px solid #000", padding: 8 }}>
                      <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <tbody>
                          <tr>
                            {section.questions.filter(q => q.type === "TrueFalse").map(q => (
                              <TrueFalseCell key={q.id} data={q as TrueFalseQuestionData} />
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                )}

                {/* Render WordBank (Image Matching) */}
                {section.questions.some(q => q.type === "ImageWordBank") && (
                  <ImageWordBankQuestion key={section.id} data={section.questions.find(q => q.type === "ImageWordBank") as ImageWordBankQuestionData} />
                )}

                {/* Render Missing Letters */}
                {section.questions.some(q => q.type === "MissingLetter") && (
                  <tr>
                    <td colSpan={3} style={{ border: "1px solid #000", padding: 8 }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", border: "2px solid #000" }}>
                        <tbody>
                          <tr>
                            {section.questions.filter(q => q.type === "MissingLetter").flatMap(q => {
                              const data = q as MissingLetterQuestionData;
                              return data.items.map((item, i) => {
                                const options = data.lettersBank.map((l, lIdx) => ({ id: `${l}-${lIdx}`, letter: l }));
                                const correctOption = options.find(o => o.letter === item.correctLetter);
                                const otherOption = options.find(o => o.letter !== item.correctLetter);
                                const cellOptions = [correctOption!, otherOption!].sort((a, b) => a.letter.localeCompare(b.letter));

                                return (
                                  <MissingLetterCell
                                    key={i}
                                    img={item.img}
                                    prefix={item.prefix}
                                    suffix={item.suffix}
                                    options={cellOptions}
                                    correctId={correctOption!.id}
                                    explanation={{ correctText: `الكلمة الصحيحة هي ${item.prefix}${item.correctLetter}${item.suffix}`, wrongText: "" }}
                                  />
                                );
                              });
                            })}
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
