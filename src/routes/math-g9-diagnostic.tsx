import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/math-g9-diagnostic")({
  head: () => ({
    meta: [
      { title: "الاختبار التشخيصي القبلي رياضيات ثالث متوسط" },
      { name: "description", content: "الاختبار التشخيصي القبلي لقياس المعرفة السابقة - رياضيات الصف الثالث متوسط - الفصل الدراسي الأول" },
    ],
  }),
  component: MathG9DiagnosticPage,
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
    tag: "حل معادلة",
    tagBg: "#e0f2fe",
    tagColor: "#0369a1",
    questionText: "حل المعادلة : س + ٩ = ١٧ هو :",
    options: [
      { letter: "أ", text: "س = ٦" },
      { letter: "ب", text: "س = ٨" },
      { letter: "ج", text: "س = ٩" },
      { letter: "د", text: "س = ٢٦" },
    ],
    correctIndex: 1,
    explanation: "بطرح ٩ من طرفي المعادلة: س = ١٧ - ٩ = ٨.",
  },
  {
    id: "q2",
    number: 2,
    tag: "خطوات متعددة",
    tagBg: "#e0f2fe",
    tagColor: "#0284c7",
    questionText: "حل المعادلة : ٥س - ٣ = ١٧ هو :",
    options: [
      { letter: "أ", text: "س = ٣" },
      { letter: "ب", text: "س = ٤" },
      { letter: "ج", text: "س = ٥" },
      { letter: "د", text: "س = ٧" },
    ],
    correctIndex: 1,
    explanation: "بإضافة ٣ إلى الطرفين: ٥س = ٢٠، ثم بالقسمة على ٥ ينتج: س = ٤.",
  },
  {
    id: "q3",
    number: 3,
    tag: "تمييز دالة",
    tagBg: "#dbeafe",
    tagColor: "#1d4ed8",
    questionText: "أي علاقة مما يأتي تمثّل دالة؟",
    options: [
      { letter: "أ", text: "{(١، ٣)، (٢، ٥)، (٣، ٧)}" },
      { letter: "ب", text: "{(٢، ٤)، (٢، ٦)، (٣، ٨)}" },
      { letter: "ج", text: "{(٤، ١)، (٤، ٥)، (٦، ٧)}" },
      { letter: "د", text: "{(٥، ٢)، (٥، ٣)، (٥، ٤)}" },
    ],
    correctIndex: 0,
    explanation: "تكون العلاقة دالة إذا لم يتكرر أي إحداثي سيني (يرتبط كل عنصر في المجال بعنصر واحد فقط في المدى). في الخيار (أ) قيم س مختلفة وهي {١، ٢، ٣}.",
  },
  {
    id: "q4",
    number: 4,
    tag: "معدل التغير",
    tagBg: "#dbeafe",
    tagColor: "#2563eb",
    questionText: "ميل المستقيم المار بالنقطتين (١، ٣) و (٤، ٩) يساوي :",
    options: [
      { letter: "أ", text: "١" },
      { letter: "ب", text: "٢" },
      { letter: "ج", text: "٣" },
      { letter: "د", text: "٤" },
    ],
    correctIndex: 1,
    explanation: "قانون الميل: م = (ص₂ - ص₁) ÷ (س₂ - س₁) = (٩ - ٣) ÷ (٤ - ١) = ٦ ÷ ٣ = ٢.",
  },
  {
    id: "q5",
    number: 5,
    tag: "الميل والمقطع",
    tagBg: "#fef3c7",
    tagColor: "#b45309",
    questionText: "في المعادلة ص = ٥س + ٤ ، المقطع الصادي يساوي :",
    options: [
      { letter: "أ", text: "-٥" },
      { letter: "ب", text: "-٤" },
      { letter: "ج", text: "٤" },
      { letter: "د", text: "٥" },
    ],
    correctIndex: 2,
    explanation: "صيغة الميل والمقطع هي ص = م س + ب، حيث (ب) يمثل المقطع الصادي، إذن المقطع الصادي = ٤.",
  },
  {
    id: "q6",
    number: 6,
    tag: "اختبار معادلة",
    tagBg: "#ffedd5",
    tagColor: "#c2410c",
    questionText: "أي معادلة تمثّل مستقيماً ميله ٤ ومقطعه الصادي ٣؟",
    options: [
      { letter: "أ", text: "ص = ٣س + ٤" },
      { letter: "ب", text: "ص = ٤س + ٣" },
      { letter: "ج", text: "ص = ٤س - ٣" },
      { letter: "د", text: "ص = -٤س + ٣" },
    ],
    correctIndex: 1,
    explanation: "بصيغة الميل والمقطع ص = م س + ب، بالتعويض عن م = ٤ و ب = ٣ نحصل على: ص = ٤س + ٣.",
  },
  {
    id: "q7",
    number: 7,
    tag: "حل متباينة",
    tagBg: "#ffe4e6",
    tagColor: "#be123c",
    questionText: "حل المتباينة س - ٥ < ٤ هو :",
    options: [
      { letter: "أ", text: "س < -١" },
      { letter: "ب", text: "س < ٩" },
      { letter: "ج", text: "س > ٩" },
      { letter: "د", text: "س > -١" },
    ],
    correctIndex: 1,
    explanation: "بإضافة ٥ إلى طرفي المتباينة: س < ٤ + ٥ ، إذن س < ٩.",
  },
  {
    id: "q8",
    number: 8,
    tag: "قيمة مطلقة",
    tagBg: "#ffe4e6",
    tagColor: "#e11d48",
    questionText: "حل المتباينة |س| > ٦ هو :",
    options: [
      { letter: "أ", text: "س > -٦" },
      { letter: "ب", text: "س < ٦" },
      { letter: "ج", text: "-٦ < س < ٦" },
      { letter: "د", text: "س < -٦ أو س > ٦" },
    ],
    correctIndex: 3,
    explanation: "حل متباينة القيمة المطلقة |س| > أ (حيث أ > ٠) هو: س < -أ أو س > أ، إذن الحل هو: س < -٦ أو س > ٦.",
  },
  {
    id: "q9",
    number: 9,
    tag: "حل نظام",
    tagBg: "#f3e8ff",
    tagColor: "#7e22ce",
    questionText: "حل النظام : س + ص = ٩ ، س - ص = ٣ هو :",
    options: [
      { letter: "أ", text: "(٣، ٦)" },
      { letter: "ب", text: "(٦، ٣)" },
      { letter: "ج", text: "(٥، ٤)" },
      { letter: "د", text: "(٧، ٢)" },
    ],
    correctIndex: 1,
    explanation: "بجمع المعادلتين: ٢س = ١٢ ومنها س = ٦. وبالتعويض في الأولى: ٦ + ص = ٩ إذن ص = ٣. إذن الحل هو الزوج المرتب (٦، ٣).",
  },
  {
    id: "q10",
    number: 10,
    tag: "تفسير بياني",
    tagBg: "#ede9fe",
    tagColor: "#6d28d9",
    questionText: "إذا كان المستقيمان الممثلان لنظام من معادلتين متوازيين، فإن للنظام :",
    options: [
      { letter: "أ", text: "لا يوجد حل" },
      { letter: "ب", text: "حل واحد" },
      { letter: "ج", text: "حلّان" },
      { letter: "د", text: "عدد لا نهائي من الحلول" },
    ],
    correctIndex: 0,
    explanation: "المستقيمان المتوازيان لا يشتركان في أي نقطة (لا يتقاطعان أبداً)، لذا لا يوجد أي حل للنظام (نظام غير متسق).",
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

function MathG9DiagnosticPage() {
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
          pageId="math-g9-diagnostic"
          subject="الرياضيات"
          grade="الثالث المتوسط"
          time="ساعة واحدة"
          defaultTitle="الاختبار التشخيصي القبلي | قياس المعرفة السابقة"
          coloredTitlePart="قياس المعرفة السابقة"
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
            <span>الاختبار التشخيصي القبلي | قياس المعرفة السابقة</span>
            <span style={{ fontSize: 14, background: "#0284c7", padding: "2px 10px", borderRadius: "4px" }}>
              الفصل الدراسي الأول
            </span>
          </div>

          {/* Student Info Bar */}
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
          <div>الرياضيات • الصف الثالث متوسط • الفصل الدراسي الأول</div>
          <div>مع تمنياتنا بالتوفيق والنجاح</div>
        </div>
      </div>
    </div>
  );
}
