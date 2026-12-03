import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { Eye, EyeOff } from "lucide-react";

export const Route = createFileRoute("/science-g5-diagnostic")({
  head: () => ({
    meta: [
      { title: "Science Diagnostic Exam – Interactive" },
      { name: "description", content: "Interactive Arabic Science diagnostic exam worksheet." },
    ],
  }),
  component: ScienceExamPage,
});

function useInteractive() {
  const [open, setOpen] = useState(false);
  return { open, setOpen };
}

// -----------------------------------------
// Section Wrapper
// -----------------------------------------
function InteractiveSectionCard({ title, children, open, setOpen, subtitle, hideToggle }: { title: string; children: React.ReactNode; open?: boolean; setOpen?: (b: boolean) => void; subtitle?: string; hideToggle?: boolean }) {
  return (
    <div style={{ border: "1px solid #000", marginBottom: 24, padding: "16px", position: "relative" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: subtitle ? 8 : 12 }}>
        <div style={{ fontWeight: "bold", fontSize: 17, color: "#b91c1c" }}>
          {title}
        </div>
        {!hideToggle && setOpen !== undefined && open !== undefined && (
          <button
            onClick={() => setOpen(!open)}
            style={{
              fontSize: 13,
              padding: "4px 12px",
              border: "1px solid #cbd5e1",
              background: "#f8fafc",
              borderRadius: 4,
              cursor: "pointer",
              fontFamily: "Calibri, sans-serif",
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
              gap: 6
            }}
          >
            {open ? "إخفاء الإجابة ▲" : "عرض الإجابة ▼"}
          </button>
        )}
      </div>
      
      {subtitle && (
        <div style={{ fontWeight: "bold", fontSize: 15, marginBottom: 12 }}>
          {subtitle}
        </div>
      )}

      <div style={{ borderBottom: "1px dashed #cbd5e1", marginBottom: 24 }}></div>
      <div style={{ padding: "0 16px" }}>
        {children}
      </div>
    </div>
  );
}

// -----------------------------------------
// 1. Fill In Blank (المصطلحات)
// -----------------------------------------
function FillInBlankTerms() {
  const [openItems, setOpenItems] = useState<Record<number, boolean>>({});
  const toggleItem = (idx: number) => setOpenItems(prev => ({ ...prev, [idx]: !prev[idx] }));

  const terms = [
    { num: "١", ans: "المملكة", text: "مجموعة واسعة جداً من المخلوقات الحية تشترك في مجموعة من الصفات العامة ." },
    { num: "٢", ans: "البناء الضوئي", text: "عملية تقوم بها الأوراق لإنتاج الغذاء ." },
    { num: "٣", ans: "التصنيف", text: "علم يبحث في ترتيب المخلوقات الحية في مجموعات بحسب خصائصها ." },
    { num: "٤", ans: "الموطن", text: "المكان الذي يعيش المخلوق الحي ويحصل منه على الغذاء ." },
    { num: "٥", ans: "التحول", text: "سلسلة من مراحل النمو المميزة المختلف بعضها عن بعض ." },
    { num: "٦", ans: "التكثف", text: "تحول المادة من الحالة الغازية إلى الحالة السائلة ." },
    { num: "٧", ans: "المياه السطحية", text: "مياه تتجمع فوق سطح الأرض ." },
    { num: "٨", ans: "النظام البيئي", text: "المخلوقات الحية والأشياء غير الحية وتفاعلاتها معاً في بيئة معينة." }
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {terms.map((item, idx) => {
        const isOpen = openItems[idx];
        return (
        <div key={idx} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 16 }}>
          <div>
            {item.num}- ( 
            {isOpen ? (
              <span style={{ color: "#0284c7", fontWeight: "bold", padding: "0 8px", minWidth: 100, display: "inline-block", textAlign: "center" }}>{item.ans}</span>
            ) : (
              <span style={{ color: "transparent", borderBottom: "1.5px dotted #000", padding: "0 8px", minWidth: 100, display: "inline-block", verticalAlign: "middle" }}>{item.ans}</span>
            )}
             ) {item.text}
          </div>
          <button
            onClick={() => toggleItem(idx)}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: "4px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: isOpen ? "#94a3b8" : "#0284c7",
              transition: "color 0.2s"
            }}
            title={isOpen ? "إخفاء الإجابة" : "عرض الإجابة"}
          >
            {isOpen ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      )})}
    </div>
  );
}

// -----------------------------------------
// 2. True False List
// -----------------------------------------
function TrueFalseList() {
  const [openItems, setOpenItems] = useState<Record<number, boolean>>({});
  const toggleItem = (idx: number) => setOpenItems(prev => ({ ...prev, [idx]: !prev[idx] }));

  const items = [
    {
      statement: "تمر بعض الحيوانات بعملية التحول الكامل وهي أربع مراحل مميزة",
      isTrue: true,
    },
    {
      statement: "السداة هي الجزء الذكري في الزهرة",
      isTrue: true,
    },
    {
      statement: "الحيوانات المنقرضة هي التي لم يعد لها وجود على الأرض",
      isTrue: true,
    },
    {
      statement: "الخطوة الأولى من خطوات الطريقة العلمية هي أكون فرضية",
      isTrue: false,
    }
  ];
  
  const renderBox = (isTrue: boolean, isOpen: boolean) => {
    if (!isOpen) {
      return (
        <span style={{ fontWeight: "bold", letterSpacing: 4, margin: "0 8px", color: "transparent", display: "inline-block", width: 20 }}>...</span>
      );
    }

    return (
      <div style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 20,
        height: 20,
        background: isTrue ? "#22c55e" : "#ef4444",
        color: "#fff",
        borderRadius: 2,
        fontWeight: "bold",
        fontSize: 14,
        margin: "0 8px",
        verticalAlign: "middle"
      }}>
        {isTrue ? "✓" : "×"}
      </div>
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {items.map((item, idx) => {
        const isOpen = openItems[idx];
        return (
        <div key={idx} style={{ 
          display: "flex", 
          alignItems: "center",
          gap: 24,
          borderBottom: idx !== items.length - 1 ? "1px dashed #cbd5e1" : "none",
          paddingBottom: idx !== items.length - 1 ? 16 : 0
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", fontSize: 16 }}>
             <span>{item.statement}</span>
             <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
               <span style={{ fontWeight: "bold" }}>
                 ( {!isOpen && <span style={{ letterSpacing: 4 }}>.....</span>} {isOpen && renderBox(item.isTrue, isOpen)} )
               </span>
               <button
                 onClick={() => toggleItem(idx)}
                 style={{
                   background: "transparent",
                   border: "none",
                   cursor: "pointer",
                   padding: "4px",
                   display: "flex",
                   alignItems: "center",
                   justifyContent: "center",
                   color: isOpen ? "#94a3b8" : "#0284c7",
                   transition: "color 0.2s"
                 }}
                 title={isOpen ? "إخفاء الإجابة" : "عرض الإجابة"}
               >
                 {isOpen ? <EyeOff size={20} /> : <Eye size={20} />}
               </button>
             </div>
          </div>
        </div>
      )})}
    </div>
  );
}

// -----------------------------------------
// 3. Horizontal MCQ
// -----------------------------------------
function HorizontalMCQList() {
  const [openItems, setOpenItems] = useState<Record<number, boolean>>({});
  const toggleItem = (idx: number) => setOpenItems(prev => ({ ...prev, [idx]: !prev[idx] }));

  const questions = [
    {
      num: "١",
      text: "تحول الماء من الحالة السائلة إلى الحالة الغازية ...",
      options: ["التكثف", "التبخر", "الهطول"],
      correctIdx: 1
    },
    {
      num: "٢",
      text: "مياه تختزن في مسامات التربة و الصخور...",
      options: ["المياه السطحية", "المياه الجارية", "المياه الجوفية"],
      correctIdx: 2
    },
    {
      num: "٣",
      text: "العملية المستمرة التي تتضمن تكوين مركبات نيتروجينية داخل التربة ..",
      options: ["دورة الماء", "دورة الكربون", "دورة النيتروجين"],
      correctIdx: 2
    },
    {
      num: "٤",
      text: "انتقال حبوب اللقاح من السداة إلى الكربلة يسمى",
      options: ["الإخصاب", "التلقيح", "التكاثر"],
      correctIdx: 1
    },
    {
      num: "٥",
      text: "مرحلة يحاط بها المخلوق الحي بشرنقة صلبة",
      options: ["العذراء", "الحورية", "اليرقة"],
      correctIdx: 0
    },
    {
      num: "٦",
      text: "من العوامل اللاحيوية",
      options: ["النبات", "الطيور", "الماء"],
      correctIdx: 2
    }
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {questions.map((q, idx) => {
        const isOpen = openItems[idx];
        return (
        <div key={idx} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontWeight: "bold", fontSize: 16 }}>
              {q.num}/ {q.text}
            </div>
            <button
              onClick={() => toggleItem(idx)}
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
                padding: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: isOpen ? "#94a3b8" : "#0284c7",
                transition: "color 0.2s"
              }}
              title={isOpen ? "إخفاء الإجابة" : "عرض الإجابة"}
            >
              {isOpen ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <div style={{ display: "flex", gap: 40, paddingRight: 24 }}>
            {q.options.map((opt, optIdx) => {
              const letters = ["أ-", "ب-", "ج-"];
              const isCorrect = optIdx === q.correctIdx;
              const showCheck = isOpen && isCorrect;
              return (
                <div key={optIdx} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 16, fontWeight: "bold" }}>
                  <div style={{
                    width: 20,
                    height: 20,
                    border: showCheck ? "none" : "1px solid #000",
                    background: showCheck ? "#22c55e" : "#fff",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                    borderRadius: 2
                  }}>
                    {showCheck ? "✓" : ""}
                  </div>
                  <span style={{ color: showCheck ? "#0284c7" : "#000" }}>{letters[optIdx]}{opt}</span>
                </div>
              );
            })}
          </div>
        </div>
      )})}
    </div>
  );
}

// -----------------------------------------
// 4. Water Cycle (مراحل دورة الماء)
// -----------------------------------------
function WaterCycleDiagram({ open }: { open: boolean }) {
  const steps = [
    { num: "١", ans: "التبخر" },
    { num: "٢", ans: "التكثف" },
    { num: "٣", ans: "الهطول" }
  ];

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 32, padding: "10px 0" }}>
      <div style={{ flex: 1, position: "relative", border: "1px solid #000", padding: 8, display: "flex", justifyContent: "center" }}>
        <img src="/water_cycle.png" alt="دورة الماء" style={{ maxWidth: "100%", maxHeight: "250px", objectFit: "contain" }} />
        {/* Placement of numbers based on common water cycle diagrams */}
        <div style={{ position: "absolute", bottom: "30%", left: "20%", background: "#fff", padding: "2px 8px", border: "1px solid #000", fontWeight: "bold", borderRadius: 4 }}>1</div>
        <div style={{ position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)", background: "#fff", padding: "2px 8px", border: "1px solid #000", fontWeight: "bold", borderRadius: 4 }}>2</div>
        <div style={{ position: "absolute", top: "50%", right: "20%", background: "#fff", padding: "2px 8px", border: "1px solid #000", fontWeight: "bold", borderRadius: 4 }}>3</div>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16, fontSize: 16 }}>
        <div style={{ fontWeight: "bold", marginBottom: 8 }}>مراحل دورة الماء:</div>
        {steps.map((step, idx) => (
          <div key={idx} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span>{step.num}-</span>
            <div style={{ 
              borderBottom: open ? "none" : "1.5px dotted #000", 
              minWidth: 150, 
              display: "inline-block",
              padding: "0 8px"
            }}>
              {open ? (
                 <span style={{ color: "#0284c7", fontWeight: "bold", borderBottom: "1.5px solid transparent" }}>{step.ans}</span>
              ) : (
                 <span style={{ color: "transparent" }}>...</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================
   PAGE RENDERER
   ========================================= */

function ScienceExamPage() {
  const sec4 = useInteractive();

  return (
    <div style={{ background: "#e2e8f0", minHeight: "100vh", padding: "24px 12px" }} dir="rtl">
      <div
        style={{
          maxWidth: 1000,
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
        <ExamHeader pageId="science-g5-diagnostic" subject="العلوم" grade="الخامس الابتدائي" time="ساعة ونصف" defaultTitle="اختبار تشخيصي علوم خامس ابتدائي" coloredTitlePart="نموذج١" />
        
        {/* Section 1 */}
        <InteractiveSectionCard 
          title="ضع-ي المصطلحات التالية أمام ما يناسبها من عبارات:" 
          subtitle="[ البناء الضوئي - التصنيف - المملكة - النتح - التحول - المياه السطحية - التكثف - النظام البيئي - الموطن ]"
          hideToggle
        >
          <FillInBlankTerms />
        </InteractiveSectionCard>

        {/* Section 2 */}
        <InteractiveSectionCard title="ضع-ي علامة ( √ ) أو ( × ) أمام العبارات التالية :" hideToggle>
          <TrueFalseList />
        </InteractiveSectionCard>

        {/* Section 3 */}
        <InteractiveSectionCard title="اختار-ي الإجابة الصحيحة :" hideToggle>
          <HorizontalMCQList />
        </InteractiveSectionCard>

        {/* Section 4 */}
        <InteractiveSectionCard title="في الصورة التالية وضحي مراحل دورة الماء ...." open={sec4.open} setOpen={sec4.setOpen}>
          <WaterCycleDiagram open={sec4.open} />
        </InteractiveSectionCard>

      </div>
    </div>
  );
}
