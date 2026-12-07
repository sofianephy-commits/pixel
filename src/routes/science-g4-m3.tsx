import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/science-g4-m3")({
  head: () => ({
    meta: [
      { title: "اختبار علوم رابع ابتدائي الفترة الثانية 1448 | نموذج 3 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة العلوم للصف الرابع الابتدائي - الفترة الثانية - الفصل الدراسي الأول 1448 هـ - الأنظمة البيئية والسلاسل الغذائية - مع نموذج الإجابة",
      },
    ],
  }),
  component: ScienceG4M3Page,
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


interface TF { id: number; statement: React.ReactNode; isTrue: boolean }
// Q1: 4 True/False x 1 mark (same statements and order as the Salis source exam)
const tfs: TF[] = [
  { id: 1, statement: "الجماعة الحيوية جميع أفراد النوع الواحد التي تعيش في نظام بيئي", isTrue: true },
  { id: 2, statement: "الشبكة الغذائية هي تداخل السلاسل الغذائية معاً .", isTrue: true },
  { id: 3, statement: "التكيف سمة مميزة للكائنات الحية .", isTrue: true },
  { id: 4, statement: "من الظواهر الطبيعية لتغير الأنظمة البيئية مهاجمة أسراب الجراد للنباتات .", isTrue: false },
];

// Q2 matching: group A (5 items) and group B (4 items); the answer is the number of the matching group-A item
const A = "/science_g4_m3_assets";
const groupA = ["الموطن", "المستهلكات", "التنافس", "التلوث", "إعادة التدوير"];
const groupB = [
  { text: "إضافة أشياء ضارة للماء والهواء والتربة .", ans: "٤" },
  { text: "صراع بين المخلوقات الحية على الماء والغذاء .", ans: "٣" },
  { text: "مخلوقات حية لا تستطيع صنع غذائها بنفسها .", ans: "٢" },
  { text: "مكان يعيش فيه المخلوق الحي ويجد فيه ما يلائم طريقة معيشته .", ans: "١" },
];
const AR_NUM = ["١", "٢", "٣", "٤", "٥"];

const q4Words = ["النظام البيئي", "المواءمة", "المحللات", "الصحراء", "المجتمع الحيوي"];
const q4Items = [
  { before: "", ans: "المحللات", after: " مخلوقات حية تقوم بتحليل المواد الميتة للحصول على الطاقة ." },
  { before: "", ans: "المجتمع الحيوي", after: " جميع الجماعات الحيوية في النظام البيئي ." },
  { before: "", ans: "المواءمة", after: " قدرة المخلوق الحي على الاستجابة للتغيرات في بيئته ." },
  { before: "", ans: "النظام البيئي", after: " تفاعل العوامل الحيوية والعوامل اللاحيوية مع بعضها ." },
];

interface ImgMCQ { id: number; stem: string; img: string; options: string[]; correct: number }
const imgMcqs: ImgMCQ[] = [
  { id: 1, stem: "١- يعتبر الأسد مخلوق حي .", img: "lion.png", options: ["منتج", "مستهلك", "محلل"], correct: 1 },
  { id: 2, stem: "٢- يوضح هرم الطاقة .", img: "pyramid.png", options: ["كمية الطاقة في كل مستوى", "المناطق الحيوية", "الحصول على الغذاء"], correct: 0 },
  { id: 3, stem: "٣- يغير الإنسان بيئته في الصورة .", img: "lumber.png", options: ["التلوث", "إزالة الغابات والاحتطاب", "إحداث التنافس"], correct: 1 },
  { id: 4, stem: "٤- الحباري مهدد بالانقراض بسبب .", img: "bustard.png", options: ["الصيد الجائر", "تغير النظام البيئي", "الظواهر الطبيعية"], correct: 0 },
];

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


const box: React.CSSProperties = { border: "1.5px solid #000", borderRadius: "6px", background: "#fff", breakInside: "avoid", overflow: "hidden" };
const red = (open: boolean): React.CSSProperties => ({ color: open ? "#dc2626" : "#94a3b8", fontWeight: "bold" });

function PartTF(p: BodyProps) {
  return (
    <div style={{ marginBottom: p.pdf ? "0.7em" : "1.1em" }}>
      <SectionTitle title="السؤال الأول : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :" marks="٤" />
      {tfs.map((t) => {
        const key = `tf-${t.id}`;
        const open = p.reveal(key);
        const c = click(p, key);
        return (
          <div key={t.id} onClick={c.onClick} style={{ ...box, marginBottom: p.pdf ? "0.25em" : "0.6em", ...c.style }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.8em", padding: p.pdf ? "0.25em 0.8em" : "0.6em 0.9em" }}>
              <span style={{ flex: 1, fontWeight: "bold" }}>{t.id}- {t.statement}</span>
              <span style={{ minWidth: "3.2em", textAlign: "center", border: "1.5px solid #000", borderRadius: "4px", padding: "0.05em 0.5em", fontWeight: "bold", color: open ? "#dc2626" : "#94a3b8" }}>
                {open ? (t.isTrue ? "( ✓ )" : "( ✗ )") : "(      )"}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function PartMatch(p: BodyProps) {
  return (
    <div style={{ marginBottom: p.pdf ? "0.7em" : "1.1em" }}>
      <SectionTitle title="السؤال الثاني : اكتب رقم الإجابة الصحيحة من المجموعة ( أ ) أمام ما يناسبها من المجموعة ( ب ) :" marks="٤" />
      <div style={{ display: "flex", gap: "0.8em", alignItems: "flex-start" }}>
        <div style={{ ...box, width: "34%" }}>
          <div style={{ background: "#e2e8f0", fontWeight: "bold", textAlign: "center", padding: "0.15em 0" }}>المجموعة ( أ )</div>
          {groupA.map((g, i) => (
            <div key={i} style={{ display: "flex", borderTop: "1px solid #cbd5e1", padding: p.pdf ? "0.1em 0.6em" : "0.35em 0.7em", fontWeight: "bold", gap: "0.7em" }}>
              <span style={{ width: "1.2em", textAlign: "center" }}>{AR_NUM[i]}</span><span>{g}</span>
            </div>
          ))}
        </div>
        <div style={{ ...box, flex: 1 }}>
          <div style={{ background: "#e2e8f0", fontWeight: "bold", textAlign: "center", padding: "0.15em 0" }}>المجموعة ( ب )</div>
          {groupB.map((b, i) => {
            const key = `m-${i}`;
            const open = p.reveal(key);
            const c = click(p, key);
            return (
              <div key={key} onClick={c.onClick} className="no-split" style={{ display: "flex", alignItems: "center", borderTop: "1px solid #cbd5e1", ...c.style }}>
                <div style={{ width: "2.8em", textAlign: "center", padding: p.pdf ? "0.1em 0" : "0.35em 0", borderLeft: "1px solid #cbd5e1", ...red(open) }}>{open ? b.ans : "....."}</div>
                <div style={{ flex: 1, padding: p.pdf ? "0.1em 0.6em" : "0.35em 0.7em", fontWeight: "bold" }}>{b.text}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PartImg1(p: BodyProps) {
  const open = (k: string) => p.reveal(k);
  const line = (k: string, label: string, ans: string) => {
    const c = click(p, k);
    return (
      <div key={k} onClick={c.onClick} style={{ padding: p.pdf ? "0.2em 0" : "0.45em 0", fontWeight: "bold", ...c.style }}>
        {label} <span style={red(open(k))}>{open(k) ? ans : "........................................"}</span>
      </div>
    );
  };
  return (
    <div style={{ marginBottom: p.pdf ? "0.7em" : "1.1em" }}>
      <SectionTitle title="السؤال الثالث : أجب عن الأسئلة التالية من خلال الصورة المجاورة :" marks="٢" />
      <div style={{ ...box, display: "flex", gap: "1em", alignItems: "center", padding: "0.4em 0.8em" }}>
        <img src={`${A}/forest.png`} alt="غابة فيها أرنب وثعلب وصقر وثعبان" style={{ width: p.pdf ? "34%" : "36%", flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          {line("q3-1", "١- كون سلسلة غذائية ؟", "نبات ← أرنب ← ثعلب")}
          {line("q3-2", "٢- اسم المنطقة الحيوية ؟", "الغابة")}
          {line("q3-3", "٣- عامل حيوي ؟", "النباتات / الحيوانات")}
          {line("q3-4", "٤- عامل لا حيوي ؟", "الصخور")}
        </div>
      </div>
    </div>
  );
}

function PartWords(p: BodyProps) {
  return (
    <div style={{ marginBottom: p.pdf ? "0.5em" : "1.1em" }}>
      <SectionTitle title="السؤال الرابع : أكمل الفراغات التالية بالكلمة المناسبة :" marks="٤" />
      <div style={{ ...box, padding: p.pdf ? "0.2em 0.8em" : "0.6em 0.9em", marginBottom: "0.4em", textAlign: "center", fontWeight: "bold", background: "#f8fafc" }}>
        ( {q4Words.join(" - ")} )
      </div>
      {q4Items.map((it, i) => {
        const key = `w-${i}`;
        const open = p.reveal(key);
        const c = click(p, key);
        return (
          <div key={key} onClick={c.onClick} style={{ padding: p.pdf ? "0.15em 0.4em" : "0.4em 0.5em", fontWeight: "bold", ...c.style }}>
            {i + 1}- <span style={{ ...red(open), display: "inline-block", minWidth: "7em", textAlign: "center", borderBottom: open ? "none" : "1px dotted #94a3b8" }}>{open ? it.ans : "\u00A0"}</span>{it.after}
          </div>
        );
      })}
    </div>
  );
}

function PartImgMCQ(p: BodyProps) {
  return (
    <div style={{ marginBottom: p.pdf ? "0.7em" : "1.1em" }}>
      <SectionTitle title="السؤال الخامس : اختر الإجابة الصحيحة فيما يلي :" marks="٤" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: p.pdf ? "0.5em" : "0.7em" }}>
        {imgMcqs.map((q) => {
          const key = `im-${q.id}`;
          const open = p.reveal(key);
          const c = click(p, key);
          return (
            <div key={key} onClick={c.onClick} className="no-split" style={{ ...box, ...c.style }}>
              <div style={{ background: "#f8fafc", padding: p.pdf ? "0.15em 0.8em" : "0.5em 0.8em", fontWeight: "bold", borderBottom: "1px solid #cbd5e1" }}>{q.stem}</div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5em", padding: "0.3em 0.5em" }}>
                <div style={{ flex: 1 }}>
                  {q.options.map((o, i) => {
                    const ok = open && i === q.correct;
                    return (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.5em", padding: p.pdf ? "0.08em 0.4em" : "0.25em 0.4em", marginBottom: "0.1em", borderRadius: "4px", fontWeight: ok ? "bold" : "normal", backgroundColor: ok ? "#dcfce7" : "transparent", color: ok ? "#15803d" : "#0f172a" }}>
                        <span style={{ width: "1.5em", height: "1.5em", borderRadius: "50%", border: ok ? "1.5px solid #16a34a" : "1.5px solid #64748b", backgroundColor: ok ? "#16a34a" : "#fff", color: ok ? "#fff" : "#475569", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.8em", fontWeight: "bold", flexShrink: 0 }}>{LETTERS[i]}</span>
                        <span>{o}</span>
                      </div>
                    );
                  })}
                </div>
                <img src={`${A}/${q.img}`} alt="" style={{ width: p.pdf ? "34%" : "36%", flexShrink: 0 }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PartImg2(p: BodyProps) {
  const k1 = "q6-1", k2 = "q6-2";
  const c1 = click(p, k1), c2 = click(p, k2);
  return (
    <div style={{ marginBottom: p.pdf ? "0.5em" : "1.1em" }}>
      <SectionTitle title="السؤال السادس : أجب عن الأسئلة التالية من خلال الصورة المجاورة :" marks="٢" />
      <div style={{ ...box, display: "flex", gap: "1em", alignItems: "center", padding: "0.4em 0.8em" }}>
        <img src={`${A}/drought.png`} alt="أرانب في أرض جافة" style={{ width: p.pdf ? "34%" : "36%", flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <div onClick={c1.onClick} style={{ padding: p.pdf ? "0.25em 0" : "0.45em 0", fontWeight: "bold", ...c1.style }}>١- ما الذي سبب تغير النظام البيئي ؟ <span style={red(p.reveal(k1))}>{p.reveal(k1) ? "الجفاف" : "........................................"}</span></div>
          <div onClick={c2.onClick} style={{ padding: p.pdf ? "0.25em 0" : "0.45em 0", fontWeight: "bold", ...c2.style }}>٢- ماذا يمكن للأرانب أن تفعله عندما يتغير النظام البيئي ؟ <span style={red(p.reveal(k2))}>{p.reveal(k2) ? "تنتقل من مكان لآخر" : "........................................"}</span></div>
        </div>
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

function generateScienceG4M3PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-science-g4-m3-${id}`;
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
  const l2 = getHeaderVal("l2", "الصف: الرابع الابتدائي");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const reveal: Reveal = () => isAnswerKey;
  const p1 = renderToStaticMarkup(<><PartTF reveal={reveal} pdf answerKey={isAnswerKey} /><PartMatch reveal={reveal} pdf answerKey={isAnswerKey} /><PartImg1 reveal={reveal} pdf answerKey={isAnswerKey} /><PartWords reveal={reveal} pdf answerKey={isAnswerKey} /></>);
  const p2 = renderToStaticMarkup(<><PartImgMCQ reveal={reveal} pdf answerKey={isAnswerKey} /><PartImg2 reveal={reveal} pdf answerKey={isAnswerKey} /></>);
  const foot = renderToStaticMarkup(<FooterNote answerKey={isAnswerKey} pdf />);

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة العلوم - رابع ابتدائي - الفترة الثانية 1448</title>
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

function ScienceG4M3Page() {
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
        <button onClick={() => generateScienceG4M3PDF(true)} title="تحميل نموذج الإجابة (PDF)" style={floatBtn(288, "#16a34a")}>
          <div style={arrowCircle("#16a34a")}>↓</div>
        </button>
        {/* 2. Blue: Questions-only PDF */}
        <button onClick={() => generateScienceG4M3PDF(false)} title="تحميل نموذج الأسئلة فقط (PDF)" style={floatBtn(228, "#0284c7")}>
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
          pageId="science-g4-m3"
          grade="الرابع الابتدائي"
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

        <PartTF reveal={reveal} onToggle={toggleItem} />
        <PartMatch reveal={reveal} onToggle={toggleItem} />
        <PartImg1 reveal={reveal} onToggle={toggleItem} />
        <PartWords reveal={reveal} onToggle={toggleItem} />
        <PartImgMCQ reveal={reveal} onToggle={toggleItem} />
        <PartImg2 reveal={reveal} onToggle={toggleItem} />
        <FooterNote />
      </div>
    </div>
  );
}
