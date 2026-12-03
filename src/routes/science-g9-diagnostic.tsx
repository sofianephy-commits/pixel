import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/science-g9-diagnostic")({
  head: () => ({
    meta: [
      { title: "الاختبار القبلي التشخيصي علوم ثالث متوسط" },
      { name: "description", content: "الاختبار القبلي التشخيصي لمقرر العلوم الصف الثالث متوسط - الفصل الدراسي الأول" },
    ],
  }),
  component: ScienceG9DiagnosticPage,
});

/* =========================================
   1. TYPES
   ========================================= */

type ScienceQuestion = {
  id: string;
  number: number;
  questionText: string;
  options: { letter: string; text: string }[];
  correctIndex: number;
  explanation: string;
};

/* =========================================
   2. QUESTIONS DATA
   ========================================= */

const questionsData: ScienceQuestion[] = [
  {
    id: "q1",
    number: 1,
    questionText: "أي العبارات الآتية تُعدّ ملاحظة علمية مباشرة وليست استنتاجاً؟",
    options: [
      { letter: "أ", text: "كتلة الصخرة تساوي ٤٥ جراماً" },
      { letter: "ب", text: "تشكل الصخر بفعل البراكين" },
      { letter: "ج", text: "الصخرة ستتفتت مستقبلاً بفعل التجوية" },
      { letter: "د", text: "الصخرة تحتوي على معادن نادرة" },
    ],
    correctIndex: 0,
    explanation: "الملاحظة المباشرة يتم تسجيلها بالحواس أو أدوات القياس مباشرة كقياس الكتلة (٤٥ جراماً)، بينما باقي الخيارات تمثل استنتاجات أو توقعات.",
  },
  {
    id: "q2",
    number: 2,
    questionText: "في تجربة لدراسة أثر درجة الحرارة في سرعة ذوبان السكر في الماء، يُعدّ المتغير التابع هو :",
    options: [
      { letter: "أ", text: "كمية الماء المستخدمة" },
      { letter: "ب", text: "سرعة ذوبان السكر" },
      { letter: "ج", text: "درجة حرارة الماء" },
      { letter: "د", text: "نوع الكأس الزجاجي" },
    ],
    correctIndex: 1,
    explanation: "المتغير التابع هو العامل المقاس الذي يتغير تبعاً لتغير المتغير المستقل؛ وهنا سرعة الذوبان هي التي تتأثر بدرجة الحرارة.",
  },
  {
    id: "q3",
    number: 3,
    questionText: "النقطة الواقعة على سطح الأرض مباشرة فوق بؤرة الزلزال تُسمّى :",
    options: [
      { letter: "أ", text: "المركز السطحي للزلزال" },
      { letter: "ب", text: "فوهة البركان" },
      { letter: "ج", text: "الصدع النشط" },
      { letter: "د", text: "الوشاح العلوي" },
    ],
    correctIndex: 0,
    explanation: "المركز السطحي للزلزال هو النقطة الواقعة على سطح الأرض مباشرة فوق البؤرة التي انطلقت منها الأمواج الزلزالية.",
  },
  {
    id: "q4",
    number: 4,
    questionText: "تتشكل السلاسل الجبلية الضخمة (مثل جبال الهيمالايا) عند حدود الصفائح :",
    options: [
      { letter: "أ", text: "المتباعدة" },
      { letter: "ب", text: "المتقاربة (تصادم قاري)" },
      { letter: "ج", text: "الانزلاقية" },
      { letter: "د", text: "التحويلية" },
    ],
    correctIndex: 1,
    explanation: "عند تصادم صفيحتين قاريتين في الحدود المتقاربة تنثني الصخور وترتفع للأعلى مكونة سلاسل جبلية عملاقة مثل جبال الهيمالايا.",
  },
  {
    id: "q5",
    number: 5,
    questionText: "عملية انتقال المواد عبر الغشاء البلازمي من منطقة التركيز المرتفع إلى المنخفض دون استهلاك طاقة تُسمّى :",
    options: [
      { letter: "أ", text: "النقل النشط" },
      { letter: "ب", text: "الانتشار" },
      { letter: "ج", text: "البلعمة" },
      { letter: "د", text: "الإخراج الخلوي" },
    ],
    correctIndex: 1,
    explanation: "الانتشار هو نوع من النقل السلبي تنتقل فيه الجزيئات من منطقة ذات تركيز عالٍ إلى منطقة ذات تركيز منخفض دون الحاجة لطاقة.",
  },
  {
    id: "q6",
    number: 6,
    questionText: "الناتج النهائي لعملية الانقسام المنصف (الاختزالي) لخلية تناسلية واحدة هو :",
    options: [
      { letter: "أ", text: "خليتان متماثلتان وراثياً" },
      { letter: "ب", text: "أربع خلايا أحادية الكروموسومات (1n)" },
      { letter: "ج", text: "خلية واحدة بلا نواة" },
      { letter: "د", text: "ثلاث خلايا مختلفة الحجم" },
    ],
    correctIndex: 1,
    explanation: "ينتج عن الانقسام المنصف ٤ خلايا جنسية (أمشاج) تحتوي كل منها على نصف عدد الكروموسومات الأصلي (1n).",
  },
  {
    id: "q7",
    number: 7,
    questionText: "الجزء المحدد من جزيء DNA الذي يحمل التعليمات الوراثية لصنع بروتين معين يُسمّى :",
    options: [
      { letter: "أ", text: "الجين" },
      { letter: "ب", text: "السنترومير" },
      { letter: "ج", text: "الغشاء البلازمي" },
      { letter: "د", text: "الرايبوسوم" },
    ],
    correctIndex: 0,
    explanation: "الجين هو جزء من سلسلة الحمض النووي (DNA) يحتوي على الشفرة الكيميائية لتصنيع بروتين يحدد صفة وراثية معينة.",
  },
  {
    id: "q8",
    number: 8,
    questionText: "عند تزاوج نباتي بازلاء كلاهما هجين لصفة الطول (Tt × Tt)، فإن النسبة المئوية المتوقعة لظهور نباتات قصيرة (tt) هي :",
    options: [
      { letter: "أ", text: "صفر ٪" },
      { letter: "ب", text: "٢٥ ٪" },
      { letter: "ج", text: "٥٠ ٪" },
      { letter: "د", text: "٧٥ ٪" },
    ],
    correctIndex: 1,
    explanation: "تزاوج Tt × Tt ينتج أربعة طُرز جينية: TT (٢٥٪)، Tt (٥٠٪)، tt (٢٥٪). وبالتالي تظهر الصفة المتنحية (قصير) بنسبة ٢٥٪.",
  },
  {
    id: "q9",
    number: 9,
    questionText: "ذرة عنصر الصوديوم عددها الذري ١١ وعددها الكتلي ٢٣؛ فإن عدد النيوترونات في نواتها يساوي :",
    options: [
      { letter: "أ", text: "١١" },
      { letter: "ب", text: "١٢" },
      { letter: "ج", text: "٢٣" },
      { letter: "د", text: "٣٤" },
    ],
    correctIndex: 1,
    explanation: "عدد النيوترونات = العدد الكتلي - العدد الذري (البروتونات) = ٢٣ - ١١ = ١٢ نيوتروناً.",
  },
  {
    id: "q10",
    number: 10,
    questionText: "تتشابه عناصر المجموعة الواحدة في الجدول الدوري في خواصها الكيميائية بسبب تشابهها في :",
    options: [
      { letter: "أ", text: "عدد إلكترونات مجال الطاقة الخارجي (التكافؤ)" },
      { letter: "ب", text: "عدد البروتونات في النواة" },
      { letter: "ج", text: "حجم النواة الذرية" },
      { letter: "د", text: "الكتلة الذرية للعنصر" },
    ],
    correctIndex: 0,
    explanation: "تحدد إلكترونات مجال الطاقة الخارجي (إلكترونات التكافؤ) الخواص والتفاعلات الكيميائية للعنصر، ولأن عناصر المجموعة الواحدة تمتلك نفس عدد إلكترونات التكافؤ فإن خواصها تتشابه.",
  },
];

/* =========================================
   3. COMPONENTS
   ========================================= */

function QuestionCard({ q }: { q: ScienceQuestion }) {
  const [open, setOpen] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);

  const correctOpt = q.options[q.correctIndex];

  return (
    <div
      style={{
        border: "1.5px solid #94a3b8",
        borderRadius: "8px",
        overflow: "hidden",
        marginBottom: "16px",
        background: "#ffffff",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
      }}
    >
      {/* Question Header Bar */}
      <div
        style={{
          background: "#f8fafc",
          borderBottom: "1.5px solid #94a3b8",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "8px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: 1 }}>
          <span style={{ fontWeight: "bold", fontSize: 16 }}>{q.number}.</span>
          <span style={{ fontWeight: "bold", fontSize: 15.5 }}>{q.questionText}</span>
        </div>

        <button
          onClick={() => setOpen(!open)}
          style={{
            fontSize: 13,
            padding: "4px 12px",
            border: "1px solid #cbd5e1",
            background: open ? "#fef2f2" : "#f1f5f9",
            color: open ? "#dc2626" : "#334155",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
            transition: "all 0.2s",
            fontFamily: "Calibri, sans-serif",
          }}
        >
          {open ? "إخفاء الإجابة ▲" : "عرض الإجابة ▼"}
        </button>
      </div>

      {/* Options Row (4 equal cells) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          background: "#ffffff",
        }}
      >
        {q.options.map((opt, idx) => {
          const isCorrect = idx === q.correctIndex;
          const isSelected = selectedOpt === idx;
          const showHighlight = (open && isCorrect) || (isSelected && isCorrect);
          const showWrong = isSelected && !isCorrect && open;

          let borderStyle = "1px solid transparent";
          let bgColor = "transparent";
          let textColor = "inherit";

          if (showHighlight) {
            borderStyle = "2px solid #16a34a";
            bgColor = "#f0fdf4";
            textColor = "#15803d";
          } else if (showWrong) {
            borderStyle = "2px solid #dc2626";
            bgColor = "#fef2f2";
            textColor = "#b91c1c";
          } else if (isSelected) {
            borderStyle = "2px solid #0284c7";
            bgColor = "#f0f9ff";
            textColor = "#0369a1";
          }

          return (
            <div
              key={opt.letter}
              onClick={() => setSelectedOpt(idx)}
              style={{
                borderRight: idx !== 0 ? "1px solid #e2e8f0" : "none",
                padding: "10px 8px",
                textAlign: "center",
                cursor: "pointer",
                transition: "all 0.15s ease-in-out",
                userSelect: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
            >
              <span
                style={{
                  fontWeight: "bold",
                  color: "#64748b",
                  fontSize: 15,
                }}
              >
                {opt.letter})
              </span>
              <div
                style={{
                  border: borderStyle,
                  background: bgColor,
                  color: textColor,
                  padding: "4px 10px",
                  borderRadius: "20px",
                  fontWeight: showHighlight ? "bold" : "normal",
                  fontSize: 15.5,
                  minWidth: "60px",
                }}
              >
                {opt.text}
              </div>
            </div>
          );
        })}
      </div>

      {/* Explanation Box */}
      {open && (
        <div
          style={{
            padding: "12px 16px",
            background: "#fffdf5",
            borderTop: "1.5px solid #fde68a",
            fontSize: 15,
            lineHeight: 1.8,
            color: "#1e293b",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#15803d", fontWeight: "bold" }}>
            <span>✓ الإجابة الصحيحة :</span>
            <span>
              {correctOpt.letter}) {correctOpt.text}
            </span>
          </div>
          <div style={{ marginTop: "4px", color: "#475569" }}>
            <strong>التفسير العلمي :</strong> {q.explanation}
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================
   4. MAIN EXAM PAGE COMPONENT
   ========================================= */

function ScienceG9DiagnosticPage() {
  const [showAllAnswers, setShowAllAnswers] = useState(false);

  return (
    <div
      style={{
        background: "#e2e8f0",
        minHeight: "100vh",
        padding: "24px 12px",
        fontFamily: "Calibri, sans-serif",
        fontSize: 15.5,
        color: "#0f172a",
      }}
      dir="rtl"
    >
      <div
        style={{
          maxWidth: 920,
          margin: "0 auto",
          background: "#ffffff",
          padding: "36px",
          border: "2px solid #000",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        {/* Standard Editable Exam Header */}
        <ExamHeader
          pageId="science-g9-diagnostic"
          subject="العلوم"
          grade="الثالث المتوسط"
          time="ساعة واحدة"
          defaultTitle="الاختبار القبلي التشخيصي لمقرر العلوم"
          coloredTitlePart="مقرر العلوم"
        />

        {/* Top Banner matching original sheet */}
        <div
          style={{
            border: "1.5px solid #0284c7",
            borderRadius: "8px",
            overflow: "hidden",
            marginBottom: "20px",
          }}
        >
          {/* Sub-header Bar */}
          <div
            style={{
              background: "#0369a1",
              color: "#ffffff",
              padding: "8px 16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontWeight: "bold",
              fontSize: 16,
            }}
          >
            <span>الاختبار القبلي التشخيصي | سجل الفاقد التعليمي</span>
            <span style={{ fontSize: 14, background: "#0284c7", padding: "2px 10px", borderRadius: "4px" }}>
              الفصل الدراسي الأول
            </span>
          </div>

          {/* Student Info Bar (Single Line) */}
          <div
            style={{
              background: "#f0f9ff",
              padding: "10px 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px",
              borderBottom: "1px solid #bae6fd",
              fontSize: 15.5,
              fontWeight: "bold",
              color: "#0369a1",
              whiteSpace: "nowrap",
              overflowX: "auto",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span>المادة :</span>
              <span style={{ color: "#0f172a" }}>العلوم</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span>المرحلة :</span>
              <span style={{ color: "#0f172a" }}>الثالث متوسط</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", flex: 1, minWidth: "220px" }}>
              <span>الاسم :</span>
              <span style={{ borderBottom: "2px dotted #7dd3fc", flex: 1, display: "inline-block", height: "16px" }}></span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", minWidth: "120px" }}>
              <span>الصف :</span>
              <span style={{ borderBottom: "2px dotted #7dd3fc", width: "90px", display: "inline-block", height: "16px" }}></span>
            </div>
          </div>

          {/* Instructions Bar */}
          <div
            style={{
              background: "#e0f2fe",
              padding: "8px 16px",
              color: "#075985",
              fontSize: 14.5,
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "8px",
            }}
          >
            <span>
              📋 التعليمات : اختر الإجابة الصحيحة لكل سؤال. الدرجة الكلية : ١٠ درجات.
            </span>
            <button
              onClick={() => setShowAllAnswers(!showAllAnswers)}
              style={{
                fontSize: 12.5,
                padding: "3px 10px",
                border: "1px solid #0284c7",
                background: "#ffffff",
                color: "#0369a1",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              {showAllAnswers ? "إخفاء كل الإجابات" : "كشف جميع الإجابات"}
            </button>
          </div>
        </div>

        {/* Questions List */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {questionsData.map((q) => (
            <QuestionCard key={q.id} q={showAllAnswers ? { ...q } : q} />
          ))}
        </div>

        {/* Footer info bar matching the sheet */}
        <div
          style={{
            marginTop: "24px",
            paddingTop: "12px",
            borderTop: "1.5px dashed #cbd5e1",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 13.5,
            color: "#64748b",
            fontWeight: "bold",
          }}
        >
          <div>سجل الفاقد التعليمي • العلوم • الثالث المتوسط • الفصل الدراسي الأول ١٤٤٨هـ</div>
          <div>مع تمنياتنا بالتوفيق والنجاح</div>
        </div>
      </div>
    </div>
  );
}
