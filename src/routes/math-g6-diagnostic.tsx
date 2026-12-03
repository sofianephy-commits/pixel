import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line } from "recharts";

export const Route = createFileRoute("/math-g6-diagnostic")({
  component: MathExamPage,
});

/* =========================================
   1. TYPESCRIPT INTERFACES
   ========================================= */

type ExplanationType = {
  text: React.ReactNode;
};

type MathMCQData = {
  id: string;
  type: "MCQ";
  number: number | string;
  question: React.ReactNode;
  options: { letter: string; text: string | React.ReactNode }[];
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
   2. MOCK DATA EXTRACTED FROM IMAGES
   ========================================= */

const toArabicNumerals = (num: number | string) => {
  const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num).replace(/[0-9]/g, (w) => arabicNumbers[+w]);
};

function MathFraction({ num, den }: { num: React.ReactNode; den: React.ReactNode }) {
  return (
    <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle", margin: "0 4px" }}>
      <span style={{ borderBottom: "1.5px solid currentColor", padding: "0 4px", lineHeight: 1.1 }}>{num}</span>
      <span style={{ lineHeight: 1.1, paddingTop: "2px" }}>{den}</span>
    </div>
  );
}

function MixedNumber({ whole, num, den }: { whole: React.ReactNode; num: React.ReactNode; den: React.ReactNode }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 4, direction: "rtl" }}>
      <span style={{ fontSize: "1.2em", fontWeight: "bold" }}>{whole}</span>
      <MathFraction num={num} den={den} />
    </div>
  );
}

const q3Data = [
  { name: 'محمد', value: 15 },
  { name: 'سعد', value: 10 },
  { name: 'خالد', value: 20 },
  { name: 'فهد', value: 5 },
];

const q4Data = [
  { day: '١', temp: 7 },
  { day: '٢', temp: 6 },
  { day: '٣', temp: 8 },
  { day: '٤', temp: 9 },
  { day: '٥', temp: 10 },
  { day: '٦', temp: 9 },
  { day: '٧', temp: 11 },
];

const mathQuizData: QuizData = {
  title: "اختبار تشخيصي رياضيات",
  sections: [
    {
      id: "sec-1",
      sectionTitle: "اختر الإجابة الصحيحة فيما يلي :",
      questions: [
        {
          id: "q1",
          type: "MCQ",
          number: "١",
          question: "تحليل العدد ٣٦ إلى عوامله الأولية يكتب على الصورة :",
          options: [
            { letter: "أ", text: "٢ × ٢ × ٣ × ٣" },
            { letter: "ب", text: "٣ × ٣ × ٤" },
            { letter: "ج", text: "١٢ × ٣" },
            { letter: "د", text: "٦ × ٦" },
          ],
          correctIndex: 0,
          explanation: { text: "٣٦ = ٤ × ٩ = ٢ × ٢ × ٣ × ٣. العوامل الأولية لا تتضمن أعداداً غير أولية مثل ٤ أو ٦ أو ١٢." }
        },
        {
          id: "q2",
          type: "MCQ",
          number: "٢",
          question: "العدد الأولي بين الأعداد التالية هو :",
          options: [
            { letter: "أ", text: "٩" },
            { letter: "ب", text: "١٣" },
            { letter: "ج", text: "٢١" },
            { letter: "د", text: "٢٨" },
          ],
          correctIndex: 1,
          explanation: { text: "العدد الأولي له قاسمان فقط: الواحد ونفسه. ١٣ عدد أولي، بينما ٩ و ٢١ و ٢٨ لها قواسم أخرى." }
        },
        {
          id: "q3",
          type: "MCQ",
          number: "٣",
          question: (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>الشكل الآتي يمثل عدد الساعات التي قضاها محمد وأصدقاؤه في المركز خلال أسبوع واحد</div>
              <div style={{ textAlign: "center", fontWeight: "bold", color: "#166534", fontSize: 18 }}>الزمن المنقضي داخل المركز الرياضي</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", textAlign: "center", fontWeight: "bold", fontSize: 16 }}>
                  عدد الساعات
                </div>
                <div style={{ height: 250, width: "100%", maxWidth: 400, direction: "ltr" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={q3Data} margin={{ left: -20, right: 10, top: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#94a3b8" />
                      <XAxis dataKey="name" axisLine={{ stroke: "#000" }} tickLine={false} tick={{ fill: '#000', fontWeight: 'bold' }} />
                      <YAxis ticks={[0, 5, 10, 15, 20, 25, 30, 35]} tickFormatter={toArabicNumerals} axisLine={{ stroke: "#000" }} tickLine={false} tick={{ fill: '#000', fontWeight: 'bold' }} domain={[0, 35]} />
                      <RechartsTooltip formatter={(value) => [toArabicNumerals(value as number), 'عدد الساعات']} />
                      <Bar dataKey="value" fill="#4f81bd" barSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div style={{ textAlign: "center", fontWeight: "bold", marginTop: -10 }}>الاسم</div>
              <div>الجملة التي تتفق مع هذه البيانات هي :</div>
            </div>
          ),
          options: [
            { letter: "أ", text: "قضى محمد زمناً أكثر من أصدقائه" },
            { letter: "ب", text: "قضى خالد ضعف الزمن الذي قضاه سعد" },
            { letter: "ج", text: "قضى سعد ١٥ ساعة تقريباً" },
            { letter: "د", text: "قضى محمد ضعف الزمن الذي قضاه فهد" },
          ],
          correctIndex: 1,
          explanation: { text: "من التمثيل البياني، نجد أن عمود (خالد) يصل إلى ٢٠ وعمود (سعد) يصل إلى ١٠، وبذلك يكون خالد قد قضى ضعف الزمن الذي قضاه سعد." }
        },
        {
          id: "q4",
          type: "MCQ",
          number: "٤",
          question: (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>يوضح التمثيل بالخطوط التالي درجات الحرارة خلال أسبوع ، اليوم الذي كانت درجة الحرارة ٦ درجات هو اليوم :</div>
              <div style={{ textAlign: "center", fontWeight: "bold", fontSize: 16 }}>درجات الحرارة في إحدى المدن خلال أسبوع</div>
              <div style={{ height: 250, width: "100%", maxWidth: 450, margin: "0 auto", direction: "ltr", border: "2px solid #64748b", padding: 10, paddingTop: 20 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={q4Data} margin={{ left: -20, right: 10 }}>
                    <CartesianGrid stroke="#64748b" />
                    <XAxis dataKey="day" axisLine={{ stroke: "#000" }} tickLine={false} tick={{ fill: '#000', fontWeight: 'bold' }} />
                    <YAxis ticks={[0, 2, 4, 6, 8, 10, 12, 14]} tickFormatter={toArabicNumerals} axisLine={{ stroke: "#000" }} tickLine={false} tick={{ fill: '#000', fontWeight: 'bold' }} domain={[0, 14]} />
                    <RechartsTooltip formatter={(value) => [toArabicNumerals(value as number), 'درجة الحرارة']} />
                    <Line type="linear" dataKey="temp" stroke="#b91c1c" strokeWidth={2} dot={{ r: 4, fill: '#b91c1c' }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          ),
          options: [
            { letter: "أ", text: "الأول" },
            { letter: "ب", text: "الثاني" },
            { letter: "ج", text: "الثالث" },
            { letter: "د", text: "الرابع" },
          ],
          correctIndex: 1,
          explanation: { text: "بالنظر إلى الرسم البياني، نجد أن النقطة التي تقع على خط درجة الحرارة ٦ تقابل اليوم الثاني (٢) على المحور الأفقي." }
        },
        {
          id: "q5",
          type: "MCQ",
          number: "٥",
          question: "اشترى أحمد حذاء بمبلغ ٣٤,٧٥ ريالاً ، و بنطالاً بمبلغ ٢١,٥ ريالاً . المبلغ الكلي الذي دفعه أحمد بالريالات هو :",
          options: [
            { letter: "أ", text: "١٣,٢٥" },
            { letter: "ب", text: "٥٦,٢٥" },
            { letter: "ج", text: "١٣٢,٥" },
            { letter: "د", text: "٥٦٢,٥" },
          ],
          correctIndex: 1,
          explanation: { text: "٣٤,٧٥ + ٢١,٥٠ = ٥٦,٢٥ ريالاً." }
        },
        {
          id: "q6",
          type: "MCQ",
          number: "٦",
          question: "اذا كانت أ = ٨ ، ب = ٤,٢٥ فإن قيمة أ - ب تساوي :",
          options: [
            { letter: "أ", text: "١٢,٢٥" },
            { letter: "ب", text: "٤,٧٥" },
            { letter: "ج", text: "٤,٢٥" },
            { letter: "د", text: "٣,٧٥" },
          ],
          correctIndex: 3,
          explanation: { text: "٨,٠٠ - ٤,٢٥ = ٣,٧٥" }
        },
        {
          id: "q7",
          type: "MCQ",
          number: "٧",
          question: "ناتج ضرب ٧,٢ × ٢,١ يساوي :",
          options: [
            { letter: "أ", text: "٢,١٦" },
            { letter: "ب", text: "١٤,٢" },
            { letter: "ج", text: "١٤,٣" },
            { letter: "د", text: "١٥,١٢" },
          ],
          correctIndex: 3,
          explanation: { text: "٧٢ × ٢١ = ١٥١٢، وبما أن لدينا منزلتين عشريتين (واحدة في كل عدد) فالناتج ١٥,١٢." }
        },
        {
          id: "q8",
          type: "MCQ",
          number: "٨",
          question: "انخفض سعر سهم إحدى الشركات بمقدار ٠,٦ نقطة في نهاية أسبوع التداول، يكتب هذا الانخفاض على شكل كسر اعتيادي في أبسط صورة على الشكل :",
          options: [
            { letter: "أ", text: <MathFraction num="٦" den="١٠" /> },
            { letter: "ب", text: <MathFraction num="٣" den="٥" /> },
            { letter: "ج", text: <MathFraction num="٦" den="١٠٠" /> },
            { letter: "د", text: <MathFraction num="٤" den="٥" /> },
          ],
          correctIndex: 1,
          explanation: { text: (
            <React.Fragment>
              <span>٠,٦ تكتب</span>
              <MathFraction num="٦" den="١٠" />
              <span>، وبتبسيط الكسر (بقسمة البسط والمقام على ٢) نحصل على</span>
              <MathFraction num="٣" den="٥" />
              <span>.</span>
            </React.Fragment>
          ) }
        },
        {
          id: "q9",
          type: "MCQ",
          number: "٩",
          question: "يكتب الكسر العشري ٣,٧٥ بصورة عدد كسري في أبسط صورة كالتالي :",
          options: [
            { letter: "أ", text: <MixedNumber whole="٣" num="٣" den="٤" /> },
            { letter: "ب", text: <MixedNumber whole="٣" num="٥٧" den="١٠" /> },
            { letter: "ج", text: <MixedNumber whole="٣" num="١" den="٢" /> },
            { letter: "د", text: <MixedNumber whole="٣" num="١" den="٤" /> },
          ],
          correctIndex: 0,
          explanation: { text: (
            <React.Fragment>
              <span>٣,٧٥ تعني</span>
              <MixedNumber whole="٣" num="٧٥" den="١٠٠" />
              <span>. بتبسيط</span>
              <MathFraction num="٧٥" den="١٠٠" />
              <span>(بقسمة البسط والمقام على ٢٥) نحصل على</span>
              <MathFraction num="٣" den="٤" />
              <span>، فيكون العدد الكسري</span>
              <MixedNumber whole="٣" num="٣" den="٤" />
              <span>.</span>
            </React.Fragment>
          ) }
        },
        {
          id: "q10",
          type: "MCQ",
          number: "١٠",
          question: (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span>ناتج قسمة</span>
              <div style={{ display: "flex", alignItems: "center", gap: 8, direction: "rtl", fontWeight: "bold" }}>
                <MathFraction num="٤" den="٥" />
                <span>÷</span>
                <MixedNumber whole="٣" num="١" den="٥" />
              </div>
              <span>يساوي :</span>
            </div>
          ),
          options: [
            { letter: "أ", text: <MathFraction num="٢" den="٧" /> },
            { letter: "ب", text: <MathFraction num="٨" den="٢٥" /> },
            { letter: "ج", text: <MathFraction num="٣" den="٤" /> },
            { letter: "د", text: <MathFraction num="١" den="٤" /> },
          ],
          correctIndex: 3,
          explanation: { text: (
            <React.Fragment>
              <span>نرفع العدد الكسري:</span>
              <MixedNumber whole="٣" num="١" den="٥" />
              <span>=</span>
              <MathFraction num="١٦" den="٥" />
              <span>. ثم نقلب الكسر الثاني للقسمة:</span>
              <MathFraction num="٤" den="٥" />
              <span>×</span>
              <MathFraction num="٥" den="١٦" />
              <span>=</span>
              <MathFraction num="٢٠" den="٨٠" />
              <span>=</span>
              <MathFraction num="١" den="٤" />
              <span>.</span>
            </React.Fragment>
          ) }
        }
      ],
    },
  ],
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
        fontFamily: "Calibri, sans-serif",
        zIndex: 10
      }}
    >
      {open ? "إخفاء الإجابة ▲" : "عرض الإجابة ▼"}
    </button>
  );
}

// Math Explanation Component (Beige Box)
function MathExplanation({
  open,
  correctLetter,
  correctText,
  explanationText,
}: {
  open: boolean;
  correctLetter: string;
  correctText: React.ReactNode;
  explanationText: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      style={{
        padding: "12px 16px",
        border: "1px solid #e2e8f0",
        background: "#fffdf5",
        fontSize: 15.5,
        lineHeight: 1.8,
        color: "#1e293b",
        marginTop: -1,
        borderBottom: "1px solid #000",
        borderLeft: "1px solid #000",
        borderRight: "1px solid #000",
      }}
    >
      <div style={{ margin: 0, fontWeight: "bold", display: "flex", alignItems: "center", gap: 4, flexWrap: "wrap" }}>
        <span>الإجابة الصحيحة: {correctLetter} -</span>
        {correctText}
      </div>
      <div style={{ margin: "6px 0 0 0", display: "flex", alignItems: "center", gap: 4, flexWrap: "wrap" }}>
        <strong>الشرح:</strong> {explanationText}
      </div>
    </div>
  );
}

// Math MCQ Component
function MathMCQCell({
  letter,
  text,
  highlight,
  onClick,
}: {
  letter: string;
  text: React.ReactNode;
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
          backgroundColor: "#f8fafc"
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
          padding: "4px 12px",
          borderRadius: 4,
          color: highlight ? "#dc2626" : "inherit",
          fontWeight: highlight ? "bold" : "normal"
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
    <div style={{ position: "relative", marginBottom: 24 }}>
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 0, border: "1px solid #000" }}>
        <tbody>
          <tr>
            <td colSpan={8} style={{ border: "1px solid #000", padding: "16px", paddingLeft: "110px", fontWeight: "bold", position: "relative" }}>
              <div style={{ display: "flex", gap: 8 }}>
                <span style={{ minWidth: 24 }}>{data.number}-</span>
                <div style={{ flex: 1 }}>{data.question}</div>
              </div>
              <ShowAnswerButton open={open} setOpen={setOpen} />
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
    padding: "10px 16px",
    background: "#f1f5f9",
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 16
  };

  return (
    <div style={{ background: "#e2e8f0", minHeight: "100vh", padding: "24px 12px" }} dir="rtl">
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          background: "#fff",
          padding: "40px",
          border: "2px solid #000",
          fontFamily: "Calibri, sans-serif",
          color: "#000",
          fontSize: 15.5,
          lineHeight: 1.8,
        }}
      >
        <ExamHeader pageId="math-g6-diagnostic" subject="الرياضيات" grade="السادس الابتدائي" time="ساعة" defaultTitle="اختبار تشخيصي رياضيات" coloredTitlePart="رياضيات" />
        {mathQuizData.sections.map((section) => (
          <div key={section.id} style={{ marginBottom: 40 }}>
            {/* Section Header */}
            <div style={{ ...thStyle }}>{section.sectionTitle}</div>
            
            {/* Render Questions based on type */}
            <div style={{ display: "flex", flexDirection: "column" }}>
              {section.questions.map((q) => {
                if (q.type === "MCQ") return <MathMCQ key={q.id} data={q} />;
                return null;
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
