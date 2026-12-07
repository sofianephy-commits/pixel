import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/loghati-g8-m3")({
  head: () => ({
    meta: [
      { title: "اختبار لغتي ثاني متوسط الفترة الثانية 1448 | نموذج 3 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة لغتي للصف الثاني المتوسط - الفترة الثانية - الفصل الدراسي الأول 1448 هـ - فهم المقروء، الصنف اللغوي، الأسلوب اللغوي، الوظيفة النحوية، الرسم الإملائي والكتابي، مع نموذج الإجابة",
      },
    ],
  }),
  component: LoghatiG8M3Page,
});

/* =========================================================================
   1. HELPERS
   ========================================================================= */


const LETTERS = ["أ", "ب", "جـ", "د"];

/* =========================================================================
   2. EXAM DATA (GRADE 8 / ثاني متوسط - MATH - PERIOD 2 - 1448 AH)
   ========================================================================= */

const LTR = ({ children }: { children: React.ReactNode }) => (
  <bdi dir="ltr" style={{ unicodeBidi: "isolate" }}>{"\u202D"}{children}{"\u202C"}</bdi>
);


type Reveal = (key: string) => boolean;

const readingPassage = [
  "في إحدى القرى الصغيرة، اجتمع أهلها بعد أن جرفت السيول جسرهم القديم، الذي كانوا يعبرون عليه كلّ يوم للوصول إلى المدرسة والسوق، جلس الجميع يتحدثون بقلق، ثمّ قال أحدهم:",
  "لن ننتظر أحدًا ليبني لنا الجسر، فنحن أهل القرية، وبالتعاون نبنيه من جديد.",
  "تحمّس الجميع للفكرة، فبدأ الرجال بجمع الحجارة والخشب، وجاء الأطفال لمساعدة الكبار في حمل الأدوات. عملوا جميعًا بجدٍّ وإخلاصٍ حتى اكتمل الجسر في أيام قليلة.",
  "وفي يوم الافتتاح، قال أحد كبار السن:",
  "\u201Cلقد علمنا هذا الجسر أنّ التعاون قوة، وأنّ اليد الواحدة لا تصفق، ولكن الأيادي إذا اجتمعت تصنع المستحيل.\u201D",
  "فرح الناس بما أنجزوه، وأصبح الجسر رمزًا للتعاون والوحدة بينهم.",
];

// Q1 reading: 4 MCQ + 1 open opinion question (5 marks total in the source; 1 mark each is an assumption)
const readingMcqs: MCQ[] = [
  { id: 1, stem: "١- ما المشكلة التي واجهت أهل القرية؟", options: ["نفاد الطعام.", "انهيار الجسر.", "انقطاع الكهرباء.", "انتشار المرض"], correct: 1 },
  { id: 2, stem: "٢- ما القيمة التي يبرزها النص؟", options: ["الصدق.", "الشجاعة", "التعاون", "الصبر."], correct: 2 },
  { id: 3, stem: "٣- ماذا تعلّم أهل القرية من تجربتهم؟", options: ["المال أهمّ من الجهد.", "العمل الفردي أفضل.", "التعاون يصنع القوة.", "الانتظار هو الحلّ الأفضل"], correct: 2 },
  { id: 4, stem: "٤- ما معنى قول الشيخ: \u201Cاليد الواحدة لا تصفق\u201D؟", options: ["العمل الجماعي أفضل من العمل الفردي.", "اليد لا تُحدث صوتًا.", "لا يمكن لأحد أن يصفّق وحده.", "من الأفضل العمل بصمت."], correct: 0 },
];
const readingOpen = { stem: "٥- ما رأيك في مقولة : \u201Cالأيادي إذا اجتمعت تصنع المستحيل\u201D؟", ans: "يقبل من الطالب أي رأي مناسب" };

// Q2 الصنف اللغوي (3 x 1)
const nounMcqs: MCQ[] = [
  { id: 1, stem: "١- أيّ الجمل التالية تحتوي على اسم من الأسماء الخمسة مرفوع؟", options: ["سلمتُ على أبيك.", "رأيتُ أباك.", "حضر أخوك مبكرًا.", "نظف فاك بالسواك"], correct: 2 },
  { id: 2, stem: "٢- في جملة: \u201Cاحترمْ أباك\u201D كلمة أباك:", options: ["فاعل مرفوع بالواو.", "مفعول به منصوب بالألف.", "مضاف إليه مجرور بالياء.", "مبتدأ مرفوع بالألف."], correct: 1 },
  { id: 3, stem: "٣- جملة لا تحتوي على اسم من الأسماء الخمسة.", options: ["سلِّم على أبيك.", "تحدثْ مع حميك.", "أكرمْ أباك.", "اجتهد في درسك"], correct: 3 },
];

// Q3 الأسلوب اللغوي (3 x 1)
const styleMcqs: MCQ[] = [
  { id: 1, stem: "١- تُعدّ جملة خبرية منفية فعلية", options: ["هل درستَ دروسك؟", "ما تأخّر الطالب عن الدرس.", "ادرسْ بجدٍّ.", "نعم، حضر المعلم"], correct: 1 },
  { id: 2, stem: "٢- أيّ الأدوات الآتية تُستخدم لنفي الجملة الفعلية؟", options: ["إنَّ – أنَّ – كأنَّ", "لم – لن - ما", "هل – من - ليس", "قد – سوف - السين"], correct: 1 },
  { id: 3, stem: "٣- الجملة التي لا تحتوي على جملة خبرية منفية فعلية:", options: ["لا يهملُ الطالبُ واجباته.", "لم يحضرْ أحمدُ اليوم.", "ما قرأ خالدٌ القصة.", "لا تكتبْ في الكراسة"], correct: 3 },
];

// Q4 الوظيفة النحوية (4 x 1)
const grammarMcqs: MCQ[] = [
  { id: 1, stem: "١- في جملة: \u201Cأُكرِمَ الضيفُ\u201D كلمة الضيف :", options: ["مفعول به منصوب بالفتحة.", "نائب فاعل مرفوع بالضمة.", "فاعل مرفوع بالضمة", "مبتدأ مرفوع بالضمة"], correct: 1 },
  { id: 2, stem: "٢- العلامة الأصلية لرفع نائب الفاعل :", options: ["الألف.", "الواو.", "الضمة.", "الياء."], correct: 2 },
  { id: 3, stem: "٣- جملة ليس فيها نائب فاعل", options: ["كُتِبَ الدرسُ.", "نُصِرَ المؤمنونَ.", "فتحَ المعلمُ البابَ.", "قُرِئتِ القصة."], correct: 2 },
  { id: 4, stem: "٤- الجملة التي تحتوي على نائب فاعل جمع مذكر سالم :", options: ["نُصِرَ الجنودُ في المعركة.", "كُتِبَ الدرسُ في الكتاب.", "قُرِئَ الكتابان في الفصل.", "كُرِّمَ المتفوقون"], correct: 3 },
];

// Q5 الرسم الإملائي (2 MCQ + 1 true/false = 3 marks)
const spellMcqs: MCQ[] = [
  { id: 1, stem: "١- في جملة \u201C اشتريتُ قلمًا جديدًا\u201D سبب زيادة ألف التنوين في كلمة \u201C قلمًا\u201D لأنها :", options: ["انتهت بحرف صحيح", "انتهت بألف مقصورة", "انتهت بحرف متحرك", "انتهت بحرف مد"], correct: 0 },
  { id: 2, stem: "٢- جملة فيها اسم منصوب غير منوّن", options: ["شاهدتُ طائرًا جميلًا.", "أكلتُ التفاحةَ.", "قرأتُ كتابًا ممتعًا.", "قرأت قصةً"], correct: 1 },
];
const spellTf = { stem: "٣- اشتريتُ سيارةً جديدةً (عدم زيادة ألف التنوين في كلمة سيارة لأنها منتهية بالتاء المربوطة)", isTrue: true };

// Q6 الرسم الكتابي (1 MCQ + 1 copy line = 2 marks)
const writeMcq: MCQ = { id: 1, stem: "١- مراحل كتابة حرف القاف بخط الرقعة :", options: ["رأس الفاء + جسم النون", "جسم النون + رأس الفاء", "رأس + عنق الواو + جسم الباء", "جسم الباء + رأس + عنق الواو"], correct: 0 };
const writePhrase = "توفيق طفل لطيف وأنيق، لايقطف ورود الحديقة.";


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

const dots = (n: number) => ".".repeat(n);
const click = (p: BodyProps, key: string) =>
  p.onToggle
    ? { onClick: () => p.onToggle!(key), style: { cursor: "pointer" } as React.CSSProperties }
    : { style: {} as React.CSSProperties };


const box: React.CSSProperties = { border: "1.5px solid #000", borderRadius: "6px", background: "#fff", breakInside: "avoid", overflow: "hidden" };
const red = (open: boolean): React.CSSProperties => ({ color: open ? "#dc2626" : "#94a3b8", fontWeight: "bold" });

function McqList({ p, items, prefix }: { p: BodyProps; items: MCQ[]; prefix: string }) {
  return (
    <>
      {items.map((q) => {
        const key = `${prefix}-${q.id}`;
        const open = p.reveal(key);
        const c = click(p, key);
        return (
          <div key={key} onClick={c.onClick} className="no-split" style={{ ...box, marginBottom: p.pdf ? "0.2em" : "0.6em", ...c.style }}>
            <div style={{ background: "#f8fafc", padding: p.pdf ? "0.15em 0.8em" : "0.6em 0.9em", fontWeight: "bold", borderBottom: "1px solid #cbd5e1" }}>{q.stem}</div>
            <div style={{ display: "flex", flexDirection: "row", width: "100%" }}>
              {q.options.map((opt, i) => {
                const ok = open && i === q.correct;
                return (
                  <div key={i} style={{ flex: 1, padding: p.pdf ? "0.12em 0.6em" : "0.6em 0.75em", display: "flex", alignItems: "center", gap: "0.5em", fontWeight: ok ? "bold" : "normal", backgroundColor: ok ? "#dcfce7" : "transparent", color: ok ? "#15803d" : "#0f172a", borderRight: i !== 0 ? "1px solid #cbd5e1" : "none" }}>
                    <span style={{ width: "1.55em", height: "1.55em", borderRadius: "50%", border: ok ? "1.5px solid #16a34a" : "1.5px solid #64748b", backgroundColor: ok ? "#16a34a" : "#fff", color: ok ? "#fff" : "#475569", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.82em", fontWeight: "bold", flexShrink: 0 }}>{LETTERS[i]}</span>
                    <span>{opt}</span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </>
  );
}

function PartReading(p: BodyProps) {
  const k = "r-open";
  const c = click(p, k);
  const open = p.reveal(k);
  return (
    <div style={{ marginBottom: p.pdf ? "0.5em" : "1.1em" }}>
      <SectionTitle title="السؤال الأول : فهم المقروء" marks="٥" />
      <div style={{ ...box, padding: p.pdf ? "0.3em 0.8em" : "0.8em 1em", marginBottom: p.pdf ? "0.3em" : "0.6em", lineHeight: p.pdf ? 1.35 : 1.8, fontWeight: "bold", background: "#f8fafc" }}>
        {readingPassage.map((t, i) => (<div key={i}>{t}</div>))}
      </div>
      <McqList p={p} items={readingMcqs} prefix="r" />
      <div onClick={c.onClick} className="no-split" style={{ ...box, marginBottom: p.pdf ? "0.2em" : "0.6em", ...c.style }}>
        <div style={{ background: "#f8fafc", padding: p.pdf ? "0.15em 0.8em" : "0.6em 0.9em", fontWeight: "bold", borderBottom: "1px solid #cbd5e1" }}>{readingOpen.stem}</div>
        <div style={{ padding: p.pdf ? "0.3em 0.8em" : "0.8em 0.9em", minHeight: p.pdf ? "1.6em" : "2.6em", textAlign: "center", ...red(open) }}>{open ? readingOpen.ans : ""}</div>
      </div>
    </div>
  );
}

function PartNounStyle(p: BodyProps) {
  return (
    <>
      <div style={{ marginBottom: p.pdf ? "0.5em" : "1.1em" }}>
        <SectionTitle title="السؤال الثاني : الصنف اللغوي" marks="٣" />
        <McqList p={p} items={nounMcqs} prefix="n" />
      </div>
      <div style={{ marginBottom: p.pdf ? "0.5em" : "1.1em" }}>
        <SectionTitle title="السؤال الثالث : الأسلوب اللغوي" marks="٣" />
        <McqList p={p} items={styleMcqs} prefix="s" />
      </div>
    </>
  );
}

function PartGrammarSpell(p: BodyProps) {
  const kt = "sp-tf", kw = "w-phrase";
  const ct = click(p, kt), cw = click(p, kw);
  const ot = p.reveal(kt), ow = p.reveal(kw);
  return (
    <>
      <div style={{ marginBottom: p.pdf ? "0.5em" : "1.1em" }}>
        <SectionTitle title="السؤال الرابع : الوظيفة النحوية" marks="٤" />
        <McqList p={p} items={grammarMcqs} prefix="g" />
      </div>
      <div style={{ marginBottom: p.pdf ? "0.5em" : "1.1em" }}>
        <SectionTitle title="السؤال الخامس : الرسم الإملائي" marks="٣" />
        <McqList p={p} items={spellMcqs} prefix="sp" />
        <div onClick={ct.onClick} style={{ ...box, marginBottom: p.pdf ? "0.2em" : "0.6em", ...ct.style }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.8em", padding: p.pdf ? "0.25em 0.8em" : "0.6em 0.9em" }}>
            <span style={{ flex: 1, fontWeight: "bold" }}>{spellTf.stem}</span>
            <span style={{ minWidth: "3.2em", textAlign: "center", border: "1.5px solid #000", borderRadius: "4px", padding: "0.05em 0.5em", fontWeight: "bold", color: ot ? "#dc2626" : "#94a3b8" }}>
              {ot ? (spellTf.isTrue ? "( ✓ )" : "( ✗ )") : "(      )"}
            </span>
          </div>
        </div>
      </div>
      <div style={{ marginBottom: p.pdf ? "0.5em" : "1.1em" }}>
        <SectionTitle title="السؤال السادس : الرسم الكتابي (خط الرقعة)" marks="٢" />
        <McqList p={p} items={[writeMcq]} prefix="w" />
        <div onClick={cw.onClick} style={{ ...box, padding: p.pdf ? "0.3em 0.8em" : "0.7em 0.9em", ...cw.style }}>
          <div style={{ fontWeight: "bold" }}>٢- اكتب العبارة التالية بخط الرقعة، مراعيًا ضوابط خط الرقعة :</div>
          <div style={{ fontWeight: "bold", fontSize: "1.1em", margin: "0.2em 0" }}>{writePhrase}</div>
          <div style={{ textAlign: "center", minHeight: p.pdf ? "2.2em" : "3em", ...red(ow) }}>{ow ? writePhrase : <span style={{ color: "#94a3b8", fontWeight: "normal" }}>{dots(70)}</span>}</div>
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

function generateLoghatiG8M3PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-loghati-g8-m3-${id}`;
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
    'اختبار مادة لغتي: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
  );
  const l1 = getHeaderVal("l1", "المادة: لغتي");
  const l2 = getHeaderVal("l2", "الصف: الثاني المتوسط");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const reveal: Reveal = () => isAnswerKey;
  const p1 = renderToStaticMarkup(<><PartReading reveal={reveal} pdf answerKey={isAnswerKey} /><PartNounStyle reveal={reveal} pdf answerKey={isAnswerKey} /></>);
  const p2 = renderToStaticMarkup(<><PartGrammarSpell reveal={reveal} pdf answerKey={isAnswerKey} /></>);
  const foot = renderToStaticMarkup(<FooterNote answerKey={isAnswerKey} pdf />);

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة لغتي - ثاني متوسط - الفترة الثانية 1448</title>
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

function LoghatiG8M3Page() {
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
        <button onClick={() => generateLoghatiG8M3PDF(true)} title="تحميل نموذج الإجابة (PDF)" style={floatBtn(288, "#16a34a")}>
          <div style={arrowCircle("#16a34a")}>↓</div>
        </button>
        {/* 2. Blue: Questions-only PDF */}
        <button onClick={() => generateLoghatiG8M3PDF(false)} title="تحميل نموذج الأسئلة فقط (PDF)" style={floatBtn(228, "#0284c7")}>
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
          pageId="loghati-g8-m3"
          grade="الثاني المتوسط"
          subject="لغتي"
          defaultTitle='اختبار مادة لغتي: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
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

        <PartReading reveal={reveal} onToggle={toggleItem} />
        <PartNounStyle reveal={reveal} onToggle={toggleItem} />
        <PartGrammarSpell reveal={reveal} onToggle={toggleItem} />
        <FooterNote />
      </div>
    </div>
  );
}
