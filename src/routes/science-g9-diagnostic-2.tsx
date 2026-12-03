import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/science-g9-diagnostic-2")({
  head: () => ({
    meta: [
      { title: "الاختبار البعدي التشخيصي علوم ثالث متوسط" },
      { name: "description", content: "الاختبار البعدي التشخيصي لمقرر العلوم الصف الثالث متوسط - الفصل الدراسي الأول" },
    ],
  }),
  component: ScienceG9Diagnostic2Page,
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
    questionText: "لتقليل الخطأ التجريبي وزيادة دقة وموثوقية النتائج في البحث العلمي، يحرص الباحث على :",
    options: [
      { letter: "أ", text: "تغيير أكثر من متغير مستقل في التجربة نفسها" },
      { letter: "ب", text: "تكرار المحاولات وحساب المتوسط الحسابي للبيانات" },
      { letter: "ج", text: "اختيار نتيجة تجريبية واحدة فقط وتعميمها" },
      { letter: "د", text: "حذف النتائج المخالفة لتوقعاته دون سبب علمي" },
    ],
    correctIndex: 1,
    explanation: "تكرار المحاولات التجريبية وأخذ المتوسط الحسابي للبيانات يقلل من تأثير الأخطاء العشوائية، ويضمن الحصول على نتائج علمية موثوقة.",
  },
  {
    id: "q2",
    number: 2,
    questionText: "أي الأمثلة الآتية يُعدّ تطبيقاً علمياً وتقنياً يلبي حاجة المجتمع ويحافظ على الموارد؟",
    options: [
      { letter: "أ", text: "تطوير خلايا شمسية ذكية لتوليد طاقة نظيفة ومستدامة" },
      { letter: "ب", text: "حفظ المفاهيم العلمية دون ربطها بالتطبيقات الواقعية" },
      { letter: "ج", text: "اختيار لون طلاء الأجهزة والمعدات" },
      { letter: "د", text: "تداول أخبار علمية غير موثقة في وسائل التواصل" },
    ],
    correctIndex: 0,
    explanation: "التقنية هي التطبيق العملي للمعرفة العلمية، وتطوير أنظمة الطاقة المتجددة كالألواح الشمسية يمثل تكاملاً مباشراً بين العلم والتقنية لخدمة المجتمع.",
  },
  {
    id: "q3",
    number: 3,
    questionText: "إذا كنت في الهواء الطلق أثناء وقوع زلزال، فإن التصرف الأكثر أماناً هو :",
    options: [
      { letter: "أ", text: "الوقوف مباشرة تحت أعمدة الإنارة وأسلاك الكهرباء" },
      { letter: "ب", text: "الابتعاد عن المباني والأشجار وخطوط الطاقة إلى منطقة مفتوحة" },
      { letter: "ج", text: "الدخول بسرعة إلى أقرب مبنى سكني والاحتماء به" },
      { letter: "د", text: "الوقوف بمحاذاة الجدران الخارجية للمباني العالية" },
    ],
    correctIndex: 1,
    explanation: "عند التواجد خارج المباني أثناء الزلزال، يجب التوجه لمكان مفتوح والابتعاد عن الأبنية والأشجار وخطوط الكهرباء لتجنب الأجسام المتساقطة.",
  },
  {
    id: "q4",
    number: 4,
    questionText: "صهارة (ماجما) البازلت التي تتميز بلزوجة منخفضة ومحتوى قليل من السيليكا والغازات تُسبب غالباً :",
    options: [
      { letter: "أ", text: "ثوراناً بركانياً هادئاً تنساب منه اللابة بسهولة" },
      { letter: "ب", text: "انفجارات بركانية عنيفة ومقذوفات سريعة" },
      { letter: "ج", text: "انعدام تدفق الصخور المصهورة تماماً" },
      { letter: "د", text: "تكوّن حدود صفائح انزلاقية فقط" },
    ],
    correctIndex: 0,
    explanation: "الصهارة منخفضة اللزوجة والفقيرة بالسيليكا والغازات تسمح للغازات بالخروج بيسر وسهولة، مما يؤدي إلى ثوران بركاني هادئ وسلس.",
  },
  {
    id: "q5",
    number: 5,
    questionText: "عند وضع خلية حية في محلول ملحي عالي التركيز (شديد الملوحة)، فإن الماء :",
    options: [
      { letter: "أ", text: "يخرج من الخلية بالخاصية الأسموزية فتنكمش" },
      { letter: "ب", text: "يدخل إلى الخلية بالتناضح فتنتفخ وتنفجر" },
      { letter: "ج", text: "لا يتحرك مطلقاً عبر الغشاء البلازمي" },
      { letter: "د", text: "يتحول إلى جزيئات طاقة داخل الخلية" },
    ],
    correctIndex: 0,
    explanation: "بالخاصية الأسموزية، ينتقل الماء من منطقة تركيز الماء المرتفع (داخل الخلية) إلى تركيز الماء المنخفض (المحلول الملحي المركز خارجها)، فتفقد الخلية الماء وتنكمش.",
  },
  {
    id: "q6",
    number: 6,
    questionText: "المرحلة الأطول في دورة الخلية والتي يحدث خلالها نمو الخلية وتضاعف مادتها الوراثية (DNA) هي :",
    options: [
      { letter: "أ", text: "الطور التمهيدي" },
      { letter: "ب", text: "الطور البيني" },
      { letter: "ج", text: "الطور الانفصالي" },
      { letter: "د", text: "الطور النهائي" },
    ],
    correctIndex: 1,
    explanation: "الطور البيني هو أطول مراحل دورة الخلية، وفيه تنمو الخلية وتقوم بوظائفها وتضاعف حمضها النووي (DNA) تمهيداً للانقسام.",
  },
  {
    id: "q7",
    number: 7,
    questionText: "الوحدات البنائية الكيميائية الأساسية التي يتألف منها شريط الحمض النووي (DNA) تُسمّى :",
    options: [
      { letter: "أ", text: "النيوكليوتيدات" },
      { letter: "ب", text: "الأحماض الدهنية" },
      { letter: "ج", text: "الإنزيمات" },
      { letter: "د", text: "السكريات الثنائية" },
    ],
    correctIndex: 0,
    explanation: "يتكون جزيء DNA من سلسلتين من النيوكليوتيدات (المكونة من سكر خماسي، ومجموعة فوسفات، وقاعدة نيتروجينية).",
  },
  {
    id: "q8",
    number: 8,
    questionText: "عند تزاوج أرنبين كلاهما هجين لصفة لون الفراء الأسود (Bb × Bb)، فإن النسبة المتوقعة للأفراد الهجينة (Bb) هي :",
    options: [
      { letter: "أ", text: "٢٥ ٪" },
      { letter: "ب", text: "٥٠ ٪" },
      { letter: "ج", text: "٧٥ ٪" },
      { letter: "د", text: "١٠٠ ٪" },
    ],
    correctIndex: 1,
    explanation: "بناءً على مربع بانيت لتزاوج Bb × Bb: النتائج هي (25% BB، و 50% Bb، و 25% bb)، إذن نسبة الأفراد الهجينة هي ٥٠٪.",
  },
  {
    id: "q9",
    number: 9,
    questionText: "ذرة عنصر الكلور متعادلة كهربائياً وعددها الذري ١٧؛ فإن عدد الإلكترونات التي تدور حول نواتها هو :",
    options: [
      { letter: "أ", text: "٨" },
      { letter: "ب", text: "١٧" },
      { letter: "ج", text: "٣٤" },
      { letter: "د", text: "٣٥" },
    ],
    correctIndex: 1,
    explanation: "في أي ذرة متعادلة كهربائياً، يتساوى عدد الإلكترونات السالبة تماماً مع عدد البروتونات الموجبة (العدد الذري) = ١٧ إلكتروناً.",
  },
  {
    id: "q10",
    number: 10,
    questionText: "عناصر المجموعة ١٨ في أقصى يمين الجدول الدوري، والتي تتميز بامتلاء مجال طاقتها الخارجي واستقرارها الكيميائي هي :",
    options: [
      { letter: "أ", text: "الفلزات القلوية" },
      { letter: "ب", text: "الغازات النبيلة (الخاملة)" },
      { letter: "ج", text: "الهالوجينات" },
      { letter: "د", text: "العناصر الانتقالية" },
    ],
    correctIndex: 1,
    explanation: "عناصر المجموعة ١٨ تُعرف بالغازات النبيلة، وتتميز باستقرارها الكيميائي وامتلاء مجال طاقتها الخارجي بالإلكترونات.",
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

function ScienceG9Diagnostic2Page() {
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
          pageId="science-g9-diagnostic-2"
          subject="العلوم"
          grade="الثالث المتوسط"
          time="ساعة واحدة"
          defaultTitle="الاختبار البعدي التشخيصي لمقرر العلوم"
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
            <span>الاختبار البعدي التشخيصي | سجل الفاقد التعليمي</span>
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
          <div>سجل الفاقد التعليمي • العلوم • الثالث المتوسط • الاختبار البعدي ١٤٤٨هـ</div>
          <div>مع تمنياتنا بالتوفيق والنجاح</div>
        </div>
      </div>
    </div>
  );
}
