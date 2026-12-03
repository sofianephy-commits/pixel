import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/loghati-g7-m1")({
  head: () => ({
    meta: [
      { title: "اختبار لغتي الخالدة أول متوسط الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة لغتي الخالدة للصف الأول المتوسط - الفترة الأولى - الوحدة الأولى (القيم الإسلامية) للعام الدراسي 1448 هـ" },
    ],
  }),
  component: LoghatiG7M1Page,
});

/* =========================================
   1. DATA & HELPERS
   ========================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// نص فهم المقروء
const readingText = `يُعَدّ اختيار الصاحب من أهم القرارات التي تُحدّد مسار الإنسان في حياته؛ فالمرءُ يُعرف بقرينه ويُقاس بأخلاق من يُصاحب. والصديقُ محمود الأخلاق ليس مجرد رفيقِ دربٍ عابر، بل هو مرآةٌ تعكس نقاء الروح، وعنوانٌ يشي بسموّ المبادئ والعقل.

وتكمن قيمة الصداقة الحقيقية في استقامتها ومحبتها الخالصة في الله، وهي الصداقة الباقية التي لا تزول بزوال المصالح الدنيوية، مصداقًا لقوله تعالى: {الأَخِلَّاءُ يَوْمَئِذٍ بَعْضُهُمْ لِبَعْضٍ عَدُوٌّ إِلَّا الْمُتَّقِينَ}.

وقد شبّه النبي ﷺ الجليس الصالح بحامل المسك الذي لا ينال المرء منه إلا الطيب والخير، حين قال: "إنما مثل الجليس الصالح والجليس السوء كحامل المسك ونافخ الكير، فحامل المسك إما أن يحذيك، وإما أن تبتاع منه، وإما أن تجد منه ريحًا طيبة. ونافخ الكير إما أن يحرق ثيابك، وإما أن تجد منه ريحًا خبيثة." فالصاحب الصالح يمنع صديقه من الشر، ويدفعه نحو الخير، ويصدقه النصيحة دون مجاملة، ويستر عيوبه. إن هذا النوع من الصحبة هو استثمارٌ أبديّ يثمر في الدنيا سكينة ونماءً، ويكون في الآخرة سببًا للفوز والنجاة؛ لذا فإن الظفر بـ الصديق الفاضل كنزٌ نفيسٌ يستحق الحرص والتمسك به.`;

// السؤال الأول: فهم المقروء (٥ فقرات)
const readingQuestions = [
  {
    id: 1,
    questionText: '١- ما مرادف كلمة (قرينه) في قول الكاتب: "وَيُعْرَفُ بِقَرِينِهِ"؟ :',
    options: [
      "قريبه في النسب",
      "خصمه ومنافسه",
      "معلمه وموجهه",
      "صاحبه وملازمه",
    ],
    correctAnswer: "صاحبه وملازمه",
  },
  {
    id: 2,
    questionText: "٢- ما الركيزة الأساسية التي تقوم عليها الصداقة الحقيقية في الإسلام وفقًا للنص؟",
    options: [
      "التقوى والمحبة في الله",
      "تبادل المنافع الدنيوية",
      "التوافق في الذوق والمظهر",
      "الملازمة في أوقات الرخاء",
    ],
    correctAnswer: "التقوى والمحبة في الله",
  },
  {
    id: 3,
    questionText: "٣- الدافع الرئيسي الذي يُوجّه تصرفات صاحب الصداقة الزائلة هو :",
    options: [
      "رغبة النصح والإصلاح.",
      "التنافس على معالي الأمور.",
      "تحقق التقوى والمحبة في الله.",
      "الانتهاء بانتهاء المصالح الدنيوية.",
    ],
    correctAnswer: "الانتهاء بانتهاء المصالح الدنيوية.",
  },
  {
    id: 4,
    questionText: '٤- ما الوجه الشبه الأساسي بين الجليس الصالح و"حامل المسك" في الحديث الشريف؟',
    options: [
      "في إخفاء العيوب عن الناس.",
      "في النفع الدائم والأثر الطيب.",
      "في ارتفاع قيمته المادية.",
      "في كثرة الترحال والمتاجرة.",
    ],
    correctAnswer: "في النفع الدائم والأثر الطيب.",
  },
  {
    id: 5,
    questionText: "٥- أي من الثمار التالية يُعد من ثمار الصحبة الصالحة في (الآخرة) بحسب النص؟",
    options: [
      "السكينة النفسية والإيجابية",
      "الفوز بالجنة بالمحبة في الله",
      "نيل الشهرة والجاه بين الناس",
      "الابتعاد عن مواطن السوء.",
    ],
    correctAnswer: "الفوز بالجنة بالمحبة في الله",
  },
];

// السؤال الثاني: الصنف اللغوي (٣ درجات)
const nounTFQuestions = [
  {
    id: "tf1",
    statement: "كلمة (كتاب) نكرة، وكلمة (كتابي) معرفة.",
    isCorrect: true,
    correctSymbol: "✓",
  },
];

const nounMCQQuestions = [
  {
    id: 1,
    questionText: "اسم (أفعى) يدل على :",
    options: [
      "مؤنث حقيقي معنوي",
      "مؤنث حقيقي لفظي",
      "مذكر مجازي لفظي",
      "مؤنث مجازي معنوي",
    ],
    correctAnswer: "مؤنث حقيقي لفظي",
  },
  {
    id: 2,
    questionText: "سافرت إلى مصر العام الماضي. ما تحته خط (مصر) :",
    options: [
      "نكرة",
      "معرفة لأنها علم",
      "معرفة بالإضافة",
      "معرفة بالضمير",
    ],
    correctAnswer: "معرفة لأنها علم",
  },
];

// السؤال الثالث: الوظيفة النحوية (٤ درجات)
const grammarMCQQuestions = [
  {
    id: 1,
    questionText: "١- أخوك ذو خلق . علامة رفع المبتدأ والخبر :",
    options: ["الضمة", "الواو", "الألف", "الفتحة"],
    correctAnswer: "الواو",
  },
  {
    id: 2,
    questionText: "٢- الجملة التي بها المبتدأ والخبر يرفعان بالألف :",
    options: [
      "العالم مخلص",
      "العلماء مخلصون",
      "العالمان مخلصان",
      "العالمون مخلصون",
    ],
    correctAnswer: "العالمان مخلصان",
  },
  {
    id: 3,
    questionText: "٣- الحسنات ماحيات السيئات. إعراب ما تحته خط (ماحيات) :",
    options: [
      "خبر مرفوع وعلامة رفعه الألف",
      "خبر مرفوع وعلامة رفعه الضمة",
      "خبر مرفوع وعلامة رفعه الواو",
      "فاعل مرفوع وعلامة رفعه الضمة.",
    ],
    correctAnswer: "خبر مرفوع وعلامة رفعه الضمة",
  },
];

// السؤال الرابع: الأسلوب اللغوي (٣ درجات)
const styleMCQQuestions = [
  {
    id: 1,
    questionText: '١- قال تعالى: "أَقِمِ الصَّلَاةَ لِدُلُوكِ الشَّمْسِ" صيغة الأمر هنا : ....',
    options: [
      "فعل الأمر",
      "المضارع المقترن بلام الأمر",
      "المضارع المقترن بلام التعليل",
      "غير ذلك",
    ],
    correctAnswer: "فعل الأمر",
  },
  {
    id: 2,
    questionText: '٢- "رب اغفر لي ولوالدي" (الغرض من الأمر في الجملة السابقة) :',
    options: ["الطلب", "الوجوب", "الدعاء", "التخيير"],
    correctAnswer: "الدعاء",
  },
];

// السؤال الخامس: الرسم الإملائي (٣ درجات)
const spellingTFQuestions = [
  {
    id: "sp_tf1",
    statement: "تُكتب همزة (اثنان) بهمزة وصل.",
    isCorrect: true,
    correctSymbol: "✓",
  },
];

const spellingMCQQuestions = [
  {
    id: 1,
    questionText: "١- رسمت همزة الوصل في كلمة ابن في الجملة التالية: (ابن خلدون مؤرخ عظيم) :",
    options: [
      "لأنها وقعت في بداية الجملة",
      "لأنها وقعت بين علمين الثاني أبًا للأول",
      "لأنها وقعت بعد النداء بياء.",
      "لأنها وقعت في نهاية الجملة.",
    ],
    correctAnswer: "لأنها وقعت في بداية الجملة",
  },
  {
    id: 2,
    questionText: "٢- الجملة التي بها همزة وصل في فعل خماسي :",
    options: [
      "أكرم الرجل ضيفه",
      "افتخر بوطنك",
      "استقبل زوار الوطن",
      "استغفر المؤمن ربه",
    ],
    correctAnswer: "افتخر بوطنك",
  },
];

/* =========================================
   2. MAIN COMPONENT
   ========================================= */

function LoghatiG7M1Page() {
  const [revealedItems, setRevealedItems] = useState<Record<string, boolean>>({});
  const [showAllAnswers, setShowAllAnswers] = useState(false);

  const toggleItem = (key: string) => {
    setRevealedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Professional PDF Export Handler (Questions-only, preserved layout, 10mm margins)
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

    const getHeaderVal = (id: string, fallback: string) => {
      if (typeof window !== "undefined") {
        const domEl = document.getElementById(`editable-header-v2-loghati-g7-m1-${id}`);
        if (domEl && domEl.innerHTML && domEl.innerHTML.trim()) {
          return domEl.innerHTML;
        }
        return localStorage.getItem(`editable-header-v2-loghati-g7-m1-${id}`) || fallback;
      }
      return fallback;
    };
    const r1 = getHeaderVal("r1", "المملكة العربية السعودية");
    const r2 = getHeaderVal("r2", "وزارة التعليم");
    const r3 = getHeaderVal("r3", "إدارة تعليم .........");
    const r4 = getHeaderVal("r4", "مدرسة ....................");
    const m1 = getHeaderVal("m1", 'اختبار مادة لغتي الخالدة: <span style="color: red;">الفترة الأولى</span> العام الدراسي 1448 هـ');
    const l1 = getHeaderVal("l1", "المادة: لغتي الخالدة");
    const l2 = getHeaderVal("l2", "الصف: الأول المتوسط");
    const l3 = getHeaderVal("l3", "الزمن: ساعة ونصف");

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="utf-8" />
        <title>اختبار-لغتي-الخالدة-أول-متوسط-الفترة-الأولى</title>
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
            font-size: 13.5px;
            color: #000000;
            background: #ffffff;
            line-height: 1.25;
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
          .page-break {
            page-break-before: always;
            break-before: page;
          }
          .question-block {
            margin-bottom: 4px;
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
            font-size: 13px;
            padding: 2.5px 5px;
          }
          .section-title-wrap {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin: 3px 0 2px 0;
          }
          .section-title {
            font-size: 13.5px;
            font-weight: bold;
            color: #000000;
            text-decoration: underline;
          }
          .grade-box {
            display: inline-flex;
            border: 1.5px solid #000;
            background: #ffffff;
            font-weight: bold;
            font-size: 13px;
          }
          .grade-box div {
            padding: 1px 12px;
          }
          .grade-box div:first-child {
            border-left: 1.5px solid #000;
            background: #f1f5f9;
            width: 28px;
          }
          .passage-box {
            border: 1px solid #000;
            padding: 5px 8px;
            font-size: 12px;
            line-height: 1.35;
            text-align: justify;
            background: #fcfcfc;
            margin-bottom: 3px;
          }
          .mcq-box {
            border: 1px solid #000;
            margin-bottom: 2px;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          .mcq-header {
            background: #f8fafc;
            padding: 2px 6px;
            font-weight: bold;
            border-bottom: 1px solid #000;
            font-size: 12.5px;
          }
          .mcq-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            background: #ffffff;
          }
          .mcq-opt {
            padding: 2px 4px;
            text-align: center;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 4px;
            font-size: 12px;
            font-weight: normal;
            direction: rtl;
          }
          .mcq-circle {
            width: 15px;
            height: 15px;
            min-width: 15px;
            min-height: 15px;
            border-radius: 50%;
            border: 1.5px solid #000000;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-family: Calibri, sans-serif;
            font-size: 10.5px;
            font-weight: bold;
            color: #000000;
            line-height: 1;
            flex-shrink: 0;
            background: #ffffff;
            box-sizing: border-box;
          }
          .tf-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 2.5px 6px;
            font-size: 12.5px;
            font-weight: bold;
            border: 1px solid #000;
            margin-bottom: 2px;
          }
          .written-box {
            border: 1px solid #000;
            padding: 4px 8px;
            margin-top: 2px;
            font-size: 12.5px;
            break-inside: avoid !important;
          }
          .calligraphy-box {
            border: 1px solid #000;
            padding: 6px 12px;
            text-align: center;
            margin-top: 2px;
          }
          .dotted-line {
            border-bottom: 1px dotted #94a3b8;
            height: 16px;
            width: 100%;
            margin-top: 2px;
          }
        </style>
      </head>
      <body>
        <!-- ==================== PAGE 1 ==================== -->
        <div class="page-container">
          <!-- Official Exam Header -->
          <table class="header-table" style="margin-bottom: 4px;">
            <tbody>
              <tr>
                <td style="width: 25%;" rowspan="3">
                  <div>${r1}</div>
                  <div>${r2}</div>
                  <div>${r3}</div>
                  <div>${r4}</div>
                </td>
                <td style="width: 50%;" rowspan="3">
                  <img src="/loog.png" alt="Vision 2030" style="display: block; margin: 0 auto 2px auto; max-width: 85px; height: auto;" />
                  <div style="text-decoration: underline; font-size: 13.5px;">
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
          <div style="text-align: center; margin-bottom: 3px;">
            <p style="font-size: 12.5px; font-weight: bold; color: #000000; margin: 0;">
              نستعن بالله ثم نبدأ بالإجابة عن الأسئلة الآتية
            </p>
          </div>

          <!-- Question 1: Reading Comprehension (5 Marks) -->
          <div class="question-block">
            <div class="section-title-wrap">
              <span class="section-title">السؤال الأول : فهم المقروء :</span>
              <div class="grade-box"><div></div><div>٥</div></div>
            </div>
            <div class="passage-box">
              ${readingText.replace(/\n\n/g, '<br/>')}
            </div>
            ${readingQuestions.map(q => `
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

          <!-- Question 2: Linguistic Category (3 Marks) -->
          <div class="question-block" style="margin-top: 4px;">
            <div class="section-title-wrap">
              <span class="section-title">السؤال الثاني : الصنف اللغوي :</span>
              <div class="grade-box"><div></div><div>٣</div></div>
            </div>
            <div style="font-weight: bold; font-size: 12.5px; margin-bottom: 2px;">
              أولاً : ضع علامة ( ✓ ) إذا كانت الإجابة صحيحة ، وعلامة ( × ) إذا كانت الإجابة خاطئة:
            </div>
            ${nounTFQuestions.map(q => `
              <div class="tf-row">
                <span>- ${q.statement}</span>
                <span style="font-size: 14px;">( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
              </div>
            `).join('')}
            <div style="font-weight: bold; font-size: 12.5px; margin: 3px 0 2px 0;">
              ثانيًا : اختر الإجابة الصحيحة بين الخيارات المعطاة:
            </div>
            ${nounMCQQuestions.map((q, idx) => `
              <div class="mcq-box">
                <div class="mcq-header">${toArabicDigits(idx + 1)}- ${q.questionText}</div>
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
        </div>

        <!-- ==================== PAGE 2 ==================== -->
        <div class="page-container page-break">
          <!-- Question 3: Grammar Function (4 Marks) -->
          <div class="question-block">
            <div class="section-title-wrap">
              <span class="section-title">السؤال الثالث : الوظيفة النحوية :</span>
              <div class="grade-box"><div></div><div>٤</div></div>
            </div>
            ${grammarMCQQuestions.map(q => `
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
            <div class="written-box">
              <div style="font-weight: bold; margin-bottom: 3px;">
                ثانيًا: أجب عن المطلوب في السؤال التالي:
              </div>
              <div style="font-weight: bold;">
                أ- (المعلمون مخلصون في واجباتهم) حدد المبتدأ والخبر في الجملة السابقة:
              </div>
              <div style="display: flex; gap: 40px; margin-top: 3px;">
                <div>المبتدأ : ....................................................</div>
                <div>الخبر : ....................................................</div>
              </div>
            </div>
          </div>

          <!-- Question 4: Linguistic Style (3 Marks) -->
          <div class="question-block" style="margin-top: 4px;">
            <div class="section-title-wrap">
              <span class="section-title">السؤال الرابع : الأسلوب اللغوي :</span>
              <div class="grade-box"><div></div><div>٣</div></div>
            </div>
            ${styleMCQQuestions.map(q => `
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
            <div class="written-box">
              <div style="font-weight: bold;">
                ٣- (الصاحب الذي لا يحتمل خطأ صاحبه) حوّل الجملة السابقة إلى أسلوب أمر باستخدام صيغة الفعل المضارع المقترن بـ (لام) الأمر الجازمة:
              </div>
              <div style="margin-top: 4px;">
                الإجابة : ....................................................................................................................................................
              </div>
            </div>
          </div>

          <!-- Question 5: Spelling (3 Marks) -->
          <div class="question-block" style="margin-top: 4px;">
            <div class="section-title-wrap">
              <span class="section-title">السؤال الخامس : الرسم الإملائي :</span>
              <div class="grade-box"><div></div><div>٣</div></div>
            </div>
            <div style="font-weight: bold; font-size: 12.5px; margin-bottom: 2px;">
              أولاً: ضع الإشارة المناسبة (✓) أو (×) أمام العبارة الآتية:
            </div>
            ${spellingTFQuestions.map(q => `
              <div class="tf-row">
                <span>• ${q.statement}</span>
                <span style="font-size: 14px;">( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
              </div>
            `).join('')}
            <div style="font-weight: bold; font-size: 12.5px; margin: 3px 0 2px 0;">
              ثانيًا : اختر الإجابة الصحيحة :
            </div>
            ${spellingMCQQuestions.map(q => `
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

          <!-- Question 6: Calligraphy / Ruq'ah (2 Marks) -->
          <div class="question-block" style="margin-top: 4px;">
            <div class="section-title-wrap">
              <span class="section-title">السؤال السادس : الرسم الكتابي : اكتب ما يلي بخط الرقعة :</span>
              <div class="grade-box"><div></div><div>٢</div></div>
            </div>
            <div class="calligraphy-box">
              <div style="font-size: 13.5px; font-weight: bold; margin-bottom: 4px;">
                (إن صفحات السنين تضيق عن حصر محاسنه صلى الله عليه وسلم)
              </div>
              <div style="font-size: 17px; font-weight: bold; color: #dc2626; font-family: 'Aref Ruqaa', 'Ruqaa', Calibri, cursive;">
                (إن صفحات السنين تضيق عن حصر محاسنه صلى الله عليه وسلم)
              </div>
              <div class="dotted-line"></div>
              <div class="dotted-line"></div>
              <div class="dotted-line"></div>
            </div>
          </div>

          <!-- Official Questions Footer -->
          <div style="margin-top: 10px; padding-top: 4px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 12.5px; font-weight: bold; color: #64748b;">
            انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح
          </div>
        </div>
      </body>
      </html>
    `);
    doc.close();

    iframe.contentWindow?.focus();
    setTimeout(() => {
      iframe.contentWindow?.print();
      document.body.removeChild(iframe);
    }, 500);
  };

  // Official Answer Key PDF Export Handler (Concise approved answers only, 10mm margins, 2 pages)
  const handleDownloadAnswerKeyPdf = () => {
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

    const getHeaderVal = (id: string, fallback: string) => {
      if (typeof window !== "undefined") {
        const domEl = document.getElementById(`editable-header-v2-loghati-g7-m1-${id}`);
        if (domEl && domEl.innerHTML && domEl.innerHTML.trim()) {
          return domEl.innerHTML;
        }
        return localStorage.getItem(`editable-header-v2-loghati-g7-m1-${id}`) || fallback;
      }
      return fallback;
    };
    const r1 = getHeaderVal("r1", "المملكة العربية السعودية");
    const r2 = getHeaderVal("r2", "وزارة التعليم");
    const r3 = getHeaderVal("r3", "إدارة تعليم .........");
    const r4 = getHeaderVal("r4", "مدرسة ....................");
    const m1 = getHeaderVal("m1", 'اختبار مادة لغتي الخالدة: <span style="color: red;">الفترة الأولى</span> العام الدراسي 1448 هـ');
    const l1 = getHeaderVal("l1", "المادة: لغتي الخالدة");
    const l2 = getHeaderVal("l2", "الصف: الأول المتوسط");
    const l3 = getHeaderVal("l3", "الزمن: ساعة ونصف");

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="utf-8" />
        <title>نموذج-إجابة-لغتي-الخالدة-أول-متوسط-الفترة-الأولى</title>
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
            font-size: 13.5px;
            color: #000000;
            background: #ffffff;
            line-height: 1.25;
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
          .page-break {
            page-break-before: always;
            break-before: page;
          }
          .question-block {
            margin-bottom: 4px;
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
            font-size: 13px;
            padding: 2.5px 5px;
          }
          .section-title-wrap {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin: 3px 0 2px 0;
          }
          .section-title {
            font-size: 13.5px;
            font-weight: bold;
            color: #000000;
            text-decoration: underline;
          }
          .grade-box {
            display: inline-flex;
            border: 1.5px solid #000;
            background: #ffffff;
            font-weight: bold;
            font-size: 13px;
          }
          .grade-box div {
            padding: 1px 12px;
          }
          .grade-box div:first-child {
            border-left: 1.5px solid #000;
            background: #f1f5f9;
            width: 28px;
          }
          .passage-box {
            border: 1px solid #000;
            padding: 5px 8px;
            font-size: 12px;
            line-height: 1.35;
            text-align: justify;
            background: #fcfcfc;
            margin-bottom: 3px;
          }
          .mcq-box {
            border: 1px solid #000;
            margin-bottom: 2px;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          .mcq-header {
            background: #f8fafc;
            padding: 2px 6px;
            font-weight: bold;
            border-bottom: 1px solid #000;
            font-size: 12.5px;
          }
          .mcq-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            background: #ffffff;
          }
          .mcq-opt {
            padding: 2px 4px;
            text-align: center;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 4px;
            font-size: 12px;
            font-weight: normal;
            direction: rtl;
          }
          .opt-correct {
            background: #dcfce7 !important;
            font-weight: bold !important;
          }
          .mcq-circle {
            width: 15px;
            height: 15px;
            min-width: 15px;
            min-height: 15px;
            border-radius: 50%;
            border: 1.5px solid #000000;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-family: Calibri, sans-serif;
            font-size: 10.5px;
            font-weight: bold;
            color: #000000;
            line-height: 1;
            flex-shrink: 0;
            background: #ffffff;
            box-sizing: border-box;
          }
          .mcq-circle-correct {
            background: #16a34a !important;
            color: #ffffff !important;
            border-color: #16a34a !important;
          }
          .tf-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 2.5px 6px;
            font-size: 12.5px;
            font-weight: bold;
            border: 1px solid #000;
            margin-bottom: 2px;
          }
          .tf-correct {
            color: #15803d;
            background: #dcfce7;
            padding: 1px 10px;
            border-radius: 4px;
          }
          .written-box {
            border: 1px solid #000;
            padding: 4px 8px;
            margin-top: 2px;
            font-size: 12.5px;
            break-inside: avoid !important;
          }
          .calligraphy-box {
            border: 1px solid #000;
            padding: 6px 12px;
            text-align: center;
            margin-top: 2px;
          }
        </style>
      </head>
      <body>
        <!-- ==================== PAGE 1 ==================== -->
        <div class="page-container">
          <!-- Official Exam Header -->
          <table class="header-table" style="margin-bottom: 4px;">
            <tbody>
              <tr>
                <td style="width: 25%;" rowspan="3">
                  <div>${r1}</div>
                  <div>${r2}</div>
                  <div>${r3}</div>
                  <div>${r4}</div>
                </td>
                <td style="width: 50%;" rowspan="3">
                  <img src="/loog.png" alt="Vision 2030" style="display: block; margin: 0 auto 2px auto; max-width: 85px; height: auto;" />
                  <div style="text-decoration: underline; font-size: 13.5px;">
                    ${m1}
                  </div>
                  <div style="color: #16a34a; font-weight: bold; font-size: 13px; margin-top: 1px;">
                    [ نموذج الإجابة ]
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
          <div style="text-align: center; margin-bottom: 3px;">
            <p style="font-size: 12.5px; font-weight: bold; color: #000000; margin: 0;">
              نستعن بالله ثم نبدأ بالإجابة عن الأسئلة الآتية
            </p>
          </div>

          <!-- Question 1: Reading Comprehension (Answers Highlighted) -->
          <div class="question-block">
            <div class="section-title-wrap">
              <span class="section-title">السؤال الأول : فهم المقروء :</span>
              <div class="grade-box"><div></div><div>٥</div></div>
            </div>
            <div class="passage-box">
              ${readingText.replace(/\n\n/g, '<br/>')}
            </div>
            ${readingQuestions.map(q => `
              <div class="mcq-box">
                <div class="mcq-header">${q.questionText}</div>
                <div class="mcq-grid">
                  ${q.options.map((opt, i) => {
                    const isCorrect = opt === q.correctAnswer;
                    return `
                      <div class="mcq-opt ${isCorrect ? 'opt-correct' : ''}" style="${i !== 0 ? 'border-right: 1px solid #cbd5e1;' : ''}">
                        <span class="mcq-circle ${isCorrect ? 'mcq-circle-correct' : ''}">${['أ', 'ب', 'ج', 'د'][i]}</span>
                        <span>${opt}</span>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Question 2: Linguistic Category (Answers Highlighted) -->
          <div class="question-block" style="margin-top: 4px;">
            <div class="section-title-wrap">
              <span class="section-title">السؤال الثاني : الصنف اللغوي :</span>
              <div class="grade-box"><div></div><div>٣</div></div>
            </div>
            <div style="font-weight: bold; font-size: 12.5px; margin-bottom: 2px;">
              أولاً : ضع علامة ( ✓ ) إذا كانت الإجابة صحيحة ، وعلامة ( × ) إذا كانت الإجابة خاطئة:
            </div>
            ${nounTFQuestions.map(q => `
              <div class="tf-row">
                <span>- ${q.statement}</span>
                <span class="tf-correct">( ${q.correctSymbol} )</span>
              </div>
            `).join('')}
            <div style="font-weight: bold; font-size: 12.5px; margin: 3px 0 2px 0;">
              ثانيًا : اختر الإجابة الصحيحة بين الخيارات المعطاة:
            </div>
            ${nounMCQQuestions.map((q, idx) => `
              <div class="mcq-box">
                <div class="mcq-header">${toArabicDigits(idx + 1)}- ${q.questionText}</div>
                <div class="mcq-grid">
                  ${q.options.map((opt, i) => {
                    const isCorrect = opt === q.correctAnswer;
                    return `
                      <div class="mcq-opt ${isCorrect ? 'opt-correct' : ''}" style="${i !== 0 ? 'border-right: 1px solid #cbd5e1;' : ''}">
                        <span class="mcq-circle ${isCorrect ? 'mcq-circle-correct' : ''}">${['أ', 'ب', 'ج', 'د'][i]}</span>
                        <span>${opt}</span>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- ==================== PAGE 2 ==================== -->
        <div class="page-container page-break">
          <!-- Question 3: Grammar Function (Answers Highlighted) -->
          <div class="question-block">
            <div class="section-title-wrap">
              <span class="section-title">السؤال الثالث : الوظيفة النحوية :</span>
              <div class="grade-box"><div></div><div>٤</div></div>
            </div>
            ${grammarMCQQuestions.map(q => `
              <div class="mcq-box">
                <div class="mcq-header">${q.questionText}</div>
                <div class="mcq-grid">
                  ${q.options.map((opt, i) => {
                    const isCorrect = opt === q.correctAnswer;
                    return `
                      <div class="mcq-opt ${isCorrect ? 'opt-correct' : ''}" style="${i !== 0 ? 'border-right: 1px solid #cbd5e1;' : ''}">
                        <span class="mcq-circle ${isCorrect ? 'mcq-circle-correct' : ''}">${['أ', 'ب', 'ج', 'د'][i]}</span>
                        <span>${opt}</span>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
            <div class="written-box" style="background: #f0fdf4;">
              <div style="font-weight: bold; margin-bottom: 3px;">
                ثانيًا: أجب عن المطلوب في السؤال التالي:
              </div>
              <div style="font-weight: bold;">
                أ- (المعلمون مخلصون في واجباتهم) حدد المبتدأ والخبر في الجملة السابقة:
              </div>
              <div style="display: flex; gap: 40px; margin-top: 3px; font-weight: bold; color: #15803d;">
                <div>المبتدأ : <span style="background: #dcfce7; padding: 1px 8px; border-radius: 4px;">المعلمون</span></div>
                <div>الخبر : <span style="background: #dcfce7; padding: 1px 8px; border-radius: 4px;">مخلصون</span></div>
              </div>
            </div>
          </div>

          <!-- Question 4: Linguistic Style (Answers Highlighted) -->
          <div class="question-block" style="margin-top: 4px;">
            <div class="section-title-wrap">
              <span class="section-title">السؤال الرابع : الأسلوب اللغوي :</span>
              <div class="grade-box"><div></div><div>٣</div></div>
            </div>
            ${styleMCQQuestions.map(q => `
              <div class="mcq-box">
                <div class="mcq-header">${q.questionText}</div>
                <div class="mcq-grid">
                  ${q.options.map((opt, i) => {
                    const isCorrect = opt === q.correctAnswer;
                    return `
                      <div class="mcq-opt ${isCorrect ? 'opt-correct' : ''}" style="${i !== 0 ? 'border-right: 1px solid #cbd5e1;' : ''}">
                        <span class="mcq-circle ${isCorrect ? 'mcq-circle-correct' : ''}">${['أ', 'ب', 'ج', 'د'][i]}</span>
                        <span>${opt}</span>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
            <div class="written-box" style="background: #f0fdf4;">
              <div style="font-weight: bold;">
                ٣- (الصاحب الذي لا يحتمل خطأ صاحبه) حوّل الجملة السابقة إلى أسلوب أمر باستخدام صيغة الفعل المضارع المقترن بـ (لام) الأمر الجازمة:
              </div>
              <div style="margin-top: 3px; font-weight: bold; color: #15803d;">
                الإجابة النموذجية : <span style="background: #dcfce7; padding: 1px 8px; border-radius: 4px;">لِتَحْتَمِلْ خطأ صاحبك.</span>
              </div>
            </div>
          </div>

          <!-- Question 5: Spelling (Answers Highlighted) -->
          <div class="question-block" style="margin-top: 4px;">
            <div class="section-title-wrap">
              <span class="section-title">السؤال الخامس : الرسم الإملائي :</span>
              <div class="grade-box"><div></div><div>٣</div></div>
            </div>
            <div style="font-weight: bold; font-size: 12.5px; margin-bottom: 2px;">
              أولاً: ضع الإشارة المناسبة (✓) أو (×) أمام العبارة الآتية:
            </div>
            ${spellingTFQuestions.map(q => `
              <div class="tf-row">
                <span>• ${q.statement}</span>
                <span class="tf-correct">( ${q.correctSymbol} )</span>
              </div>
            `).join('')}
            <div style="font-weight: bold; font-size: 12.5px; margin: 3px 0 2px 0;">
              ثانيًا : اختر الإجابة الصحيحة :
            </div>
            ${spellingMCQQuestions.map(q => `
              <div class="mcq-box">
                <div class="mcq-header">${q.questionText}</div>
                <div class="mcq-grid">
                  ${q.options.map((opt, i) => {
                    const isCorrect = opt === q.correctAnswer;
                    return `
                      <div class="mcq-opt ${isCorrect ? 'opt-correct' : ''}" style="${i !== 0 ? 'border-right: 1px solid #cbd5e1;' : ''}">
                        <span class="mcq-circle ${isCorrect ? 'mcq-circle-correct' : ''}">${['أ', 'ب', 'ج', 'د'][i]}</span>
                        <span>${opt}</span>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Question 6: Calligraphy / Ruq'ah (2 Marks) -->
          <div class="question-block" style="margin-top: 4px;">
            <div class="section-title-wrap">
              <span class="section-title">السؤال السادس : الرسم الكتابي : اكتب ما يلي بخط الرقعة :</span>
              <div class="grade-box"><div></div><div>٢</div></div>
            </div>
            <div class="calligraphy-box" style="background: #f0fdf4;">
              <div style="font-size: 13.5px; font-weight: bold; margin-bottom: 2px;">
                (إن صفحات السنين تضيق عن حصر محاسنه صلى الله عليه وسلم)
              </div>
              <div style="font-size: 18px; font-weight: bold; color: #dc2626; font-family: 'Aref Ruqaa', 'Ruqaa', Calibri, cursive;">
                (إن صفحات السنين تضيق عن حصر محاسنه صلى الله عليه وسلم)
              </div>
              <div style="margin-top: 3px; font-size: 11.5px; color: #15803d; font-weight: bold;">
                [ تُمنح الدرجة الكاملة (درجتان) عند محاكاة قواعد خط الرقعة ومحاذاة الحروف واستقامتها على السطر ]
              </div>
            </div>
          </div>

          <!-- Official Answer Key Footer -->
          <div style="margin-top: 10px; padding-top: 4px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 12.5px; font-weight: bold; color: #16a34a;">
            تم بحمد الله • نموذج الإجابة
          </div>
        </div>
      </body>
      </html>
    `);
    doc.close();

    iframe.contentWindow?.focus();
    setTimeout(() => {
      iframe.contentWindow?.print();
      document.body.removeChild(iframe);
    }, 500);
  };

  return (
    <div
      style={{
        background: "#e2e8f0",
        minHeight: "100vh",
        padding: "24px 12px 100px 12px",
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

      {/* Floating Action Button 1: Download Answer Key PDF (Green, bottom: 288px) */}
      <button
        onClick={handleDownloadAnswerKeyPdf}
        title="تحميل نموذج الإجابة (PDF)"
        className="no-print"
        style={{
          position: "fixed",
          bottom: "288px",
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
          e.currentTarget.style.background = "#f0fdf4";
          e.currentTarget.style.borderColor = "#86efac";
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
            background: "#16a34a",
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

      {/* Floating Action Button 2: Download Blank Questions PDF (Blue, bottom: 228px) */}
      <button
        onClick={handleDownloadPdf}
        title="تحميل نموذج الأسئلة فقط (PDF)"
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
          e.currentTarget.style.background = "#eff6ff";
          e.currentTarget.style.borderColor = "#93c5fd";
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

      {/* Floating Action Button 3: Toggle Answers (Yellow Bulb, bottom: 168px) */}
      <button
        onClick={() => setShowAllAnswers(!showAllAnswers)}
        title={showAllAnswers ? "إخفاء الإجابات" : "إظهار كافة الإجابات المعتمدة"}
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
          background: showAllAnswers ? "#fef3c7" : "#ffffff",
          border: showAllAnswers ? "2px solid #f59e0b" : "1.5px solid #cbd5e1",
          borderRadius: "50%",
          boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
          cursor: "pointer",
          transition: "all 0.2s ease-in-out",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        <span style={{ fontSize: "22px", filter: showAllAnswers ? "drop-shadow(0 0 4px #f59e0b)" : "none" }}>💡</span>
      </button>

      {/* Main Container */}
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
        {/* Official Editable Header */}
        <ExamHeader
          pageId="loghati-g7-m1"
          subject="لغتي الخالدة"
          grade="الأول المتوسط"
          time="ساعة ونصف"
          defaultTitle="اختبار مادة لغتي الخالدة: الفترة الأولى العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الأولى"
        />

        {/* Subtitle */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <p
            style={{
              fontSize: "16px",
              fontWeight: "bold",
              color: "#000000",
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
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الأول : فهم المقروء :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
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
              fontSize: "15px",
              lineHeight: "1.8",
              textAlign: "justify",
              marginBottom: "16px",
              color: "#1e293b",
            }}
          >
            {readingText.split("\n\n").map((para, pIdx) => (
              <p key={pIdx} style={{ margin: pIdx !== 0 ? "10px 0 0 0" : 0 }}>
                {para}
              </p>
            ))}
          </div>

          {/* 5 MCQ Questions on Reading Passage */}
          <div
            style={{
              border: "1.5px solid #000",
              borderRadius: "4px",
              overflow: "hidden",
            }}
          >
            {readingQuestions.map((q, qIndex) => {
              const isRevealed = !!revealedItems[`reading_${q.id}`] || showAllAnswers;

              return (
                <div
                  key={q.id}
                  style={{
                    borderBottom:
                      qIndex !== readingQuestions.length - 1 ? "1.5px solid #000" : "none",
                  }}
                >
                  <div
                    onClick={() => toggleItem(`reading_${q.id}`)}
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
                    {/* Header */}
                    <div
                      style={{
                        background: "#f1f5f9",
                        padding: "10px 16px",
                        fontWeight: "bold",
                        fontSize: "15.5px",
                        borderBottom: "1px solid #cbd5e1",
                      }}
                    >
                      <span>{q.questionText}</span>
                    </div>

                    {/* Options Grid */}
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
                              padding: "10px 14px",
                              textAlign: "center",
                              borderRight: optIdx !== 0 ? "1px solid #e2e8f0" : "none",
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
                              }}
                            >
                              {["أ", "ب", "ج", "د"][optIdx]}
                            </span>
                            <span style={{ fontSize: "15px" }}>{opt}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثاني : الصنف اللغوي (٣ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الثاني : الصنف اللغوي :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٣</div>
            </div>
          </div>

          {/* Part 1: True / False */}
          <div style={{ marginBottom: "12px" }}>
            <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
              أولاً : ضع علامة ( ✓ ) إذا كانت الإجابة صحيحة ، وعلامة ( × ) إذا كانت الإجابة خاطئة:
            </div>
            {nounTFQuestions.map((q) => {
              const isRevealed = !!revealedItems[q.id] || showAllAnswers;
              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(q.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 16px",
                    background: isRevealed ? "#f0fdf4" : "#ffffff",
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "15.5px",
                    fontWeight: "bold",
                    transition: "all 0.15s",
                  }}
                >
                  <span>- {q.statement}</span>
                  <span
                    style={{
                      fontSize: "18px",
                      color: isRevealed ? "#15803d" : "#64748b",
                      background: isRevealed ? "#dcfce7" : "transparent",
                      padding: "2px 14px",
                      borderRadius: "4px",
                      border: isRevealed ? "1.5px solid #16a34a" : "none",
                    }}
                  >
                    ( {isRevealed ? q.correctSymbol : "   "} )
                  </span>
                </div>
              );
            })}
          </div>

          {/* Part 2: MCQ */}
          <div>
            <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
              ثانيًا : اختر الإجابة الصحيحة بين الخيارات المعطاة:
            </div>
            <div style={{ border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden" }}>
              {nounMCQQuestions.map((q, qIndex) => {
                const isRevealed = !!revealedItems[`noun_${q.id}`] || showAllAnswers;
                return (
                  <div
                    key={q.id}
                    style={{
                      borderBottom:
                        qIndex !== nounMCQQuestions.length - 1 ? "1.5px solid #000" : "none",
                    }}
                  >
                    <div
                      onClick={() => toggleItem(`noun_${q.id}`)}
                      style={{ cursor: "pointer" }}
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
                        <span>{toArabicDigits(qIndex + 1)}- {q.questionText}</span>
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
                                padding: "10px 14px",
                                textAlign: "center",
                                borderRight: optIdx !== 0 ? "1px solid #e2e8f0" : "none",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "8px",
                                fontWeight: isHighlighted ? "bold" : "normal",
                                color: isHighlighted ? "#15803d" : "#000000",
                                background: isHighlighted ? "#f0fdf4" : "transparent",
                              }}
                            >
                              <span
                                style={{
                                  width: "22px",
                                  height: "22px",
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
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثالث : الوظيفة النحوية (٤ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الثالث : الوظيفة النحوية :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٤</div>
            </div>
          </div>

          <div style={{ border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", marginBottom: "12px" }}>
            {grammarMCQQuestions.map((q, qIndex) => {
              const isRevealed = !!revealedItems[`grammar_${q.id}`] || showAllAnswers;
              return (
                <div
                  key={q.id}
                  style={{
                    borderBottom:
                      qIndex !== grammarMCQQuestions.length - 1 ? "1.5px solid #000" : "none",
                  }}
                >
                  <div
                    onClick={() => toggleItem(`grammar_${q.id}`)}
                    style={{ cursor: "pointer" }}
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
                              padding: "10px 14px",
                              textAlign: "center",
                              borderRight: optIdx !== 0 ? "1px solid #e2e8f0" : "none",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "8px",
                              fontWeight: isHighlighted ? "bold" : "normal",
                              color: isHighlighted ? "#15803d" : "#000000",
                              background: isHighlighted ? "#f0fdf4" : "transparent",
                            }}
                          >
                            <span
                              style={{
                                width: "22px",
                                height: "22px",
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
                </div>
              );
            })}
          </div>

          {/* Grammar Written Question */}
          {(() => {
            const isRevealed = !!revealedItems["grammar_written"] || showAllAnswers;
            return (
              <div
                onClick={() => toggleItem("grammar_written")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "4px",
                  padding: "14px 18px",
                  background: isRevealed ? "#f0fdf4" : "#ffffff",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
                  ثانيًا: أجب عن المطلوب في السؤال التالي:
                </div>
                <div style={{ fontWeight: "bold", fontSize: "15px", marginBottom: "10px" }}>
                  أ- (المعلمون مخلصون في واجباتهم) حدد المبتدأ والخبر في الجملة السابقة:
                </div>
                <div style={{ display: "flex", gap: "60px", fontSize: "15.5px", fontWeight: "bold" }}>
                  <div>
                    المبتدأ :{" "}
                    {isRevealed ? (
                      <span style={{ color: "#15803d", background: "#dcfce7", padding: "2px 10px", borderRadius: "4px" }}>
                        المعلمون
                      </span>
                    ) : (
                      "...................................."
                    )}
                  </div>
                  <div>
                    الخبر :{" "}
                    {isRevealed ? (
                      <span style={{ color: "#15803d", background: "#dcfce7", padding: "2px 10px", borderRadius: "4px" }}>
                        مخلصون
                      </span>
                    ) : (
                      "...................................."
                    )}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الرابع : الأسلوب اللغوي (٣ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الرابع : الأسلوب اللغوي :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٣</div>
            </div>
          </div>

          <div style={{ border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", marginBottom: "12px" }}>
            {styleMCQQuestions.map((q, qIndex) => {
              const isRevealed = !!revealedItems[`style_${q.id}`] || showAllAnswers;
              return (
                <div
                  key={q.id}
                  style={{
                    borderBottom:
                      qIndex !== styleMCQQuestions.length - 1 ? "1.5px solid #000" : "none",
                  }}
                >
                  <div
                    onClick={() => toggleItem(`style_${q.id}`)}
                    style={{ cursor: "pointer" }}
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
                              padding: "10px 14px",
                              textAlign: "center",
                              borderRight: optIdx !== 0 ? "1px solid #e2e8f0" : "none",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "8px",
                              fontWeight: isHighlighted ? "bold" : "normal",
                              color: isHighlighted ? "#15803d" : "#000000",
                              background: isHighlighted ? "#f0fdf4" : "transparent",
                            }}
                          >
                            <span
                              style={{
                                width: "22px",
                                height: "22px",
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
                </div>
              );
            })}
          </div>

          {/* Style Written Question */}
          {(() => {
            const isRevealed = !!revealedItems["style_written"] || showAllAnswers;
            return (
              <div
                onClick={() => toggleItem("style_written")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "4px",
                  padding: "14px 18px",
                  background: isRevealed ? "#f0fdf4" : "#ffffff",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "15px", marginBottom: "8px" }}>
                  ٣- (الصاحب الذي لا يحتمل خطأ صاحبه) حوّل الجملة السابقة إلى أسلوب أمر باستخدام صيغة الفعل المضارع المقترن بـ (لام) الأمر الجازمة:
                </div>
                <div style={{ fontSize: "15.5px", fontWeight: "bold" }}>
                  الإجابة :{" "}
                  {isRevealed ? (
                    <span style={{ color: "#15803d", background: "#dcfce7", padding: "2px 12px", borderRadius: "4px" }}>
                      لِتَحْتَمِلْ خطأ صاحبك.
                    </span>
                  ) : (
                    "...................................................................................................."
                  )}
                </div>
              </div>
            );
          })()}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الخامس : الرسم الإملائي (٣ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الخامس : الرسم الإملائي :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٣</div>
            </div>
          </div>

          {/* Part 1: True / False */}
          <div style={{ marginBottom: "12px" }}>
            <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
              أولاً: ضع الإشارة المناسبة (✓) أو (×) أمام العبارة الآتية:
            </div>
            {spellingTFQuestions.map((q) => {
              const isRevealed = !!revealedItems[q.id] || showAllAnswers;
              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(q.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 16px",
                    background: isRevealed ? "#f0fdf4" : "#ffffff",
                    border: "1.5px solid #000000",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "15.5px",
                    fontWeight: "bold",
                    transition: "all 0.15s",
                  }}
                >
                  <span>• {q.statement}</span>
                  <span
                    style={{
                      fontSize: "18px",
                      color: isRevealed ? "#15803d" : "#64748b",
                      background: isRevealed ? "#dcfce7" : "transparent",
                      padding: "2px 14px",
                      borderRadius: "4px",
                      border: isRevealed ? "1.5px solid #16a34a" : "none",
                    }}
                  >
                    ( {isRevealed ? q.correctSymbol : "   "} )
                  </span>
                </div>
              );
            })}
          </div>

          {/* Part 2: MCQ */}
          <div>
            <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "6px" }}>
              ثانيًا : اختر الإجابة الصحيحة :
            </div>
            <div style={{ border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden" }}>
              {spellingMCQQuestions.map((q, qIndex) => {
                const isRevealed = !!revealedItems[`spelling_${q.id}`] || showAllAnswers;
                return (
                  <div
                    key={q.id}
                    style={{
                      borderBottom:
                        qIndex !== spellingMCQQuestions.length - 1 ? "1.5px solid #000" : "none",
                    }}
                  >
                    <div
                      onClick={() => toggleItem(`spelling_${q.id}`)}
                      style={{ cursor: "pointer" }}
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
                                padding: "10px 14px",
                                textAlign: "center",
                                borderRight: optIdx !== 0 ? "1px solid #e2e8f0" : "none",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "8px",
                                fontWeight: isHighlighted ? "bold" : "normal",
                                color: isHighlighted ? "#15803d" : "#000000",
                                background: isHighlighted ? "#f0fdf4" : "transparent",
                              }}
                            >
                              <span
                                style={{
                                  width: "22px",
                                  height: "22px",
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
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال السادس : الرسم الكتابي (درجتان)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال السادس : الرسم الكتابي : اكتب ما يلي بخط الرقعة :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٢</div>
            </div>
          </div>

          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "4px",
              padding: "16px 20px",
              textAlign: "center",
              background: "#ffffff",
            }}
          >
            <div style={{ fontSize: "16px", fontWeight: "bold", color: "#334155", marginBottom: "8px" }}>
              (إن صفحات السنين تضيق عن حصر محاسنه صلى الله عليه وسلم)
            </div>
            <div
              style={{
                fontSize: "22px",
                fontWeight: "bold",
                color: "#dc2626",
                fontFamily: "'Aref Ruqaa', 'Ruqaa', Calibri, cursive",
                margin: "12px 0",
              }}
            >
              (إن صفحات السنين تضيق عن حصر محاسنه صلى الله عليه وسلم)
            </div>
            <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "24px" }} />
            <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "24px" }} />
            <div style={{ borderBottom: "1.5px dotted #94a3b8", height: "24px" }} />
          </div>
        </div>

        {/* Footer Note */}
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
