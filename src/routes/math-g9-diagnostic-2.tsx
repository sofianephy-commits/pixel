import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/math-g9-diagnostic-2")({
  head: () => ({
    meta: [
      { title: "الاختبار التشخيصي البعدي رياضيات ثالث متوسط" },
      { name: "description", content: "الاختبار التشخيصي البعدي لقياس أثر التعلم - رياضيات الصف الثالث متوسط - الفصل الدراسي الأول" },
    ],
  }),
  component: MathG9Diagnostic2Page,
});

/* =========================================
   1. TYPES
   ========================================= */

type MathQuestion = {
  id: string;
  number: number;
  tag: string;
  tagBg: string;
  tagColor: string;
  questionText: string | React.ReactNode;
  options: { letter: string; text: string }[];
  correctIndex: number;
  explanation: string;
};

/* =========================================
   2. QUESTIONS DATA
   ========================================= */

const questionsData: MathQuestion[] = [
  {
    id: "q1",
    number: 1,
    tag: "متغير في طرفين",
    tagBg: "#e0f2fe",
    tagColor: "#0369a1",
    questionText: "حل المعادلة : ٦س + ٥ = ٢س + ١٧ هو :",
    options: [
      { letter: "أ", text: "س = ٢" },
      { letter: "ب", text: "س = ٣" },
      { letter: "ج", text: "س = ٤" },
      { letter: "د", text: "س = ٥" },
    ],
    correctIndex: 1,
    explanation: "بطرح ٢س من الطرفين: ٤س + ٥ = ١٧، ثم بطرح ٥: ٤س = ١٢، وبالقسمة على ٤ ينتج: س = ٣.",
  },
  {
    id: "q2",
    number: 2,
    tag: "قيمة مطلقة",
    tagBg: "#e0f2fe",
    tagColor: "#0284c7",
    questionText: "حل المعادلة : |س - ٣| = ٤ هو :",
    options: [
      { letter: "أ", text: "س = ٧ فقط" },
      { letter: "ب", text: "س = -١ فقط" },
      { letter: "ج", text: "س = ٧ أو س = -١" },
      { letter: "د", text: "س = ٤ أو س = -٤" },
    ],
    correctIndex: 2,
    explanation: "إما س - ٣ = ٤ ومنها س = ٧، أو س - ٣ = -٤ ومنها س = -١. إذن الحلان هما س = ٧ أو س = -١.",
  },
  {
    id: "q3",
    number: 3,
    tag: "نقطة على مستقيم",
    tagBg: "#dbeafe",
    tagColor: "#1d4ed8",
    questionText: "أي نقطة مما يأتي تقع على المستقيم : ص = ٣س + ٢ ؟",
    options: [
      { letter: "أ", text: "(٠، ٠)" },
      { letter: "ب", text: "(١، ٥)" },
      { letter: "ج", text: "(٢، ٦)" },
      { letter: "د", text: "(٣، ٨)" },
    ],
    correctIndex: 1,
    explanation: "بالتعويض عن س = ١: ص = ٣(١) + ٢ = ٥، وبالتالي النقطة (١، ٥) تحقق المعادلة وتقع على المستقيم.",
  },
  {
    id: "q4",
    number: 4,
    tag: "متتابعة حسابية",
    tagBg: "#dbeafe",
    tagColor: "#2563eb",
    questionText: "الأساس (الفرق المشترك) في المتتابعة الحسابية ٥ ، ٨ ، ١١ ، ١٤ هو :",
    options: [
      { letter: "أ", text: "٢" },
      { letter: "ب", text: "٣" },
      { letter: "ج", text: "٤" },
      { letter: "د", text: "٥" },
    ],
    correctIndex: 1,
    explanation: "الفرق المشترك = أي حد ناقص الحد السابق له مباشرة: ٨ - ٥ = ٣.",
  },
  {
    id: "q5",
    number: 5,
    tag: "كتابة معادلة",
    tagBg: "#fef3c7",
    tagColor: "#b45309",
    questionText: "معادلة مستقيم ميله ٥ ومقطعه الصادي -٣ هي :",
    options: [
      { letter: "أ", text: "ص = ٥س - ٣" },
      { letter: "ب", text: "ص = -٣س + ٥" },
      { letter: "ج", text: "ص = ٣س - ٥" },
      { letter: "د", text: "ص = ٥س + ٣" },
    ],
    correctIndex: 0,
    explanation: "صيغة الميل والمقطع ص = م س + ب، بالتعويض عن م = ٥ و ب = -٣ ينتج: ص = ٥س - ٣.",
  },
  {
    id: "q6",
    number: 6,
    tag: "تعامد مستقيمين",
    tagBg: "#fef9c3",
    tagColor: "#854d0e",
    questionText: "إذا كان ميل مستقيم يساوي ١/٤ ، فإن ميل مستقيم عمودي عليه يساوي :",
    options: [
      { letter: "أ", text: "-٤" },
      { letter: "ب", text: "٤" },
      { letter: "ج", text: "-١/٤" },
      { letter: "د", text: "١/٤" },
    ],
    correctIndex: 0,
    explanation: "ميل المستقيم العمودي هو المعكوس المقلوب لميل المستقيم الأصلي: -١ ÷ (١/٤) = -٤.",
  },
  {
    id: "q7",
    number: 7,
    tag: "خطوات متعددة",
    tagBg: "#ffe4e6",
    tagColor: "#be123c",
    questionText: "حل المتباينة : ٣س + ٤ ≤ ١٩ هو :",
    options: [
      { letter: "أ", text: "س ≤ ٥" },
      { letter: "ب", text: "س ≥ ٥" },
      { letter: "ج", text: "س ≤ ٦" },
      { letter: "د", text: "س ≥ ٦" },
    ],
    correctIndex: 0,
    explanation: "بطرح ٤ من الطرفين: ٣س ≤ ١٥، ثم بالقسمة على ٣ ينتج: س ≤ ٥.",
  },
  {
    id: "q8",
    number: 8,
    tag: "متباينة مركبة",
    tagBg: "#ffedd5",
    tagColor: "#c2410c",
    questionText: "أي عدد مما يأتي يحقق المتباينة المركبة : ٣ < س ≤ ٨ ؟",
    options: [
      { letter: "أ", text: "٢" },
      { letter: "ب", text: "٣" },
      { letter: "ج", text: "٧" },
      { letter: "د", text: "٩" },
    ],
    correctIndex: 2,
    explanation: "العدد ٧ يقع بين ٣ و ٨ (٣ < ٧ ≤ ٨)، بينما باقي الخيارات لا تحقق شرط المتباينة.",
  },
  {
    id: "q9",
    number: 9,
    tag: "التعويض",
    tagBg: "#f3e8ff",
    tagColor: "#7e22ce",
    questionText: "حل النظام : ص = س + ٢ ، ٣س + ص = ١٤ هو :",
    options: [
      { letter: "أ", text: "(٢، ٤)" },
      { letter: "ب", text: "(٣، ٥)" },
      { letter: "ج", text: "(٤، ٦)" },
      { letter: "د", text: "(٥، ٧)" },
    ],
    correctIndex: 1,
    explanation: "بالتعويض عن ص بـ (س + ٢) في المعادلة الثانية: ٣س + س + ٢ = ١٤ => ٤س = ١٢ => س = ٣. ثم ص = ٣ + ٢ = ٥. إذن الحل هو (٣، ٥).",
  },
  {
    id: "q10",
    number: 10,
    tag: "الحذف",
    tagBg: "#ede9fe",
    tagColor: "#6d28d9",
    questionText: "حل النظام : ٣س + ص = ١١ ، س - ص = ١ هو :",
    options: [
      { letter: "أ", text: "(٢، ٣)" },
      { letter: "ب", text: "(٣، ٢)" },
      { letter: "ج", text: "(٤، -١)" },
      { letter: "د", text: "(١، ٤)" },
    ],
    correctIndex: 1,
    explanation: "بجمع المعادلتين لحذف ص: ٤س = ١٢ => س = ٣. وبالتعويض في الثانية: ٣ - ص = ١ => ص = ٢. إذن الحل هو (٣، ٢).",
  },
];

/* =========================================
   3. COMPONENTS
   ========================================= */

function QuestionCard({ q }: { q: MathQuestion }) {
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
          <span
            style={{
              background: q.tagBg,
              color: q.tagColor,
              fontWeight: "bold",
              fontSize: 14,
              padding: "2px 10px",
              borderRadius: "6px",
              border: `1px solid ${q.tagColor}33`,
            }}
          >
            [{q.tag}]
          </span>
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
            borderStyle = "2px solid #2563eb";
            bgColor = "#eff6ff";
            textColor = "#1d4ed8";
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
                  padding: "4px 12px",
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
            <strong>طريقة الحل والشرح :</strong> {q.explanation}
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================
   4. MAIN EXAM PAGE COMPONENT
   ========================================= */

function MathG9Diagnostic2Page() {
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
          pageId="math-g9-diagnostic-2"
          subject="الرياضيات"
          grade="الثالث المتوسط"
          time="ساعة واحدة"
          defaultTitle="الاختبار التشخيصي البعدي | قياس أثر التعلّم"
          coloredTitlePart="قياس أثر التعلّم"
        />

        {/* Top Banner & Instructions matching original sheet */}
        <div
          style={{
            border: "1.5px solid #0284c7",
            borderRadius: "8px",
            overflow: "hidden",
            marginBottom: "20px",
          }}
        >
          {/* Diagnostic Sub-header Bar */}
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
            <span>الاختبار التشخيصي البعدي | قياس أثر التعلّم</span>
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
              <span style={{ color: "#0f172a" }}>الرياضيات</span>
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
              📋 التعليمات : اختر الإجابة الصحيحة، ثم ضع دائرة حول رمزها. لكل فقرة درجة واحدة، والمجموع ١٠ درجات.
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
          <div>الرياضيات • الصف الثالث متوسط • الفصل الدراسي الأول • الاختبار البعدي</div>
          <div>مع تمنياتنا بالتوفيق والنجاح</div>
        </div>
      </div>
    </div>
  );
}
