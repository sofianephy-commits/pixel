import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/loghati-g8-m2")({
  head: () => ({
    meta: [
      { title: "اختبار لغتي الخالدة ثاني متوسط الفترة الثانية 1448 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة لغتي الخالدة للصف الثاني المتوسط - الفترة الثانية - الفصل الدراسي الأول للعام 1448 هـ - فهم المقروء، الصنف اللغوي، الوظيفة النحوية، الأسلوب اللغوي، الرسم الإملائي والكتابي",
      },
    ],
  }),
  component: LoghatiG8M2Page,
});

/* =========================================================================
   1. DATA DEFINITIONS & QUESTIONS
   ========================================================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// Reading Passage Text (نص فهم المقروء - قصة قارون)
const readingPassage = `«كان قارون من قوم نبي الله موسى عليه السلام، لكنه تكبر عليهم وظلمهم. كان قارون غنياً جداً؛ فمفاتيح خزائنه وحدها كانت ثقيلة لدرجة أن مجموعة من أقوى الرجال كانوا يتعبون في حملها، فما بالك بالكنوز نفسها!
وعندما نصحه الناس بأن يشكر الله ويستعمل جزءاً من ماله للخير، رفض وقال بكل غرور: "أنا لم آخذ هذا المال من رحمة الله، بل حصلت عليه بذكائي وعلمي الخاص (إنما أوتيته على علم عندي)
وفي أحد الأيام، خرج قارون أمام الناس في كامل زينته وملابسه الفخمة وموكبه الضخم، ليري الناس عظمته. عندما رأى بعض الناس هذا المنظر المذهل، طمعوا في ماله وتمنوا قائلين: "يا ليت لنا مثل ما أوتي قارون إنه لذو حظ عظيم". أما الحكماء وأهل الإيمان، فنصحوهم قائلين: "ثواب الله وخير الآخرة أفضل بكثير، واصبروا ولا تفتنوا بهذه الزينة."
لكن العقاب لم يتأخر؛ فبينما كان قارون مغروراً بثروته، أمر الله الأرض أن تنشق وتخسف به وبداره وكنوزه كلها، فلم يستطع أحد أن ينقذه أو يساعده. وحين رأى الناس ما حدث لقارون، ندموا بشدة على تمنيهم السابق، وقالوا بحمد الله وعبرة بالغة: "لولا أن الله رحمنا لخسف بنا الأرض كما حدث له، حقاً إن الكافرين لا يفلحون."»`;

// السؤال الأول: فهم المقروء (٥ درجات - ٥ أسئلة MCQ)
const readingMCQs = [
  {
    id: 1,
    questionText: "١- ما سبب اغترار قارون؟",
    options: [
      "كثرة أمواله ونسبتها إلى نفسه.",
      "مكانته بين قومه.",
      "إعجاب الناس به.",
      "كثرة أتباعه.",
    ],
    correctAnswer: "كثرة أمواله ونسبتها إلى نفسه.",
  },
  {
    id: 2,
    questionText: "٢- أي العناوين أنسب للقصة؟",
    options: [
      "أسرار جمع الثروة.",
      "عاقبة الغرور بالمال.",
      "مظاهر الغنى والثراء",
      "مكانة الأغنياء في المجتمع..",
    ],
    correctAnswer: "عاقبة الغرور بالمال.",
  },
  {
    id: 3,
    questionText: "٣- كيف تم التعبير عن كثرة ثروة قارون في بداية القصة؟",
    options: [
      "بامتلاكه لقصور زجاجية على ضفاف النيل.",
      "بثقل مفاتيح خزائنه التي تزن كثيراً على الرجال الأقوياء.",
      "بامتلاكه لجيوش ضخمة تحميه.",
      "بامتلاكه لآلاف العبيد والجواري لحراسة كنوزه.",
    ],
    correctAnswer: "بثقل مفاتيح خزائنه التي تزن كثيراً على الرجال الأقوياء.",
  },
  {
    id: 4,
    questionText: "٤- أي عبارة تلخص العبرة من القصة؟",
    options: [
      "المال أساس السعادة والنجاح.",
      "الغنى دليل على التفوق.",
      "النعمة تستوجب الشكر والتواضع.",
      "المكانة تُقاس بكثرة الممتلكات.",
    ],
    correctAnswer: "النعمة تستوجب الشكر والتواضع.",
  },
  {
    id: 5,
    questionText: "٥- كيف كانت نهاية قارون وثروته في القصة؟",
    options: [
      "احترقت داره وكنوزه",
      "سرق اللصوص أمواله",
      "مات من مرض مفاجئ.",
      "خسف الله به وبداره وكنوزه الأرض.",
    ],
    correctAnswer: "خسف الله به وبداره وكنوزه الأرض.",
  },
];

// السؤال الثاني: الصنف اللغوي - الأسماء الخمسة (٣ درجات)
const nounMCQs = [
  {
    id: 1,
    questionText: "١- الجملة التي بها اسم من الأسماء الخمسة ......",
    options: [
      "حضر أبي الاجتماع",
      "له أبوان كبيران",
      "حضر أبوك الاجتماع",
      "حضر الآباء الاجتماع",
    ],
    correctAnswer: "حضر أبوك الاجتماع",
  },
  {
    id: 2,
    questionText: "٢- إن ........ رجل كريم. ( أكمل باسم من الأسماء الخمسة )",
    options: ["حَمُوك", "حَمَاك", "حَمِيك", "حَمَواك"],
    correctAnswer: "حَمَاك",
  },
];

// السؤال الثالث: الوظيفة النحوية - نائب الفاعل (٤ درجات)
const grammarMCQs = [
  {
    id: 1,
    questionText: "١- ( كُرِّمَ أخوك في الحفل . ) العلامة الإعرابية لنائب الفاعل:",
    options: ["الضمة", "الألف", "الواو", "الياء"],
    correctAnswer: "الواو",
  },
  {
    id: 2,
    questionText: "٢- الجملة التي بها نائب فاعل :",
    options: [
      "يعاقب القانون المجرمين",
      "أكرمت الضيوف",
      "فُهِمَ الدرس",
      "المدير كرم المتفوقين",
    ],
    correctAnswer: "فُهِمَ الدرس",
  },
];

// السؤال الرابع: الأسلوب اللغوي - الجملة الخبرية المنفية (٣ درجات)
const styleMCQs = [
  {
    id: 1,
    questionText: "١- الجملة الخبرية المنفية:",
    options: [
      "لم يقرأ صديقي قراءة واضحة",
      "هذه القراءة واضحة",
      "لِمَ تأخرت يا محمد؟",
      "هل أنت إلا نذير؟",
    ],
    correctAnswer: "لم يقرأ صديقي قراءة واضحة",
  },
  {
    id: 2,
    questionText: "٢- لم يحضر الطالب في الموعد. الضبط الصحيح للفعل (يحضر):",
    options: ["يحضَرَ", "يحضُرُ", "يحضِرِ", "يحضَرْ"],
    correctAnswer: "يحضَرْ",
  },
  {
    id: 3,
    questionText: '٣- قال رسول الله ﷺ: "لا يدخل الجنة نمام" نوع الجملة:',
    options: ["خبرية منفية", "طلبية منفية", "خبرية مثبتة", "غير ذلك"],
    correctAnswer: "خبرية منفية",
  },
];

// السؤال الخامس: الرسم الإملائي (٣ درجات)
const spellingMCQ = {
  id: 1,
  questionText: "١- المجموعة التي كُتبت بشكل صحيح:",
  options: [
    "سماءً- دولةً - ملجأً",
    "سماءًا- دولتا - ملجأً",
    "سماءًا- دولةً - ملجأً",
  ],
  correctAnswer: "سماءً- دولةً - ملجأً",
};

/* =========================================================================
   2. HIGH-PRECISION PDF EXPORT (2 BALANCED A4 PAGES)
   ========================================================================= */

function generateLoghatiG8M2PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  // Dynamic header lookup: reads active edits from DOM and localStorage for loghati-g8-m2
  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-loghati-g8-m2-${id}`;
      const domEl = document.getElementById(pageKey);
      if (domEl && domEl.innerHTML && domEl.innerHTML.trim()) {
        return domEl.innerHTML;
      }
      const pageVal = localStorage.getItem(pageKey);
      if (pageVal && pageVal.trim()) {
        return pageVal;
      }
      if (["r1", "r2", "r3", "r4"].includes(id)) {
        const globalVal = localStorage.getItem(`editable-header-global-${id}`);
        if (globalVal && globalVal.trim()) {
          return globalVal;
        }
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
    'اختبار مادة لغتي الخالدة: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
  );
  const l1 = getHeaderVal("l1", "المادة: لغتي الخالدة");
  const l2 = getHeaderVal("l2", "الصف: الثاني المتوسط");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة لغتي الخالدة - الفترة الثانية - ثاني متوسط 1448</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body {
      margin: 0;
      padding: 0;
      font-family: 'Calibri', 'Segoe UI', Tahoma, sans-serif;
      font-size: 12px;
      line-height: 1.4;
      color: #000000;
      background: #ffffff;
      direction: rtl;
    }
    .page-container {
      width: 210mm;
      height: 297mm;
      padding: 10mm;
      margin: 0 auto;
      box-sizing: border-box;
      position: relative;
      background: #ffffff;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }
    .page-break {
      page-break-before: always !important;
      break-before: page !important;
    }
    .page-content {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .exam-header-table {
      width: 100%;
      border-collapse: collapse;
      border: 1.5px solid #000000;
      margin-bottom: 6px;
    }
    .exam-header-table td {
      border: 1px solid #000000;
      padding: 3px 6px;
      vertical-align: middle;
      font-size: 11.5px;
    }
    .center-logo {
      height: 38px;
      max-width: 100px;
      object-fit: contain;
      display: block;
      margin: 0 auto 2px;
    }
    .exam-title-center {
      text-align: center;
      font-size: 12.5px;
      font-weight: bold;
      line-height: 1.3;
    }
    .subtitle-note {
      text-align: center;
      font-size: 11px;
      font-weight: bold;
      color: #334155;
      margin-bottom: 6px;
    }
    .section-title-wrap {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 4px;
      margin-bottom: 3px;
      padding-bottom: 2px;
      border-bottom: 1.5px solid #000000;
    }
    .section-title {
      font-size: 13px;
      font-weight: bold;
      color: #000000;
      margin: 0;
    }
    .grade-box {
      display: inline-flex;
      border: 1.5px solid #000000;
      border-radius: 3px;
      overflow: hidden;
      font-size: 11px;
      font-weight: bold;
    }
    .grade-label {
      background: #f1f5f9;
      padding: 1px 6px;
      border-left: 1.5px solid #000000;
    }
    .grade-val {
      padding: 1px 8px;
      background: #ffffff;
    }
    .reading-box {
      background: #f8fafc;
      border: 1px solid #94a3b8;
      border-radius: 4px;
      padding: 5px 8px;
      font-size: 10.5px;
      line-height: 1.4;
      text-align: justify;
      margin-bottom: 4px;
    }
    .reading-box p {
      margin: 0 0 3px 0;
    }
    .reading-box p:last-child {
      margin-bottom: 0;
    }
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 3px;
      margin-bottom: 3px;
      page-break-inside: avoid;
      break-inside: avoid;
      overflow: hidden;
    }
    .mcq-header {
      background: #f1f5f9;
      padding: 2.5px 8px;
      font-weight: bold;
      font-size: 11.5px;
      border-bottom: 1px solid #cbd5e1;
    }
    .mcq-grid {
      display: grid;
      width: 100%;
      background: #ffffff;
    }
    .mcq-opt {
      padding: 2.5px 6px;
      font-size: 11px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      text-align: center;
    }
    .mcq-circle {
      width: 17px;
      height: 17px;
      min-width: 17px;
      min-height: 17px;
      border-radius: 50%;
      border: 1px solid #000000;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 9.5px;
      font-weight: bold;
      background: #ffffff;
    }
    .highlighted {
      background-color: #dcfce7 !important;
      color: #15803d !important;
      font-weight: bold !important;
    }
    .highlighted-circle {
      background-color: #16a34a !important;
      color: #ffffff !important;
      border-color: #16a34a !important;
    }
    .ans-box {
      border: 1px solid #000000;
      border-radius: 3px;
      padding: 3px 8px;
      margin-bottom: 3px;
      background: #ffffff;
      font-size: 11.5px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .ans-key-text {
      color: #15803d;
      background-color: #dcfce7;
      padding: 1px 6px;
      border-radius: 3px;
      font-weight: bold;
      display: inline-block;
    }
    .handwriting-box {
      border: 1.5px dashed #000000;
      border-radius: 4px;
      padding: 6px 10px;
      background: #ffffff;
      margin-top: 3px;
      text-align: center;
    }
    .handwriting-model {
      font-size: 17px;
      font-weight: bold;
      letter-spacing: 0.5px;
      color: #0f172a;
      margin-bottom: 8px;
    }
    .handwriting-lines {
      border-top: 1px solid #94a3b8;
      border-bottom: 1px dashed #cbd5e1;
      height: 22px;
      margin: 4px 16px;
    }
    .closing-note {
      text-align: center;
      font-size: 11px;
      font-weight: bold;
      color: #475569;
      padding-top: 4px;
      border-top: 1px dashed #cbd5e1;
      margin-top: 4px;
    }
    .page-footer {
      border-top: 1px solid #000000;
      padding-top: 2px;
      font-size: 10px;
      font-weight: bold;
      color: #475569;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  </style>
</head>
<body>

  <!-- ==================== PAGE 1 ==================== -->
  <div class="page-container">
    <div class="page-content">
      <!-- Exam Header (3 columns) -->
      <table class="exam-header-table">
        <tr>
          <td style="width: 28%; line-height: 1.4;">
            <div>${r1}</div>
            <div>${r2}</div>
            <div>${r3}</div>
            <div>${r4}</div>
          </td>
          <td style="width: 44%; text-align: center;">
            <img src="/loog.png" alt="شعار الوزارة والرؤية" class="center-logo" onerror="this.style.display='none'" />
            <div class="exam-title-center">
              ${m1}
              ${isAnswerKey ? '<div style="color: #16a34a; font-size: 12px; font-weight: bold; margin-top: 2px;">[ نموذج الإجابة ]</div>' : ""}
            </div>
          </td>
          <td style="width: 28%; line-height: 1.4;">
            <div>${l1}</div>
            <div>${l2}</div>
            <div>${l3}</div>
            <div>اسم الطالب: .......................................</div>
          </td>
        </tr>
      </table>

      <!-- Subtitle -->
      <div class="subtitle-note">
        نستعن بالله ثم نبدأ بالإجابة عن الأسئلة الآتية
      </div>

      <!-- السؤال الأول : فهم المقروء (٥ درجات) -->
      <div class="section-title-wrap">
        <h2 class="section-title">السؤال الأول : فهم المقروء</h2>
        <div class="grade-box">
          <span class="grade-label">الدرجة</span>
          <span class="grade-val">٥</span>
        </div>
      </div>

      <!-- Reading Passage Box -->
      <div class="reading-box">
        ${readingPassage
          .split("\n")
          .map((para) => `<p>${para}</p>`)
          .join("")}
      </div>

      <div style="font-weight: bold; font-size: 11.5px; margin-bottom: 2px;">
        اختر الإجابة الصحيحة من بين الخيارات التالية:
      </div>

      <!-- 5 Reading MCQs -->
      ${readingMCQs
        .map((q) => {
          return `
          <div class="mcq-box">
            <div class="mcq-header">${q.questionText}</div>
            <div class="mcq-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
                .map((opt, optIdx) => {
                  const isCorrect = opt === q.correctAnswer;
                  const highlighted = isAnswerKey && isCorrect;
                  const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
                  return `
                  <div class="mcq-opt ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                    <span class="mcq-circle ${highlighted ? "highlighted-circle" : ""}">${["أ", "ب", "ج", "د"][optIdx]}</span>
                    <span>${opt}</span>
                  </div>
                  `;
                })
                .join("")}
            </div>
          </div>
          `;
        })
        .join("")}

      <!-- السؤال الثاني : الصنف اللغوي (الأسماء الخمسة - ٣ درجات) -->
      <div class="section-title-wrap" style="margin-top: 4px;">
        <h2 class="section-title">السؤال الثاني : الصنف اللغوي (الأسماء الخمسة)</h2>
        <div class="grade-box">
          <span class="grade-label">الدرجة</span>
          <span class="grade-val">٣</span>
        </div>
      </div>

      ${nounMCQs
        .map((q) => {
          return `
          <div class="mcq-box">
            <div class="mcq-header">${q.questionText}</div>
            <div class="mcq-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
                .map((opt, optIdx) => {
                  const isCorrect = opt === q.correctAnswer;
                  const highlighted = isAnswerKey && isCorrect;
                  const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
                  return `
                  <div class="mcq-opt ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                    <span class="mcq-circle ${highlighted ? "highlighted-circle" : ""}">${["أ", "ب", "ج", "د"][optIdx]}</span>
                    <span>${opt}</span>
                  </div>
                  `;
                })
                .join("")}
            </div>
          </div>
          `;
        })
        .join("")}

      <div class="ans-box">
        <div style="font-weight: bold; margin-bottom: 2px;">
          ٣- صوّب ما تحته خط في الجملة التالية: ( <u>أبا</u> بكر الصديق أول الخلفاء الراشدين).
        </div>
        <div>
          التصويب: ${
            isAnswerKey
              ? `<span class="ans-key-text">أبو (لأنه مبتدأ مرفوع وعلامة رفعه الواو لأنه من الأسماء الخمسة).</span>`
              : `<span>........................................................................................................................................................</span>`
          }
        </div>
      </div>
    </div>

    <!-- Page 1 Footer -->
    <div class="page-footer">
      <span>مادة لغتي الخالدة - الصف الثاني المتوسط</span>
      <span>${isAnswerKey ? "نموذج الإجابة • الصفحة ( ١ )" : "الصفحة ( ١ ) • تابع الأسئلة في الصفحة التالية"}</span>
    </div>
  </div>

  <!-- ==================== PAGE 2 ==================== -->
  <div class="page-container page-break">
    <div class="page-content">
      <!-- السؤال الثالث : الوظيفة النحوية (نائب الفاعل - ٤ درجات) -->
      <div class="section-title-wrap" style="margin-top: 0;">
        <h2 class="section-title">السؤال الثالث : الوظيفة النحوية (نائب الفاعل)</h2>
        <div class="grade-box">
          <span class="grade-label">الدرجة</span>
          <span class="grade-val">٤</span>
        </div>
      </div>

      ${grammarMCQs
        .map((q) => {
          return `
          <div class="mcq-box">
            <div class="mcq-header">${q.questionText}</div>
            <div class="mcq-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
                .map((opt, optIdx) => {
                  const isCorrect = opt === q.correctAnswer;
                  const highlighted = isAnswerKey && isCorrect;
                  const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
                  return `
                  <div class="mcq-opt ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                    <span class="mcq-circle ${highlighted ? "highlighted-circle" : ""}">${["أ", "ب", "ج", "د"][optIdx]}</span>
                    <span>${opt}</span>
                  </div>
                  `;
                })
                .join("")}
            </div>
          </div>
          `;
        })
        .join("")}

      <div class="ans-box">
        <div style="font-weight: bold; margin-bottom: 2px;">
          ٣- ( شكر المديرُ أخاك ) . حوّل الجملة السابقة من مبني للمعلوم إلى مبني للمجهول:
        </div>
        <div>
          الإجابة: ${
            isAnswerKey
              ? `<span class="ans-key-text">شُكِرَ أخوك.</span>`
              : `<span>........................................................................................................................................................</span>`
          }
        </div>
      </div>

      <div class="ans-box">
        <div style="font-weight: bold; margin-bottom: 2px;">
          ٤- استخرج الخطأ النحوي ثم صوّبه في الجملة الآتية : ( عُوقِبَ المهملين على تكاسلهم ).
        </div>
        <div>
          ${
            isAnswerKey
              ? `<span class="ans-key-text">الخطأ: المهملين | التصويب: المهملون (نائب فاعل مرفوع بالواو).</span>`
              : `<span>الخطأ: ....................................... | التصويب: ..............................................................</span>`
          }
        </div>
      </div>

      <!-- السؤال الرابع : الأسلوب اللغوي (الجملة الخبرية المنفية - ٣ درجات) -->
      <div class="section-title-wrap" style="margin-top: 4px;">
        <h2 class="section-title">السؤال الرابع : الأسلوب اللغوي (الجملة الخبرية المنفية)</h2>
        <div class="grade-box">
          <span class="grade-label">الدرجة</span>
          <span class="grade-val">٣</span>
        </div>
      </div>

      ${styleMCQs
        .map((q) => {
          return `
          <div class="mcq-box">
            <div class="mcq-header">${q.questionText}</div>
            <div class="mcq-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
                .map((opt, optIdx) => {
                  const isCorrect = opt === q.correctAnswer;
                  const highlighted = isAnswerKey && isCorrect;
                  const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
                  return `
                  <div class="mcq-opt ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                    <span class="mcq-circle ${highlighted ? "highlighted-circle" : ""}">${["أ", "ب", "ج", "د"][optIdx]}</span>
                    <span>${opt}</span>
                  </div>
                  `;
                })
                .join("")}
            </div>
          </div>
          `;
        })
        .join("")}

      <!-- السؤال الخامس : الرسم الإملائي (٣ درجات) -->
      <div class="section-title-wrap" style="margin-top: 4px;">
        <h2 class="section-title">السؤال الخامس : الرسم الإملائي</h2>
        <div class="grade-box">
          <span class="grade-label">الدرجة</span>
          <span class="grade-val">٣</span>
        </div>
      </div>

      <div class="mcq-box">
        <div class="mcq-header">${spellingMCQ.questionText}</div>
        <div class="mcq-grid" style="grid-template-columns: repeat(${spellingMCQ.options.length}, 1fr);">
          ${spellingMCQ.options
            .map((opt, optIdx) => {
              const isCorrect = opt === spellingMCQ.correctAnswer;
              const highlighted = isAnswerKey && isCorrect;
              const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
              return `
              <div class="mcq-opt ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                <span class="mcq-circle ${highlighted ? "highlighted-circle" : ""}">${["أ", "ب", "ج"][optIdx]}</span>
                <span>${opt}</span>
              </div>
              `;
            })
            .join("")}
        </div>
      </div>

      <div class="ans-box">
        <div style="font-weight: bold; margin-bottom: 2px;">
          ٢- صوّب الخطأ الإملائي في الجملة التالية: نال المذنب <u>جزاءًا</u> عادلاً.
        </div>
        <div>
          التصويب: ${
            isAnswerKey
              ? `<span class="ans-key-text">جزاءً (الهمزة مسبوقة بألف فلا تلحقها ألف تنوين النصب).</span>`
              : `<span>........................................................................................................................................................</span>`
          }
        </div>
      </div>

      <div class="ans-box">
        <div style="font-weight: bold; margin-bottom: 2px;">
          ٣- علل عدم كتابة ألف تنوين النصب في الكلمة المنصوبة: ( زرت مدرسةً جديدةً ).
        </div>
        <div>
          السبب: ${
            isAnswerKey
              ? `<span class="ans-key-text">لأن الكلمة تنتهي بتاء مربوطة فتوضع فتحتا التنوين فوقها دون زيادة ألف.</span>`
              : `<span>........................................................................................................................................................</span>`
          }
        </div>
      </div>

      <!-- السؤال السادس : الرسم الكتابي (درجتان) -->
      <div class="section-title-wrap" style="margin-top: 4px;">
        <h2 class="section-title">السؤال السادس : الرسم الكتابي (خط الرقعة)</h2>
        <div class="grade-box">
          <span class="grade-label">الدرجة</span>
          <span class="grade-val">٢</span>
        </div>
      </div>

      <div style="font-weight: bold; font-size: 11.5px; margin-bottom: 2px;">
        اكْتُبِ الجُمْلَةَ الآتِيَةَ بِخَطِّ الرُّقْعَةِ وَفْقَ القَوَاعِدِ الصَّحِيحَةِ:
      </div>

      <div class="handwriting-box">
        <div class="handwriting-model">
          « ثَوَابُ اللهِ وَخَيْرُ الآخِرَةِ أَفْضَلُ بِكَثِيرٍ »
        </div>
        ${
          isAnswerKey
            ? `<div style="font-size: 11.5px; color: #15803d; font-weight: bold;">[ يُراعى رسم الحروف وميلها واستقرارها على السطر والتزام قواعد خط الرقعة بدقة ]</div>`
            : `<div class="handwriting-lines"></div>`
        }
      </div>

      <!-- Mandatory Closing Exam Note -->
      <div class="closing-note">
        انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح
      </div>
    </div>

    <!-- Page 2 Footer -->
    <div class="page-footer">
      <span>مادة لغتي الخالدة - الصف الثاني المتوسط</span>
      <span>${isAnswerKey ? "تم بحمد الله • نموذج الإجابة" : "انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح"}</span>
    </div>
  </div>

</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(htmlContent);
  printWindow.document.close();

  setTimeout(() => {
    printWindow.focus();
    printWindow.print();
  }, 350);
}

/* =========================================================================
   3. REACT COMPONENT (SCREEN VIEW)
   ========================================================================= */

function LoghatiG8M2Page() {
  const [showAllAnswers, setShowAllAnswers] = useState<boolean>(false);
  const [revealedItems, setRevealedItems] = useState<{ [key: string]: boolean }>({});

  const toggleItem = (key: string) => {
    setRevealedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const toggleAllAnswers = () => {
    setShowAllAnswers((prev) => !prev);
  };

  return (
    <div
      dir="rtl"
      style={{
        backgroundColor: "#f8fafc",
        minHeight: "100vh",
        padding: "24px 16px",
        fontFamily: "'Calibri', 'Segoe UI', Tahoma, sans-serif",
        fontSize: "15.5px",
        color: "#0f172a",
        position: "relative",
      }}
    >
      {/* =================================================================
          UNIFIED FLOATING ACTION BUTTONS STACK (4 BUTTONS)
          ================================================================= */}
      {/* 1. Green button: Download Answer Key PDF (bottom: 288px) */}
      <button
        onClick={() => generateLoghatiG8M2PDF(true)}
        title="تحميل نموذج الإجابة (PDF)"
        style={{
          position: "fixed",
          bottom: "288px",
          right: "16px",
          width: "46px",
          height: "46px",
          backgroundColor: "#16a34a",
          border: "2px solid #000000",
          borderRadius: "6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 9999,
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          transition: "transform 0.15s ease-in-out",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.08)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        <span
          style={{
            width: "30px",
            height: "30px",
            borderRadius: "50%",
            backgroundColor: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#16a34a",
            fontWeight: "bold",
            fontSize: "18px",
          }}
        >
          ↓
        </span>
      </button>

      {/* 2. Blue button: Download Blank Questions PDF (bottom: 228px) */}
      <button
        onClick={() => generateLoghatiG8M2PDF(false)}
        title="تحميل نموذج الأسئلة فقط (PDF)"
        style={{
          position: "fixed",
          bottom: "228px",
          right: "16px",
          width: "46px",
          height: "46px",
          backgroundColor: "#0284c7",
          border: "2px solid #000000",
          borderRadius: "6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 9999,
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          transition: "transform 0.15s ease-in-out",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.08)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        <span
          style={{
            width: "30px",
            height: "30px",
            borderRadius: "50%",
            backgroundColor: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#0284c7",
            fontWeight: "bold",
            fontSize: "18px",
          }}
        >
          ↓
        </span>
      </button>

      {/* 3. Yellow bulb button: Toggle All Answers on Screen (bottom: 168px) */}
      <button
        onClick={toggleAllAnswers}
        title={showAllAnswers ? "إخفاء جميع الإجابات والحلول" : "إظهار جميع الإجابات والحلول"}
        style={{
          position: "fixed",
          bottom: "168px",
          right: "16px",
          width: "46px",
          height: "46px",
          backgroundColor: showAllAnswers ? "#eab308" : "#ffffff",
          border: "2px solid #000000",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 9999,
          fontSize: "20px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.18)",
          transition: "all 0.15s ease-in-out",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.08)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        💡
      </button>

      {/* 4. Audio Player (bottom: 104px, right: 16px - minimized by default) */}
      <AudioPlayer />

      {/* =================================================================
          MAIN CONTAINER (PAGE CONTENT)
          ================================================================= */}
      <div
        style={{
          maxWidth: 920,
          margin: "0 auto",
          background: "#ffffff",
          padding: "32px 36px",
          border: "1px solid #e2e8f0",
          borderRadius: "8px",
          boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
        }}
      >
        {/* Official Exam Header */}
        <ExamHeader
          pageId="loghati-g8-m2"
          showAnswers={showAllAnswers}
          subject="لغتي الخالدة"
          grade="الثاني المتوسط"
          academicYear="1448 هـ"
          defaultTitle="اختبار مادة لغتي الخالدة: الفترة الثانية العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الثانية"
        />

        {/* Subtitle */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <p
            style={{
              fontSize: "16px",
              fontWeight: "bold",
              color: "#334155",
              margin: 0,
            }}
          >
            نستعن بالله ثم نبدأ بالإجابة عن الأسئلة الآتية
          </p>
        </div>

        {/* =================================================================
            السؤال الأول : فهم المقروء (٥ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
            }}
          >
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الأول : فهم المقروء
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
              }}
            >
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٥</div>
            </div>
          </div>

          {/* Reading Passage Box */}
          <div
            style={{
              background: "#f8fafc",
              border: "1.5px solid #cbd5e1",
              borderRadius: "6px",
              padding: "16px 20px",
              fontSize: "15.5px",
              lineHeight: "1.8",
              textAlign: "justify",
              marginBottom: "16px",
              color: "#1e293b",
            }}
          >
            {readingPassage.split("\n").map((para, pIdx) => (
              <p key={pIdx} style={{ margin: pIdx !== 0 ? "10px 0 0 0" : 0 }}>
                {para}
              </p>
            ))}
          </div>

          <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "8px" }}>
            اختر الإجابة الصحيحة من بين الخيارات التالية:
          </div>

          {/* Reading MCQs */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "16px" }}>
            {readingMCQs.map((q) => {
              const isRevealed = !!revealedItems[`reading_${q.id}`] || showAllAnswers;

              return (
                <div
                  key={q.id}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    overflow: "hidden",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                  onClick={() => toggleItem(`reading_${q.id}`)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#f8fafc";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  <div
                    style={{
                      background: "#f1f5f9",
                      padding: "8px 16px",
                      fontWeight: "bold",
                      fontSize: "15.5px",
                      borderBottom: "1px solid #cbd5e1",
                    }}
                  >
                    <span>{q.questionText}</span>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: `repeat(${q.options.length}, 1fr)`,
                      background: "#ffffff",
                    }}
                  >
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = opt === q.correctAnswer;
                      const isHighlighted = isRevealed && isCorrect;

                      return (
                        <div
                          key={opt}
                          style={{
                            padding: "9px 12px",
                            textAlign: "center",
                            borderRight: optIdx !== 0 ? "1px solid #cbd5e1" : "none",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "8px",
                            fontWeight: isHighlighted ? "bold" : "normal",
                            color: isHighlighted ? "#15803d" : "#000000",
                            background: isHighlighted ? "#f0fdf4" : "transparent",
                            transition: "all 0.2s",
                          }}
                        >
                          <span
                            style={{
                              width: "22px",
                              height: "22px",
                              minWidth: "22px",
                              minHeight: "22px",
                              borderRadius: "50%",
                              border: isHighlighted ? "2px solid #16a34a" : "1.5px solid #000000",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              background: isHighlighted ? "#16a34a" : "#ffffff",
                              color: isHighlighted ? "#ffffff" : "#000000",
                              fontSize: "13px",
                              fontWeight: "bold",
                            }}
                          >
                            {["أ", "ب", "ج", "د"][optIdx]}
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
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثاني : الصنف اللغوي (الأسماء الخمسة - ٣ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
            }}
          >
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الثاني : الصنف اللغوي (الأسماء الخمسة)
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
              }}
            >
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٣</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "12px" }}>
            {nounMCQs.map((q) => {
              const isRevealed = !!revealedItems[`noun_${q.id}`] || showAllAnswers;

              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`noun_${q.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    overflow: "hidden",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      background: "#f1f5f9",
                      padding: "8px 16px",
                      fontWeight: "bold",
                      fontSize: "15.5px",
                      borderBottom: "1px solid #cbd5e1",
                    }}
                  >
                    <span>{q.questionText}</span>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: `repeat(${q.options.length}, 1fr)`,
                      background: "#ffffff",
                    }}
                  >
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = opt === q.correctAnswer;
                      const isHighlighted = isRevealed && isCorrect;

                      return (
                        <div
                          key={opt}
                          style={{
                            padding: "9px 12px",
                            textAlign: "center",
                            borderRight: optIdx !== 0 ? "1px solid #cbd5e1" : "none",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "8px",
                            fontWeight: isHighlighted ? "bold" : "normal",
                            color: isHighlighted ? "#15803d" : "#000",
                            background: isHighlighted ? "#f0fdf4" : "transparent",
                          }}
                        >
                          <span
                            style={{
                              width: "22px",
                              height: "22px",
                              minWidth: "22px",
                              minHeight: "22px",
                              borderRadius: "50%",
                              border: isHighlighted ? "2px solid #16a34a" : "1.5px solid #000",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              background: isHighlighted ? "#16a34a" : "#ffffff",
                              color: isHighlighted ? "#ffffff" : "#000",
                              fontSize: "13px",
                              fontWeight: "bold",
                            }}
                          >
                            {["أ", "ب", "ج", "د"][optIdx]}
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

          {/* Noun Correction Question */}
          {(() => {
            const isRevealed = !!revealedItems["noun_3"] || showAllAnswers;
            return (
              <div
                onClick={() => toggleItem("noun_3")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "4px",
                  padding: "12px 18px",
                  background: isRevealed ? "#f0fdf4" : "#ffffff",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
                  ٣- صوّب ما تحته خط في الجملة التالية: ( <u>أبا</u> بكر الصديق أول الخلفاء الراشدين).
                </div>
                <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "#334155" }}>
                  التصويب:{" "}
                  {isRevealed ? (
                    <span
                      style={{
                        color: "#15803d",
                        background: "#dcfce7",
                        padding: "2px 12px",
                        borderRadius: "4px",
                      }}
                    >
                      أبو (لأنه مبتدأ مرفوع وعلامة رفعه الواو لأنه من الأسماء الخمسة).
                    </span>
                  ) : (
                    <span style={{ color: "#64748b" }}>
                      ....................................................................................................................
                    </span>
                  )}
                </div>
              </div>
            );
          })()}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثالث : الوظيفة النحوية (نائب الفاعل - ٤ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
            }}
          >
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الثالث : الوظيفة النحوية (نائب الفاعل)
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
              }}
            >
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٤</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "12px" }}>
            {grammarMCQs.map((q) => {
              const isRevealed = !!revealedItems[`grammar_${q.id}`] || showAllAnswers;

              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`grammar_${q.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    overflow: "hidden",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      background: "#f1f5f9",
                      padding: "8px 16px",
                      fontWeight: "bold",
                      fontSize: "15.5px",
                      borderBottom: "1px solid #cbd5e1",
                    }}
                  >
                    <span>{q.questionText}</span>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: `repeat(${q.options.length}, 1fr)`,
                      background: "#ffffff",
                    }}
                  >
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = opt === q.correctAnswer;
                      const isHighlighted = isRevealed && isCorrect;

                      return (
                        <div
                          key={opt}
                          style={{
                            padding: "9px 12px",
                            textAlign: "center",
                            borderRight: optIdx !== 0 ? "1px solid #cbd5e1" : "none",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "8px",
                            fontWeight: isHighlighted ? "bold" : "normal",
                            color: isHighlighted ? "#15803d" : "#000",
                            background: isHighlighted ? "#f0fdf4" : "transparent",
                          }}
                        >
                          <span
                            style={{
                              width: "22px",
                              height: "22px",
                              minWidth: "22px",
                              minHeight: "22px",
                              borderRadius: "50%",
                              border: isHighlighted ? "2px solid #16a34a" : "1.5px solid #000",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              background: isHighlighted ? "#16a34a" : "#ffffff",
                              color: isHighlighted ? "#ffffff" : "#000",
                              fontSize: "13px",
                              fontWeight: "bold",
                            }}
                          >
                            {["أ", "ب", "ج", "د"][optIdx]}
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

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {(() => {
              const isRevealed = !!revealedItems["grammar_3"] || showAllAnswers;
              return (
                <div
                  onClick={() => toggleItem("grammar_3")}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    padding: "12px 18px",
                    background: isRevealed ? "#f0fdf4" : "#ffffff",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
                    ٣- ( شكر المديرُ أخاك ) . حوّل الجملة السابقة من مبني للمعلوم إلى مبني للمجهول:
                  </div>
                  <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "#334155" }}>
                    الإجابة:{" "}
                    {isRevealed ? (
                      <span
                        style={{
                          color: "#15803d",
                          background: "#dcfce7",
                          padding: "2px 12px",
                          borderRadius: "4px",
                        }}
                      >
                        شُكِرَ أخوك.
                      </span>
                    ) : (
                      <span style={{ color: "#64748b" }}>
                        ....................................................................................................................
                      </span>
                    )}
                  </div>
                </div>
              );
            })()}

            {(() => {
              const isRevealed = !!revealedItems["grammar_4"] || showAllAnswers;
              return (
                <div
                  onClick={() => toggleItem("grammar_4")}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    padding: "12px 18px",
                    background: isRevealed ? "#f0fdf4" : "#ffffff",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
                    ٤- استخرج الخطأ النحوي ثم صوّبه في الجملة الآتية : ( عُوقِبَ المهملين على تكاسلهم ).
                  </div>
                  <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "#334155" }}>
                    {isRevealed ? (
                      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                        <span
                          style={{
                            color: "#dc2626",
                            background: "#fee2e2",
                            padding: "2px 12px",
                            borderRadius: "4px",
                          }}
                        >
                          الخطأ: المهملين
                        </span>
                        <span
                          style={{
                            color: "#15803d",
                            background: "#dcfce7",
                            padding: "2px 12px",
                            borderRadius: "4px",
                          }}
                        >
                          التصويب: المهملون (نائب فاعل مرفوع بالواو لأنه جمع مذكر سالم)
                        </span>
                      </div>
                    ) : (
                      <span style={{ color: "#64748b" }}>
                        الخطأ: ....................................... | التصويب: ..............................................................
                      </span>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الرابع : الأسلوب اللغوي (الجملة الخبرية المنفية - ٣ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
            }}
          >
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الرابع : الأسلوب اللغوي (الجملة الخبرية المنفية)
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
              }}
            >
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٣</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {styleMCQs.map((q) => {
              const isRevealed = !!revealedItems[`style_${q.id}`] || showAllAnswers;

              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`style_${q.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    overflow: "hidden",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      background: "#f1f5f9",
                      padding: "8px 16px",
                      fontWeight: "bold",
                      fontSize: "15.5px",
                      borderBottom: "1px solid #cbd5e1",
                    }}
                  >
                    <span>{q.questionText}</span>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: `repeat(${q.options.length}, 1fr)`,
                      background: "#ffffff",
                    }}
                  >
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = opt === q.correctAnswer;
                      const isHighlighted = isRevealed && isCorrect;

                      return (
                        <div
                          key={opt}
                          style={{
                            padding: "9px 12px",
                            textAlign: "center",
                            borderRight: optIdx !== 0 ? "1px solid #cbd5e1" : "none",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "8px",
                            fontWeight: isHighlighted ? "bold" : "normal",
                            color: isHighlighted ? "#15803d" : "#000",
                            background: isHighlighted ? "#f0fdf4" : "transparent",
                          }}
                        >
                          <span
                            style={{
                              width: "22px",
                              height: "22px",
                              minWidth: "22px",
                              minHeight: "22px",
                              borderRadius: "50%",
                              border: isHighlighted ? "2px solid #16a34a" : "1.5px solid #000",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              background: isHighlighted ? "#16a34a" : "#ffffff",
                              color: isHighlighted ? "#ffffff" : "#000",
                              fontSize: "13px",
                              fontWeight: "bold",
                            }}
                          >
                            {["أ", "ب", "ج", "د"][optIdx]}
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
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الخامس : الرسم الإملائي (٣ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
            }}
          >
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الخامس : الرسم الإملائي
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
              }}
            >
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٣</div>
            </div>
          </div>

          <div
            onClick={() => toggleItem("spelling_1")}
            style={{
              border: "1.5px solid #000",
              borderRadius: "4px",
              overflow: "hidden",
              marginBottom: "12px",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                background: "#f1f5f9",
                padding: "8px 16px",
                fontWeight: "bold",
                fontSize: "15.5px",
                borderBottom: "1px solid #cbd5e1",
              }}
            >
              <span>{spellingMCQ.questionText}</span>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${spellingMCQ.options.length}, 1fr)`,
                background: "#ffffff",
              }}
            >
              {spellingMCQ.options.map((opt, optIdx) => {
                const isRevealed = !!revealedItems["spelling_1"] || showAllAnswers;
                const isCorrect = opt === spellingMCQ.correctAnswer;
                const isHighlighted = isRevealed && isCorrect;

                return (
                  <div
                    key={opt}
                    style={{
                      padding: "9px 12px",
                      textAlign: "center",
                      borderRight: optIdx !== 0 ? "1px solid #cbd5e1" : "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      fontWeight: isHighlighted ? "bold" : "normal",
                      color: isHighlighted ? "#15803d" : "#000",
                      background: isHighlighted ? "#f0fdf4" : "transparent",
                    }}
                  >
                    <span
                      style={{
                        width: "22px",
                        height: "22px",
                        minWidth: "22px",
                        minHeight: "22px",
                        borderRadius: "50%",
                        border: isHighlighted ? "2px solid #16a34a" : "1.5px solid #000",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: isHighlighted ? "#16a34a" : "#ffffff",
                        color: isHighlighted ? "#ffffff" : "#000",
                        fontSize: "13px",
                        fontWeight: "bold",
                      }}
                    >
                      {["أ", "ب", "ج"][optIdx]}
                    </span>
                    <span>{opt}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {(() => {
              const isRevealed = !!revealedItems["spelling_2"] || showAllAnswers;
              return (
                <div
                  onClick={() => toggleItem("spelling_2")}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    padding: "12px 18px",
                    background: isRevealed ? "#f0fdf4" : "#ffffff",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
                    ٢- صوّب الخطأ الإملائي في الجملة التالية: نال المذنب <u>جزاءًا</u> عادلاً.
                  </div>
                  <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "#334155" }}>
                    التصويب:{" "}
                    {isRevealed ? (
                      <span
                        style={{
                          color: "#15803d",
                          background: "#dcfce7",
                          padding: "2px 12px",
                          borderRadius: "4px",
                        }}
                      >
                        جزاءً (لأن الهمزة المتطرفة مسبوقة بألف مد فلا تلحقها ألف تنوين النصب).
                      </span>
                    ) : (
                      <span style={{ color: "#64748b" }}>
                        ....................................................................................................................
                      </span>
                    )}
                  </div>
                </div>
              );
            })()}

            {(() => {
              const isRevealed = !!revealedItems["spelling_3"] || showAllAnswers;
              return (
                <div
                  onClick={() => toggleItem("spelling_3")}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    padding: "12px 18px",
                    background: isRevealed ? "#f0fdf4" : "#ffffff",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
                    ٣- علل عدم كتابة ألف تنوين النصب في الكلمة المنصوبة: ( زرت مدرسةً جديدةً ).
                  </div>
                  <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "#334155" }}>
                    السبب:{" "}
                    {isRevealed ? (
                      <span
                        style={{
                          color: "#15803d",
                          background: "#dcfce7",
                          padding: "2px 12px",
                          borderRadius: "4px",
                        }}
                      >
                        لأن الكلمة مختومة بتاء مربوطة، فتوضع فتحتا التنوين فوق التاء مباشرة دون زيادة ألف.
                      </span>
                    ) : (
                      <span style={{ color: "#64748b" }}>
                        ....................................................................................................................
                      </span>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال السادس : الرسم الكتابي (درجتان)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
            }}
          >
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال السادس : الرسم الكتابي (خط الرقعة)
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
              }}
            >
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٢</div>
            </div>
          </div>

          <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "8px" }}>
            اكْتُبِ الجُمْلَةَ الآتِيَةَ بِخَطِّ الرُّقْعَةِ وَفْقَ القَوَاعِدِ الصَّحِيحَةِ:
          </div>

          <div
            onClick={() => toggleItem("handwriting")}
            style={{
              border: "1.5px dashed #000000",
              borderRadius: "6px",
              padding: "16px 20px",
              background: "#ffffff",
              cursor: "pointer",
              textAlign: "center",
              transition: "all 0.15s",
            }}
          >
            <div
              style={{
                fontSize: "22px",
                fontWeight: "bold",
                color: "#0f172a",
                letterSpacing: "0.5px",
                marginBottom: "12px",
              }}
            >
              « ثَوَابُ اللهِ وَخَيْرُ الآخِرَةِ أَفْضَلُ بِكَثِيرٍ »
            </div>

            {showAllAnswers || revealedItems["handwriting"] ? (
              <div
                style={{
                  fontSize: "15.5px",
                  color: "#15803d",
                  background: "#dcfce7",
                  padding: "6px 14px",
                  borderRadius: "4px",
                  fontWeight: "bold",
                  display: "inline-block",
                }}
              >
                [ يُراعى رسم الحروف وميلها واستقرارها على السطر والتزام قواعد خط الرقعة بدقة ]
              </div>
            ) : (
              <div
                style={{
                  borderTop: "1px solid #94a3b8",
                  borderBottom: "1px dashed #cbd5e1",
                  height: "36px",
                  margin: "8px 24px",
                }}
              />
            )}
          </div>
        </div>

        {/* =================================================================
            MANDATORY EXAM ENDING FOOTER NOTE (Rule 11)
            ================================================================= */}
        <div
          style={{
            marginTop: "32px",
            paddingTop: "12px",
            borderTop: "1px dashed #cbd5e1",
            textAlign: "center",
            fontSize: "14px",
            fontWeight: "bold",
            color: "#64748b",
          }}
        >
          انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح
        </div>
      </div>
    </div>
  );
}

