import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import calendarApril from "@/assets/calendar_april.png";
import lateBoy from "@/assets/late_boy.png";
import ferrisWheel from "@/assets/ferris_wheel.png";
import excitedBoy from "@/assets/excited_boy.png";
import warningSign from "@/assets/warning_sign.png";
import calendarGrid from "@/assets/calendar_grid.png";
import excellentStars from "@/assets/excellent_stars.png";
import rainbow from "@/assets/rainbow.png";
import foodFestival from "@/assets/food-festival.png";
import mountain from "@/assets/mountain.png";
import luckyBoy from "@/assets/lucky-boy.png";
import ghost from "@/assets/ghost.png";

export const Route = createFileRoute("/english-g5")({
  head: () => ({
    meta: [
      { title: "English Exam Worksheet – Interactive" },
      { name: "description", content: "Interactive English exam worksheet with instant feedback and Arabic explanations." },
      { property: "og:title", content: "English Exam Worksheet – Interactive" },
      { property: "og:description", content: "Interactive English exam worksheet with instant feedback and Arabic explanations." },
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
  number: number;
  question: React.ReactNode;
  options: { label: string; text: string }[];
  correctIndex: number;
  explanation: ExplanationType;
};

type PictureQuestionData = {
  id: string;
  type: "Picture";
  img: string;
  options: { id: string; label: string; text: string }[];
  correctId: string;
  explanation: ExplanationType;
};

type MissingLetterQuestionData = {
  id: string;
  type: "MissingLetter";
  img: string;
  prefix: string;
  suffix: string;
  options: { id: string; letter: string }[];
  correctId: string;
  explanation: ExplanationType;
};

type WordBankQuestionData = {
  id: string;
  type: "WordBank";
  words: string[];
  questions: {
    id: string;
    number: number;
    textAfterBlank: string;
    correctWord: string;
    explanation: ExplanationType;
  }[];
};

type SectionData = {
  id: string;
  sectionNumber: string;
  sectionTitle: string;
  subHeader: React.ReactNode;
  questions: (MCQQuestionData | PictureQuestionData | MissingLetterQuestionData | WordBankQuestionData)[];
};

type QuizData = {
  title: string;
  sections: SectionData[];
};

/* =========================================
   2. MOCK DATA EXTRACTED FROM UI
   ========================================= */

const mockQuizData: QuizData = {
  title: "English Exam",
  sections: [
    // --- NEW TEST (From newly attached image) ---
    {
      id: "sec-general-questions",
      sectionNumber: "I.",
      sectionTitle: "General Questions:",
      subHeader: <>A- <u>Choose the correct answer:</u></>,
      questions: [
        {
          id: "gq1",
          type: "MCQ",
          number: 1,
          question: <>In which month is the Saudi National Day holiday?</>,
          options: [
            { label: "a-", text: "My birthday is in October." },
            { label: "b-", text: "It is in September." },
          ],
          correctIndex: 1,
          explanation: {
            correctText: "اليوم الوطني السعودي يوافق 23 من شهر سبتمبر (September).",
            wrongText: "الإجابة الأولى تتحدث عن عيد ميلاد في شهر أكتوبر ولا علاقة لها بالسؤال.",
          }
        },
        {
          id: "gq2",
          type: "MCQ",
          number: 2,
          question: <>What is your favorite interest?</>,
          options: [
            { label: "a-", text: "My favorite interest is playing the guitar." },
            { label: "b-", text: "I like it because it is fun." },
          ],
          correctIndex: 0,
          explanation: {
            correctText: "السؤال يسأل عن (ما هو) اهتمامك المفضل، والإجابة تذكر بوضوح (عزف الجيتار).",
            wrongText: "الإجابة الثانية تذكر سبباً (لأنها ممتعة) ولم تحدد ما هي الهواية.",
          }
        }
      ]
    },
    {
      id: "sec-controlled-writing",
      sectionNumber: "II.",
      sectionTitle: "Controlled Writing:",
      subHeader: <>A- <u>Fill in the blank with the word that has the same meaning:</u></>,
      questions: [
        {
          id: "cw1",
          type: "WordBank",
          words: ["tidy", "special", "noisy"],
          questions: [
            {
              id: "cw1-1",
              number: 1,
              textAfterBlank: " : something unique.",
              correctWord: "special",
              explanation: {
                correctText: "كلمة special (خاص أو مميز) تعني same as unique (فريد من نوعه).",
                wrongText: "الكلمات الأخرى تعني مرتب (tidy) أو مزعج (noisy)."
              }
            },
            {
              id: "cw1-2",
              number: 2,
              textAfterBlank: " : clean and organized.",
              correctWord: "tidy",
              explanation: {
                correctText: "كلمة tidy (مرتب) تعني same as clean and organized (نظيف ومنظم).",
                wrongText: "الكلمات الأخرى تعني مميز (special) أو مزعج (noisy)."
              }
            }
          ]
        }
      ]
    },
    {
      id: "sec-reading-short",
      sectionNumber: "III.",
      sectionTitle: "Reading short sentence:",
      subHeader: <>A- <u>Read the sentences then match them with the correct pictures:</u></>,
      questions: [
        {
          id: "rs1",
          type: "Picture",
          img: foodFestival,
          options: [
            { id: "rs1a", label: "a-", text: "They go to food festival." },
            { id: "rs1b", label: "b-", text: "They go to school." },
          ],
          correctId: "rs1a",
          explanation: {
            correctText: "الصورة تظهر مهرجاناً لبيع الطعام، مما يتوافق مع (food festival).",
            wrongText: "الصورة لا تظهر أطفالاً يذهبون إلى المدرسة (school).",
          }
        },
        {
          id: "rs2",
          type: "Picture",
          img: mountain,
          options: [
            { id: "rs2a", label: "a-", text: "It is a rainbow." },
            { id: "rs2b", label: "b-", text: "It is a mountain." },
          ],
          correctId: "rs2b",
          explanation: {
            correctText: "الصورة تظهر جبلاً شاهقاً (mountain).",
            wrongText: "لا يوجد قوس قزح (rainbow) في الصورة.",
          }
        },
        {
          id: "rs3",
          type: "Picture",
          img: luckyBoy,
          options: [
            { id: "rs3a", label: "a-", text: "He is lucky." },
            { id: "rs3b", label: "b-", text: "He is popular." },
          ],
          correctId: "rs3a",
          explanation: {
            correctText: "الولد يلعب بلعبة الحظ ويبدو سعيداً بفوزه، فهو محظوظ (lucky).",
            wrongText: "الكلمة popular تعني مشهور، ولا يوجد ما يدل عليها هنا.",
          }
        },
        {
          id: "rs4",
          type: "Picture",
          img: ghost,
          options: [
            { id: "rs4a", label: "a-", text: "It is frightening." },
            { id: "rs4b", label: "b-", text: "It is amazing." },
          ],
          correctId: "rs4a",
          explanation: {
            correctText: "الشبح في الصورة يُقصد به إخافة الناس، فهو مخيف (frightening).",
            wrongText: "الكلمة amazing تعني مدهش، وعادة لا تستخدم لوصف شبح.",
          }
        }
      ]
    },

    // --- OLD TEST ---
    {
      id: "sec-grammar",
      sectionNumber: "IV.",
      sectionTitle: "Grammar:",
      subHeader: <>A- <u>Choose the correct answer:</u></>,
      questions: [
        {
          id: "g1",
          type: "MCQ",
          number: 1,
          question: <>.................. <u>students</u> are in your class?</>,
          options: [
            { label: "a-", text: "How much" },
            { label: "b-", text: "How many" },
            { label: "c-", text: "How long" },
          ],
          correctIndex: 1,
          explanation: {
            correctText: "نستخدم (How many) للسؤال عن العدد للأسماء المعدودة، وكلمة (students) اسم جمع معدود.",
            wrongText: "(How much) للكميات غير المعدودة، و (How long) للسؤال عن المدة الزمنية أو الطول.",
          }
        },
        {
          id: "g2",
          type: "MCQ",
          number: 2,
          question: <>I ............. fruit with yogurt <u>yesterday</u>.</>,
          options: [
            { label: "a-", text: "eat" },
            { label: "b-", text: "eating" },
            { label: "c-", text: "ate" },
          ],
          correctIndex: 2,
          explanation: {
            correctText: "الجملة في زمن الماضي البسيط لوجود كلمة (yesterday)، لذا نستخدم التصريف الثاني للفعل (ate).",
            wrongText: "(eat) في المضارع، و (eating) تحتاج إلى فعل مساعد (am/is/are/was/were).",
          }
        },
        {
          id: "g3",
          type: "MCQ",
          number: 3,
          question: <>He <u>doesn't</u> ................. horror movie.</>,
          options: [
            { label: "a-", text: "watch" },
            { label: "b-", text: "watches" },
            { label: "c-", text: "watched" },
          ],
          correctIndex: 0,
          explanation: {
            correctText: "بعد الفعل المساعد (doesn't) في النفي، نستخدم الفعل في المصدر بدون أي إضافات (watch).",
            wrongText: "(watches) و (watched) أفعال مضافة لها نهايات ولا تأتي بعد (doesn't).",
          }
        },
        {
          id: "g4",
          type: "MCQ",
          number: 4,
          question: <>We ............. to have a picnic.</>,
          options: [
            { label: "a-", text: "wanting" },
            { label: "b-", text: "are wanting" },
            { label: "c-", text: "want" },
          ],
          correctIndex: 2,
          explanation: {
            correctText: "الفعل (want) من أفعال الشعور والحالة التي لا تُستخدم عادة في صيغة الاستمرار (ing)، ويأتي في المضارع البسيط.",
            wrongText: "(wanting) و (are wanting) صيغ مستمرة غير صحيحة هنا.",
          }
        }
      ]
    },
    {
      id: "sec-vocab",
      sectionNumber: "V.",
      sectionTitle: "Vocabulary:",
      subHeader: <>A- <u>Choose the correct answer:</u></>,
      questions: [
        {
          id: "v1",
          type: "Picture",
          img: calendarApril,
          options: [
            { id: "v1a", label: "a-", text: "date" },
            { id: "v1b", label: "b-", text: "year" },
          ],
          correctId: "v1a",
          explanation: {
            correctText: "الصورة تظهر تقويماً يشير إلى يوم 6، وهو ما يعبر عن التاريخ (date).",
            wrongText: "كلمة (year) تعني سنة، والصورة لا تركز على سنة كاملة.",
          }
        },
        {
          id: "v2",
          type: "Picture",
          img: lateBoy,
          options: [
            { id: "v2a", label: "a-", text: "early" },
            { id: "v2b", label: "b-", text: "late" },
          ],
          correctId: "v2b",
          explanation: {
            correctText: "الصورة تظهر ولداً يركض مسرعاً ويبدو عليه التوتر مع وجود ساعة، مما يدل على أنه متأخر (late).",
            wrongText: "كلمة (early) تعني مبكراً، وهو ما يعاكس حالة الولد في الصورة.",
          }
        },
        {
          id: "v3",
          type: "Picture",
          img: ferrisWheel,
          options: [
            { id: "v3a", label: "a-", text: "ride" },
            { id: "v3b", label: "b-", text: "origami" },
          ],
          correctId: "v3a",
          explanation: {
            correctText: "الصورة تظهر عجلة ملاهي، وهي نوع من جولات الركوب (ride) في مدن الملاهي.",
            wrongText: "كلمة (origami) تعني فن طي الورق الياباني، ولا علاقة لها بالصورة.",
          }
        },
        {
          id: "v4",
          type: "Picture",
          img: excitedBoy,
          options: [
            { id: "v4a", label: "a-", text: "nervous" },
            { id: "v4b", label: "b-", text: "excited" },
          ],
          correctId: "v4b",
          explanation: {
            correctText: "الصورة تظهر ولداً يقفز بابتسامة عريضة، مما يعبر عن شعوره بالحماس والسعادة (excited).",
            wrongText: "كلمة (nervous) تعني متوتر أو قلق، وهو ما لا يتوافق مع ملامح الفرح في الصورة.",
          }
        }
      ]
    },
    {
      id: "sec-orthography",
      sectionNumber: "VI.",
      sectionTitle: "Orthography:",
      subHeader: <>A- <u>Choose the correct missing letters:</u></>,
      questions: [
        {
          id: "o1",
          type: "MissingLetter",
          img: warningSign,
          prefix: "im",
          suffix: "ortant",
          options: [
            { id: "o1b", letter: "b" },
            { id: "o1p", letter: "p" },
          ],
          correctId: "o1p",
          explanation: {
            correctText: "الكلمة الصحيحة هي (important) وتعني مهم، والحرف الناقص هو (p).",
            wrongText: "استخدام الحرف (b) يغير الكلمة ولا يعطي معنى صحيحاً.",
          }
        },
        {
          id: "o2",
          type: "MissingLetter",
          img: calendarGrid,
          prefix: "",
          suffix: "alandar",
          options: [
            { id: "o2c", letter: "c" },
            { id: "o2k", letter: "k" },
          ],
          correctId: "o2c",
          explanation: {
            correctText: "الكلمة الصحيحة هي (calendar) وتعني تقويم، وتُكتب بحرف (c) في البداية.",
            wrongText: "استخدام الحرف (k) كتابة إملائية خاطئة لهذه الكلمة.",
          }
        },
        {
          id: "o3",
          type: "MissingLetter",
          img: excellentStars,
          prefix: "ex",
          suffix: "ellent",
          options: [
            { id: "o3c", letter: "c" },
            { id: "o3s", letter: "s" },
          ],
          correctId: "o3c",
          explanation: {
            correctText: "الكلمة الصحيحة هي (excellent) وتعني ممتاز، وتُكتب بحرف (c) بعد (ex).",
            wrongText: "استخدام الحرف (s) كتابة إملائية خاطئة.",
          }
        },
        {
          id: "o4",
          type: "MissingLetter",
          img: rainbow,
          prefix: "rain",
          suffix: "ow",
          options: [
            { id: "o4d", letter: "d" },
            { id: "o4b", letter: "b" },
          ],
          correctId: "o4b",
          explanation: {
            correctText: "الكلمة الصحيحة هي (rainbow) وتعني قوس قزح، وتتكون من شقين rain و bow.",
            wrongText: "استخدام الحرف (d) لا يشكل الكلمة الصحيحة.",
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
          <p style={{ margin: 0 }}>
            <strong>الإجابة الصحيحة:</strong> <span dir="ltr" style={{ display: "inline-block" }}>{correctAnswer}</span>
          </p>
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

function MCQQuestion({
  number,
  question,
  options,
  correctIndex,
  explanation,
}: {
  number: number;
  question: React.ReactNode;
  options: { label: string; text: string }[];
  correctIndex: number;
  explanation: ExplanationType;
}) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const correctOpt = options[correctIndex];
  
  // If only 2 options, we make them 50% width and span the rest.
  const isTwoOptions = options.length === 2;

  return (
    <>
      <tr>
        <td colSpan={3} style={{ border: "1px solid #000", padding: "6px 10px", fontFamily: "Calibri, sans-serif", fontWeight: 700 }}>
          {number}- {question}
        </td>
      </tr>
      <tr>
        {isTwoOptions ? (
          <>
            <MCQCell
              label={options[0].label}
              text={options[0].text}
              highlight={open && 0 === correctIndex}
              status={selected === 0 ? (0 === correctIndex ? "correct" : "incorrect") : "none"}
              onClick={() => setSelected(0)}
              isHalfWidth={true}
            />
            <MCQCell
              label={options[1].label}
              text={options[1].text}
              highlight={open && 1 === correctIndex}
              status={selected === 1 ? (1 === correctIndex ? "correct" : "incorrect") : "none"}
              onClick={() => setSelected(1)}
              isHalfWidth={true}
            />
            <td style={{ border: "1px solid #000", padding: 0, width: "0%" }}></td>
          </>
        ) : (
          options.map((o, i) => (
            <MCQCell
              key={i}
              label={o.label}
              text={o.text}
              highlight={open && i === correctIndex}
              status={selected === i ? (i === correctIndex ? "correct" : "incorrect") : "none"}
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
            correctText={explanation.correctText}
            wrongText={explanation.wrongText}
          />
        </td>
      </tr>
    </>
  );
}

function PictureCell({
  img,
  options,
  correctId,
  explanation,
}: {
  img: string;
  options: { id: string; label: string; text: string }[];
  correctId: string;
  explanation: ExplanationType;
}) {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const correctOption = options.find((o) => o.id === correctId);

  return (
    <td style={{ border: "1px solid #000", padding: 8, verticalAlign: "top", width: "25%" }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
        <img src={img} alt="" width={140} height={140} style={{ objectFit: "contain" }} loading="lazy" />
      </div>
      {options.map((o) => {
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
              padding: "3px 2px",
              background: bg,
              fontSize: 15.5,
              cursor: "pointer",
              transition: "background-color 0.2s",
            }}
          >
            {o.label} {o.text}
          </div>
        );
      })}
      <Explanation
        open={open}
        onToggle={setOpen}
        correctAnswer={correctOption ? <>{correctOption.label} {correctOption.text}</> : null}
        correctText={explanation.correctText}
        wrongText={explanation.wrongText}
      />
    </td>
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
    <td style={{ border: "1px solid #000", borderRight: "2px solid #000", padding: 0, verticalAlign: "top", width: "25%" }}>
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

function WordBankCell({
  words,
  questions,
}: {
  words: string[];
  questions: {
    id: string;
    number: number;
    textAfterBlank: string;
    correctWord: string;
    explanation: ExplanationType;
  }[];
}) {
  return (
    <>
      <tr>
        <td colSpan={3} style={{ border: "1px solid #000", padding: "16px" }}>
          <div style={{ 
            margin: "0 auto", 
            border: "2px solid #000", 
            padding: "8px 24px", 
            textAlign: "center", 
            width: "max-content", 
            fontWeight: "bold", 
            fontSize: 15.5,
            fontFamily: "Calibri, sans-serif"
          }}>
            {words.join(" \u2013 ")}
          </div>
        </td>
      </tr>
      {questions.map((q) => (
        <WordBankRow key={q.id} question={q} words={words} />
      ))}
    </>
  );
}

function WordBankRow({
  question,
  words,
}: {
  question: {
    id: string;
    number: number;
    textAfterBlank: string;
    correctWord: string;
    explanation: ExplanationType;
  };
  words: string[];
}) {
  const [open, setOpen] = useState(false);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);

  // We need to render the fill-in-the-blank text. If open or correct is selected, show it in yellow background
  const isCorrect = selectedWord === question.correctWord;
  const showCorrect = open || isCorrect;

  return (
    <>
      <tr>
        <td colSpan={3} style={{ border: "1px solid #000", padding: "12px 16px", fontSize: 15.5 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <span>{question.number}- </span>
            
            {/* The interactive blank space */}
            <div style={{ display: "flex", gap: "6px" }}>
              {words.map((word) => {
                const isThisCorrect = word === question.correctWord;
                const isHighlighted = open && isThisCorrect;
                
                let bg = "#f1f5f9";
                if (isHighlighted) bg = "#fff275";
                else if (selectedWord === word) {
                  bg = isThisCorrect ? "#fff275" : "#fca5a5";
                }

                // If showCorrect is true, we ONLY show the correct word filling the blank.
                if (showCorrect) {
                  if (!isThisCorrect) return null;
                  return (
                    <span key={word} style={{ background: "#fff275", padding: "0 8px", fontWeight: "bold", borderBottom: "1px solid #000" }}>
                      {word}
                    </span>
                  );
                }

                // Otherwise show interactive buttons for the blank
                return (
                  <button
                    key={word}
                    onClick={() => setSelectedWord(word)}
                    style={{
                      background: bg,
                      border: "1px solid #cbd5e1",
                      borderRadius: "4px",
                      padding: "2px 8px",
                      cursor: "pointer",
                      fontFamily: "Calibri, sans-serif",
                      fontSize: 15.5,
                      transition: "background 0.2s"
                    }}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
            
            <span>{question.textAfterBlank}</span>
          </div>
        </td>
      </tr>
      <tr>
        <td colSpan={3} style={{ border: "1px solid #000", padding: "4px 8px" }}>
          <Explanation
            open={open}
            onToggle={setOpen}
            correctAnswer={question.correctWord}
            correctText={question.explanation.correctText}
            wrongText={question.explanation.wrongText}
          />
        </td>
      </tr>
    </>
  );
}


/* =========================================
   4. DYNAMIC PAGE RENDERER
   ========================================= */

function ExamPage() {
  const thStyle: React.CSSProperties = {
    border: "1px solid #000",
    padding: "6px 10px",
    textAlign: "left",
    fontWeight: 700,
    fontFamily: "Calibri, sans-serif",
  };

  return (
    <div style={{ background: "#e5e7eb", minHeight: "100vh", padding: "24px 12px" }}>
      <div
        style={{
          maxWidth: 820,
          margin: "0 auto",
          background: "#fff",
          padding: "60px 48px",
          border: "1px solid #000",
          fontFamily: "Calibri, sans-serif",
          color: "#000",
          fontSize: 15.5,
          lineHeight: 1.4,
        }}
      >
        <ExamHeader pageId="english-g5" subject="اللغة الإنجليزية" grade="الخامس الابتدائي" time="ساعة ونصف" defaultTitle="اختبار الفترة الأولى لغة إنجليزية النموذج 1 العام الدراسي 1448 هـ" coloredTitlePart="النموذج 1" />
        <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #000" }}>
          <tbody>
            {mockQuizData.sections.map((section) => (
              <React.Fragment key={section.id}>
                
                {/* Section Header */}
                <tr>
                  <td colSpan={3} style={{ ...thStyle, paddingLeft: 24, marginTop: section.id === 'sec-grammar' ? 24 : 0 }}>
                    <span style={{ textDecoration: "underline" }}>
                      <strong>{section.sectionNumber}</strong>&nbsp;&nbsp;&nbsp;&nbsp;<strong>{section.sectionTitle}</strong>
                    </span>
                  </td>
                </tr>
                <tr>
                  <td colSpan={3} style={{ ...thStyle, paddingLeft: 48, fontWeight: 'normal' }}>
                    <span style={{ textDecoration: "underline" }}>
                      <strong>{section.subHeader}</strong>
                    </span>
                  </td>
                </tr>

                {/* Render MCQ Questions */}
                {section.questions.length > 0 && section.questions[0].type === "MCQ" && (
                  section.questions.map((q: any) => (
                    <MCQQuestion
                      key={q.id}
                      number={q.number}
                      question={q.question}
                      options={q.options}
                      correctIndex={q.correctIndex}
                      explanation={q.explanation}
                    />
                  ))
                )}

                {/* Render WordBank Questions */}
                {section.questions.length > 0 && section.questions[0].type === "WordBank" && (
                  <WordBankCell
                    words={section.questions[0].words}
                    questions={section.questions[0].questions}
                  />
                )}

                {/* Render Picture Questions */}
                {section.questions.length > 0 && section.questions[0].type === "Picture" && (
                  <tr>
                    <td colSpan={3} style={{ border: "1px solid #000", padding: 8 }}>
                      <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <tbody>
                          <tr>
                            {section.questions.map((q: any) => (
                              <PictureCell
                                key={q.id}
                                img={q.img}
                                options={q.options}
                                correctId={q.correctId}
                                explanation={q.explanation}
                              />
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                )}

                {/* Render Missing Letter Questions */}
                {section.questions.length > 0 && section.questions[0].type === "MissingLetter" && (
                  <tr>
                    <td colSpan={3} style={{ border: "1px solid #000", padding: 8 }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", border: "2px solid #000" }}>
                        <tbody>
                          <tr>
                            {section.questions.map((q: any) => (
                              <MissingLetterCell
                                key={q.id}
                                img={q.img}
                                prefix={q.prefix}
                                suffix={q.suffix}
                                options={q.options}
                                correctId={q.correctId}
                                explanation={q.explanation}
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
