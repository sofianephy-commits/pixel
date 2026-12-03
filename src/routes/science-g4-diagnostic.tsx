import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { Eye, EyeOff } from "lucide-react";

export const Route = createFileRoute("/science-g4-diagnostic")({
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
    { num: "١", ans: "الخلية", text: "أصغر وحدة في بناء المخلوقات الحية ." },
    { num: "٢", ans: "النواة", text: "تركيب يتحكم في جميع أنشطة الخلية ." },
    { num: "٣", ans: "المملكة", text: "هي المجموعة الكبرى التي تصنف إليها المخلوقات الحية ." },
    { num: "٤", ans: "التكاثر", text: "انتاج مخلوقات حية جديدة من النوع نفسه ." },
    { num: "٥", ans: "الوراثة", text: "انتقال الصفات الوراثية من الآباء إلى الأبناء ." },
    { num: "٦", ans: "النظام البيئي", text: "مخلوقات حية وأشياء غير حية يتفاعل بعضها مع بعض في بيئة معينة." },
    { num: "٧", ans: "البرمائيات", text: "تقضي جزءاً من دورة حياتها في الماء وتقضي الجزء الآخر على اليابسة." },
    { num: "٨", ans: "التلوث", text: "إضافة أشياء ضارة للبيئة." },
    { num: "٩", ans: "الموطن", text: "المكان الذي يعيش فيه المخلوق الحي ويحصل منه على الغذاء." },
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
// 2. Cell Shapes
// -----------------------------------------
function CellShapes({ open }: { open: boolean }) {
  const highlightStyle = open ? { border: "3px solid #22c55e", background: "#dcfce7", borderRadius: 8 } : { border: "3px solid transparent" };
  
  return (
    <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", padding: "10px 0" }}>
      
      {/* Shape A */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <div style={{ width: 120, height: 120, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #000", padding: 8 }}>
           <img src="/shape-a.bmp" alt="Shape A" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
        </div>
        <div style={{ border: "1px solid #000", padding: "4px 16px", fontWeight: "bold" }}>أ</div>
      </div>

      {/* Shape B */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <div style={{ width: 120, height: 120, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #000", padding: 8 }}>
           <img src="/shape-b.bmp" alt="Shape B" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
        </div>
        <div style={{ border: "1px solid #000", padding: "4px 16px", fontWeight: "bold" }}>ب</div>
      </div>

      {/* Shape C - Correct Answer */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <div style={{ ...highlightStyle, padding: open ? 5 : 8, transition: "all 0.2s" }}>
          <div style={{ width: 120, height: 120, display: "flex", alignItems: "center", justifyContent: "center", border: open ? "none" : "1px solid #000" }}>
             <img src="/shape-c.bmp" alt="Shape C" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
          </div>
        </div>
        <div style={{ border: "1px solid #000", padding: "4px 16px", fontWeight: "bold" }}>ج</div>
      </div>
    </div>
  );
}

// -----------------------------------------
// 3. Matching Table (الأجهزة)
// -----------------------------------------
function MatchingTable() {
  const [openItems, setOpenItems] = useState<Record<number, boolean>>({});
  const toggleItem = (idx: number) => setOpenItems(prev => ({ ...prev, [idx]: !prev[idx] }));

  const tdStyle: React.CSSProperties = {
    border: "1px solid #000",
    padding: "12px",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 15
  };
  
  const thStyle: React.CSSProperties = {
    ...tdStyle,
    background: "#fff"
  };

  const rows = [
    { num: "١", device: "الجهاز الهيكلي", func: "التخلص من الفضلات", correctAns: "٣" },
    { num: "٢", device: "الجهاز العصبي", func: "تفكيك الطعام وتحليله", correctAns: "٤" },
    { num: "٣", device: "الجهاز الإخراجي", func: "يتحكم في جميع أجهزة الجسم", correctAns: "٢" },
    { num: "٤", device: "الجهاز الهضمي", func: "يدعم الجسم ، ويحمي الأعضاء الداخلية", correctAns: "١" },
  ];

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "8px 0" }}>
      <table style={{ borderCollapse: "collapse", width: "90%" }}>
        <thead>
          <tr>
            <th style={thStyle}>الجهاز</th>
            <th style={thStyle}>الرقم</th>
            <th style={thStyle}>الوظيفة التي يقوم بها</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => {
            const isOpen = openItems[idx];
            return (
            <tr key={idx}>
              <td style={tdStyle}>{row.num}) {row.device}</td>
              <td style={{ ...tdStyle, width: "100px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ color: isOpen ? "#0284c7" : "transparent", flexGrow: 1, textAlign: "center" }}>
                    {isOpen ? row.correctAns : "..."}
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
                    {isOpen ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </td>
              <td style={tdStyle}>{row.func}</td>
            </tr>
          )})}
        </tbody>
      </table>
    </div>
  );
}

// -----------------------------------------
// 4. Horizontal MCQ
// -----------------------------------------
function HorizontalMCQList() {
  const [openItems, setOpenItems] = useState<Record<number, boolean>>({});
  const toggleItem = (idx: number) => setOpenItems(prev => ({ ...prev, [idx]: !prev[idx] }));

  const questions = [
    {
      num: "١",
      text: "تركيب في الخلية يخزن الماء و الغذاء و الفضلات..",
      options: ["الميتوكندريا", "الفجوة العصارية", "السيتوبلازم"],
      correctIdx: 1
    },
    {
      num: "٢",
      text: "أي مما يأتي من العوامل اللاحيوية....",
      options: ["العشب", "الطائر", "الصخر"],
      correctIdx: 2
    },
    {
      num: "٣",
      text: "أي الحيوانات التالية تكون درجة حرارة أجسامها ثابتة .",
      options: ["الأسماك", "السحالي", "العصافير"],
      correctIdx: 2
    },
    {
      num: "٤",
      text: "المخلوقات الحية التي لا تستطيع صنع غذائها بنفسها تسمى ..............",
      options: ["المنتجات", "المستهلكات", "الأعشاب"],
      correctIdx: 1
    },
    {
      num: "٥",
      text: "الخطوة الأولى من خطوات الطريقة العلمية هي ..",
      options: ["أكون فرضية", "ألاحظ", "اختبر الفرضية"],
      correctIdx: 1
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
              {q.num}- {q.text}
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
                  <span style={{ color: showCheck ? "#0284c7" : "#000" }}>{opt}</span>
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
// 5. True False List
// -----------------------------------------
function TrueFalseList() {
  const [openItems, setOpenItems] = useState<Record<number, boolean>>({});
  const toggleItem = (idx: number) => setOpenItems(prev => ({ ...prev, [idx]: !prev[idx] }));

  const items = [
    {
      statement: "يوجد في الخلايا الحيوانية جدار خلوي",
      isTrue: false,
    },
    {
      statement: "الصفات المكتسبة سلوك أومهارة يكتسبها الإنسان بالتدرب",
      isTrue: true,
    },
    {
      statement: "المفترس هو الحيوان الذي يتم اصطياده",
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
        background: "#22c55e",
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


/* =========================================
   PAGE RENDERER
   ========================================= */

function ScienceExamPage() {
  const sec2 = useInteractive();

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
        <ExamHeader pageId="science-g4-diagnostic" subject="العلوم" grade="الرابع الابتدائي" time="ساعة ونصف" defaultTitle="اختبار تشخيصي علوم رابع ابتدائي" coloredTitlePart="نموذج١" />
        
        {/* Section 1 */}
        <InteractiveSectionCard 
          title="ضع-ي المصطلحات الآتية أمام ما يناسبها من عبارات .." 
          subtitle="[ الخلية - النواة - التكاثر - الوراثة - المملكة - البرمائيات - الجدار الخلوي - النظام البيئي - الموطن - التلوث ]"
          hideToggle
        >
          <FillInBlankTerms />
        </InteractiveSectionCard>

        {/* Section 2 */}
        <InteractiveSectionCard title="أي الأشكال التالية يمثل نموذج الخلية النباتية" open={sec2.open} setOpen={sec2.setOpen}>
          <CellShapes open={sec2.open} />
        </InteractiveSectionCard>

        {/* Section 3 */}
        <InteractiveSectionCard title="نصل الجهاز (أ) بوظيفته التي يقوم بها في العمود (ب):" hideToggle>
          <MatchingTable />
        </InteractiveSectionCard>

        {/* Section 4 */}
        <InteractiveSectionCard title="اختار-ي الإجابة الصحيحة فيما يلي :" hideToggle>
          <HorizontalMCQList />
        </InteractiveSectionCard>

        {/* Section 5 */}
        <InteractiveSectionCard title="ضع-ي علامة ( √ ) أمام العبارة الصحيحة و علامة ( × ) أمام العبارة الخاطئة :" hideToggle>
          <TrueFalseList />
        </InteractiveSectionCard>

      </div>
    </div>
  );
}
