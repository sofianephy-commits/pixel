import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g9-m3")({
  head: () => ({
    meta: [
      { title: "اختبار رياضيات ثالث متوسط الفترة الثانية 1448 | نموذج 3 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة الرياضيات للصف الثالث المتوسط - الفترة الثانية - الفصل الدراسي الأول 1448 هـ - المعادلات الخطية والمتباينات، مع الحلول النموذجية",
      },
    ],
  }),
  component: MathG9M3Page,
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
   2. EXAM DATA (GRADE 9 / ثالث متوسط - MATH - PERIOD 2 - 1448 AH)
   ========================================================================= */

const A = "/math_g9_m3_assets";
const LTR = ({ children }: { children: React.ReactNode }) => (
  <bdi dir="ltr" style={{ unicodeBidi: "isolate" }}>{"‭"}{children}{"‬"}</bdi>
);

interface MCQ {
  id: number;
  stem: React.ReactNode;
  options: React.ReactNode[];
  correct: number;
  explain: React.ReactNode;
}

// Q1: 7 MCQs x 1 mark = 7 marks (same questions and order as the Salis source exam)
const mcqs: MCQ[] = [
  {
    id: 1,
    stem: "١- معادلة المستقيم المار بالنقطة ( ٢ ، -٥ ) ، وميله ٤ تكتب بصيغة الميل والمقطع :",
    options: [<LTR>ص = ٤س - ١٣</LTR>, <LTR>ص = ٤س + ١٣</LTR>, <LTR>ص = ١٣س + ٤</LTR>, <LTR>ص = ٢س + ٤</LTR>],
    correct: 0,
    explain: <span>ص - (-٥) = ٤ ( س - ٢ ) ← <LTR>ص + ٥ = ٤س - ٨</LTR> ← <LTR>ص = ٤س - ١٣</LTR>.</span>,
  },
  {
    id: 2,
    stem: "٢- معادلة المستقيم الذي ميله ٣ ومقطعه الصادي -٤ تكتب بصيغة الميل والمقطع :",
    options: [<LTR>ص = ٣س + ٤</LTR>, <LTR>ص = ٣س - ٤</LTR>, <LTR>ص = ٤س - ٣</LTR>, <LTR>ص = ٤س + ٣</LTR>],
    correct: 1,
    explain: <span>صيغة الميل والمقطع <LTR>ص = م س + ب</LTR> ، م = ٣ ، ب = -٤ ← <LTR>ص = ٣س - ٤</LTR>.</span>,
  },
  {
    id: 3,
    stem: (
      <div style={{ display: "flex", alignItems: "center", gap: "1.2em" }}>
        <span style={{ flex: 1 }}>٣- المتباينة التي تعبر عن التمثيل التالي هي :</span>
        <img src={`${A}/q1_3_numberline.png`} alt="خط الأعداد" style={{ height: "56px", background: "#fff", flexShrink: 0 }} />
      </div>
    ),
    options: [<LTR>س &gt; ٣</LTR>, <LTR>س &lt; ٣</LTR>, <LTR>س ≤ ٣</LTR>, <LTR>س ≥ ٣</LTR>],
    correct: 2,
    explain: <span>النقطة عند ٣ مغلقة ( تتضمن ٣ ) والتظليل نحو الأعداد الأصغر ← <LTR>س ≤ ٣</LTR>.</span>,
  },
  {
    id: 4,
    stem: <span>٤- ميل المستقيم المعامد للمستقيم <LTR>ص = ٢س + ٣</LTR></span>,
    options: [<span>-<F num="١" den="٢" /></span>, <F num="٣" den="٢" />, <F num="١" den="٢" />, <span>-<F num="٢" den="٣" /></span>],
    correct: 0,
    explain: <span>ميل المستقيم المعطى = ٢ ، وحاصل ضرب ميلي المستقيمين المتعامدين = -١ ← الميل = -<F num="١" den="٢" />.</span>,
  },
  {
    id: 5,
    stem: <span>٥- حل المتباينة : <LTR>ن + ٤ &lt; ٩</LTR></span>,
    options: [<LTR>ن &gt; ٥</LTR>, <LTR>ن &gt; ٤</LTR>, <LTR>ن &lt; ٥</LTR>, <LTR>ن &lt; ١٣</LTR>],
    correct: 2,
    explain: <span>نطرح ٤ من الطرفين : <LTR>ن &lt; ٩ - ٤</LTR> ← <LTR>ن &lt; ٥</LTR>.</span>,
  },
  {
    id: 6,
    stem: "٦- المتباينة التي تعبر عن ( ناتج جمع عدد و ٢ أصغر من ٦ )",
    options: [<LTR>س + ٢ &lt; ٦</LTR>, <LTR>س + ٦ &lt; ٢</LTR>, <LTR>س + ٢ &gt; ٦</LTR>, <LTR>س + ٦ &gt; ٢</LTR>],
    correct: 0,
    explain: <span>ناتج جمع عدد و ٢ ← س + ٢ ، وأصغر من ٦ ← <LTR>س + ٢ &lt; ٦</LTR>.</span>,
  },
  {
    id: 7,
    stem: <span>٧- حل المتباينة <LTR>-٣س ≥ ١٢</LTR></span>,
    options: [<LTR>س ≤ -٤</LTR>, <LTR>س ≥ ٣</LTR>, <LTR>س ≥ -٤</LTR>, <LTR>س &lt; ٣</LTR>],
    correct: 0,
    explain: <span>نقسم الطرفين على -٣ فينعكس اتجاه المتباينة : <LTR>س ≤ -٤</LTR>.</span>,
  },
];

interface TF {
  id: number;
  statement: React.ReactNode;
  isTrue: boolean;
  explain: React.ReactNode;
}

// Q2: 6 True/False (same statements and order as the source exam), 6 marks
const tfs: TF[] = [
  { id: 1, statement: "المستقيمان الواقعان في المستوى نفسه و لا يقطع أحدهما الآخر يسميان مستقيمين متوازيين", isTrue: true, explain: <span>تعريف المستقيمين المتوازيين.</span> },
  { id: 2, statement: <span>مجموعة حل المتباينة <LTR>| ٢ج - ٥ | &lt; -٣</LTR> هي المجموعة الخالية ∅</span>, isTrue: true, explain: <span>القيمة المطلقة دائماً أكبر من أو تساوي صفراً، فلا تكون أصغر من عدد سالب ← لا يوجد حل.</span> },
  { id: 3, statement: "يكون المستقيمان غير الرأسيين متعامدين اذا كان حاصل ضرب ميليهما يساوي ١", isTrue: false, explain: <span>حاصل ضرب ميلي المستقيمين المتعامدين = -١ وليس ١.</span> },
  { id: 4, statement: <span>ميل المستقيم الموازي للمستقيم <LTR>ص = -٣س + ٥</LTR> هو -٣</span>, isTrue: true, explain: <span>المستقيمان المتوازيان لهما الميل نفسه، وميل المستقيم المعطى -٣.</span> },
  { id: 5, statement: <span>يستخدم الرمز <LTR>≤</LTR> للدلالة على عبارة على الأكثر أو لا يزيد على</span>, isTrue: true, explain: <span>الرمز ≤ يعني أصغر من أو يساوي ( على الأكثر ، لا يزيد على ).</span> },
  { id: 6, statement: "تتغير إشارة المتباينة إذا قُسم طرفي المتباينة على عدد موجب", isTrue: false, explain: <span>تنعكس إشارة المتباينة عند القسمة على عدد سالب فقط.</span> },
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

function Part1(p: BodyProps) {
  return (
    <>
      {/* ===== Q1 : MCQ (8 marks) ===== */}
      <div style={{ marginBottom: "1.1em" }}>
        <SectionTitle title="السؤال الأول : اختر الإجابة الصحيحة لما يلي :" marks="٧" />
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
              {open && <ExplainLine>{q.explain}</ExplainLine>}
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
        <SectionTitle title="السؤال الثاني : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :" marks="٦" />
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
              {open && <ExplainLine>{t.explain}</ExplainLine>}
            </div>
          );
        })}
      </div>
    </>
  );
}

function Part2(p: BodyProps) {
  const box: React.CSSProperties = {
    border: "1.5px solid #000",
    borderRadius: "6px",
    padding: p.pdf ? "0.6em 0.9em" : "0.9em 1.1em",
    marginBottom: p.pdf ? "0.9em" : "0.8em",
    background: "#fff",
    breakInside: "avoid",
  };
  const red = (open: boolean): React.CSSProperties => ({ color: open ? "#dc2626" : "#94a3b8", fontWeight: "bold" });
  const items = [
    {
      key: "q3a",
      title: <span>أ ) اكتب معادلة المستقيم المار بالنقطة ( -٢ ، ١ ) وميله يساوي ٦ بصيغة الميل ونقطة</span>,
      marks: "( درجتان )",
      steps: (
        <div style={red(true)}>
          <div>صيغة الميل ونقطة : <LTR>ص - ص١ = م ( س - س١ )</LTR></div>
          <div><LTR>ص - ١ = ٦ ( س - (-٢) )</LTR></div>
          <div><LTR>ص - ١ = ٦ ( س + ٢ )</LTR></div>
        </div>
      ),
      dots: 60,
    },
    {
      key: "q3b",
      title: <span>ب ) أوجد حل المتباينة : <LTR>٤س - ٢ &gt; ١٤</LTR></span>,
      marks: "( درجتان )",
      steps: (
        <div style={red(true)}>
          <div>نضيف ٢ إلى الطرفين : <LTR>٤س &gt; ١٦</LTR></div>
          <div>نقسم الطرفين على ٤ : <F num="٤س" den="٤" /> &gt; <F num="١٦" den="٤" /> ← <LTR>س &gt; ٤</LTR></div>
        </div>
      ),
      dots: 60,
    },
    {
      key: "q3c",
      title: (
        <span>
          ج ) أوجد حل المتباينة التالية ، ومثل مجموعة الحل بيانياً : <LTR>| ب - ٢ | ≥ ٨</LTR>
        </span>
      ),
      marks: "( ٣ درجات )",
      steps: (
        <div style={red(true)}>
          <div>
            <LTR>ب - ٢ ≥ ٨</LTR> أو <LTR>ب - ٢ ≤ -٨</LTR>
          </div>
          <div>
            <LTR>ب ≥ ١٠</LTR> أو <LTR>ب ≤ -٦</LTR>
          </div>
          <div>
            <LTR>{"{ ب | ب ≤ -٦ أو ب ≥ ١٠ }"}</LTR>
          </div>
          <img src={`${A}/q3c_graph.png`} alt="تمثيل الحل على خط الأعداد" style={{ height: p.pdf ? "46px" : "60px", background: "#fff", display: "block", margin: "0.2em auto 0" }} />
        </div>
      ),
      dots: 60,
    },
  ];
  return (
    <>
      <div style={{ marginBottom: "0.6em" }}>
        <SectionTitle title="السؤال الثالث :" marks="٧" />
        {items.map((it) => {
          const open = p.reveal(it.key);
          const c = click(p, it.key);
          return (
            <div key={it.key} onClick={c.onClick} style={{ ...box, ...c.style }}>
              <div style={{ fontWeight: "bold", display: "flex", justifyContent: "space-between", marginBottom: "0.5em" }}>
                {it.title}
                <span style={{ color: "#475569", fontSize: "0.92em", flexShrink: 0, marginRight: "0.6em" }}>{it.marks}</span>
              </div>
              <div style={{ minHeight: p.pdf ? (p.answerKey ? "4.2em" : "8em") : "5em", lineHeight: 2.1 }}>
                {open ? it.steps : <span style={red(false)}>{".".repeat(it.dots)}</span>}
              </div>
            </div>
          );
        })}
      </div>
    </>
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

function generateMathG9M3PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-math-g9-m3-${id}`;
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
    'اختبار مادة الرياضيات: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
  );
  const l1 = getHeaderVal("l1", "المادة: الرياضيات");
  const l2 = getHeaderVal("l2", "الصف: الثالث المتوسط");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const reveal: Reveal = () => isAnswerKey;
  const p1 = renderToStaticMarkup(<Part1 reveal={reveal} pdf answerKey={isAnswerKey} />);
  const p2 = renderToStaticMarkup(<><PartTF reveal={reveal} pdf answerKey={isAnswerKey} /><Part2 reveal={reveal} pdf answerKey={isAnswerKey} /></>);
  const foot = renderToStaticMarkup(<FooterNote answerKey={isAnswerKey} pdf />);

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة الرياضيات - ثالث متوسط - الفترة الثانية 1448</title>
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

function MathG9M3Page() {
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
        <button onClick={() => generateMathG9M3PDF(true)} title="تحميل نموذج الإجابة (PDF)" style={floatBtn(288, "#16a34a")}>
          <div style={arrowCircle("#16a34a")}>↓</div>
        </button>
        {/* 2. Blue: Questions-only PDF */}
        <button onClick={() => generateMathG9M3PDF(false)} title="تحميل نموذج الأسئلة فقط (PDF)" style={floatBtn(228, "#0284c7")}>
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
          pageId="math-g9-m3"
          grade="الثالث المتوسط"
          subject="الرياضيات"
          defaultTitle='اختبار مادة الرياضيات: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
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
        <PartTF reveal={reveal} onToggle={toggleItem} />
        <Part2 reveal={reveal} onToggle={toggleItem} />
        <FooterNote />
      </div>
    </div>
  );
}
