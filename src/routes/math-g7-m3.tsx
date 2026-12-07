import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g7-m3")({
  head: () => ({
    meta: [
      { title: "اختبار رياضيات أول متوسط الفترة الثانية 1448 | نموذج 3 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة الرياضيات للصف الأول المتوسط - الفترة الثانية - الفصل الدراسي الأول 1448 هـ - العبارات الجبرية والمعادلات، النسبة والمعدل والتناسب، القياس، مع الحلول النموذجية",
      },
    ],
  }),
  component: MathG7M3Page,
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
   2. EXAM DATA (GRADE 7 / أول متوسط - MATH - PERIOD 2 - 1448 AH)
   ========================================================================= */

const LTR = ({ children }: { children: React.ReactNode }) => (
  <bdi dir="ltr" style={{ unicodeBidi: "isolate" }}>{children}</bdi>
);
const SQ = <sup>٢</sup>;

interface MCQ {
  id: number;
  stem: React.ReactNode;
  options: React.ReactNode[];
  correct: number;
  explain: React.ReactNode;
}

// Q1: 8 MCQs x 1 mark = 8 marks (same questions and order as the Salis source exam)
const mcqs: MCQ[] = [
  {
    id: 1,
    stem: "١- اكتب العبارة ( عمر ليلى مقسوماً على ٢ ) على صورة عبارة جبرية :",
    options: [<F num="٢" den="س" />, <F num="س" den="٢" />, <LTR>س × ٢</LTR>, <LTR>٢س + ٢</LTR>],
    correct: 1,
    explain: <span>مقسوماً على ٢ ← قسمة س على ٢ = <F num="س" den="٢" />.</span>,
  },
  {
    id: 2,
    stem: "٢- اكتب العبارة ( مجموع عدد وأربعة يساوي -٨ ) على صورة معادلة :",
    options: [<LTR>س + ٤ = -٨</LTR>, <LTR>س - ٨ = ٤</LTR>, <LTR>س - ٤ = ٨</LTR>, <LTR>٤ + ٨ = س</LTR>],
    correct: 0,
    explain: <span>المجموع ← جمع : س + ٤ ، ويساوي -٨ ← <LTR>س + ٤ = -٨</LTR>.</span>,
  },
  {
    id: 3,
    stem: "٣- حل المعادلة : ن - ٤ = ٦",
    options: ["١٠", "٩", "٦", "٧"],
    correct: 0,
    explain: <span>نضيف ٤ إلى الطرفين : ن = ٦ + ٤ = ١٠.</span>,
  },
  {
    id: 4,
    stem: "٤- مساحة غرفة طولها ٦ م وعرضها ٤ م تساوي :",
    options: [<span>٢٤ م{SQ}</span>, <span>١٠ م{SQ}</span>, <span>٢٠ م{SQ}</span>, <span>١٦ م{SQ}</span>],
    correct: 0,
    explain: <span>المساحة = الطول × العرض = ٦ × ٤ = ٢٤ م{SQ}.</span>,
  },
  {
    id: 5,
    stem: (
      <div style={{ display: "flex", alignItems: "center", gap: "1.2em" }}>
        <span style={{ flex: 1 }}>٥- استعمل البيانات في الجدول المقابل لكتابة نسبة الفوز : الخسارة في أبسط صورة :</span>
        <table style={{ borderCollapse: "collapse", textAlign: "center", fontWeight: "bold", background: "#fff", flexShrink: 0 }}>
          <tbody>
            <tr>
              <td style={{ border: "1.2px solid #000", padding: "0.1em 0.7em", background: "#e2e8f0" }}>الفريق</td>
              <td style={{ border: "1.2px solid #000", padding: "0.1em 0.7em", background: "#e2e8f0" }}>الفوز</td>
              <td style={{ border: "1.2px solid #000", padding: "0.1em 0.7em", background: "#e2e8f0" }}>الخسارة</td>
              <td style={{ border: "1.2px solid #000", padding: "0.1em 0.7em", background: "#e2e8f0" }}>التعادل</td>
            </tr>
            <tr>
              <td style={{ border: "1.2px solid #000", padding: "0.1em 0.7em", background: "#e2e8f0" }}>عدد المباريات</td>
              <td style={{ border: "1.2px solid #000", padding: "0.1em 0.8em" }}>١٢</td>
              <td style={{ border: "1.2px solid #000", padding: "0.1em 0.8em" }}>١٠</td>
              <td style={{ border: "1.2px solid #000", padding: "0.1em 0.8em" }}>٨</td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
    options: [<F num="٨" den="٥" />, <F num="٦" den="٥" />, <F num="٦" den="٤" />, <F num="٥" den="٦" />],
    correct: 1,
    explain: (
      <span>
        الفوز : الخسارة = ١٢ : ١٠ = <F num="١٢" den="١٠" /> = <F num="٦" den="٥" /> (بقسمة البسط والمقام على ٢).
      </span>
    ),
  },
  {
    id: 6,
    stem: "٦- عند تبسيط المعدل بحيث يصبح مقامه مساوياً لـ ١ فإنه يسمى :",
    options: ["معدل الوحدة", "معدل النسبة", "معدل التناسب", "معدل التغير"],
    correct: 0,
    explain: <span>المعدل الذي مقامه ١ يسمى معدل الوحدة.</span>,
  },
  {
    id: 7,
    stem: "٧- ١ م = ...... كلم",
    options: [<LTR>٠٫٠٠١</LTR>, <LTR>٠٫٠١</LTR>, "١٠٠٠", "١٠٠"],
    correct: 0,
    explain: <span>١ كلم = ١٠٠٠ م ← ١ م = <F num="١" den="١٠٠٠" /> كلم = ٠٫٠٠١ كلم.</span>,
  },
  {
    id: 8,
    stem: "٨- ٥ طن = ...... رطل ( ١ طن = ٢٠٠٠ رطل )",
    options: ["١٥٠٠", "٢٥٠٠", "٥٠٠٠", "١٠٠٠٠"],
    correct: 3,
    explain: <span>٥ × ٢٠٠٠ = ١٠٠٠٠ رطل.</span>,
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
  { id: 1, statement: "المعادلات ذات الخطوتين فيها عمليتان مختلفتان.", isTrue: true, explain: <span>المعادلة ذات الخطوتين تحتوي على عمليتين مختلفتين، مثل الضرب والجمع.</span> },
  { id: 2, statement: "النسبة هي مقارنة بين كميتين باستعمال الضرب.", isTrue: false, explain: <span>النسبة مقارنة بين كميتين باستعمال القسمة وليس الضرب.</span> },
  { id: 3, statement: "المسافة حول شكل هندسي تسمى المحيط.", isTrue: true, explain: <span>المسافة حول الشكل الهندسي هي المحيط.</span> },
  { id: 4, statement: "اللتر ( ل ) هو الوحدة الأساسية لقياس الطول.", isTrue: false, explain: <span>اللتر وحدة لقياس السعة، والمتر وحدة لقياس الطول.</span> },
  { id: 5, statement: "١ سم = ١٠٠ م", isTrue: false, explain: <span>١ م = ١٠٠ سم ، أي أن ١ سم = ٠٫٠١ م.</span> },
  { id: 6, statement: "المعادلة الخطية تُمثل بيانياً بخط مستقيم.", isTrue: true, explain: <span>التمثيل البياني للمعادلة الخطية خط مستقيم.</span> },
];

/* =========================================================================
   3. SHARED EXAM BODY (SAME MARKUP FOR SCREEN AND PDF)
   ========================================================================= */

type Reveal = (key: string) => boolean;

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
        <SectionTitle title="السؤال الأول : اختر الإجابة الصحيحة لما يلي :" marks="٨" />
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
      title: <span>أ ) أوجد حل المعادلة التالية : <LTR>٣ص + ٢ = ٢٠</LTR></span>,
      steps: (
        <div style={red(true)}>
          <div><LTR>٣ص + ٢ = ٢٠</LTR></div>
          <div>نطرح ٢ من الطرفين : <LTR>٣ص = ١٨</LTR></div>
          <div>نقسم الطرفين على ٣ : ص = <F num="١٨" den="٣" /> = ٦</div>
        </div>
      ),
      dots: 60,
    },
    {
      key: "q3b",
      title: <span>ب ) أوجد معدل الوحدة لما يلي : ١٥ شخصاً لكل ٥ صفوف</span>,
      steps: (
        <div style={red(true)}>
          <div>
            <F num="١٥ شخصاً" den="٥ صفوف" /> = <F num="١٥ ÷ ٥" den="٥ ÷ ٥" /> = <F num="٣ أشخاص" den="١ صف" />
          </div>
          <div>معدل الوحدة = ٣ أشخاص لكل صف</div>
        </div>
      ),
      dots: 60,
    },
    {
      key: "q3c",
      title: <span>ج ) حل التناسب التالي : <F num="٥" den="٢" /> = <F num="ف" den="٤" /></span>,
      steps: (
        <div style={red(true)}>
          <div>الضرب التبادلي : ٢ × ف = ٥ × ٤ ← ٢ ف = ٢٠</div>
          <div>ف = <F num="٢٠" den="٢" /> = ١٠</div>
        </div>
      ),
      dots: 60,
    },
  ];
  return (
    <>
      <div style={{ marginBottom: "0.6em" }}>
        <SectionTitle title="السؤال الثالث :" marks="٦" />
        {items.map((it) => {
          const open = p.reveal(it.key);
          const c = click(p, it.key);
          return (
            <div key={it.key} onClick={c.onClick} style={{ ...box, ...c.style }}>
              <div style={{ fontWeight: "bold", display: "flex", justifyContent: "space-between", marginBottom: "0.5em" }}>
                {it.title}
                <span style={{ color: "#475569", fontSize: "0.92em" }}>( درجتان )</span>
              </div>
              <div style={{ minHeight: p.pdf ? (p.answerKey ? "4.2em" : "9em") : "5em", lineHeight: 2.1 }}>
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

function generateMathG7M3PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-math-g7-m3-${id}`;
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
  const l2 = getHeaderVal("l2", "الصف: الأول المتوسط");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const reveal: Reveal = () => isAnswerKey;
  const p1 = renderToStaticMarkup(<Part1 reveal={reveal} pdf answerKey={isAnswerKey} />);
  const p2 = renderToStaticMarkup(<><PartTF reveal={reveal} pdf answerKey={isAnswerKey} /><Part2 reveal={reveal} pdf answerKey={isAnswerKey} /></>);
  const foot = renderToStaticMarkup(<FooterNote answerKey={isAnswerKey} pdf />);

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة الرياضيات - أول متوسط - الفترة الثانية 1448</title>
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

function MathG7M3Page() {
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
        <button onClick={() => generateMathG7M3PDF(true)} title="تحميل نموذج الإجابة (PDF)" style={floatBtn(288, "#16a34a")}>
          <div style={arrowCircle("#16a34a")}>↓</div>
        </button>
        {/* 2. Blue: Questions-only PDF */}
        <button onClick={() => generateMathG7M3PDF(false)} title="تحميل نموذج الأسئلة فقط (PDF)" style={floatBtn(228, "#0284c7")}>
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
          pageId="math-g7-m3"
          grade="الأول المتوسط"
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
