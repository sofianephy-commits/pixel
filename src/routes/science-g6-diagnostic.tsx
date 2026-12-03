import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/science-g6-diagnostic")({
  head: () => ({
    meta: [
      { title: "اختبار تشخيصي علوم سادس ف1" },
      { name: "description", content: "اختبار تشخيصي في مهارات العلوم للصف السادس الابتدائي - الفصل الدراسي الأول" },
    ],
  }),
  component: ScienceG6DiagnosticPage,
});

/* =========================================
   1. DATA & HELPERS
   ========================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

const termsBank = [
  "الخلية",
  "الصفة المكتسبة",
  "الوراثة",
  "الجذور",
  "السيقان",
  "البذرة",
  "التكاثر",
];

const fillBlankQuestions = [
  {
    id: 1,
    answer: "الخلية",
    text: "هي الوحدة الأساسية للمخلوق الحي و هي أصغر جزء فيه قادر على الحياة .",
    explanation: "الخلية هي أصغر وحدة حية في تركيب أجسام جميع المخلوقات الحية وقادرة على القيام بجميع العمليات الحيوية.",
  },
  {
    id: 2,
    answer: "البذرة",
    text: "تركيب يخزن الغذاء وفيه نبات صغير.",
    explanation: "البذرة تركيب نباتي يحوي جنين النبات (نبات صغير) ويخزن الغذاء محاطاً بغلاف لحمايته حتى تتهيأ ظروف النمو والإنبات.",
  },
  {
    id: 3,
    answer: "الصفة المكتسبة",
    text: "صفة لا تورث من أبوين بل تكتسب بالتعلم و التدريب.",
    explanation: "الصفة المكتسبة هي المهارات والسلوكيات التي يكتسبها الكائن الحي خلال حياته بالتدريب والمران (مثل تعلم السباحة أو القراءة) ولا تنتقل وراثياً عبر الجينات.",
  },
  {
    id: 4,
    answer: "الوراثة",
    text: "انتقال الصفات الوراثية من الآباء إلى الأبناء.",
    explanation: "الوراثة هي انتقال السمات والصفات البيولوجية من الآباء إلى ذرياتهم بواسطة الجينات المحمولة على الكروموسومات.",
  },
  {
    id: 5,
    answer: "السيقان",
    text: "تراكيب تبقي النبات محافظاً على قوامه .",
    explanation: "السيقان تراكيب نباتية دعامية تدعم وتثبت قوام النبات وتحمل الأوراق والأزهار، وتقوم بنقل الماء والأملاح والغذاء بين الجذور والأوراق.",
  },
  {
    id: 6,
    answer: "التكاثر",
    text: "إنتاج أفراد من النوع نفسه.",
    explanation: "التكاثر هو العملية الحيوية التي تنتج بها الكائنات الحية أفراداً جديدة من النوع نفسه للحفاظ على بقاء النوع واستمراره وحمايته من الانقراض.",
  },
  {
    id: 7,
    answer: "الجذور",
    text: "جزء من النبات يثبت النبات في التربة .",
    explanation: "الجذور تراكيب تنمو تحت سطح التربة لتثبيت النبات بقوة، وامتصاص الماء والأملاح المعدنية، وتخزين الغذاء في بعض النباتات كالجزر والفجل.",
  },
];

const trueFalseQuestions = [
  {
    id: 1,
    statement: "تتنفس العناكب عن طريق الانتشار .",
    isCorrect: false,
    symbol: "×",
    explanation: "خطأ (×) - تتنفس العناكب بواسطة الرئات الكتابية (أو القصبات الهوائية)، بينما التنفس بالانتشار خاص بالديدان المفلطحة والإسفنجيات.",
  },
  {
    id: 2,
    statement: "للمفصليات و الرخويات جهاز دوران مغلق .",
    isCorrect: false,
    symbol: "×",
    explanation: "خطأ (×) - المفصليات ومعظم الرخويات تمتلك جهاز دوران مفتوحاً يضخ فيه القلب الدم مباشرة في تجاويف تحيط بالأعضاء.",
  },
  {
    id: 3,
    statement: "الطيور و الثدييات من الحيوانات الثابتة درجة الحرارة .",
    isCorrect: true,
    symbol: "✓",
    explanation: "صح (✓) - الطيور والثدييات حيوانات ثابتة درجة الحرارة تحافظ على درجة حرارة أجسامها ثابتة بغض النظر عن حرارة البيئة الخارجية.",
  },
  {
    id: 4,
    statement: "يتحرك الجسم بفعل قوة ينتجها الجهاز العضلي.",
    isCorrect: true,
    symbol: "✓",
    explanation: "صح (✓) - الجهاز العضلي يتكون من عضلات تنقبض وتنبسط لتوليد القوة الميكانيكية اللازمة لتحريك العظام والمفاصل وأعضاء الجسم.",
  },
];

const mcqQuestions = [
  {
    id: 1,
    questionText: "١/ دور النحلة في عملية تكاثر نبات مغطى زهري .....",
    options: ["صانع عسل", "منتج", "ملقح"],
    correctAnswer: "ملقح",
    explanation: "ملقح: النحل من أهم الملقحات الحيوية التي تنقل حبوب اللقاح من متك زهرة إلى ميسم زهرة أخرى أثناء جمعها للرحيق، مسببة حدوث التلقيح.",
  },
  {
    id: 2,
    questionText: "٢/ انتقال حبوب اللقاح من المتك إلى الميسم في الأزهار يسمى....",
    options: ["التلقيح", "الإخصاب", "التكاثر"],
    correctAnswer: "التلقيح",
    explanation: "التلقيح: هو انتقال حبوب اللقاح من العضو الذكري (المتك) إلى العضو الأنثوي (الميسم) في النباتات الزهرية تمهيداً لعملية الإخصاب.",
  },
  {
    id: 3,
    questionText: "٣/ المخلوقات الحية التي تستخدم الجلد والخياشيم في تنفسها هي...",
    options: ["الطيور", "الثدييات", "البرمائيات"],
    correctAnswer: "البرمائيات",
    explanation: "البرمائيات: كالضفادع تتنفس يرقاتها المائية (أبو ذنيبة) بالخياشيم والجلد، والبالغة تتنفس برئاتها وبجلدها الرطب المليء بالأوعية الدموية.",
  },
];

const matchingDevices = [
  {
    id: 1,
    functionText: "تخليص الجسم من الفضلات الضارة",
    deviceAnswer: "الجهاز الإخراجي",
    explanation: "الجهاز الإخراجي: يقوم بتنقية الدم وتخليص الجسم من الفضلات السامة واليوريا والأملاح الزائدة والماء عن طريق الكليتين والجلد والرئتين.",
  },
  {
    id: 2,
    functionText: "حركة المواد المهمة مثل الأكسجين وسكر الجلوكوز والفضلات في الجسم",
    deviceAnswer: "الجهاز الدوراني",
    explanation: "الجهاز الدوراني (الدوري): يتكون من القلب والأوعية الدموية والدم، ومهمته ضخ ونقل الأكسجين وسكر الجلوكوز والمواد الغذائية للخلايا وجمع الفضلات.",
  },
  {
    id: 3,
    functionText: "ابتلاع الغذاء و تفكيكه إلى أجزاء بسيطة",
    deviceAnswer: "الجهاز الهضمي",
    explanation: "الجهاز الهضمي: مسؤول عن استقبال الطعام وتفكيكه وهضمه آلياً وكيميائياً إلى جزيئات غذائية بسيطة يسهل امتصاصها في الدم ونقلها للخلايا.",
  },
  {
    id: 4,
    functionText: "إفراز الهرمونات في الجسم",
    deviceAnswer: "جهاز الغدد الصماء",
    explanation: "جهاز الغدد الصماء: يتألف من مجموعة من الغدد اللاقنوية التي تفرز الهرمونات مباشرة في تيار الدم لتنظيم أنشطة ووظائف وتوازن ونمو أعضاء الجسم.",
  },
];

/* =========================================
   2. MAIN COMPONENT
   ========================================= */

function ScienceG6DiagnosticPage() {
  // Independent state per item for on-click reveal
  const [fillState, setFillState] = useState<Record<number, boolean>>({});
  const [tfState, setTfState] = useState<Record<number, boolean>>({});
  const [mcqState, setMcqState] = useState<Record<number, boolean>>({});
  const [matchingState, setMatchingState] = useState<Record<number, boolean>>({});

  // General explanation toggle button state (above audio player toggle)
  const [showExplanations, setShowExplanations] = useState(false);

  const toggleFill = (id: number) => {
    setFillState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleTF = (id: number) => {
    setTfState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleMCQ = (id: number) => {
    setMcqState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleMatching = (id: number) => {
    setMatchingState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Professional PDF Export Handler (Questions-only, compact single-page layout without gaps or cutting)
  const handleDownloadPdf = () => {
    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "none";
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (!doc) return;

    // Read any custom edited header values from live DOM or localStorage if available
    const getHeaderVal = (id: string, fallback: string) => {
      if (typeof window !== "undefined") {
        const domEl = document.getElementById(`editable-header-v2-science-g6-diagnostic-${id}`);
        if (domEl && domEl.innerHTML && domEl.innerHTML.trim()) {
          return domEl.innerHTML;
        }
        return localStorage.getItem(`editable-header-v2-science-g6-diagnostic-${id}`) || fallback;
      }
      return fallback;
    };
    const r1 = getHeaderVal("r1", "المملكة العربية السعودية");
    const r2 = getHeaderVal("r2", "وزارة التعليم");
    const r3 = getHeaderVal("r3", "إدارة تعليم .........");
    const r4 = getHeaderVal("r4", "مدرسة ....................");
    const m1 = getHeaderVal("m1", 'اختبار تشخيصي في <span style="color: red;">مهارات الصف سادس</span> الفصل الدراسي الأول');
    const l1 = getHeaderVal("l1", "المادة: العلوم");
    const l2 = getHeaderVal("l2", "الصف: السادس الابتدائي");
    const l3 = getHeaderVal("l3", "الزمن: ساعة ونصف");

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="utf-8" />
        <title>اختبار-تشخيصي-العلوم-سادس-ابتدائي-ف1</title>
        <style>
          @page {
            size: A4 portrait;
            margin: 0;
          }
          * {
            box-sizing: border-box;
          }
          html, body {
            margin: 0;
            padding: 0;
            font-family: Calibri, sans-serif;
            font-size: 15.5px;
            color: #0f172a;
            background: #ffffff;
            line-height: 1.35;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .page-container {
            box-sizing: border-box;
            width: 100%;
            max-width: 100%;
            margin: 0;
            border: none;
            padding: 10mm;
            background: #ffffff;
          }
          .question-block {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
            margin-bottom: 5px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
          }
          .header-table td {
            border: 1px solid #000;
            text-align: center;
            vertical-align: middle;
            font-weight: bold;
            font-size: 14.5px;
            padding: 2px 6px;
          }
          .section-title {
            color: #000000;
            font-size: 16px;
            font-weight: bold;
            margin: 0 0 3px 0;
          }
          .word-bank {
            border: 1px solid #64748b;
            padding: 3px 8px;
            border-radius: 4px;
            font-weight: bold;
            text-align: center;
            font-size: 14.5px;
            margin-bottom: 4px;
            background: #f8fafc;
            color: #000000;
          }
          .q-row {
            display: flex;
            align-items: baseline;
            gap: 6px;
            line-height: 1.35;
            font-weight: bold;
            font-size: 14.5px;
            margin-bottom: 2px;
          }
          .q-num {
            min-width: 22px;
            color: #0f172a;
          }
          .q-dots {
            min-width: 130px;
            display: inline-block;
            border-bottom: 1.5px dotted #64748b;
            height: 12px;
          }
          .tf-table {
            width: 100%;
            border-collapse: collapse;
            border: 1.5px solid #000;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          .tf-table td {
            border: 1px solid #000;
            padding: 2.5px 8px;
            font-weight: bold;
            font-size: 14.5px;
          }
          .mcq-box {
            border: 1.5px solid #000;
            border-radius: 4px;
            overflow: hidden;
            margin-bottom: 4px;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          .mcq-header {
            background: #f1f5f9;
            padding: 3px 8px;
            font-weight: bold;
            border-bottom: 1px solid #000;
            font-size: 14.5px;
          }
          .mcq-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            background: #ffffff;
          }
          .mcq-opt {
            padding: 3px 6px;
            text-align: center;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            font-size: 14.5px;
            font-weight: normal;
            direction: rtl;
          }
          .mcq-circle {
            width: 19px;
            height: 19px;
            min-width: 19px;
            min-height: 19px;
            border-radius: 50%;
            border: 1.5px solid #000000;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-family: Calibri, sans-serif;
            font-size: 12.5px;
            font-weight: bold;
            color: #000000;
            line-height: 1;
            flex-shrink: 0;
            background: #ffffff;
            box-sizing: border-box;
          }
          .divider {
            border-bottom: 1px dashed #cbd5e1;
            margin: 5px 0;
          }
        </style>
      </head>
      <body>
        <div class="page-container">
          <!-- Official Exam Header -->
          <table class="header-table" style="margin-bottom: 8px;">
            <tbody>
              <tr>
                <td style="width: 25%;" rowspan="3">
                  <div>${r1}</div>
                  <div>${r2}</div>
                  <div>${r3}</div>
                  <div>${r4}</div>
                </td>
                <td style="width: 50%;" rowspan="3">
                  <img src="/loog.png" alt="Vision 2030" style="display: block; margin: 0 auto 4px auto; max-width: 105px; height: auto;" />
                  <div style="text-decoration: underline; font-size: 15px;">
                    ${m1}
                  </div>
                </td>
                <td style="width: 25%; text-align: right;">${l1}</td>
              </tr>
              <tr>
                <td style="text-align: right;">${l2}</td>
              </tr>
              <tr>
                <td style="text-align: right;">${l3}</td>
              </tr>
            </tbody>
          </table>

          <!-- Subtitle -->
          <div style="text-align: center; margin-bottom: 6px;">
            <p style="font-size: 15px; font-weight: bold; color: #000000; margin: 0;">
              نستعن بالله ثم نبدأ بالإجابة على الأسئلة التالية
            </p>
          </div>

          <!-- Question 1 -->
          <div class="question-block">
            <div class="section-title">السؤال الأول : ضع المصطلحات التالية أمام ما يناسبها :</div>
            <div class="word-bank">[ ${termsBank.join(" - ")} ]</div>
            <div style="display: flex; flex-direction: column; gap: 2px;">
              ${fillBlankQuestions.map(q => `
                <div class="q-row">
                  <span class="q-num">${toArabicDigits(q.id)}-</span>
                  <span class="q-dots"></span>
                  <span style="flex: 1;">${q.text}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="divider"></div>

          <!-- Question 2 -->
          <div class="question-block">
            <div class="section-title">السؤال الثاني : ضع علامة (✓) أو (×) أمام ما يناسبها من عبارات :</div>
            <table class="tf-table">
              <tbody>
                ${trueFalseQuestions.map(q => `
                  <tr>
                    <td style="width: 82%;">${toArabicDigits(q.id)}- ${q.statement}</td>
                    <td style="width: 18%; text-align: center; border-right: 1.5px solid #000;">( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; )</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <div class="divider"></div>

          <!-- Question 3 -->
          <div class="question-block">
            <div class="section-title">السؤال الثالث : اختار الإجابة الصحيحة فيما يلي :</div>
            ${mcqQuestions.map(q => `
              <div class="mcq-box">
                <div class="mcq-header">${q.questionText}</div>
                <div class="mcq-grid">
                  ${q.options.map((opt, i) => `
                    <div class="mcq-opt" style="${i !== 0 ? 'border-right: 1px solid #cbd5e1;' : ''}">
                      <span class="mcq-circle">${['أ', 'ب', 'ج', 'د'][i]}</span>
                      <span>${opt}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <div class="divider"></div>

          <!-- Question 4 -->
          <div class="question-block" style="margin-bottom: 0;">
            <div class="section-title">السؤال الرابع : ضع الجهاز المناسب أمام وظيفته التي يقوم بها :</div>
            <div class="word-bank" style="color: #000000; background: #f8fafc; border-color: #64748b;">
              ( الجهاز الهضمي / الجهاز الإخراجي / الجهاز الدوراني / جهاز الغدد الصماء )
            </div>
            <table class="tf-table">
              <thead>
                <tr style="background: #f1f5f9;">
                  <th style="border: 1px solid #000; padding: 3px 8px; font-weight: bold; width: 32%; text-align: center; font-size: 14.5px;">الجهاز</th>
                  <th style="border: 1px solid #000; padding: 3px 8px; font-weight: bold; width: 68%; text-align: center; font-size: 14.5px;">الوظيفة التي يقوم بها</th>
                </tr>
              </thead>
              <tbody>
                ${matchingDevices.map(item => `
                  <tr>
                    <td style="border: 1px solid #000; padding: 4px 8px; text-align: center;">
                      <span style="border-bottom: 1.5px dotted #64748b; display: inline-block; width: 130px; height: 12px;"></span>
                    </td>
                    <td style="border: 1px solid #000; padding: 4px 8px; font-weight: bold;">${item.functionText}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </body>
      </html>
    `);
    doc.close();

    setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => {
        document.body.removeChild(iframe);
      }, 2500);
    }, 450);
  };

  return (
    <div
      style={{
        background: "#e2e8f0",
        minHeight: "100vh",
        padding: "24px 12px",
        fontFamily: "Calibri, sans-serif",
        fontSize: 15.5,
        color: "#0f172a",
      }}
      dir="rtl"
    >
      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Floating Download Questions PDF Button (Blue Arrow Icon) */}
      <button
        onClick={handleDownloadPdf}
        title="تحميل نموذج الأسئلة (PDF)"
        className="no-print"
        style={{
          position: "fixed",
          bottom: "228px",
          right: "16px",
          zIndex: 50,
          width: "46px",
          height: "46px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          border: "1.5px solid #cbd5e1",
          borderRadius: "50%",
          boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
          cursor: "pointer",
          transition: "all 0.2s ease-in-out",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#f0f9ff";
          e.currentTarget.style.borderColor = "#7dd3fc";
          e.currentTarget.style.transform = "scale(1.05)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#ffffff";
          e.currentTarget.style.borderColor = "#cbd5e1";
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        <div
          style={{
            width: "26px",
            height: "26px",
            background: "#0284c7",
            border: "2px solid #000000",
            borderRadius: "2px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          ↓
        </div>
      </button>

      {/* Floating Explanations Toggle Button (Lamp Icon Only, positioned directly above AudioPlayer toggle) */}
      <button
        onClick={() => setShowExplanations(!showExplanations)}
        className="no-print"
        style={{
          position: "fixed",
          bottom: "168px",
          right: "16px",
          zIndex: 50,
          width: "46px",
          height: "46px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: showExplanations ? "#fef3c7" : "#ffffff",
          border: showExplanations ? "2px solid #f59e0b" : "1.5px solid #cbd5e1",
          borderRadius: "50%",
          boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
          cursor: "pointer",
          transition: "all 0.2s ease-in-out",
        }}
      >
        <span style={{ fontSize: "22px", filter: showExplanations ? "drop-shadow(0 0 4px #f59e0b)" : "none" }}>💡</span>
      </button>

      <div
        style={{
          maxWidth: 920,
          margin: "0 auto",
          background: "#ffffff",
          padding: "32px 36px",
          border: "1px solid #e2e8f0",
          borderRadius: "8px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        }}
      >
        {/* Exam Header */}
        <ExamHeader
          pageId="science-g6-diagnostic"
          subject="العلوم"
          grade="السادس الابتدائي"
          time="ساعة ونصف"
          defaultTitle="اختبار تشخيصي في مهارات الصف سادس الفصل الدراسي الأول"
          coloredTitlePart="مهارات الصف سادس"
        />

        {/* Subtitle from Original PDF */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <p
            style={{
              fontSize: "16px",
              fontWeight: "bold",
              color: "#000000",
              margin: 0,
            }}
          >
            نستعن بالله ثم نبدأ بالإجابة على الأسئلة التالية
          </p>
        </div>

        {/* -----------------------------------------------------------------
            السؤال الأول : ضع المصطلحات التالية أمام ما يناسبها :
            ----------------------------------------------------------------- */}
        <div style={{ marginBottom: "24px" }}>
          <h2
            style={{
              color: "#000000",
              fontSize: "17.5px",
              fontWeight: "bold",
              marginBottom: "12px",
            }}
          >
            السؤال الأول : ضع المصطلحات التالية أمام ما يناسبها :
          </h2>

          {/* Word Bank Box */}
          <div
            style={{
              border: "1.5px solid #64748b",
              background: "#f8fafc",
              padding: "10px 16px",
              borderRadius: "6px",
              fontWeight: "bold",
              color: "#000000",
              textAlign: "center",
              fontSize: "16px",
              marginBottom: "18px",
            }}
          >
            [ {termsBank.join(" - ")} ]
          </div>

          {/* Questions with: Number on the far right, then dots/answer, then sentence */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {fillBlankQuestions.map((q) => {
              const isRevealed = !!fillState[q.id];
              return (
                <div key={q.id}>
                  <div
                    onClick={() => toggleFill(q.id)}
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "8px",
                      cursor: "pointer",
                      padding: "4px 8px",
                      borderRadius: "6px",
                      transition: "background-color 0.15s",
                      lineHeight: "1.9",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#f1f5f9";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    {/* 1. Number on the FAR RIGHT */}
                    <span
                      style={{
                        fontWeight: "bold",
                        color: "#0f172a",
                        minWidth: "26px",
                        fontSize: "16px",
                      }}
                    >
                      {toArabicDigits(q.id)}-
                    </span>

                    {/* 2. Blank / Revealed answer in the middle */}
                    <span
                      style={{
                        minWidth: "160px",
                        textAlign: "center",
                        display: "inline-block",
                        borderBottom: isRevealed ? "2px solid #0284c7" : "1.5px dotted #64748b",
                        color: isRevealed ? "#0369a1" : "#94a3b8",
                        fontWeight: "bold",
                        fontSize: "16px",
                        padding: "0 8px",
                        transition: "all 0.2s ease-in-out",
                      }}
                    >
                      {isRevealed ? q.answer : "..................................."}
                    </span>

                    {/* 3. The Definition Sentence */}
                    <span style={{ fontWeight: "bold", color: "#0f172a", flex: 1 }}>
                      {q.text}
                    </span>
                  </div>

                  {/* Scientific Explanation (Shown on click or via the general explanation button) */}
                  {(isRevealed || showExplanations) && (
                    <div
                      style={{
                        margin: "4px 34px 8px 34px",
                        padding: "8px 14px",
                        background: "#fffdf5",
                        borderRight: "3px solid #f59e0b",
                        borderRadius: "4px",
                        fontSize: "14.5px",
                        color: "#451a03",
                        lineHeight: "1.7",
                      }}
                    >
                      <strong>الشرح العلمي:</strong> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Separator Line matching PDF */}
        <div
          style={{
            borderBottom: "1.5px dotted #94a3b8",
            margin: "24px 0",
          }}
        />

        {/* -----------------------------------------------------------------
            السؤال الثاني : ضع علامة (✓) أو (×) أمام ما يناسبها من عبارات :
            ----------------------------------------------------------------- */}
        <div style={{ marginBottom: "24px" }}>
          <h2
            style={{
              color: "#000000",
              fontSize: "17.5px",
              fontWeight: "bold",
              marginBottom: "14px",
            }}
          >
            السؤال الثاني : ضع علامة (✓) أو (×) أمام ما يناسبها من عبارات :
          </h2>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              border: "1.5px solid #000",
            }}
          >
            <tbody>
              {trueFalseQuestions.map((q) => {
                const isRevealed = !!tfState[q.id];
                return (
                  <React.Fragment key={q.id}>
                    <tr
                      onClick={() => toggleTF(q.id)}
                      style={{
                        cursor: "pointer",
                        transition: "background-color 0.15s",
                        borderBottom: "1px solid #cbd5e1",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#f8fafc";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      {/* Statement Cell on the RIGHT */}
                      <td
                        style={{
                          padding: "10px 16px",
                          fontWeight: "bold",
                          fontSize: "15.5px",
                          color: "#0f172a",
                          width: "82%",
                        }}
                      >
                        {toArabicDigits(q.id)}- {q.statement}
                      </td>

                      {/* Bracket Cell on the LEFT */}
                      <td
                        style={{
                          width: "18%",
                          padding: "10px 16px",
                          textAlign: "center",
                          borderRight: "1.5px solid #000",
                          fontSize: "17px",
                          fontWeight: "bold",
                        }}
                      >
                        (
                        <span
                          style={{
                            display: "inline-block",
                            minWidth: "32px",
                            textAlign: "center",
                            color: isRevealed || showExplanations
                              ? q.isCorrect
                                ? "#16a34a"
                                : "#dc2626"
                              : "transparent",
                            fontWeight: "bold",
                            fontSize: "19px",
                            transition: "all 0.2s",
                          }}
                        >
                          {isRevealed || showExplanations ? q.symbol : " "}
                        </span>
                        )
                      </td>
                    </tr>

                    {/* Scientific Explanation */}
                    {(isRevealed || showExplanations) && (
                      <tr>
                        <td
                          colSpan={2}
                          style={{
                            padding: "8px 16px",
                            background: "#fffdf5",
                            borderBottom: "1px solid #fde68a",
                            fontSize: "14.5px",
                            color: "#451a03",
                            lineHeight: "1.7",
                          }}
                        >
                          <strong>التعليل والشرح:</strong> {q.explanation}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Separator Line */}
        <div
          style={{
            borderBottom: "1.5px dotted #94a3b8",
            margin: "24px 0",
          }}
        />

        {/* -----------------------------------------------------------------
            السؤال الثالث : اختار الإجابة الصحيحة فيما يلي :
            ----------------------------------------------------------------- */}
        <div style={{ marginBottom: "24px" }}>
          <h2
            style={{
              color: "#000000",
              fontSize: "17.5px",
              fontWeight: "bold",
              marginBottom: "14px",
            }}
          >
            السؤال الثالث : اختار الإجابة الصحيحة فيما يلي :
          </h2>

          <div
            style={{
              border: "1.5px solid #000",
              borderRadius: "4px",
              overflow: "hidden",
            }}
          >
            {mcqQuestions.map((q, qIndex) => {
              const isRevealed = !!mcqState[q.id];
              return (
                <div
                  key={q.id}
                  style={{
                    borderBottom:
                      qIndex !== mcqQuestions.length - 1 ? "1.5px solid #000" : "none",
                  }}
                >
                  <div
                    onClick={() => toggleMCQ(q.id)}
                    style={{
                      cursor: "pointer",
                      transition: "background-color 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#fafafa";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    {/* Question Title Header */}
                    <div
                      style={{
                        background: "#f1f5f9",
                        padding: "10px 16px",
                        fontWeight: "bold",
                        fontSize: "15.5px",
                        borderBottom: "1px solid #cbd5e1",
                      }}
                    >
                      {q.questionText}
                    </div>

                    {/* Options Row with Radio Circles matching PDF */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: `repeat(${q.options.length}, 1fr)`,
                        background: "#ffffff",
                      }}
                    >
                      {q.options.map((opt, optIdx) => {
                        const isCorrect = opt === q.correctAnswer;
                        const isHighlighted = (isRevealed || showExplanations) && isCorrect;

                        return (
                          <div
                            key={opt}
                            style={{
                              padding: "10px 14px",
                              textAlign: "center",
                              borderRight:
                                optIdx !== 0 ? "1px solid #e2e8f0" : "none",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "8px",
                              fontWeight: isHighlighted ? "bold" : "normal",
                              color: isHighlighted ? "#15803d" : "#0f172a",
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
                                border: isHighlighted
                                  ? "2px solid #16a34a"
                                  : "1.5px solid #000000",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background: isHighlighted ? "#16a34a" : "#ffffff",
                                color: isHighlighted ? "#ffffff" : "#000000",
                                fontSize: "13px",
                                fontWeight: "bold",
                                lineHeight: 1,
                                flexShrink: 0,
                                transition: "all 0.2s",
                              }}
                            >
                              {["أ", "ب", "ج", "د"][optIdx]}
                            </span>
                            <span style={{ fontSize: "15.5px" }}>{opt}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Scientific Explanation */}
                  {(isRevealed || showExplanations) && (
                    <div
                      style={{
                        padding: "8px 16px",
                        background: "#fffdf5",
                        borderTop: "1px solid #fde68a",
                        fontSize: "14.5px",
                        color: "#451a03",
                        lineHeight: "1.7",
                      }}
                    >
                      <strong>التوضيح والشرح:</strong> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Separator Line (Page 2 transition) */}
        <div
          style={{
            borderBottom: "2px dashed #64748b",
            margin: "32px 0 24px 0",
            position: "relative",
            textAlign: "center",
          }}
        >
          <span
            style={{
              position: "relative",
              top: "-12px",
              background: "#ffffff",
              padding: "0 12px",
              color: "#64748b",
              fontSize: "13px",
              fontWeight: "bold",
            }}
          >
            الصفحة الثانية
          </span>
        </div>

        {/* -----------------------------------------------------------------
            السؤال الرابع : ضع الجهاز المناسب أمام وظيفته التي يقوم بها :
            ----------------------------------------------------------------- */}
        <div style={{ marginBottom: "24px" }}>
          <h2
            style={{
              color: "#000000",
              fontSize: "17.5px",
              fontWeight: "bold",
              marginBottom: "10px",
            }}
          >
            السؤال الرابع : ضع الجهاز المناسب أمام وظيفته التي يقوم بها :
          </h2>

          {/* Word Bank for Organs */}
          <div
            style={{
              color: "#000000",
              fontWeight: "bold",
              textAlign: "center",
              fontSize: "16px",
              marginBottom: "16px",
              padding: "8px",
              background: "#f8fafc",
              borderRadius: "6px",
              border: "1.5px solid #64748b",
            }}
          >
            ( الجهاز الهضمي / الجهاز الإخراجي / الجهاز الدوراني / جهاز الغدد الصماء )
          </div>

          {/* Table matching Page 2 */}
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              border: "1.5px solid #000",
            }}
          >
            <thead>
              <tr style={{ background: "#f1f5f9" }}>
                <th
                  style={{
                    border: "1.5px solid #000",
                    padding: "10px",
                    fontWeight: "bold",
                    fontSize: "16px",
                    width: "35%",
                    textAlign: "center",
                  }}
                >
                  الجهاز
                </th>
                <th
                  style={{
                    border: "1.5px solid #000",
                    padding: "10px",
                    fontWeight: "bold",
                    fontSize: "16px",
                    width: "65%",
                    textAlign: "center",
                  }}
                >
                  الوظيفة التي يقوم بها
                </th>
              </tr>
            </thead>
            <tbody>
              {matchingDevices.map((item) => {
                const isRevealed = !!matchingState[item.id];
                return (
                  <React.Fragment key={item.id}>
                    <tr
                      onClick={() => toggleMatching(item.id)}
                      style={{
                        cursor: "pointer",
                        transition: "background-color 0.15s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#f8fafc";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      {/* Device Cell (reveals on click) */}
                      <td
                        style={{
                          border: "1.5px solid #000",
                          padding: "12px 16px",
                          textAlign: "center",
                          fontWeight: "bold",
                          fontSize: "16px",
                          color: isRevealed ? "#0369a1" : "#94a3b8",
                          background: isRevealed ? "#f0f9ff" : "transparent",
                          transition: "all 0.2s",
                        }}
                      >
                        {isRevealed ? (
                          item.deviceAnswer
                        ) : (
                          <span style={{ borderBottom: "1.5px dotted #64748b", display: "inline-block", width: "130px" }}>
                            &nbsp;
                          </span>
                        )}
                      </td>

                      {/* Function Cell */}
                      <td
                        style={{
                          border: "1.5px solid #000",
                          padding: "12px 16px",
                          fontWeight: "bold",
                          fontSize: "15.5px",
                          color: "#0f172a",
                        }}
                      >
                        {item.functionText}
                      </td>
                    </tr>

                    {/* Scientific Explanation */}
                    {(isRevealed || showExplanations) && (
                      <tr>
                        <td
                          colSpan={2}
                          style={{
                            padding: "8px 16px",
                            background: "#fffdf5",
                            borderBottom: "1px solid #fde68a",
                            fontSize: "14.5px",
                            color: "#451a03",
                            lineHeight: "1.7",
                          }}
                        >
                          <strong>الوظيفة الحيوية للجهاز:</strong> {item.explanation}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: "32px",
            paddingTop: "12px",
            borderTop: "1px dashed #cbd5e1",
            textAlign: "center",
            color: "#64748b",
            fontSize: "14px",
            fontWeight: "bold",
          }}
        >
          اختبار تشخيصي في مهارات العلوم • الصف السادس الابتدائي • الفصل الدراسي الأول
        </div>
      </div>
    </div>
  );
}
