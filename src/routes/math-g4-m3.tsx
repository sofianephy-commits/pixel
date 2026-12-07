import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g4-m3")({
  head: () => ({
    meta: [
      { title: "اختبار رياضيات رابع ابتدائي الفترة الثانية 1448 | نموذج 3 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة الرياضيات للصف الرابع الابتدائي - الفترة الثانية - الفصل الدراسي الأول 1448 هـ - المضاعفات والضرب والقواسم - نموذج إجابة تفاعلي.",
      },
    ],
  }),
  component: MathG4M3Page,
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

const A = "/math_g4_m3_assets";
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

// Q1: 10 MCQs x 1 mark = 10 marks (same questions and order as the Salis source exam)
const mcqs: MCQ[] = [
  { id: 1, stem: "١- المضاعفات الخمسة الأولى للعدد ١٠ هي :", options: ["٣ ، ٦ ، ٩ ، ١٢ ، ١٥", "٢٠ ، ٣٠ ، ٤٠ ، ٥٠ ، ٦٠", "٩ ، ١٢ ، ١٥ ، ١٨ ، ٢١", "١٠ ، ٢٠ ، ٣٠ ، ٤٠ ، ٥٠"], correct: 3,
    explain: <span>نضرب ١٠ في ١ ، ٢ ، ٣ ، ٤ ، ٥ فنحصل على : ١٠ ، ٢٠ ، ٣٠ ، ٤٠ ، ٥٠</span> },
  { id: 2, stem: "٢- ناتج ضرب ٩ × ٢٠٠٠ مستعملاً الحساب الذهني يساوي :", options: ["٨١٠٠٠", "١٨٠٠٠", "١٨٠٠", "٨١"], correct: 1,
    explain: <span>٩ × ٢ = ١٨ ثم نضيف ثلاثة أصفار : ١٨٠٠٠</span> },
  { id: 3, stem: "٣- يبيع مطعم ٣٠٠ فطيرة كل يوم ، فكم يبيع في ٥ أيام :", options: ["٩٠٠", "١٢٠٠", "١٥٠٠", "١٨٠٠"], correct: 2,
    explain: <span>٣٠٠ × ٥ = ٣ × ٥ = ١٥ ثم نضيف صفرين : ١٥٠٠</span> },
  { id: 4, stem: <span>٤- أي العمليات تجعل الجملة العددية صحيحة : ٥٥ □ ٢٠ = ٣٥ :</span>, options: ["+", "−", "×", "÷"], correct: 1,
    explain: <span>٥٥ − ٢٠ = ٣٥</span> },
  { id: 5, stem: "٥- ناتج ضرب ٣٣ × ١ :", options: ["٦٦", "٥٥", "٤٤", "٣٣"], correct: 3,
    explain: <span>أي عدد مضروب في ١ يساوي العدد نفسه : ٣٣</span> },
  { id: 6, stem: "٦- يمشي سلمان مدة ٣٠ دقيقة يومياً ، فكم دقيقة يمشي في ١٠ أيام :", options: ["١٥٠", "٢٠٠", "٢٥٠", "٣٠٠"], correct: 3,
    explain: <span>٣٠ × ١٠ = ٣٠٠ دقيقة</span> },
  { id: 7, stem: "٧- إذا كان ٣ × ٤ = ١٢ فإن ٣ × ٤٠٠ يساوي :", options: ["١٢٠٠", "١٢٠", "١٢", "١٢٠٠٠"], correct: 0,
    explain: <span>٣ × ٤ = ١٢ ثم نضيف صفرين : ١٢٠٠</span> },
  { id: 8, stem: "٨- يحتوي صندوق على ٣٠ تفاحة ، فكم تفاحة يمكن أن تحتويها ١٠ صناديق مشابهة :", options: ["٣٥٠", "٣٠٠", "٣٠٠", "٤٠٠"], correct: 2,
    explain: <span>٣٠ × ١٠ = ٣٠٠ تفاحة</span> },
  { id: 9, stem: "٩- ناتج الضرب ٤٥ × ٤ :", options: ["١٨٠", "١٧٠", "١٦٠", "١٥٠"], correct: 0,
    explain: <span>٤٥ × ٤ = ٤٠ × ٤ + ٥ × ٤ = ١٦٠ + ٢٠ = ١٨٠</span> },
  { id: 10, stem: "١٠- قواسم العدد ٨ هي :", options: ["١ ، ٢ ، ٤ ، ٨", "١ ، ٤ ، ٦ ، ٨", "١ ، ٣ ، ٤ ، ٨", "١ ، ٢ ، ٤ ، ٦"], correct: 0,
    explain: <span>٨ ÷ ١ = ٨ ، ٨ ÷ ٢ = ٤ ، فالقواسم : ١ ، ٢ ، ٤ ، ٨</span> },
];

interface TF {
  id: number;
  statement: React.ReactNode;
  isTrue: boolean;
  explain: React.ReactNode;
}

// Q2: 4 True/False (same statements and order as the source exam), 4 marks
const tfs: TF[] = [
  { id: 1, statement: "المضاعف الرابع للعدد ٥ هو ٢١ .", isTrue: false, explain: <span>المضاعف الرابع للعدد ٥ هو ٥ × ٤ = ٢٠</span> },
  { id: 2, statement: "ناتج ضرب ٤٠ × ٤ = ١٦", isTrue: false, explain: <span>٤٠ × ٤ = ١٦٠ وليس ١٦</span> },
  { id: 3, statement: "حاصل ضرب ٨ × ٧ = ٥٦", isTrue: true, explain: <span>٨ × ٧ = ٥٦</span> },
  { id: 4, statement: "٤ + ٨ = ١٢ تسمى عبارة عددية", isTrue: false, explain: <span>الجملة التي فيها علامة التساوي تسمى جملة عددية وليست عبارة عددية</span> },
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
        <SectionTitle title="السؤال الأول : اختر الإجابة الصحيحة فيما يلي :" marks="١٠" />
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
        <SectionTitle title="السؤال الثاني : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :" marks="٤" />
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

const Tally = ({ n }: { n: number }) => {
  const groups = Math.floor(n / 5), rest = n % 5;
  const w = 7;
  return (
    <svg width={groups * 34 + rest * w + 8} height={22} style={{ verticalAlign: "middle" }}>
      {Array.from({ length: groups }).map((_, g) => (
        <g key={g} stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round">
          {[0, 1, 2, 3].map((k) => <line key={k} x1={g * 34 + 4 + k * 7} y1={2} x2={g * 34 + 4 + k * 7} y2={20} />)}
          <line x1={g * 34 + 1} y1={17} x2={g * 34 + 30} y2={5} />
        </g>
      ))}
      {Array.from({ length: rest }).map((_, k) => (
        <line key={k} x1={groups * 34 + 4 + k * w} y1={2} x2={groups * 34 + 4 + k * w} y2={20} stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round" />
      ))}
    </svg>
  );
};

function Part2(p: BodyProps) {
  const box: React.CSSProperties = {
    border: "1.5px solid #000",
    borderRadius: "6px",
    padding: p.pdf ? "0.35em 0.9em" : "0.9em 1.1em",
    marginBottom: p.pdf ? "0.4em" : "0.8em",
    background: "#fff",
    breakInside: "avoid",
  };
  const red = (open: boolean): React.CSSProperties => ({ color: open ? "#dc2626" : "#94a3b8", fontWeight: "bold" });
  const cell: React.CSSProperties = { border: "1.5px solid #000", padding: p.pdf ? "0.05em 0.5em" : "0.2em 0.6em", textAlign: "center", fontWeight: "bold" };
  const fnTable = (open: boolean, rule: string, inputs: number[], f: (n: number) => number, sym: string, k: number) => (
    <table style={{ borderCollapse: "collapse", minWidth: "42%", fontSize: "0.95em" }}>
      <thead>
        <tr><th colSpan={2} style={{ ...cell, background: "#f1f5f9" }}>القاعدة : <LTR>{rule}</LTR></th></tr>
        <tr><th style={cell}>المدخلة ( △ )</th><th style={cell}>المخرجة ( □ )</th></tr>
      </thead>
      <tbody>
        {inputs.map((n) => (
          <tr key={n}>
            <td style={cell}>{toAr(n)}</td>
            <td style={{ ...cell, color: "#dc2626", minWidth: "6em" }}>{open ? <LTR>{sym === "+" ? `${toAr(n)} + ${toAr(k)} = ${toAr(f(n))}` : `${toAr(n)} × ${toAr(k)} = ${toAr(f(n))}`}</LTR> : "\u00A0"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
  const vmul = (open: boolean, a: string, b: string, r: string) => (
    <div style={{ display: "inline-block", direction: "ltr", textAlign: "right", fontWeight: "bold", lineHeight: 1.4, margin: "0 1.2em", fontSize: "1.05em" }}>
      <div style={{ paddingRight: "1.2em" }}>{a}</div>
      <div>× {b}</div>
      <div style={{ borderTop: "1.5px solid #000", minWidth: "4em", minHeight: "1.4em", color: "#dc2626", paddingTop: "2px" }}>{open ? r : "\u00A0"}</div>
    </div>
  );
  const A3 = p.reveal("q3a"), B3 = p.reveal("q3b"), C3 = p.reveal("q3c"), D3 = p.reveal("q3d");
  const wrap = (key: string, children: React.ReactNode) => {
    const c = click(p, key);
    return <div key={key} onClick={c.onClick} style={{ ...box, ...c.style }}>{children}</div>;
  };
  const ttl = (t: React.ReactNode) => <div style={{ fontWeight: "bold", marginBottom: "0.4em" }}>{t}</div>;
  return (
    <>
      <div style={{ marginBottom: "0.6em" }}>
        <SectionTitle title="السؤال الثالث : أجب عن المطلوب فيما يلي :" marks="٦" />
        {wrap("q3a", <>
          {ttl("أ ) أكمل الجداول التالية مستخدماً القاعدة المكتوبة فوق كل جدول :")}
          <div style={{ display: "flex", gap: "1.2em", justifyContent: "space-between" }}>
            {fnTable(A3, "△ + ٦", [4, 6, 9, 11], (n) => n + 6, "+", 6)}
            {fnTable(A3, "△ × ٤", [5, 8, 9, 10], (n) => n * 4, "×", 4)}
          </div>
        </>)}
        {wrap("q3b", <>
          {ttl("ب ) أوجد المضاعفات الخمسة الأولى للعدد ٥ :")}
          <div style={{ ...red(B3), minHeight: "1.8em", textAlign: "center", letterSpacing: "0.1em" }}>
            {B3 ? <LTR>٥ ، ١٠ ، ١٥ ، ٢٠ ، ٢٥</LTR> : <span>{"....... ، ....... ، ....... ، ....... ، ......."}</span>}
          </div>
        </>)}
        {wrap("q3c", <>
          {ttl("ج ) أوجد ناتج الضرب فيما يلي :")}
          <div style={{ display: "flex", justifyContent: "space-around", minHeight: p.pdf ? "3.4em" : "5em" }}>
            {vmul(C3, "٤٣", "٨", "٣٤٤")}
            {vmul(C3, "١٢٥", "٤", "٥٠٠")}
            {vmul(C3, "٥٢", "٧", "٣٦٤")}
          </div>
        </>)}
        {wrap("q3d", <>
          {ttl("د ) قم بتنظيم البيانات التالية في ( لوحة إشارات ) :")}
          <div style={{ display: "flex", gap: "1em", alignItems: "center" }}>
            <img src={`${A}/q3d_data.png`} alt="صور أباريق وتفاح وموز" style={{ width: p.pdf ? "52%" : "48%", flexShrink: 0 }} />
            <table style={{ borderCollapse: "collapse", flex: 1 }}>
              <thead><tr><th style={{ ...cell, background: "#f1f5f9" }}>الشكل</th><th style={{ ...cell, background: "#f1f5f9" }}>الإشارات</th></tr></thead>
              <tbody>
                {[["teapot", 5], ["apple", 4], ["banana", 8]].map(([n, c]) => (
                  <tr key={n as string}>
                    <td style={cell}><img src={`${A}/${n}.png`} alt={n as string} style={{ height: p.pdf ? "20px" : "28px", verticalAlign: "middle" }} /></td>
                    <td style={{ ...cell, minWidth: "9em", height: p.pdf ? "28px" : "36px" }}>{D3 ? <Tally n={c as number} /> : "\u00A0"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>)}
      </div>
    </>
  );
}

const toAr = (n: number) => String(n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);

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

function generateMathG4M3PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-math-g4-m3-${id}`;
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
  const l2 = getHeaderVal("l2", "الصف: الرابع الابتدائي");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const reveal: Reveal = () => isAnswerKey;
  const p1 = renderToStaticMarkup(<Part1 reveal={reveal} pdf answerKey={isAnswerKey} />);
  const p2 = renderToStaticMarkup(<><PartTF reveal={reveal} pdf answerKey={isAnswerKey} /><Part2 reveal={reveal} pdf answerKey={isAnswerKey} /></>);
  const foot = renderToStaticMarkup(<FooterNote answerKey={isAnswerKey} pdf />);

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة الرياضيات - رابع ابتدائي - الفترة الثانية 1448</title>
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

function MathG4M3Page() {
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
        <button onClick={() => generateMathG4M3PDF(true)} title="تحميل نموذج الإجابة (PDF)" style={floatBtn(288, "#16a34a")}>
          <div style={arrowCircle("#16a34a")}>↓</div>
        </button>
        {/* 2. Blue: Questions-only PDF */}
        <button onClick={() => generateMathG4M3PDF(false)} title="تحميل نموذج الأسئلة فقط (PDF)" style={floatBtn(228, "#0284c7")}>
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
          pageId="math-g4-m3"
          grade="الرابع الابتدائي"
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
