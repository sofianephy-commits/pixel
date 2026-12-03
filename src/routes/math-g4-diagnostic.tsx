import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/math-g4-diagnostic")({
  head: () => ({
    meta: [
      { title: "Math Diagnostic Exam – Interactive" },
      { name: "description", content: "Interactive Arabic Math diagnostic exam worksheet." },
    ],
  }),
  component: MathExamPage,
});

/* =========================================
   1. TYPESCRIPT INTERFACES
   ========================================= */

type ExplanationType = {
  text: string;
};

type MathMCQData = {
  id: string;
  type: "MCQ";
  number: number | string;
  question: React.ReactNode;
  imageRenderer?: () => React.ReactNode;
  options: { letter: string; text: string }[];
  correctIndex: number;
  explanation: ExplanationType;
};

type SectionData = {
  id: string;
  sectionTitle: string;
  questions: MathMCQData[];
};

type QuizData = {
  title: string;
  sections: SectionData[];
};

/* =========================================
   2. QUIZ DATA
   ========================================= */

const mathQuizData: QuizData = {
  title: "اختبار تشخيصي رياضيات رابع ابتدائي نموذج١",
  sections: [
    {
      id: "sec-1",
      sectionTitle: "اختر الإجابة الصحيحة لكل مما يلي:",
      questions: [
        {
          id: "q1",
          type: "MCQ",
          number: "١",
          question: "بحسب إحصائيات عام ٢٠٠٧م بلغ عددُ سكانِ الوطنِ العربي ثلاثَ مئةٍ وثمانيةً وثلاثينَ مليونًا وستَّ مئةٍ واثنينِ وعشرين ألفًا، فإن عددُ السكانِ بالصيغةِ القياسيةِ هو:",
          options: [
            { letter: "أ", text: "٣٣٨٠٠٠٦٢٢" },
            { letter: "ب", text: "٣٣٨٦٢٢٠٠٠" },
            { letter: "ج", text: "٣٠٠٠٣٨٦٢٢" },
            { letter: "د", text: "٣٠٠٣٨٦٢٢٠" },
          ],
          correctIndex: 1,
          explanation: { text: "ثلاث مئة وثمانية وثلاثون مليونًا تعني ٣٣٨ في الملايين، وست مئة واثنان وعشرون ألفًا تعني ٦٢٢ في الألوف، فيكون العدد ٣٣٨٦٢٢٠٠٠." }
        },
        {
          id: "q2",
          type: "MCQ",
          number: "٢",
          question: (
            <span>
              الرقم المناسب في ⬜ لتصبح الجملة التالية صحيحة هو : <span dir="ltr" style={{ display: "inline-block", margin: "0 8px" }}>٥٩٢١⬜٦٢ &gt; ٦٢٣٥٩٢١</span>
            </span>
          ),
          options: [
            { letter: "أ", text: "١" },
            { letter: "ب", text: "٢" },
            { letter: "ج", text: "٣" },
            { letter: "د", text: "٤" },
          ],
          correctIndex: 3,
          explanation: { text: "لمقارنة العددين وجعل الطرف الأيمن أكبر، يجب أن يكون الرقم في منزلة عشرات الألوف أكبر من ٣، وهو الرقم ٤." }
        },
        {
          id: "q3",
          type: "MCQ",
          number: "٣",
          question: "إذا اشترى طلالٌ هاتفًا نقالاً بمبلغ ١٥٧٨ ريالاً، واشترى عبدُالله هاتفًا آخر بمبلغ ١٢٤٥ ريالاً، فإن ثمنُ هاتفِ طلالٍ يزيدُ على ثمنِ هاتفِ عبدِاللهِ بـ :",
          options: [
            { letter: "أ", text: "٣٣٢ ريالاً" },
            { letter: "ب", text: "٣٣٣ ريالاً" },
            { letter: "ج", text: "١٨٢٣ ريالاً" },
            { letter: "د", text: "٢٨٢٣ ريالاً" },
          ],
          correctIndex: 1,
          explanation: { text: "لمعرفة الزيادة نقوم بالطرح: ١٥٧٨ - ١٢٤٥ = ٣٣٣ ريالاً." }
        },
        {
          id: "q4",
          type: "MCQ",
          number: "٤",
          question: (
            <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
              <span>ناتج الجمع التالي يساوي :</span>
              <div style={{ display: "flex", alignItems: "flex-end", fontSize: 24, fontFamily: "Calibri, sans-serif" }} dir="ltr">
                <div style={{ display: "flex", flexDirection: "row-reverse" }}>
                  {[
                    { t: "٢", b: "٤" },
                    { t: "٣", b: "١" },
                    { t: "٦", b: "٨" },
                    { t: "٢", b: "٧" },
                  ].map((col, i) => (
                    <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 24, borderBottom: "2px solid #000", paddingBottom: 4 }}>
                      <div>{col.t}</div>
                      <div>{col.b}</div>
                    </div>
                  ))}
                </div>
                <div style={{ width: 28, textAlign: "center", fontWeight: "bold", borderBottom: "2px solid #000", paddingBottom: 4 }}>+</div>
              </div>
            </div>
          ),
          options: [
            { letter: "أ", text: "٩٤٤٦" },
            { letter: "ب", text: "١٠٤٤٦" },
            { letter: "ج", text: "١٠٥٤٦" },
            { letter: "د", text: "٩١٤٤٦" },
          ],
          correctIndex: 1,
          explanation: { text: "بجمع الآحاد ٢+٤=٦، العشرات ٣+١=٤، المئات ٦+٨=١٤ (نكتب ٤ ونرفع ١)، الألوف ١+٢+٧=١٠. المجموع الكلي هو ١٠٤٤٦." }
        },
        {
          id: "q5",
          type: "MCQ",
          number: "٥",
          question: "التمثيل بالأعمدة المجاور يمثل المكان المفضل لقضاء الإجازة لعددٍ من الطلاب. فإن المكان الذي فضّلهُ أقلُّ عددٍ من الطلاب هو:",
          imageRenderer: () => (
            <div style={{ margin: "16px auto", width: "100%", maxWidth: "500px", background: "#fff" }} dir="ltr">
              <svg viewBox="0 0 500 250" width="100%" height="100%" style={{ fontFamily: "Calibri, sans-serif" }}>
                <text x="250" y="25" textAnchor="middle" fontSize="18" fontWeight="bold">المكان المفضل لقضاء الإجازة</text>
                
                <text x="15" y="130" transform="rotate(-90 15,130)" textAnchor="middle" fontSize="16" fontWeight="bold">عدد الطلاب</text>
              
                {Array.from({ length: 11 }).map((_, i) => {
                  const val = 10 - i;
                  const arabicVals = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩','١٠'];
                  const y = 40 + i * (180 / 10);
                  return (
                    <g key={i}>
                      <text x="50" y={y + 5} textAnchor="end" fontSize="14" fontWeight="bold">{arabicVals[val]}</text>
                      <line x1="60" y1={y} x2="480" y2={y} stroke="#000" strokeWidth={i === 10 ? 2 : 1} />
                    </g>
                  );
                })}
                
                <rect x="60" y="40" width="420" height="180" fill="none" stroke="#000" strokeWidth="2" />
                
                {[
                  { name: "الطائف", val: 7 },
                  { name: "الباحة", val: 2 },
                  { name: "أبها", val: 9 },
                  { name: "حائل", val: 1 },
                  { name: "الخبر", val: 3 },
                ].map((item, j) => {
                  const xCenter = 60 + j * 84 + 42;
                  const barHeight = item.val * (180 / 10);
                  const yTop = 40 + 180 - barHeight;
                  return (
                    <g key={j}>
                      <rect x={xCenter - 15} y={yTop} width="30" height={barHeight} fill="#222" />
                      <text x={xCenter} y="240" textAnchor="middle" fontSize="14" fontWeight="bold">{item.name}</text>
                    </g>
                  );
                })}
              </svg>
            </div>
          ),
          options: [
            { letter: "أ", text: "الباحة" },
            { letter: "ب", text: "أبها" },
            { letter: "ج", text: "الطائف" },
            { letter: "د", text: "حائل" },
          ],
          correctIndex: 3,
          explanation: { text: "من التمثيل البياني، نلاحظ أن أقصر عمود يمثل (حائل) بقيمة ١، حيث فضلها أقل عدد من الطلاب." }
        },
        {
          id: "q6",
          type: "MCQ",
          number: "٦",
          question: "في مزرعة أحمد ٢٥ صفًّا من الطماطم، و ٤٠ صفًّا من الفاصولياء، فإن الجملة العددية التي تمثل عدد الصفوف في المزرعة هي:",
          options: [
            { letter: "أ", text: "٢٥ + ٤٠ = ٦٠" },
            { letter: "ب", text: "٢٥ + ٤٠ = ٦٥" },
            { letter: "ج", text: "٤٠ - ٢٥ = ١٥" },
            { letter: "د", text: "٢٥ + ٤٠ = ٧٥" },
          ],
          correctIndex: 1,
          explanation: { text: "لإيجاد المجموع الكلي للصفوف نجمع ٢٥ + ٤٠. ناتج الجمع الصحيح هو ٦٥." }
        },
        {
          id: "q7",
          type: "MCQ",
          number: "٧",
          question: "إذا كانَ عدد الطلاب المسجلين في النادي العلمي لإحدى المدارس في العام الماضي ٧٨ طالبًا، وأصبح عددهم في هذا العام ٩٤ طالبًا، فإن العبارة العددية التي تمثل الزيادة في عدد أعضاء النادي العلمي هي:",
          options: [
            { letter: "أ", text: "٩٤ - ٧٨" },
            { letter: "ب", text: "١٦ + ٩٤" },
            { letter: "ج", text: "٧٨ - ١٦" },
            { letter: "د", text: "٧٨ + ٩٤" },
          ],
          correctIndex: 0,
          explanation: { text: "لإيجاد مقدار الزيادة، نطرح العدد القديم من العدد الجديد: ٩٤ - ٧٨." }
        },
        {
          id: "q8",
          type: "MCQ",
          number: "٨",
          question: (
            <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
              <span>ناتج الضرب التالي يساوي :</span>
              <div style={{ display: "flex", alignItems: "flex-end", fontSize: 24, fontFamily: "Calibri, sans-serif" }} dir="ltr">
                <div style={{ display: "flex", flexDirection: "row-reverse" }}>
                  {[
                    { t: "٢", b: "٣" },
                    { t: "٦", b: "١" },
                    { t: "٥", b: "\u00A0" },
                  ].map((col, i) => (
                    <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 24, borderBottom: "2px solid #000", paddingBottom: 4 }}>
                      <div>{col.t}</div>
                      <div>{col.b}</div>
                    </div>
                  ))}
                </div>
                <div style={{ width: 28, textAlign: "center", fontWeight: "bold", borderBottom: "2px solid #000", paddingBottom: 4 }}>×</div>
              </div>
            </div>
          ),
          options: [
            { letter: "أ", text: "٢٢٤٨" },
            { letter: "ب", text: "٥٦٠٦" },
            { letter: "ج", text: "٧٣٠٦" },
            { letter: "د", text: "٧٦٠٦" },
          ],
          correctIndex: 2,
          explanation: { text: "بضرب ٣ × ٥٦٢ = ١٦٨٦، وضرب ١٠ × ٥٦٢ = ٥٦٢٠. بجمع الناتجين ١٦٨٦ + ٥٦٢٠ = ٧٣٠٦." }
        },
        {
          id: "q9",
          type: "MCQ",
          number: "٩",
          question: "عدد الأوجه والأحرف والرؤوس للشكل المجاور تساوي :",
          imageRenderer: () => (
            <div style={{ margin: "16px auto", width: "100px", height: "100px" }}>
              <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%", stroke: "#000", strokeWidth: 1.5, fill: "none", strokeLinejoin: "round" }}>
                <line x1="50" y1="10" x2="10" y2="60" />
                <line x1="50" y1="10" x2="90" y2="60" />
                <line x1="50" y1="10" x2="50" y2="90" />
                <line x1="10" y1="60" x2="50" y2="90" />
                <line x1="90" y1="60" x2="50" y2="90" />
                <line x1="10" y1="60" x2="90" y2="60" strokeDasharray="4" />
                <polygon points="50,10 10,60 50,90" fill="rgba(0,0,0,0.05)" />
              </svg>
            </div>
          ),
          options: [
            { letter: "أ", text: "٣ أوجه، ٣ أحرف، رأس واحد." },
            { letter: "ب", text: "٤ أوجه، ٦ أحرف، ٤ رؤوس." },
            { letter: "ج", text: "٣ أوجه، ٥ أحرف، ٣ رؤوس." },
            { letter: "د", text: "٤ أوجه، ٧ أحرف، ٣ رؤوس." },
          ],
          correctIndex: 1,
          explanation: { text: "الشكل هو هرم ثلاثي، له ٤ أوجه (قاعدة مثلثة و٣ أوجه جانبية)، و٦ أحرف، و٤ رؤوس." }
        },
        {
          id: "q10",
          type: "MCQ",
          number: "١٠",
          question: "الشكل ثلاثي الأبعاد الذي يمكن تكوينه من المخطط التالي هو :",
          imageRenderer: () => (
            <div style={{ margin: "16px auto", width: "120px", height: "160px" }}>
              <svg viewBox="0 0 120 160" style={{ width: "100%", height: "100%", stroke: "#000", strokeWidth: 1.5, fill: "none" }}>
                <rect x="40" y="0" width="40" height="40" />
                <rect x="0" y="40" width="40" height="40" />
                <rect x="40" y="40" width="40" height="40" />
                <rect x="80" y="40" width="40" height="40" />
                <rect x="40" y="80" width="40" height="40" />
                <rect x="40" y="120" width="40" height="40" />
                
                <line x1="40" y1="40" x2="80" y2="40" strokeDasharray="4" />
                <line x1="40" y1="80" x2="80" y2="80" strokeDasharray="4" />
                <line x1="40" y1="120" x2="80" y2="120" strokeDasharray="4" />
                <line x1="40" y1="40" x2="40" y2="80" strokeDasharray="4" />
                <line x1="80" y1="40" x2="80" y2="80" strokeDasharray="4" />
              </svg>
            </div>
          ),
          options: [
            { letter: "أ", text: "مخروط" },
            { letter: "ب", text: "منشور ثلاثي" },
            { letter: "ج", text: "أسطوانة" },
            { letter: "د", text: "مكعب" },
          ],
          correctIndex: 3,
          explanation: { text: "المخطط مكون من ٦ مربعات متطابقة، وعند طيها تشكل مكعباً." }
        },
      ],
    },
  ],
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

function MathExplanation({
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

function MathMCQCell({
  letter,
  text,
  highlight,
  onClick,
}: {
  letter: string;
  text: string;
  highlight: boolean;
  onClick: () => void;
}) {
  return (
    <React.Fragment>
      <td
        onClick={onClick}
        style={{
          border: "1px solid #000",
          padding: "6px",
          textAlign: "center",
          fontWeight: "bold",
          width: "5%",
          cursor: "pointer",
        }}
      >
        {letter}
      </td>
      <td
        onClick={onClick}
        style={{
          border: "1px solid #000",
          padding: "6px",
          textAlign: "center",
          width: "20%",
          cursor: "pointer",
          transition: "border 0.2s",
        }}
      >
        <div style={{
          border: highlight ? "3px solid #dc2626" : "3px solid transparent",
          display: "inline-block",
          padding: "2px 8px"
        }}>
          {text}
        </div>
      </td>
    </React.Fragment>
  );
}

function MathMCQ({ data }: { data: MathMCQData }) {
  const { open, setOpen } = useInteractive();
  const [selected, setSelected] = useState<number | null>(null);

  const correctOpt = data.options[data.correctIndex];

  return (
    <div style={{ position: "relative" }}>
      <ShowAnswerButton open={open} setOpen={setOpen} />
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 0 }}>
        <tbody>
          <tr>
            <td colSpan={8} style={{ border: "1px solid #000", padding: "6px 12px", paddingLeft: "110px", fontWeight: "bold" }}>
              {data.number}- {data.question}
              {data.imageRenderer && data.imageRenderer()}
            </td>
          </tr>
          <tr>
            {data.options.map((o, i) => (
              <MathMCQCell
                key={i}
                letter={o.letter}
                text={o.text}
                highlight={(open && i === data.correctIndex) || (selected === i && i === data.correctIndex)}
                onClick={() => setSelected(i)}
              />
            ))}
          </tr>
        </tbody>
      </table>
      <MathExplanation
        open={open}
        correctLetter={correctOpt.letter}
        correctText={correctOpt.text}
        explanationText={data.explanation.text}
      />
    </div>
  );
}


/* =========================================
   4. DYNAMIC PAGE RENDERER
   ========================================= */

function MathExamPage() {
  const thStyle: React.CSSProperties = {
    border: "1px solid #000",
    padding: "8px 12px",
    background: "#f1f5f9",
    fontWeight: "bold",
  };

  return (
    <div style={{ background: "#e2e8f0", minHeight: "100vh", padding: "24px 12px" }} dir="rtl">
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          background: "#fff",
          padding: "40px",
          border: "1px solid #000",
          fontFamily: "Calibri, sans-serif",
          color: "#000",
          fontSize: 15.5,
          lineHeight: 1.6,
        }}
      >
        <ExamHeader pageId="math-g4-diagnostic" subject="الرياضيات" grade="الرابع الابتدائي" time="ساعة ونصف" defaultTitle="اختبار تشخيصي رياضيات رابع ابتدائي" coloredTitlePart="نموذج١" />
        {mathQuizData.sections.map((section) => (
          <div key={section.id} style={{ marginBottom: 24 }}>
            <div style={{ ...thStyle }}>{section.sectionTitle}</div>
            
            <div style={{ display: "flex", flexDirection: "column" }}>
              {section.questions.map((q) => {
                if (q.type === "MCQ") {
                  return <MathMCQ key={q.id} data={q} />;
                }
                return null;
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
