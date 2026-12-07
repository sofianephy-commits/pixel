import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/english-g7-m2")({
  head: () => ({
    meta: [
      { title: "اختبار إنجليزي أول متوسط الفترة الثانية 1448 | نموذج 2 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة اللغة الإنجليزية للصف الأول المتوسط - الفترة الثانية - الفصل الدراسي الأول 1448 هـ - قطعة قراءة، قواعد، مفردات وتهجئة مع الإجابات النموذجية",
      },
    ],
  }),
  component: EngG7M2Page,
});

const A = "/english_g7_m2_assets";
const LET = ["a", "b", "c"];
type Reveal = (key: string) => boolean;
interface BodyProps {
  reveal: Reveal;
  onToggle?: (key: string) => void;
  pdf?: boolean;
  answerKey?: boolean;
}

/* ===================== EXAM DATA (Salis source, same order) ===================== */
const passage =
  "Last summer, Noura traveled with her family to a new city. They visited a museum to learn about history. The guide told them the rules: don't touch anything and speak quietly. Noura saw old coins and a big dinosaur model. She enjoyed the visit and learned something new.";

interface Item { stem: string; options: string[]; correct: number }

// Q1 (5 marks)
const q1: Item[] = [
  { stem: "1- Where did Noura go?", options: ["museum", "park", "mall"], correct: 0 },
  { stem: "2- What was one museum rule?", options: ["take pictures", "run fast", "speak quietly"], correct: 2 },
  { stem: "3- What did Nora see?", options: ["dinosaur", "cars", "type writer"], correct: 0 },
  { stem: "4- She traveled with her ..........", options: ["cousins", "friends", "family"], correct: 2 },
  { stem: "5- The ......... told them the rules.", options: ["manager", "guide", "doctor"], correct: 1 },
];

// Q2 (4 marks, 1/2 each)
const q2: Item[] = [
  { stem: "1- ............. the book.", options: ["close", "closing", "closed"], correct: 0 },
  { stem: "2- Rome is ............. Italy.", options: ["in", "on", "at"], correct: 0 },
  { stem: "3- .......... you from England?", options: ["Are", "Am", "Is"], correct: 0 },
  { stem: "4- ........ are books.", options: ["This", "That", "These"], correct: 2 },
  { stem: "5- Where ........... they from?", options: ["is", "am", "are"], correct: 2 },
  { stem: "6- I ............ from Saudi Arabia.", options: ["am not", "isn't", "aren't"], correct: 0 },
  { stem: "7- Can you ........... the window?", options: ["open", "opens", "opening"], correct: 0 },
  { stem: "8- They visit ........... Jeddah.", options: ["a", "X", "the"], correct: 1 },
];

// Q4 pictures (4 marks)
const q4 = [
  { img: "calculator.png", word: "calculators" },
  { img: "airport.png", word: "airport" },
  { img: "cold.png", word: "cold" },
  { img: "headphones.png", word: "headphones" },
];

// Q5 (2 marks)
const q5 = [
  { before: "1- Aisha is from Egypt. She is", after: "", options: ["Egyptian", "Venezuelan", "Syrian"], correct: 0 },
  { before: "2-", after: "is a piece of art that is made from stone or wood.", options: ["Sculptures", "Tote bags", "rocks"], correct: 0, lead: true },
];

// Q6 (1 mark: 1/2 each)
const q6 = [
  { before: "1- My favorite to....", after: "is a train.", options: ["s", "y", "q"], correct: 1 },
  { before: "2- Ottawa is the capital of Ca....da.", after: "", options: ["n", "s", "q"], correct: 0 },
];

// Q7 (1 mark: 1/2 each)
const q7 = [
  { img: "tourist.png", a: "Touri", b: "t", letter: "s" },
  { img: "television.png", a: "Tele", b: "ision", letter: "v" },
];

/* ===================== COMPONENTS ===================== */
const FONT = "'Calibri', 'Segoe UI', Tahoma, sans-serif";

const SectionTitle = ({ title, marks, note }: { title: React.ReactNode; marks: string; note?: string }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "0.5em 0 0.5em", borderBottom: "1.5px solid #000", paddingBottom: "0.2em" }}>
    <h2 style={{ color: "#000", fontSize: "1.1em", fontWeight: "bold", margin: 0, textDecoration: "underline" }}>{title}</h2>
    <div style={{ display: "flex", alignItems: "center", gap: "0.8em" }}>
      {note && <span style={{ color: "#15803d", fontWeight: "bold", fontSize: "0.85em" }}>{note}</span>}
      <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
        <div style={{ background: "#f1f5f9", padding: "0.1em 0.8em", borderRight: "1.5px solid #000" }}>Mark</div>
        <div style={{ padding: "0.1em 0.9em" }}>{marks}</div>
      </div>
    </div>
  </div>
);

const Badge = ({ letter, ok }: { letter: string; ok: boolean }) => (
  <span
    style={{
      width: "1.5em", height: "1.5em", borderRadius: "50%",
      border: ok ? "1.5px solid #16a34a" : "1.5px solid #64748b",
      backgroundColor: ok ? "#16a34a" : "#fff", color: ok ? "#fff" : "#475569",
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      fontSize: "0.8em", fontWeight: "bold", flexShrink: 0,
    }}
  >
    {letter}
  </span>
);

const clk = (p: BodyProps, key: string): React.HTMLAttributes<HTMLDivElement> =>
  p.onToggle ? { onClick: () => p.onToggle!(key), style: { cursor: "pointer" } } : {};

const McqRow = ({ p, k, it }: { p: BodyProps; k: string; it: Item }) => {
  const open = p.reveal(k);
  const c = clk(p, k);
  return (
    <div
      {...c}
      className="no-split"
      style={{ display: "flex", border: "1.2px solid #000", borderTop: "none", background: "#fff", breakInside: "avoid", ...(c.style || {}) }}
    >
      <div style={{ flex: "0 0 38%", padding: p.pdf ? "0.12em 0.6em" : "0.5em 0.8em", fontWeight: "bold", background: "#f8fafc", borderRight: "1px solid #cbd5e1", display: "flex", alignItems: "center" }}>
        {it.stem}
      </div>
      {it.options.map((o, i) => {
        const ok = open && i === it.correct;
        return (
          <div
            key={i}
            style={{
              flex: 1, padding: p.pdf ? "0.12em 0.6em" : "0.5em 0.7em", display: "flex", alignItems: "center", gap: "0.45em",
              background: ok ? "#dcfce7" : "transparent", color: ok ? "#15803d" : "#0f172a", fontWeight: ok ? "bold" : "normal",
              borderLeft: i === 0 ? "none" : "1px solid #cbd5e1",
            }}
          >
            <Badge letter={LET[i]} ok={ok} />
            <span>{o}</span>
          </div>
        );
      })}
    </div>
  );
};

const McqTable = ({ p, prefix, items }: { p: BodyProps; prefix: string; items: Item[] }) => (
  <div style={{ borderTop: "1.2px solid #000" }}>
    {items.map((it, i) => (
      <McqRow key={i} p={p} k={`${prefix}-${i}`} it={it} />
    ))}
  </div>
);

// inline options with a green highlight on the correct one
const Inline = ({ p, k, before, after, options, correct, lead }: { p: BodyProps; k: string; before: string; after: string; options: string[]; correct: number; lead?: boolean }) => {
  const open = p.reveal(k);
  const c = clk(p, k);
  return (
    <div {...c} className="no-split" style={{ padding: p.pdf ? "0.12em 0.4em" : "0.4em 0.5em", breakInside: "avoid", ...(c.style || {}) }}>
      {before} {lead ? null : null}
      <span style={{ fontWeight: "bold" }}>( </span>
      {options.map((o, i) => {
        const ok = open && i === correct;
        return (
          <React.Fragment key={i}>
            <span style={{ background: ok ? "#dcfce7" : "transparent", color: ok ? "#15803d" : "inherit", fontWeight: ok ? "bold" : "normal", padding: "0 0.3em", borderRadius: "3px", border: ok ? "1px solid #16a34a" : "1px solid transparent" }}>{o}</span>
            {i < options.length - 1 && <span> - </span>}
          </React.Fragment>
        );
      })}
      <span style={{ fontWeight: "bold" }}> )</span> {after}
    </div>
  );
};

const Red = ({ show, children, dots = 40, minW }: { show: boolean; children: React.ReactNode; dots?: number; minW?: string }) => (
  <span style={{ display: "inline-block", minWidth: minW, color: "#dc2626", fontWeight: "bold" }}>
    {show ? children : <span style={{ color: "#000", fontWeight: "normal" }}>{".".repeat(dots)}</span>}
  </span>
);

const Sub = ({ children }: { children: React.ReactNode }) => (
  <div style={{ color: "#16a34a", fontWeight: "bold", marginTop: "0.25em" }}>{children}</div>
);

function Part1(p: BodyProps) {
  const r3a = p.reveal("q3-a");
  const r3b = p.reveal("q3-b");
  const r3c = p.reveal("q3-c");
  return (
    <div dir="ltr" style={{ textAlign: "left" }}>
      <SectionTitle title={<span style={{ color: "#dc2626" }}>1- Read the following passage and answer the questions below:</span>} marks="5" />
      <div style={{ border: "1.5px solid #000", borderRadius: "6px", padding: p.pdf ? "0.3em 0.7em" : "0.7em 1em", background: "#f8fafc", lineHeight: 1.45, marginBottom: "0.4em" }}>{passage}</div>
      <div style={{ color: "#dc2626", fontWeight: "bold", textDecoration: "underline", marginBottom: "0.3em" }}>A. Choose the correct answer.</div>
      <McqTable p={p} prefix="q1" items={q1} />

      <SectionTitle title={<span style={{ color: "#dc2626" }}>2- Choose the correct answer.</span>} marks="4" note="1/2 mark for each" />
      <McqTable p={p} prefix="q2" items={q2} />

      <SectionTitle title={<span style={{ color: "#dc2626" }}>3- Do as shown between brackets.</span>} marks="3" />
      <div className="no-split" {...clk(p, "q3-a")} style={{ ...(clk(p, "q3-a").style || {}), marginBottom: "0.3em" }}>
        <Sub>(Answer the questions)</Sub>
        <div>
          1- Is he from Brazil? <span style={{ marginLeft: "3em" }}>- yes, <Red show={r3a} dots={42}>he is</Red></span>
        </div>
      </div>
      <div className="no-split" {...clk(p, "q3-b")} style={{ ...(clk(p, "q3-b").style || {}), marginBottom: "0.3em" }}>
        <Sub>(Reorder).</Sub>
        <div>
          1- help \ Will \ me \ you \ ? <span style={{ marginLeft: "2.5em" }}><Red show={r3b} dots={50}>Will you help me?</Red></span>
        </div>
      </div>
      <div className="no-split" {...clk(p, "q3-c")} style={{ ...(clk(p, "q3-c").style || {}) }}>
        <Sub>(correct)</Sub>
        <div>
          a- <b style={{ textDecoration: "underline" }}>This</b> is a pencil <span style={{ margin: "0 0.6em" }}>&rarr;</span>{" "}
          <Red show={r3c} dots={26}>That</Red>
        </div>
      </div>
    </div>
  );
}

function Part2(p: BodyProps) {
  return (
    <div dir="ltr" style={{ textAlign: "left" }}>
      <SectionTitle
        title={
          <span style={{ color: "#dc2626" }}>
            4- write the correct word under each picture <span style={{ color: "#16a34a" }}>( headphones - cold - calculators - airport )</span>
          </span>
        }
        marks="4"
      />
      <div style={{ display: "flex", justifyContent: "space-around", margin: "0.3em 0 0.8em" }}>
        {q4.map((it, i) => (
          <div key={i} {...clk(p, `q4-${i}`)} className="no-split" style={{ textAlign: "center", width: "22%", ...(clk(p, `q4-${i}`).style || {}) }}>
            <img src={`${A}/${it.img}`} alt={it.word} style={{ height: p.pdf ? "105px" : "110px", objectFit: "contain" }} />
            <div style={{ marginTop: "0.3em" }}>
              <Red show={p.reveal(`q4-${i}`)} dots={20}>{it.word}</Red>
            </div>
          </div>
        ))}
      </div>

      <SectionTitle title={<span style={{ color: "#dc2626" }}>5- Choose the correct answer.</span>} marks="2" />
      {q5.map((it, i) => (
        <Inline key={i} p={p} k={`q5-${i}`} {...it} />
      ))}

      <SectionTitle title={<span style={{ color: "#dc2626" }}>6- Choose the missing letter.</span>} marks="1" note="1/2 mark for each" />
      {q6.map((it, i) => (
        <Inline key={i} p={p} k={`q6-${i}`} {...it} />
      ))}

      <SectionTitle title={<span style={{ color: "#dc2626" }}>7- write the missing letter</span>} marks="1" note="1/2 mark for each" />
      <div style={{ display: "flex", justifyContent: "space-around", margin: "0.3em 0 0.5em" }}>
        {q7.map((it, i) => (
          <div key={i} {...clk(p, `q7-${i}`)} className="no-split" style={{ textAlign: "center", width: "35%", ...(clk(p, `q7-${i}`).style || {}) }}>
            <img src={`${A}/${it.img}`} alt={it.a + it.b} style={{ height: p.pdf ? "105px" : "110px", objectFit: "contain" }} />
            <div style={{ marginTop: "0.3em", fontWeight: "bold", fontSize: "1.1em" }}>
              {it.a}
              {p.reveal(`q7-${i}`) ? <span style={{ color: "#dc2626" }}>{it.letter}</span> : <span>....</span>}
              {it.b}
            </div>
          </div>
        ))}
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

/* ===================== PDF EXPORT (2 A4 PAGES, 10MM MARGINS) ===================== */

function generateEngG7M2PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-english-g7-m2-${id}`;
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
    'اختبار مادة اللغة الإنجليزية: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
  );
  const l1 = getHeaderVal("l1", "المادة: اللغة الإنجليزية");
  const l2 = getHeaderVal("l2", "الصف: الأول المتوسط");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const reveal: Reveal = () => isAnswerKey;
  const p1 = renderToStaticMarkup(<Part1 reveal={reveal} pdf answerKey={isAnswerKey} />);
  const p2 = renderToStaticMarkup(<Part2 reveal={reveal} pdf answerKey={isAnswerKey} />);
  const foot = renderToStaticMarkup(<FooterNote answerKey={isAnswerKey} pdf />);

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة اللغة الإنجليزية - أول متوسط - الفترة الثانية 1448</title>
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

/* ===================== SCREEN PAGE ===================== */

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

function EngG7M2Page() {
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
        <button onClick={() => generateEngG7M2PDF(true)} title="تحميل نموذج الإجابة (PDF)" style={floatBtn(288, "#16a34a")}>
          <div style={arrowCircle("#16a34a")}>↓</div>
        </button>
        {/* 2. Blue: Questions-only PDF */}
        <button onClick={() => generateEngG7M2PDF(false)} title="تحميل نموذج الأسئلة فقط (PDF)" style={floatBtn(228, "#0284c7")}>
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
          pageId="english-g7-m2"
          grade="الأول المتوسط"
          subject="اللغة الإنجليزية"
          defaultTitle='اختبار مادة اللغة الإنجليزية: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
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

        <Part1 reveal={reveal} onToggle={toggleItem} />
        <Part2 reveal={reveal} onToggle={toggleItem} />
        <FooterNote />
      </div>
    </div>
  );
}
