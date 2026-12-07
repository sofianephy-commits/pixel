import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/science-g8-m3")({
  head: () => ({
    meta: [
      { title: "اختبار علوم ثاني متوسط الفترة الثانية 1448 | نموذج 3 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة العلوم للصف الثاني المتوسط - الفترة الثانية - الفصل الدراسي الأول 1448 هـ - الطاقة والدورة الدموية والمناعة، مع نموذج الإجابة",
      },
    ],
  }),
  component: ScienceG8M3Page,
});

/* =========================================================================
   1. HELPERS
   ========================================================================= */

// Horizontal fraction (Rule: خط كسر أفقي دائماً)
const F = ({ num, den }: { num: React.ReactNode; den: React.ReactNode }) => (
  <span
    style={{
      display: "inline-flex",
      flexDirection: "column",
      verticalAlign: "middle",
      textAlign: "center",
      padding: "0 4px",
      fontSize: "0.95em",
      lineHeight: "1.1",
    }}
  >
    <span style={{ borderBottom: "1.5px solid currentColor", paddingBottom: "1px", display: "block" }}>
      {num}
    </span>
    <span style={{ paddingTop: "1px", display: "block" }}>{den}</span>
  </span>
);

const LETTERS = ["أ", "ب", "جـ", "د"];

/* =========================================================================
   2. EXAM DATA (GRADE 8 / ثاني متوسط - MATH - PERIOD 2 - 1448 AH)
   ========================================================================= */

const LTR = ({ children }: { children: React.ReactNode }) => (
  <bdi dir="ltr" style={{ unicodeBidi: "isolate" }}>{"\u202D"}{children}{"\u202C"}</bdi>
);

interface MCQ {
  id: number;
  stem: React.ReactNode;
  options: React.ReactNode[];
  correct: number;
}

// Q2: 10 MCQs x 1 mark = 10 marks (same questions and order as the Salis source exam; options listed right to left as printed)
const mcqs: MCQ[] = [
  { id: 1, stem: "١- ما نوع طاقة كتاب مستقر على سطح الطاولة", options: ["حركية", "وضع", "إشعاعية", "كهربائية"], correct: 1 },
  { id: 2, stem: "٢- أكثر مصادر الطاقة استخداماً في توليد الطاقة الكهربائية في العالم", options: ["الفحم الحجري", "الغاز الطبيعي", "النفط", "الطاقة النووية"], correct: 0 },
  { id: 3, stem: "٣- تعتمد الطاقة الحركية على", options: ["السرعة والكتلة", "الكتلة والارتفاع", "السرعة والارتفاع", "الكتلة فقط"], correct: 0 },
  { id: 4, stem: "٤- أين تحدث عملية تبادل الغذاء والأكسجين والفضلات", options: ["الشرايين", "الأوردة", "الشعيرات الدموية", "اللحف"], correct: 2 },
  { id: 5, stem: "٥- أين يكون ضغط الدم أكبر ما يمكن", options: ["الشرايين", "الأوعية اللمفية", "الأوردة", "الشعيرات الدموية"], correct: 0 },
  { id: 6, stem: "٦- أي الخلايا تهاجم مسببات المرض ؟", options: ["خلايا الدم الحمراء", "خلايا الدم البيضاء", "الصفائح الدموية", "الخلايا العصبية"], correct: 1 },
  { id: 7, stem: "٧- ما الذي يتكون في الدم لمحاربة مولدات الضد", options: ["الهرمونات", "مسببات المرض", "الأجسام المضادة", "الهيموجلوبين"], correct: 2 },
  { id: 8, stem: "٨- الفصيلة التي لا يوجد لها مولدات ضد هي ؟", options: [<span>فصيلة <LTR>A</LTR></span>, <span>فصيلة <LTR>B</LTR></span>, <span>فصيلة <LTR>O</LTR></span>, <span>فصيلة <LTR>AB</LTR></span>], correct: 2 },
  { id: 9, stem: "٩- الجزء السائل من الدم يسمى", options: ["الصفائح الدموية", "البلازما", "خلايا الدم الحمراء", "خلايا الدم البيضاء"], correct: 1 },
  { id: 10, stem: "١٠- الطاقة التي يحملها الضوء تسمى", options: ["كهربائية", "كيميائية", "إشعاعية", "وضع"], correct: 2 },
];

interface TF {
  id: number;
  statement: React.ReactNode;
  isTrue: boolean;
}

// Q4 (helper questions): 2 True/False, same statements and order as the source exam
const tfs: TF[] = [
  { id: 1, statement: "يقصد بالدورة القلبية تدفق الدم من نسيج القلب وإليه", isTrue: true },
  { id: 2, statement: "تنتقل الأمراض المعدية عن طريق الاتصال المباشر بالمريض", isTrue: true },
];

// Q1 / Q3 matching data (same items and order as the source exam)
const q1Terms = ["الطاقة", "المولد الكهربائي", "الشرايين", "الجسم المضاد", "البسترة"];
const q1Items = [
  { text: "هو تسخين السائل إلى درجة حرارة عالية لقتل البكتيريا", ans: "البسترة" },
  { text: "بروتين يشكل استجابته لمولد الضد ويجعله غير فعال", ans: "الجسم المضاد" },
  { text: "أوعية تحمل الدم بعيداً عن القلب", ans: "الشرايين" },
  { text: "جهاز يحول الطاقة الحركية إلى طاقة كهربائية", ans: "المولد الكهربائي" },
  { text: "المقدرة على إنجاز شغل أو إحداث تغيير", ans: "الطاقة" },
];
const q3Col1 = ["الهيموجلوبين", "المناعة الطبيعية", "الصفائح الدموية", "من أمراض الدم", "الأوردة"];
const q3Col2 = [
  { text: "اللوكيميا", ans: "٤" },
  { text: "مادة كيميائية في خلايا الدم الحمراء", ans: "١" },
  { text: "تتكون عندما يكون الجسم المضاد الخاصة به", ans: "٢" },
  { text: "تساعد على تجلط الدم", ans: "٣" },
  { text: "تحتوي على صمامات", ans: "٥" },
];
const AR_NUM = ["١", "٢", "٣", "٤", "٥"];

const dots = (n: number) => ".".repeat(n);

const SectionTitle = ({ title, marks }: { title: string; marks: string }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "0.7em",
      borderBottom: "1.5px solid #000",
      paddingBottom: "0.2em",
    }}
  >
    <h2 style={{ color: "#000", fontSize: "1.13em", fontWeight: "bold", margin: 0, textDecoration: "underline" }}>
      {title}
    </h2>
    <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
      <div style={{ background: "#f1f5f9", padding: "0.15em 0.9em", borderLeft: "1.5px solid #000" }}>الدرجة</div>
      <div style={{ padding: "0.15em 1em" }}>{marks}</div>
    </div>
  </div>
);

const ExplainLine = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      padding: "0.12em 0.9em",
      background: "#fff7ed",
      borderTop: "1px dashed #fdba74",
      color: "#dc2626",
      fontWeight: "bold",
      fontSize: "0.88em",
    }}
  >
    الحل : {children}
  </div>
);

interface BodyProps {
  reveal: Reveal;
  onToggle?: (key: string) => void;
  pdf?: boolean;
  answerKey?: boolean;
}

const click = (p: BodyProps, key: string) =>
  p.onToggle
    ? { onClick: () => p.onToggle!(key), style: { cursor: "pointer" } as React.CSSProperties }
    : { style: {} as React.CSSProperties };

function Part1(p: BodyProps) {
  return (
    <>
      {/* ===== Q1 : MCQ (8 marks) ===== */}
      <div style={{ marginBottom: "1.1em" }}>
        <SectionTitle title="السؤال الثاني : اختر الإجابة الصحيحة فيما يلي :" marks="١٠" />
        {mcqs.map((q) => {
          const key = `mcq-${q.id}`;
          const open = p.reveal(key);
          const c = click(p, key);
          return (
            <div
              key={q.id}
              onClick={c.onClick}
              className="no-split"
              style={{
                border: "1.5px solid #000",
                borderRadius: "6px",
                marginBottom: p.pdf ? "0.2em" : "0.6em",
                overflow: "hidden",
                background: "#fff",
                breakInside: "avoid",
                ...c.style,
              }}
            >
              <div
                style={{
                  background: "#f8fafc",
                  padding: p.pdf ? "0.15em 0.8em" : "0.6em 0.9em",
                  fontWeight: "bold",
                  borderBottom: "1px solid #cbd5e1",
                }}
              >
                {q.stem}
              </div>
              <div style={{ display: "flex", flexDirection: "row", width: "100%" }}>
                {q.options.map((opt, i) => {
                  const ok = open && i === q.correct;
                  return (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        padding: p.pdf ? "0.12em 0.6em" : "0.6em 0.75em",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5em",
                        fontWeight: ok ? "bold" : "normal",
                        backgroundColor: ok ? "#dcfce7" : "transparent",
                        color: ok ? "#15803d" : "#0f172a",
                        borderRight: i !== 0 ? "1px solid #cbd5e1" : "none",
                      }}
                    >
                      <span
                        style={{
                          width: "1.55em",
                          height: "1.55em",
                          borderRadius: "50%",
                          border: ok ? "1.5px solid #16a34a" : "1.5px solid #64748b",
                          backgroundColor: ok ? "#16a34a" : "#fff",
                          color: ok ? "#fff" : "#475569",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "0.82em",
                          fontWeight: "bold",
                          flexShrink: 0,
                        }}
                      >
                        {LETTERS[i]}
                      </span>
                      <span>{opt}</span>
                    </div>
                  );
                })}
              </div>
              
            </div>
          );
        })}
      </div>

    </>
  );
}

function PartTF(p: BodyProps) {
  return (
    <>
      {/* ===== Q2 : True / False (6 marks) ===== */}
      <div style={{ marginBottom: "1.1em" }}>
        <SectionTitle title="السؤال الرابع : أسئلة مساعدة - ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :" marks="-" />
        {tfs.map((t) => {
          const key = `tf-${t.id}`;
          const open = p.reveal(key);
          const c = click(p, key);
          return (
            <div
              key={t.id}
              onClick={c.onClick}
              style={{
                border: "1.5px solid #000",
                borderRadius: "6px",
                marginBottom: p.pdf ? "0.4em" : "0.6em",
                overflow: "hidden",
                background: "#fff",
                breakInside: "avoid",
                ...c.style,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.8em", padding: p.pdf ? "0.35em 0.8em" : "0.6em 0.9em" }}>
                <span style={{ flex: 1, fontWeight: "bold" }}>
                  {t.id}- {t.statement}
                </span>
                <span
                  style={{
                    minWidth: "3.2em",
                    textAlign: "center",
                    border: "1.5px solid #000",
                    borderRadius: "4px",
                    padding: "0.05em 0.5em",
                    fontWeight: "bold",
                    color: open ? "#dc2626" : "#94a3b8",
                  }}
                >
                  {open ? (t.isTrue ? "( ✓ )" : "( ✗ )") : "(      )"}
                </span>
              </div>
              
            </div>
          );
        })}
      </div>
    </>
  );
}

const matchBox: React.CSSProperties = {
  border: "1.5px solid #000",
  borderRadius: "6px",
  background: "#fff",
  breakInside: "avoid",
  overflow: "hidden",
};

function PartMatch1(p: BodyProps) {
  return (
    <div style={{ marginBottom: "1em" }}>
      <SectionTitle title="السؤال الأول : ضع المصطلحات التالية في المكان المناسب :" marks="٥" />
      <div style={{ ...matchBox, padding: p.pdf ? "0.25em 0.8em" : "0.6em 0.9em", marginBottom: "0.5em", textAlign: "center", fontWeight: "bold", background: "#f8fafc" }}>
        ( {q1Terms.join(" - ")} )
      </div>
      {q1Items.map((it, i) => {
        const key = `m1-${i}`;
        const open = p.reveal(key);
        const c = click(p, key);
        return (
          <div key={key} onClick={c.onClick} className="no-split" style={{ ...matchBox, marginBottom: p.pdf ? "0.2em" : "0.5em", display: "flex", alignItems: "center", ...c.style }}>
            <div style={{ width: "2.2em", textAlign: "center", fontWeight: "bold", padding: p.pdf ? "0.1em 0" : "0.4em 0", borderLeft: "1px solid #cbd5e1" }}>{AR_NUM[i]}</div>
            <div style={{ flex: 1, padding: p.pdf ? "0.1em 0.8em" : "0.4em 0.9em", fontWeight: "bold" }}>{it.text}</div>
            <div style={{ width: "11em", textAlign: "center", padding: p.pdf ? "0.1em 0" : "0.4em 0", borderRight: "1px solid #cbd5e1", color: open ? "#dc2626" : "#94a3b8", fontWeight: "bold" }}>
              {open ? it.ans : "............"}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function PartMatch2(p: BodyProps) {
  return (
    <div style={{ marginBottom: "1em" }}>
      <SectionTitle title="السؤال الثالث : اختر من العمود الأول ما يناسبه من العمود الثاني :" marks="٥" />
      <div style={{ ...matchBox, marginBottom: "0.5em" }}>
        <div style={{ display: "flex", background: "#e2e8f0", fontWeight: "bold", textAlign: "center", borderBottom: "1px solid #94a3b8" }}>
          <div style={{ width: "2.6em", padding: "0.15em 0" }}>رقم</div>
          <div style={{ flex: 1, padding: "0.15em 0" }}>العمود الأول</div>
          <div style={{ width: "4.5em", padding: "0.15em 0", borderRight: "1px solid #94a3b8", borderLeft: "1px solid #94a3b8" }}>الرقم</div>
          <div style={{ flex: 2, padding: "0.15em 0" }}>العمود الثاني</div>
        </div>
        {q3Col1.map((c1, i) => {
          const key = `m3-${i}`;
          const open = p.reveal(key);
          const c = click(p, key);
          return (
            <div key={key} onClick={c.onClick} className="no-split" style={{ display: "flex", alignItems: "center", borderBottom: i < 4 ? "1px solid #cbd5e1" : "none", ...c.style }}>
              <div style={{ width: "2.6em", textAlign: "center", fontWeight: "bold", padding: p.pdf ? "0.1em 0" : "0.4em 0" }}>{AR_NUM[i]}</div>
              <div style={{ flex: 1, padding: p.pdf ? "0.1em 0.5em" : "0.4em 0.6em", fontWeight: "bold" }}>{c1}</div>
              <div style={{ width: "4.5em", textAlign: "center", padding: p.pdf ? "0.1em 0" : "0.4em 0", borderRight: "1px solid #cbd5e1", borderLeft: "1px solid #cbd5e1", color: open ? "#dc2626" : "#94a3b8", fontWeight: "bold" }}>
                {open ? q3Col2[i].ans : "....."}
              </div>
              <div style={{ flex: 2, padding: p.pdf ? "0.1em 0.6em" : "0.4em 0.7em", fontWeight: "bold" }}>{q3Col2[i].text}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const FooterNote = ({ answerKey, pdf }: { answerKey?: boolean; pdf?: boolean }) => (
  <div
    style={{
      marginTop: pdf ? "10px" : "32px",
      paddingTop: pdf ? "5px" : "12px",
      borderTop: "1px dashed #cbd5e1",
      textAlign: "center",
      fontSize: pdf ? "9.2pt" : "14px",
      fontWeight: "bold",
      color: "#64748b",
    }}
  >
    {answerKey ? "تم بحمد الله • نموذج الإجابة" : "انتهت الأسئلة • موادي تتمنى لكم التوفيق والنجاح"}
  </div>
);

/* =========================================================================
   4. PDF EXPORT (EXACT 2 A4 PAGES, 10MM MARGINS ON ALL SIDES)
   ========================================================================= */

function generateScienceG8M3PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-science-g8-m3-${id}`;
      const domEl = document.getElementById(pageKey);
      if (domEl && domEl.innerHTML && domEl.innerHTML.trim()) return domEl.innerHTML;
      const pageVal = localStorage.getItem(pageKey);
      if (pageVal && pageVal.trim()) return pageVal;
      if (["r1", "r2", "r3", "r4"].includes(id)) {
        const globalVal = localStorage.getItem(`editable-header-global-${id}`);
        if (globalVal && globalVal.trim()) return globalVal;
      }
    }
    return fallback;
  };

  const r1 = getHeaderVal("r1", "المملكة العربية السعودية");
  const r2 = getHeaderVal("r2", "وزارة التعليم");
  const r3 = getHeaderVal("r3", "إدارة تعليم .........");
  const r4 = getHeaderVal("r4", "مدرسة ....................");
  const m1 = getHeaderVal(
    "m1",
    'اختبار مادة العلوم: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
  );
  const l1 = getHeaderVal("l1", "المادة: العلوم");
  const l2 = getHeaderVal("l2", "الصف: الثاني المتوسط");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const reveal: Reveal = () => isAnswerKey;
  const p1 = renderToStaticMarkup(<><PartMatch1 reveal={reveal} pdf answerKey={isAnswerKey} /><Part1 reveal={reveal} pdf answerKey={isAnswerKey} /></>);
  const p2 = renderToStaticMarkup(<><PartMatch2 reveal={reveal} pdf answerKey={isAnswerKey} /><PartTF reveal={reveal} pdf answerKey={isAnswerKey} /></>);
  const foot = renderToStaticMarkup(<FooterNote answerKey={isAnswerKey} pdf />);

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة العلوم - ثاني متوسط - الفترة الثانية 1448</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { margin: 0; padding: 0; font-family: 'Calibri', 'Segoe UI', Tahoma, sans-serif; font-size: 10.5pt; line-height: 1.3; color: #000; background: #fff; direction: rtl; }
    .page-container { width: 100%; padding: 10mm; box-sizing: border-box; position: relative; }
    .page-break { page-break-before: always; break-before: page; }
    .header-table { width: 100%; border-collapse: collapse; margin-bottom: 5px; }
    .header-table td { border: 1.5px solid #000; padding: 3px 6px; vertical-align: middle; font-size: 9.5pt; }
    .header-right { width: 30%; text-align: right; line-height: 1.22; }
    .header-center { width: 40%; text-align: center; line-height: 1.22; }
    .header-left { width: 30%; text-align: right; line-height: 1.22; }
    .header-logo { height: 40px; max-width: 115px; object-fit: contain; margin: 0 auto 2px auto; display: block; }
    .exam-title-box { font-size: 10pt; font-weight: bold; }
    .key-badge { display: inline-block; margin-top: 2px; padding: 1px 6px; font-size: 9pt; font-weight: bold; color: #15803d; background: #dcfce7; border: 1px solid #16a34a; border-radius: 3px; }
    .student-bar { width: 100%; border-collapse: collapse; margin-bottom: 8px; font-size: 9.5pt; }
    .student-bar td { border: 1.5px solid #000; padding: 3px 8px; }
  </style>
</head>
<body>
  <div class="page-container">
    <table class="header-table">
      <tr>
        <td class="header-right">
          <div>${r1}</div><div>${r2}</div><div>${r3}</div><div>${r4}</div>
        </td>
        <td class="header-center">
          <img src="/loog.png" class="header-logo" alt="Logo" onerror="this.style.display='none'" />
          <div class="exam-title-box">${m1}</div>
          ${isAnswerKey ? '<div class="key-badge">[ نموذج الإجابة ]</div>' : ""}
        </td>
        <td class="header-left">
          <div>${l1}</div><div>${l2}</div><div>${l3}</div>
        </td>
      </tr>
    </table>
    <table class="student-bar">
      <tr>
        <td style="width: 65%;"><strong>اسم الطالب :</strong> ............................................................................................</td>
        <td style="width: 35%; white-space: nowrap;"><strong>رقم الجلوس :</strong> ..................</td>
      </tr>
    </table>
    ${p1}
  </div>

  <div class="page-container page-break">
    ${p2}
    ${foot}
  </div>
</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(() => {
    printWindow.print();
  }, 400);
}

/* =========================================================================
   5. INTERACTIVE SCREEN PAGE
   ========================================================================= */

const floatBtn = (bottom: number, bg: string): React.CSSProperties => ({
  position: "fixed",
  bottom: `${bottom}px`,
  right: "16px",
  width: "46px",
  height: "46px",
  backgroundColor: bg,
  border: "2px solid #000000",
  borderRadius: "8px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
});

const arrowCircle = (color: string): React.CSSProperties => ({
  width: "28px",
  height: "28px",
  borderRadius: "50%",
  backgroundColor: "#ffffff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "bold",
  fontSize: "18px",
  color,
});

function ScienceG8M3Page() {
  const [showAll, setShowAll] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const toggleItem = (key: string) => setRevealed((prev) => ({ ...prev, [key]: !prev[key] }));
  const reveal: Reveal = (key) => showAll || !!revealed[key];

  return (
    <div
      dir="rtl"
      style={{
        fontFamily: "'Calibri', 'Segoe UI', Tahoma, sans-serif",
        fontSize: "15.5px",
        backgroundColor: "#f8fafc",
        minHeight: "100vh",
        padding: "24px 16px",
        color: "#0f172a",
      }}
    >
      <div style={{ position: "fixed", zIndex: 9999 }}>
        {/* 1. Green: Answer Key PDF */}
        <button onClick={() => generateScienceG8M3PDF(true)} title="تحميل نموذج الإجابة (PDF)" style={floatBtn(288, "#16a34a")}>
          <div style={arrowCircle("#16a34a")}>↓</div>
        </button>
        {/* 2. Blue: Questions-only PDF */}
        <button onClick={() => generateScienceG8M3PDF(false)} title="تحميل نموذج الأسئلة فقط (PDF)" style={floatBtn(228, "#0284c7")}>
          <div style={arrowCircle("#0284c7")}>↓</div>
        </button>
        {/* 3. Yellow: toggle all answers */}
        <button
          onClick={() => setShowAll((v) => !v)}
          title={showAll ? "إخفاء كل الإجابات" : "إظهار كل الإجابات"}
          style={{ ...floatBtn(168, "#eab308"), fontSize: "22px" }}
        >
          💡
        </button>
        {/* 4. Audio player (minimized by default) */}
        <AudioPlayer />
      </div>

      <div
        style={{
          maxWidth: "920px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          border: "1.5px solid #cbd5e1",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          padding: "24px 28px",
        }}
      >
        <ExamHeader
          pageId="science-g8-m3"
          grade="الثاني المتوسط"
          subject="العلوم"
          defaultTitle='اختبار مادة العلوم: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
          coloredTitlePart="الفترة الثانية"
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 220px",
            border: "1.5px solid #000",
            borderRadius: "6px",
            marginBottom: "24px",
            fontWeight: "bold",
          }}
        >
          <div style={{ padding: "3px 12px", borderLeft: "1.5px solid #000" }}>
            اسم الطالب : ............................................................................................
          </div>
          <div style={{ padding: "3px 12px", whiteSpace: "nowrap" }}>رقم الجلوس : ..................</div>
        </div>

        <PartMatch1 reveal={reveal} onToggle={toggleItem} />
        <Part1 reveal={reveal} onToggle={toggleItem} />
        <PartMatch2 reveal={reveal} onToggle={toggleItem} />
        <PartTF reveal={reveal} onToggle={toggleItem} />
        <FooterNote />
      </div>
    </div>
  );
}
