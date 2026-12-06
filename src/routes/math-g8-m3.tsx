import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g8-m3")({
  head: () => ({
    meta: [
      { title: "اختبار رياضيات ثاني متوسط الفترة الثانية 1448 | نموذج 3 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة الرياضيات للصف الثاني المتوسط - الفترة الثانية - الفصل الدراسي الأول 1448 هـ - النسبة المئوية والتغير المئوي، معدل التغير، المضلعات وعلاقات الزوايا، والانعكاس في المستوى الإحداثي مع الحلول النموذجية",
      },
    ],
  }),
  component: MathG8M3Page,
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

// Keeps coordinates such as (٣ ، −٥) in the correct visual order inside RTL text
const Pt = ({ children }: { children: React.ReactNode }) => (
  <span style={{ whiteSpace: "nowrap" }}>
    {"\u202D"}
    {children}
    {"\u202C"}
  </span>
);

const LETTERS = ["أ", "ب", "جـ", "د"];

/* =========================================================================
   2. EXAM DATA (GRADE 8 / ثاني متوسط - MATH - PERIOD 2 - 1448 AH)
   ========================================================================= */

interface MCQ {
  id: number;
  stem: React.ReactNode;
  options: string[];
  correct: number;
  explain: React.ReactNode;
}

// Q1: 8 MCQs x 1 mark = 8 marks
const mcqs: MCQ[] = [
  {
    id: 1,
    stem: "١- ٥٠ ٪ من العدد ١٨٠ تساوي :",
    options: ["٤٥", "٩٠", "٦٠", "١٣٠"],
    correct: 1,
    explain: (
      <span>
        ٥٠ ٪ = <F num="١" den="٢" /> ← <F num="١" den="٢" /> × ١٨٠ = ٩٠.
      </span>
    ),
  },
  {
    id: 2,
    stem: "٢- شارك ٢٥ ٪ من طلاب مدرسة عددهم ٢٤٠ طالباً في نشاط ثقافي، فعدد المشاركين :",
    options: ["٦٠", "٤٠", "٩٠", "١٢٠"],
    correct: 0,
    explain: (
      <span>
        ٢٥ ٪ = <F num="١" den="٤" /> ← <F num="١" den="٤" /> × ٢٤٠ = ٦٠ طالباً.
      </span>
    ),
  },
  {
    id: 3,
    stem: "٣- ثمن دراجة ٣٠٠ ريال، فما ثمنها بعد خصم ١٠ ٪ ؟",
    options: ["٢٩٠ ريالاً", "٢٣٠ ريالاً", "٣٠ ريالاً", "٢٧٠ ريالاً"],
    correct: 3,
    explain: <span>مقدار الخصم = ٠٫١٠ × ٣٠٠ = ٣٠ ← الثمن بعد الخصم = ٣٠٠ − ٣٠ = ٢٧٠ ريالاً.</span>,
  },
  {
    id: 4,
    stem: "٤- ارتفع سعر سلعة من ٤٠ ريالاً إلى ٥٠ ريالاً، فالتغير المئوي :",
    options: ["٢٠ ٪ زيادة", "٢٥ ٪ زيادة", "٢٥ ٪ نقصان", "١٠ ٪ زيادة"],
    correct: 1,
    explain: (
      <span>
        مقدار التغير = ٥٠ − ٤٠ = ١٠ ← التغير المئوي = <F num="١٠" den="٤٠" /> = ٠٫٢٥ = ٢٥ ٪ (زيادة).
      </span>
    ),
  },
  {
    id: 5,
    stem: "٥- مجموع قياسات الزوايا الداخلية لمضلع سداسي يساوي :",
    options: ["٥٤٠°", "٦٠٠°", "٧٢٠°", "٣٦٠°"],
    correct: 2,
    explain: <span>المجموع = (ن − ٢) × ١٨٠° = (٦ − ٢) × ١٨٠° = ٤ × ١٨٠° = ٧٢٠°.</span>,
  },
  {
    id: 6,
    stem: "٦- قياس الزاوية الداخلية الواحدة في مضلع خماسي منتظم يساوي :",
    options: ["٩٠°", "١٢٠°", "١٠٨°", "١٣٥°"],
    correct: 2,
    explain: (
      <span>
        مجموع الزوايا = (٥ − ٢) × ١٨٠° = ٥٤٠° ← الزاوية الواحدة = <F num="٥٤٠°" den="٥" /> = ١٠٨°.
      </span>
    ),
  },
  {
    id: 7,
    stem: "٧- زاويتان متكاملتان، قياس إحداهما ١٢٥°، فقياس الزاوية الأخرى :",
    options: ["٥٥°", "٦٥°", "٣٥°", "٤٥°"],
    correct: 0,
    explain: <span>مجموع الزاويتين المتكاملتين = ١٨٠° ← الزاوية الأخرى = ١٨٠° − ١٢٥° = ٥٥°.</span>,
  },
  {
    id: 8,
    stem: "٨- زاد طول طالب من ١٢٠ سم إلى ١٣٨ سم بين عمر ٦ سنوات و٩ سنوات، فمعدل تغير طوله :",
    options: ["٣ سم / سنة", "١٨ سم / سنة", "٤ سم / سنة", "٦ سم / سنة"],
    correct: 3,
    explain: (
      <span>
        معدل التغير = <F num="التغير في الطول" den="التغير في العمر" /> = <F num="١٣٨ − ١٢٠" den="٩ − ٦" /> ={" "}
        <F num="١٨" den="٣" /> = ٦ سم / سنة.
      </span>
    ),
  },
];

interface TF {
  id: number;
  statement: React.ReactNode;
  isTrue: boolean;
  explain: React.ReactNode;
}

// Q2: 4 True/False x 1 mark = 4 marks
const tfs: TF[] = [
  {
    id: 1,
    statement: (
      <span>
        تقدير ٣٣ ٪ من ٦٠ باستعمال الأعداد المتناغمة يساوي ٢٠ تقريباً.
      </span>
    ),
    isTrue: true,
    explain: (
      <span>
        ٣٣ ٪ ≈ <F num="١" den="٣" /> ← <F num="١" den="٣" /> × ٦٠ = ٢٠.
      </span>
    ),
  },
  {
    id: 2,
    statement: "إذا انخفض سعر سلعة من ٨٠ ريالاً إلى ٦٠ ريالاً فإن التغير المئوي زيادة بنسبة ٢٥ ٪.",
    isTrue: false,
    explain: (
      <span>
        التغير = ٦٠ − ٨٠ = −٢٠ ← <F num="٢٠" den="٨٠" /> = ٢٥ ٪ نقصان وليست زيادة.
      </span>
    ),
  },
  {
    id: 3,
    statement: "الزاويتان المتناظرتان الناتجتان عن قطع مستقيمين متوازيين بمستقيم ثالث متطابقتان.",
    isTrue: true,
    explain: <span>الزوايا المتناظرة عند توازي المستقيمين متطابقة.</span>,
  },
  {
    id: 4,
    statement: (
      <span>
        صورة النقطة <Pt>( ٣ ، ٥ )</Pt> بعد انعكاسها حول المحور السيني هي <Pt>( −٣ ، ٥ )</Pt>.
      </span>
    ),
    isTrue: false,
    explain: (
      <span>
        الانعكاس حول المحور السيني يغير إشارة الإحداثي الصادي فقط: <Pt>( ٣ ، −٥ )</Pt>.
      </span>
    ),
  },
];

// Q3: 4 fill-ins x 1 mark = 4 marks
const fills: { id: number; text: React.ReactNode; answer: string; explain: React.ReactNode }[] = [
  {
    id: 1,
    text: "ثمن بيع سلعة ثمن شرائها ٥٠٠ ريال وبنسبة ربح ٢٠ ٪ يساوي (",
    answer: "٦٠٠",
    explain: <span>الربح = ٠٫٢٠ × ٥٠٠ = ١٠٠ ← ثمن البيع = ٥٠٠ + ١٠٠ = ٦٠٠ ريال.</span>,
  },
  {
    id: 2,
    text: "العدد الذي ١٢ ٪ منه تساوي ٣٦ هو (",
    answer: "٣٠٠",
    explain: <span>٣٦ = ٠٫١٢ × ك ← ك = ٣٦ ÷ ٠٫١٢ = ٣٠٠.</span>,
  },
  {
    id: 3,
    text: (
      <span>
        قيمة س في التناسب <F num="٥" den="٨" /> = <F num="س" den="٣٢" /> هي (
      </span>
    ),
    answer: "٢٠",
    explain: (
      <span>
        الضرب التبادلي: ٨ س = ٥ × ٣٢ = ١٦٠ ← س = ١٦٠ ÷ ٨ = ٢٠.
      </span>
    ),
  },
  {
    id: 4,
    text: "قياس الزاوية المتممة لزاوية قياسها ٢٨° هو (",
    answer: "٦٢°",
    explain: <span>مجموع الزاويتين المتتامتين = ٩٠° ← ٩٠° − ٢٨° = ٦٢°.</span>,
  },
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
        <SectionTitle title="السؤال الأول : اختر الإجابة الصحيحة فيما يأتي :" marks="٨" />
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
                marginBottom: p.pdf ? "0.28em" : "0.6em",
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

      <PartFill {...p} />
    </>
  );
}

function PartFill(p: BodyProps) {
  const ans = (key: string, v: string, len = 12) => (
    <span
      style={{
        display: "inline-block",
        minWidth: "5em",
        textAlign: "center",
        fontWeight: "bold",
        color: p.reveal(key) ? "#dc2626" : "#94a3b8",
      }}
    >
      {p.reveal(key) ? v : dots(len)}
    </span>
  );
  const box: React.CSSProperties = {
    border: "1.5px solid #000",
    borderRadius: "6px",
    padding: p.pdf ? "0.25em 0.9em" : "0.9em 1.1em",
    background: "#fff",
    breakInside: "avoid",
  };
  return (
    <>
      {/* ===== Q3 : Fill in (4 marks) ===== */}
      <div style={{ marginBottom: "0.6em" }}>
        <SectionTitle title="السؤال الثاني : أكمل الفراغات الآتية :" marks="٤" />
        <div style={p.pdf ? { display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: "0.5em" } : {}}>
        {fills.map((f) => {
          const key = `fill-${f.id}`;
          const open = p.reveal(key);
          const c = click(p, key);
          return (
            <div key={f.id} onClick={c.onClick} style={{ ...box, ...c.style, marginBottom: p.pdf ? "0.3em" : "0.6em" }}>
              <div style={{ fontWeight: "bold", lineHeight: p.pdf ? 1.6 : 2 }}>
                {f.id}- {f.text} {ans(key, f.answer, 14)} )
              </div>
              {open && (
                <div style={{ color: "#dc2626", fontWeight: "bold", fontSize: "0.88em", borderTop: "1px dashed #fdba74", paddingTop: "0.1em" }}>
                  الحل : {f.explain}
                </div>
              )}
            </div>
          );
        })}
        </div>
      </div>

    </>
  );
}

function PartTF(p: BodyProps) {
  return (
    <>
      {/* ===== Q2 : True / False (4 marks) ===== */}
      <div style={{ marginBottom: "0.6em" }}>
        <SectionTitle title="السؤال الثالث : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة :" marks="٤" />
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
                marginBottom: p.pdf ? "0.35em" : "0.6em",
                overflow: "hidden",
                background: "#fff",
                breakInside: "avoid",
                ...c.style,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.8em", padding: p.pdf ? "0.25em 0.8em" : "0.6em 0.9em" }}>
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
  const ans = (key: string, v: string, len = 12) => (
    <span
      style={{
        display: "inline-block",
        minWidth: "5em",
        textAlign: "center",
        fontWeight: "bold",
        color: p.reveal(key) ? "#dc2626" : "#94a3b8",
      }}
    >
      {p.reveal(key) ? v : dots(len)}
    </span>
  );

  const box: React.CSSProperties = {
    border: "1.5px solid #000",
    borderRadius: "6px",
    padding: p.pdf ? "0.5em 0.9em" : "0.9em 1.1em",
    marginBottom: p.pdf ? "0.5em" : "0.8em",
    background: "#fff",
    breakInside: "avoid",
  };

  const q4aOpen = p.reveal("q4a");
  const q4bOpen = p.reveal("q4b");

  return (
    <>
      <PartTF {...p} />
      {/* ===== Q4 : Applied (4 marks) ===== */}
      <div style={{ marginBottom: "0.6em" }}>
        <SectionTitle title="السؤال الرابع : أجب عما يأتي :" marks="٤" />

        {/* أ) parallel lines */}
        <div onClick={click(p, "q4a").onClick} style={{ ...box, ...click(p, "q4a").style }}>
          <div style={{ fontWeight: "bold", display: "flex", justifyContent: "space-between", marginBottom: "0.4em" }}>
            <span>أ ) في الشكل المجاور ل١ // ل٢ ، أوجد قياس كل من الزاويتين س ، ص :</span>
            <span style={{ color: "#475569", fontSize: "0.92em" }}>( درجتان )</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "1.2em" }}>
            <img
              src="/math_g8_m3_assets/q4a_parallel_lines.png"
              alt="مستقيمان متوازيان يقطعهما مستقيم ثالث"
              style={{ width: p.pdf ? "270px" : "340px", height: "auto", display: "block" }}
            />
            <div style={{ flex: 1, lineHeight: 2.1, fontWeight: "bold" }}>
              <div>
                ق ( ∠ س ) = {ans("q4a", "١١٥°", 14)}
                {q4aOpen && <span style={{ color: "#dc2626", fontSize: "0.88em" }}> (زاويتان متناظرتان)</span>}
              </div>
              <div>
                ق ( ∠ ص ) = {ans("q4a", "٦٥°", 14)}
                {q4aOpen && <span style={{ color: "#dc2626", fontSize: "0.88em" }}> (١٨٠° − ١١٥°)</span>}
              </div>
            </div>
          </div>
        </div>

        {/* ب) reflection */}
        <div onClick={click(p, "q4b").onClick} style={{ ...box, ...click(p, "q4b").style }}>
          <div style={{ fontWeight: "bold", display: "flex", justifyContent: "space-between", marginBottom: "0.4em" }}>
            <span>
              ب ) المثلث أ ب جـ رءوسه أ <Pt>( ١ ، ٢ )</Pt> ، ب <Pt>( ٤ ، ٢ )</Pt> ، جـ <Pt>( ٤ ، ٤ )</Pt> ، اكتب
              إحداثيات رءوس صورته بعد انعكاسه حول المحور السيني :
            </span>
            <span style={{ color: "#475569", fontSize: "0.92em", whiteSpace: "nowrap" }}>( درجتان )</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "1.2em" }}>
            <img
              src={q4bOpen ? "/math_g8_m3_assets/q4b_plane_answer.png" : "/math_g8_m3_assets/q4b_plane.png"}
              alt="المستوى الإحداثي والمثلث أ ب جـ"
              style={{ height: p.pdf ? "225px" : "300px", width: "auto", display: "block" }}
            />
            <div style={{ flex: 1, lineHeight: 2.2, fontWeight: "bold" }}>
              {[
                ["أ′", "( ١ ، −٢ )"],
                ["ب′", "( ٤ ، −٢ )"],
                ["جـ′", "( ٤ ، −٤ )"],
              ].map(([n, v]) => (
                <div key={n}>
                  {n} ={" "}
                  <span style={{ display: "inline-block", minWidth: "7em", textAlign: "center", color: q4bOpen ? "#dc2626" : "#94a3b8" }}>
                    {q4bOpen ? <Pt>{v}</Pt> : dots(14)}
                  </span>
                </div>
              ))}
              {q4bOpen && (
                <div style={{ color: "#dc2626", fontSize: "0.88em" }}>
                  الانعكاس حول المحور السيني : <Pt>( س ، ص )</Pt> ← <Pt>( س ، −ص )</Pt>
                </div>
              )}
            </div>
          </div>
        </div>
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

function generateMathG8M3PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-math-g8-m3-${id}`;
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
  const l2 = getHeaderVal("l2", "الصف: الثاني المتوسط");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const reveal: Reveal = () => isAnswerKey;
  const p1 = renderToStaticMarkup(<Part1 reveal={reveal} pdf answerKey={isAnswerKey} />);
  const p2 = renderToStaticMarkup(<Part2 reveal={reveal} pdf answerKey={isAnswerKey} />);
  const foot = renderToStaticMarkup(<FooterNote answerKey={isAnswerKey} pdf />);

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة الرياضيات - ثاني متوسط - الفترة الثانية 1448</title>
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
        <td style="width: 35%;"><strong>رقم الجلوس :</strong> ........................</td>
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

function MathG8M3Page() {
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
        <button onClick={() => generateMathG8M3PDF(true)} title="تحميل نموذج الإجابة (PDF)" style={floatBtn(288, "#16a34a")}>
          <div style={arrowCircle("#16a34a")}>↓</div>
        </button>
        {/* 2. Blue: Questions-only PDF */}
        <button onClick={() => generateMathG8M3PDF(false)} title="تحميل نموذج الأسئلة فقط (PDF)" style={floatBtn(228, "#0284c7")}>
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
          pageId="math-g8-m3"
          grade="الصف الثاني المتوسط"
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
          <div style={{ padding: "8px 12px", borderLeft: "1.5px solid #000" }}>
            اسم الطالب : ............................................................................................
          </div>
          <div style={{ padding: "8px 12px" }}>رقم الجلوس : ..............................</div>
        </div>

        <Part1 reveal={reveal} onToggle={toggleItem} />
        <Part2 reveal={reveal} onToggle={toggleItem} />
        <FooterNote />
      </div>
    </div>
  );
}
