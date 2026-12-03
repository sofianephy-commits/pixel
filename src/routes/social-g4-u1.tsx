import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/social-g4-u1")({
  head: () => ({
    meta: [
      { title: "اختبار الوحدة الأولى: المواطنة - دراسات اجتماعية - رابع ابتدائي" },
      { name: "description", content: "اختبار شامل للوحدة الأولى: المواطنة لمادة الدراسات الاجتماعية للصف الرابع الابتدائي - الفصل الدراسي الأول" },
    ],
  }),
  component: SocialG4U1Page,
});

/* =========================================
   1. DATA & HELPERS
   ========================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// السؤال الأول: اختيار من متعدد (١٠ فقرات شاملة لدروس الوحدة الأولى)
const mcqQuestions = [
  {
    id: 1,
    questionText: "١/ يقع وطني المملكة العربية السعودية في :",
    options: ["أقصى شرق آسيا", "قلب العالم", "غرب قارة أوروبا", "جنوب قارة إفريقيا"],
    correctAnswer: "قلب العالم",
    explanation: "يقع وطني المملكة العربية السعودية في قلب العالم، ويربط بين قارات العالم الكبرى الثلاث: آسيا، وإفريقيا، وأوروبا.",
  },
  {
    id: 2,
    questionText: "٢/ فرع الدراسات الاجتماعية الذي يجيب عن السؤال : (أين هو؟ وما مكاني؟) هو :",
    options: ["التاريخ", "الاقتصاد", "الجغرافيا", "الحكومة"],
    correctAnswer: "الجغرافيا",
    explanation: "الجغرافيا تهتم بدراسة المكان والموقع والبيئة الطبيعية والحركة، وتجيب عن سؤال (أين هو؟).",
  },
  {
    id: 3,
    questionText: "٣/ بقعة الأرض التي ننتمي إليها، ونفخر بها، وعاش عليها آباؤنا وأجدادنا تسمى :",
    options: ["الإقليم", "الوطن", "البيئة", "القارة"],
    correctAnswer: "الوطن",
    explanation: "الوطن هو بقعة الأرض التي ننتمي إليها ونفخر بها، والتي عاش عليها آباؤنا وأجدادنا، وستبقى لأبنائنا وأحفادنا بإذن الله.",
  },
  {
    id: 4,
    questionText: "٤/ عاصمة وطني المملكة العربية السعودية ومقر الحكم فيها هي مدينة :",
    options: ["مكة المكرمة", "المدينة المنورة", "جدة", "الرياض"],
    correctAnswer: "الرياض",
    explanation: "عاصمة المملكة العربية السعودية هي مدينة الرياض، وهي مقر الحكم والوزارات والسفارات الرسمية.",
  },
  {
    id: 5,
    questionText: "٥/ دستور المملكة العربية السعودية الذي تقوم عليه الدولة ونظامها هو :",
    options: ["كتاب الله تعالى وسنة رسوله ﷺ", "الأنظمة والقوانين الوضعية", "العادات والتقاليد القبلية", "المعاهدات الدولية"],
    correctAnswer: "كتاب الله تعالى وسنة رسوله ﷺ",
    explanation: "المملكة العربية السعودية دولة عربية إسلامية ذات سيادة تامة، دستورها كتاب الله تعالى وسنة رسوله محمد ﷺ.",
  },
  {
    id: 6,
    questionText: "٦/ نظام الحكم في وطني المملكة العربية السعودية هو نظام :",
    options: ["جمهوري", "اتحادي", "مَلَكِي", "رئاسي"],
    correctAnswer: "مَلَكِي",
    explanation: "نظام الحكم في المملكة العربية السعودية نظام مَلَكي، ويكون الحكم في أبناء الملك المؤسس عبدالعزيز بن عبدالرحمن وأبناء الأبناء.",
  },
  {
    id: 7,
    questionText: "٧/ لا يُنَكَّس العلم السعودي أبداً في أي مناسبة لاحتوائه على :",
    options: ["السيف المسلول", "اللون الأخضر", "كلمة التوحيد", "النخلة الباسقة"],
    correctAnswer: "كلمة التوحيد",
    explanation: "يتميز العلم السعودي بأنه لا يُنكّس أبداً لاحتوائه على كلمة التوحيد الخالدة: (لا إله إلا الله محمد رسول الله).",
  },
  {
    id: 8,
    questionText: "٨/ ترمز النخلة في الشعار الرسمي للمملكة العربية السعودية إلى :",
    options: ["القوة والمنعة", "النماء والخير والبركة", "الشجاعة والعدل", "الدفاع عن الوطن"],
    correctAnswer: "النماء والخير والبركة",
    explanation: "شعار المملكة سيفان متقاطعان وسطهما نخلة؛ فالسيفان يرمزان للحق والعدل والقوة، بينما النخلة ترمز إلى النماء والخير والبركة.",
  },
  {
    id: 9,
    questionText: "٩/ تأسست الدولة السعودية الأولى عام ١١٣٩هـ (١٧٢٧م) على يد الإمام :",
    options: ["تركي بن عبدالله", "محمد بن سعود", "سعود بن عبدالعزيز", "فيصل بن تركي"],
    correctAnswer: "محمد بن سعود",
    explanation: "تأسست الدولة السعودية الأولى في عهد الإمام محمد بن سعود عام ١١٣٩هـ، وهو الحدث التاريخي الذي نحتفي به في يوم التأسيس (٢٢ فبراير).",
  },
  {
    id: 10,
    questionText: "١٠/ نحتفي باليوم الوطني لبلادي في ٢٣ سبتمبر من كل عام تخليداً لذكرى :",
    options: ["إقرار شكل العلم الوطني", "تأسيس الدولة السعودية الأولى", "توحيد المملكة العربية السعودية", "مبايعة خادم الحرمين الشريفين"],
    correctAnswer: "توحيد المملكة العربية السعودية",
    explanation: "اليوم الوطني (٢٣ سبتمبر) يوافق ذكرى توحيد المملكة العربية السعودية على يد الملك عبدالعزيز بن عبدالرحمن آل سعود عام ١٣٥١هـ.",
  },
];

// السؤال الثاني: صح أو خطأ (١٠ فقرات)
const trueFalseQuestions = [
  {
    id: 1,
    statement: "تفيدني الدراسات الاجتماعية في معرفة تاريخ وطني وتراثه ومكانته العالمية.",
    isCorrect: true,
    symbol: "✓",
    explanation: "صحيح (✓) - الدراسات الاجتماعية تُعرّفنا بتاريخ الوطن وتراثه الحضاري وجغرافيته ومكانته العالمية.",
  },
  {
    id: 2,
    statement: "من عناصر فرع التاريخ في الدراسات الاجتماعية: الموقع والبيئة والتضاريس.",
    isCorrect: false,
    symbol: "×",
    explanation: "خطأ (×) - عناصر التاريخ هي (الشخصيات، الأحداث، الزمن)، أما الموقع والبيئة فهما من عناصر الجغرافيا.",
  },
  {
    id: 3,
    statement: "يضم وطني المملكة العربية السعودية أقدس البقاع: المسجد الحرام والمسجد النبوي.",
    isCorrect: true,
    symbol: "✓",
    explanation: "صحيح (✓) - وطني مهبط الوحي وأرض الرسالة، ففيه مكة المكرمة وقبلة المسلمين، والمدينة المنورة ومثوى النبي ﷺ.",
  },
  {
    id: 4,
    statement: "تُعد العرضة السعودية والملابس التراثية وقصر المصمك من عناصر الثقافة الوطنية.",
    isCorrect: true,
    symbol: "✓",
    explanation: "صحيح (✓) - الثقافة الوطنية تشمل الفنون الشعبية (كالعرضة)، والآثار التاريخية (كالمصمك)، والملابس التراثية.",
  },
  {
    id: 5,
    statement: "رئيس مجلس الوزراء في المملكة العربية السعودية هو صاحب السمو الملكي الأمير محمد بن سلمان.",
    isCorrect: true,
    symbol: "✓",
    explanation: "صحيح (✓) - خادم الحرمين الشريفين هو ملك البلاد ورئيس الدولة، وسمو ولي العهد الأمير محمد بن سلمان هو رئيس مجلس الوزراء.",
  },
  {
    id: 6,
    statement: "النظام الأساسي للحكم هو الوثيقة الرسمية التي تحدد المبادئ العامة للدولة وتنظم شؤونها.",
    isCorrect: true,
    symbol: "✓",
    explanation: "صحيح (✓) - النظام الأساسي للحكم هو الوثيقة الرسمية التي تحدد المبادئ العامة وتنظم شؤون الدولة وتبين الحقوق والواجبات.",
  },
  {
    id: 7,
    statement: "يُنَكَّس العَلَم السعودي عند وفاة رئيس دولة صديقة كبقية أعلام دول العالم الأخرى.",
    isCorrect: false,
    symbol: "×",
    explanation: "خطأ (×) - العلم السعودي لا يُنكّس أبداً تحت أي ظرف لاحتوائه على الشهادتين وكلمة التوحيد.",
  },
  {
    id: 8,
    statement: "السيفان المتقاطعان في شعار المملكة يرمزان إلى الحق والعدل والقوة والمنعة.",
    isCorrect: true,
    symbol: "✓",
    explanation: "صحيح (✓) - السيفان يرمزان إلى الحق والعدل والقوة والمنعة والدفاع عن الوطن.",
  },
  {
    id: 9,
    statement: "نحتفي بيوم التأسيس لوطني المملكة العربية السعودية في يوم ٢٢ فبراير من كل عام.",
    isCorrect: true,
    symbol: "✓",
    explanation: "صحيح (✓) - يوم التأسيس يوافق ٢٢ فبراير من كل عام اعتزازاً بالجذور الراسخة للدولة السعودية منذ عهد الإمام محمد بن سعود.",
  },
  {
    id: 10,
    statement: "كانت شبه الجزيرة العربية قبل تأسيس الدولة السعودية تعيش في أمن تام واستقرار ورخاء.",
    isCorrect: false,
    symbol: "×",
    explanation: "خطأ (×) - كانت الجزيرة العربية قبل التأسيس تعاني من النزاعات، والفرقة، وكثرة اللصوص وقطاع الطرق، وضعف الأمن.",
  },
];

// السؤال الثالث: ضع الكلمات المناسبة في الفراغات (٥ فقرات)
const wordBank = ["الهُوِيّة الوطنية", "الاقتصاد", "البيعة", "السمع والطاعة", "يوم العَلَم"];

const fillInQuestions = [
  {
    id: 1,
    sentenceStart: "تُعرَّف ",
    sentenceEnd: " بأنها الخصائص والسِّمات التي يتشارك فيها المجتمع السعودي، ويظهر فيها حب الوطن والولاء لقيادته.",
    correctWord: "الهُوِيّة الوطنية",
    explanation: "الهوية الوطنية هي الخصائص والسمات والقيم المشتركة لأبناء المجتمع السعودي واعتزازهم برموزهم ومنجزاتهم.",
  },
  {
    id: 2,
    sentenceStart: "الفرع الذي يهتم بدراسة الإنتاج والتبادل التجاري وكيفية إنفاق المال لتلبية الاحتياجات يسمى فرع ",
    sentenceEnd: " .",
    correctWord: "الاقتصاد",
    explanation: "الاقتصاد هو فرع الدراسات الاجتماعية الذي يجيب عن: كيف أعمل؟ وكيف أنفق المال على احتياجاتي؟",
  },
  {
    id: 3,
    sentenceStart: "تُعرَّف ",
    sentenceEnd: " بأنها المبايعة على السمع والطاعة في العَلَن للملك ولولي العهد على كتاب الله تعالى وسنة رسوله ﷺ.",
    correctWord: "البيعة",
    explanation: "البيعة الشرعية تكون في العلن للملك ولولي العهد على كتاب الله تعالى وسنة رسوله ﷺ على السمع والطاعة.",
  },
  {
    id: 4,
    sentenceStart: "يقوم عهد المواطنين الصادق لولاة أمرهم في المملكة العربية السعودية على مبدأ ",
    sentenceEnd: " في العُسر واليُسر.",
    correctWord: "السمع والطاعة",
    explanation: "السمع والطاعة لولاة الأمر في المنشط والمكره هو الأساس الشرعي والوطني لعلاقة المواطن بقيادته.",
  },
  {
    id: 5,
    sentenceStart: "نحتفي في وطني بتاريخ ١١ مارس من كل عام بمناسبة وطنية غالية تسمى ",
    sentenceEnd: " تخليداً لإقرار شكل رايتنا الخفاقة.",
    correctWord: "يوم العَلَم",
    explanation: "يوم العلم يوافق ١١ مارس من كل عام، وهو اليوم الذي أقر فيه الملك عبدالعزيز شكل العلم السعودي عام ١٣٥٥هـ.",
  },
];

// السؤال الرابع: اختر من المجموعة (أ) ما يناسبها من المجموعة (ب) (٥ فقرات)
const matchingQuestions = [
  {
    id: 1,
    textA: "الإمام محمد بن سعود",
    matchedId: 1,
    textB: "مؤسس الدولة السعودية الأولى عام ١١٣٩هـ (يوم التأسيس).",
  },
  {
    id: 2,
    textA: "الملك عبدالعزيز بن عبدالرحمن آل سعود",
    matchedId: 2,
    textB: "موحّد المملكة العربية السعودية عام ١٣٥١هـ (اليوم الوطني).",
  },
  {
    id: 3,
    textA: "قصر المصمك",
    matchedId: 3,
    textB: "معلم تاريخي وطني بارز وشاهد على استرداد الرياض.",
  },
  {
    id: 4,
    textA: "النشيد الوطني السعودي",
    matchedId: 4,
    textB: "النشيد الرسمي للمملكة الذي يبدأ بـ (سارعي للمجد والعلياء).",
  },
  {
    id: 5,
    textA: "السيف المسلول في العَلَم السعودي",
    matchedId: 5,
    textB: "رمز الحق والعدل والقوة والمنعة وحماية أمن الوطن.",
  },
];

// Group B shuffled display order for matching
const groupBDisplay = [
  { id: 5, text: "رمز الحق والعدل والقوة والمنعة وحماية أمن الوطن." },
  { id: 1, text: "مؤسس الدولة السعودية الأولى عام ١١٣٩هـ (يوم التأسيس)." },
  { id: 3, text: "معلم تاريخي وطني بارز وشاهد على استرداد الرياض." },
  { id: 4, text: "النشيد الرسمي للمملكة الذي يبدأ بـ (سارعي للمجد والعلياء)." },
  { id: 2, text: "موحّد المملكة العربية السعودية عام ١٣٥١هـ (اليوم الوطني)." },
];

/* =========================================
   2. MAIN COMPONENT
   ========================================= */

function SocialG4U1Page() {
  const [showExplanations, setShowExplanations] = useState<boolean>(false);
  const [mcqState, setMcqState] = useState<{ [key: number]: boolean }>({});
  const [tfState, setTfState] = useState<{ [key: number]: boolean }>({});
  const [fillState, setFillState] = useState<{ [key: number]: boolean }>({});
  const [matchState, setMatchState] = useState<{ [key: number]: boolean }>({});

  const toggleMCQ = (id: number) => {
    setMcqState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleTF = (id: number) => {
    setTfState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleFill = (id: number) => {
    setFillState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleMatch = (id: number) => {
    setMatchState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Helper for editable header fields
  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const domEl = document.getElementById(`editable-header-v2-social-g4-u1-${id}`);
      if (domEl && domEl.innerHTML && domEl.innerHTML.trim()) {
        return domEl.innerHTML;
      }
      return localStorage.getItem(`editable-header-v2-social-g4-u1-${id}`) || fallback;
    }
    return fallback;
  };

  /* =========================================
     3. PRINT & PDF HANDLERS
     ========================================= */

  // Question Sheet PDF Export Handler (Blank for student testing)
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

    const r1 = getHeaderVal("r1", "المملكة العربية السعودية");
    const r2 = getHeaderVal("r2", "وزارة التعليم");
    const r3 = getHeaderVal("r3", "إدارة تعليم .........");
    const r4 = getHeaderVal("r4", "مدرسة ....................");
    const m1 = getHeaderVal("m1", 'اختبار الوحدة الأولى : <span style="color: red;">المواطنة</span> دراسات اجتماعية - رابع ابتدائي');
    const l1 = getHeaderVal("l1", "المادة: الدراسات الاجتماعية");
    const l2 = getHeaderVal("l2", "الصف: الرابع الابتدائي");
    const l3 = getHeaderVal("l3", "الزمن: ساعة ونصف");

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="utf-8" />
        <title>اختبار-الوحدة-الأولى-المواطنة-دراسات-اجتماعية-رابع-ابتدائي</title>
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
            color: #000000;
            background: #ffffff;
            direction: rtl;
            text-align: right;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .page-container {
            width: 100%;
            padding: 10mm;
            box-sizing: border-box;
          }
          .page-break {
            page-break-before: always;
            break-before: page;
          }
          .header-table {
            width: 100%;
            border-collapse: collapse;
            border: 1.5px solid #000;
            margin-bottom: 4px;
            font-weight: bold;
            text-align: center;
            font-size: 13px;
          }
          .header-table td {
            border: 1px solid #000;
            padding: 3px 6px;
            vertical-align: middle;
          }
          .student-bar {
            width: 100%;
            border-collapse: collapse;
            border: 1.5px solid #000;
            margin-bottom: 4px;
            font-size: 12.5px;
            font-weight: bold;
          }
          .student-bar td {
            padding: 3px 6px;
            border: 1px solid #000;
          }
          .section-title {
            background: #e2e8f0;
            border: 1.5px solid #000;
            padding: 2.5px 6px;
            font-weight: bold;
            font-size: 13.5px;
            margin-bottom: 3px;
          }
          .mcq-box {
            border: 1.5px solid #000;
            margin-bottom: 2.5px;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          .mcq-header {
            background: #f8fafc;
            padding: 2px 6px;
            font-weight: bold;
            border-bottom: 1px solid #000;
            font-size: 13px;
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
            font-size: 12.5px;
            direction: rtl;
          }
          .mcq-circle {
            width: 16px;
            height: 16px;
            min-width: 16px;
            min-height: 16px;
            border-radius: 50%;
            border: 1.5px solid #000000;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-family: Calibri, sans-serif;
            font-size: 11px;
            font-weight: bold;
            color: #000000;
            line-height: 1;
            flex-shrink: 0;
            background: #ffffff;
            box-sizing: border-box;
          }
          .tf-table {
            width: 100%;
            border-collapse: collapse;
            border: 1.5px solid #000;
            margin-bottom: 4px;
          }
          .tf-table th {
            background: #f1f5f9;
            border: 1px solid #000;
            padding: 2px 4px;
            font-size: 12.5px;
            font-weight: bold;
            text-align: center;
          }
          .tf-table td {
            border: 1px solid #000;
            padding: 2.5px 5px;
            font-weight: bold;
            font-size: 12.5px;
          }
          .word-bank-box {
            border: 1.5px dashed #000;
            background: #f8fafc;
            padding: 4px 8px;
            text-align: center;
            font-weight: bold;
            font-size: 13px;
            margin-bottom: 4px;
            border-radius: 4px;
          }
          .fill-table {
            width: 100%;
            border-collapse: collapse;
            border: 1.5px solid #000;
            margin-bottom: 4px;
          }
          .fill-table td {
            border: 1px solid #000;
            padding: 3px 6px;
            font-size: 12.5px;
            font-weight: bold;
          }
          .match-table {
            width: 100%;
            border-collapse: collapse;
            border: 1.5px solid #000;
            margin-bottom: 4px;
          }
          .match-table th {
            background: #f1f5f9;
            border: 1px solid #000;
            padding: 2px 4px;
            font-size: 12.5px;
            font-weight: bold;
            text-align: center;
          }
          .match-table td {
            border: 1px solid #000;
            padding: 2.5px 5px;
            font-size: 12px;
            font-weight: bold;
          }
        </style>
      </head>
      <body>
        <!-- ==================== PAGE 1 ==================== -->
        <div class="page-container">
          <!-- Official Exam Header -->
          <table class="header-table">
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

          <!-- Student Information Bar -->
          <table class="student-bar">
            <tbody>
              <tr>
                <td style="width: 50%;">اسم الطالب: ..........................................................................</td>
                <td style="width: 25%;">الصف: رابع / .........</td>
                <td style="width: 25%; text-align: center;">الدرجة: &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; / ٣٠</td>
              </tr>
            </tbody>
          </table>

          <!-- Subtitle -->
          <div style="text-align: center; margin-bottom: 3px;">
            <p style="font-size: 13px; font-weight: bold; color: #000000; margin: 0;">
              استعن بالله تعالى ثم أجب عن جميع الأسئلة الآتية :
            </p>
          </div>

          <!-- Question 1: MCQ (10 items) -->
          <div class="question-block">
            <div class="section-title">السؤال الأول : اختر الإجابة الصحيحة من بين الخيارات الآتية : (١٠ درجات)</div>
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
        </div>

        <!-- ==================== PAGE 2 ==================== -->
        <div class="page-container page-break">
          <!-- Question 2: True / False (10 items) -->
          <div class="question-block">
            <div class="section-title">السؤال الثاني : ضع علامة (✓) أمام العبارة الصحيحة، وعلامة (×) أمام العبارة غير الصحيحة : (١٠ درجات)</div>
            <table class="tf-table">
              <thead>
                <tr>
                  <th style="width: 8%;">م</th>
                  <th style="width: 78%; text-align: right; padding-right: 8px;">العبارة</th>
                  <th style="width: 14%;">الإجابة</th>
                </tr>
              </thead>
              <tbody>
                ${trueFalseQuestions.map(q => `
                  <tr>
                    <td style="text-align: center;">${toArabicDigits(q.id)}</td>
                    <td>${q.statement}</td>
                    <td style="text-align: center; border-right: 1.5px solid #000;">( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; )</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- Question 3: Fill in the blanks (5 items) -->
          <div class="question-block" style="margin-top: 3px;">
            <div class="section-title">السؤال الثالث : ضع الكلمات المناسبة الآتية في الفراغات المخصصة لها : (٥ درجات)</div>
            <div class="word-bank-box">
              [ ${wordBank.join(" &nbsp;•&nbsp; ")} ]
            </div>
            <table class="fill-table">
              <tbody>
                ${fillInQuestions.map(q => `
                  <tr>
                    <td style="width: 8%; text-align: center;">${toArabicDigits(q.id)}</td>
                    <td style="width: 92%;">
                      ${q.sentenceStart} <span style="font-weight: normal; color: #64748b;">( ......................................... )</span> ${q.sentenceEnd}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- Question 4: Matching Group A with Group B (5 items) -->
          <div class="question-block" style="margin-top: 3px;">
            <div class="section-title">السؤال الرابع : اختر من القائمة (أ) ما يناسبها من القائمة (ب) بوضع الرقم المناسب : (٥ درجات)</div>
            <table class="match-table">
              <thead>
                <tr>
                  <th style="width: 45%;">القائمة (أ)</th>
                  <th style="width: 10%;">الرقم</th>
                  <th style="width: 45%;">القائمة (ب)</th>
                </tr>
              </thead>
              <tbody>
                ${matchingQuestions.map((q, idx) => {
                  const bItem = groupBDisplay[idx];
                  return `
                    <tr>
                      <td style="padding-right: 6px;">
                        <strong>(${toArabicDigits(q.id)})</strong> &nbsp; ${q.textA}
                      </td>
                      <td style="text-align: center; font-weight: bold; border-right: 1.5px solid #000; border-left: 1.5px solid #000;">
                        ( &nbsp;&nbsp;&nbsp;&nbsp; )
                      </td>
                      <td style="padding-right: 6px;">
                        ${bItem.text}
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <!-- Footer -->
          <div style="margin-top: 6px; padding-top: 4px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 12.5px; font-weight: bold; color: #475569;">
            انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح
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

  // Professional Answer Key PDF Export Handler (Answers only without explanations)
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

    const r1 = getHeaderVal("r1", "المملكة العربية السعودية");
    const r2 = getHeaderVal("r2", "وزارة التعليم");
    const r3 = getHeaderVal("r3", "إدارة تعليم .........");
    const r4 = getHeaderVal("r4", "مدرسة ....................");
    const m1 = getHeaderVal("m1", 'اختبار الوحدة الأولى : <span style="color: red;">المواطنة</span> دراسات اجتماعية - رابع ابتدائي');
    const l1 = getHeaderVal("l1", "المادة: الدراسات الاجتماعية");
    const l2 = getHeaderVal("l2", "الصف: الرابع الابتدائي");
    const l3 = getHeaderVal("l3", "الزمن: ساعة ونصف");

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="utf-8" />
        <title>نموذج-إجابة-اختبار-الوحدة-الأولى-المواطنة-دراسات-اجتماعية-رابع-ابتدائي</title>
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
            color: #000000;
            background: #ffffff;
            direction: rtl;
            text-align: right;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .page-container {
            width: 100%;
            padding: 10mm;
            box-sizing: border-box;
          }
          .page-break {
            page-break-before: always;
            break-before: page;
          }
          .header-table {
            width: 100%;
            border-collapse: collapse;
            border: 1.5px solid #000;
            margin-bottom: 4px;
            font-weight: bold;
            text-align: center;
            font-size: 13px;
          }
          .header-table td {
            border: 1px solid #000;
            padding: 3px 6px;
            vertical-align: middle;
          }
          .section-title {
            background: #e2e8f0;
            border: 1.5px solid #000;
            padding: 2.5px 6px;
            font-weight: bold;
            font-size: 13.5px;
            margin-bottom: 3px;
          }
          .mcq-box {
            border: 1.5px solid #000;
            margin-bottom: 2.5px;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          .mcq-header {
            background: #f8fafc;
            padding: 2px 6px;
            font-weight: bold;
            border-bottom: 1px solid #000;
            font-size: 13px;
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
            font-size: 12.5px;
            direction: rtl;
          }
          .mcq-circle {
            width: 16px;
            height: 16px;
            min-width: 16px;
            min-height: 16px;
            border-radius: 50%;
            border: 1.5px solid #000000;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-family: Calibri, sans-serif;
            font-size: 11px;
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
          .opt-correct {
            background: #dcfce7 !important;
            font-weight: bold !important;
            color: #15803d !important;
          }
          .tf-table {
            width: 100%;
            border-collapse: collapse;
            border: 1.5px solid #000;
            margin-bottom: 4px;
          }
          .tf-table th {
            background: #f1f5f9;
            border: 1px solid #000;
            padding: 2px 4px;
            font-size: 12.5px;
            font-weight: bold;
            text-align: center;
          }
          .tf-table td {
            border: 1px solid #000;
            padding: 2.5px 5px;
            font-weight: bold;
            font-size: 12.5px;
          }
          .fill-table {
            width: 100%;
            border-collapse: collapse;
            border: 1.5px solid #000;
            margin-bottom: 4px;
          }
          .fill-table td {
            border: 1px solid #000;
            padding: 3px 6px;
            font-size: 12.5px;
            font-weight: bold;
          }
          .match-table {
            width: 100%;
            border-collapse: collapse;
            border: 1.5px solid #000;
            margin-bottom: 4px;
          }
          .match-table th {
            background: #f1f5f9;
            border: 1px solid #000;
            padding: 2px 4px;
            font-size: 12.5px;
            font-weight: bold;
            text-align: center;
          }
          .match-table td {
            border: 1px solid #000;
            padding: 2.5px 5px;
            font-size: 12px;
            font-weight: bold;
          }
        </style>
      </head>
      <body>
        <!-- ==================== PAGE 1 ==================== -->
        <div class="page-container">
          <!-- Official Exam Header -->
          <table class="header-table">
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
                  <div style="color: #16a34a; font-weight: bold; font-size: 13px; margin-top: 2px;">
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
            <p style="font-size: 13px; font-weight: bold; color: #16a34a; margin: 0;">
              الإجابات المعتمدة لأسئلة الوحدة الأولى (المواطنة)
            </p>
          </div>

          <!-- Question 1: MCQ (10 items) - Answers Marked -->
          <div class="question-block">
            <div class="section-title">السؤال الأول : اختر الإجابة الصحيحة من بين الخيارات الآتية : (١٠ درجات)</div>
            ${mcqQuestions.map(q => `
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
        </div>

        <!-- ==================== PAGE 2 ==================== -->
        <div class="page-container page-break">
          <!-- Question 2: True / False (10 items) - Answers Marked -->
          <div class="question-block">
            <div class="section-title">السؤال الثاني : ضع علامة (✓) أمام العبارة الصحيحة، وععلامة (×) أمام العبارة غير الصحيحة : (١٠ درجات)</div>
            <table class="tf-table">
              <thead>
                <tr>
                  <th style="width: 8%;">م</th>
                  <th style="width: 78%; text-align: right; padding-right: 8px;">العبارة</th>
                  <th style="width: 14%;">الإجابة</th>
                </tr>
              </thead>
              <tbody>
                ${trueFalseQuestions.map(q => `
                  <tr>
                    <td style="text-align: center;">${toArabicDigits(q.id)}</td>
                    <td>${q.statement}</td>
                    <td style="text-align: center; border-right: 1.5px solid #000; font-size: 14px; color: ${q.isCorrect ? '#15803d' : '#b91c1c'};">
                      ( &nbsp;<strong>${q.symbol}</strong>&nbsp; )
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- Question 3: Fill in the blanks (5 items) - Answers Marked -->
          <div class="question-block" style="margin-top: 3px;">
            <div class="section-title">السؤال الثالث : ضع الكلمات المناسبة الآتية في الفراغات المخصصة لها : (٥ درجات)</div>
            <table class="fill-table">
              <tbody>
                ${fillInQuestions.map(q => `
                  <tr>
                    <td style="width: 8%; text-align: center;">${toArabicDigits(q.id)}</td>
                    <td style="width: 92%;">
                      ${q.sentenceStart} <span style="color: #15803d; font-weight: bold; background: #dcfce7; padding: 1px 6px; border-radius: 3px; text-decoration: underline;">${q.correctWord}</span> ${q.sentenceEnd}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- Question 4: Matching Group A with Group B (5 items) - Answers Marked -->
          <div class="question-block" style="margin-top: 3px;">
            <div class="section-title">السؤال الرابع : اختر من القائمة (أ) ما يناسبها من القائمة (ب) بوضع الرقم المناسب : (٥ درجات)</div>
            <table class="match-table">
              <thead>
                <tr>
                  <th style="width: 45%;">القائمة (أ)</th>
                  <th style="width: 10%;">الرقم</th>
                  <th style="width: 45%;">القائمة (ب)</th>
                </tr>
              </thead>
              <tbody>
                ${matchingQuestions.map((q, idx) => {
                  const bItem = groupBDisplay[idx];
                  return `
                    <tr>
                      <td style="padding-right: 6px;">
                        <strong>(${toArabicDigits(q.id)})</strong> &nbsp; ${q.textA}
                      </td>
                      <td style="text-align: center; font-weight: bold; border-right: 1.5px solid #000; border-left: 1.5px solid #000; font-size: 13.5px; color: #15803d; background: #dcfce7;">
                        ( &nbsp;<strong>${toArabicDigits(bItem.id)}</strong>&nbsp; )
                      </td>
                      <td style="padding-right: 6px;">
                        ${bItem.text}
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <!-- Footer -->
          <div style="margin-top: 6px; padding-top: 4px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 12.5px; font-weight: bold; color: #16a34a;">
            تم بحمد الله • نموذج الإجابة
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

      {/* Floating Action Button 3: Toggle Explanations (Yellow Bulb, bottom: 168px) */}
      <button
        onClick={() => setShowExplanations(!showExplanations)}
        title={showExplanations ? "إخفاء الإجابات والشرح" : "إظهار كافة الإجابات والشرح"}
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
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        <span style={{ fontSize: "22px", filter: showExplanations ? "drop-shadow(0 0 4px #f59e0b)" : "none" }}>💡</span>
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
          pageId="social-g4-u1"
          subject="الدراسات الاجتماعية"
          grade="الرابع الابتدائي"
          time="ساعة ونصف"
          defaultTitle='اختبار الوحدة الأولى : <span style="color: red;">المواطنة</span> دراسات اجتماعية - رابع ابتدائي'
          coloredTitlePart="المواطنة"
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
            نستعين بالله تعالى ثم نبدأ بالإجابة على الأسئلة التالية
          </p>
        </div>

        {/* =================================================================
            السؤال الأول : اختر الإجابة الصحيحة فيما يلي (١٠ فقرات)
            ================================================================= */}
        <div style={{ marginBottom: "24px" }}>
          <h2
            style={{
              color: "#000000",
              fontSize: "17.5px",
              fontWeight: "bold",
              marginBottom: "14px",
            }}
          >
            السؤال الأول : اختر الإجابة الصحيحة من بين الخيارات الآتية :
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

                    {/* Options Row with Radio Circles */}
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
                            <span style={{ fontSize: "15.5px" }}>{opt}</span>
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
        <div
          style={{
            borderBottom: "1.5px dotted #94a3b8",
            margin: "24px 0",
          }}
        />

        {/* =================================================================
            السؤال الثاني : ضع علامة (✓) أو (×) (١٠ فقرات)
            ================================================================= */}
        <div style={{ marginBottom: "24px" }}>
          <h2
            style={{
              color: "#000000",
              fontSize: "17.5px",
              fontWeight: "bold",
              marginBottom: "14px",
            }}
          >
            السؤال الثاني : ضع علامة (✓) أمام العبارة الصحيحة، وعلامة (×) أمام العبارة غير الصحيحة :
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
                        (&nbsp;&nbsp;
                        {isRevealed || showExplanations ? (
                          <span
                            style={{
                              color: q.isCorrect ? "#16a34a" : "#dc2626",
                              fontWeight: "bold",
                              fontSize: "18px",
                            }}
                          >
                            {q.symbol}
                          </span>
                        ) : (
                          <span style={{ color: "#cbd5e1" }}>&nbsp;&nbsp;&nbsp;&nbsp;</span>
                        )}
                        &nbsp;&nbsp;)
                      </td>
                    </tr>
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

        {/* =================================================================
            السؤال الثالث : ضع الكلمات المناسبة في الفراغات (٥ فقرات)
            ================================================================= */}
        <div style={{ marginBottom: "24px" }}>
          <h2
            style={{
              color: "#000000",
              fontSize: "17.5px",
              fontWeight: "bold",
              marginBottom: "14px",
            }}
          >
            السؤال الثالث : ضع الكلمات المناسبة الآتية في الفراغات المخصصة لها :
          </h2>

          {/* Word Bank Box */}
          <div
            style={{
              border: "1.5px dashed #000",
              background: "#f8fafc",
              padding: "10px 16px",
              textAlign: "center",
              fontWeight: "bold",
              fontSize: "16px",
              marginBottom: "12px",
              borderRadius: "4px",
              color: "#0f172a",
            }}
          >
            [{" "}
            {wordBank.map((word, i) => (
              <React.Fragment key={word}>
                {i > 0 && <span style={{ margin: "0 12px", color: "#64748b" }}>•</span>}
                <span>{word}</span>
              </React.Fragment>
            ))}{" "}
            ]
          </div>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              border: "1.5px solid #000",
            }}
          >
            <tbody>
              {fillInQuestions.map((q) => {
                const isRevealed = !!fillState[q.id];

                return (
                  <React.Fragment key={q.id}>
                    <tr
                      onClick={() => toggleFill(q.id)}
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
                      <td
                        style={{
                          width: "8%",
                          padding: "10px 12px",
                          textAlign: "center",
                          fontWeight: "bold",
                          fontSize: "15.5px",
                          borderLeft: "1px solid #cbd5e1",
                          color: "#475569",
                        }}
                      >
                        {toArabicDigits(q.id)}
                      </td>
                      <td
                        style={{
                          width: "92%",
                          padding: "10px 16px",
                          fontWeight: "bold",
                          fontSize: "15.5px",
                          lineHeight: "1.8",
                          color: "#0f172a",
                        }}
                      >
                        {q.sentenceStart}
                        <span
                          style={{
                            display: "inline-block",
                            minWidth: "150px",
                            textAlign: "center",
                            padding: "2px 8px",
                            margin: "0 6px",
                            borderBottom:
                              isRevealed || showExplanations
                                ? "2px solid #16a34a"
                                : "1.5px dashed #000",
                            color:
                              isRevealed || showExplanations ? "#15803d" : "transparent",
                            background:
                              isRevealed || showExplanations ? "#dcfce7" : "#fafafa",
                            fontWeight: "bold",
                            borderRadius: "3px",
                            transition: "all 0.2s",
                          }}
                        >
                          {isRevealed || showExplanations
                            ? q.correctWord
                            : "........................................"}
                        </span>
                        {q.sentenceEnd}
                      </td>
                    </tr>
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

        {/* =================================================================
            السؤال الرابع : اختر من القائمة (أ) ما يناسبها من القائمة (ب) (٥ فقرات)
            ================================================================= */}
        <div style={{ marginBottom: "24px" }}>
          <h2
            style={{
              color: "#000000",
              fontSize: "17.5px",
              fontWeight: "bold",
              marginBottom: "14px",
            }}
          >
            السؤال الرابع : اختر من القائمة (أ) ما يناسبها من القائمة (ب) بوضع الرقم المناسب :
          </h2>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              border: "1.5px solid #000",
            }}
          >
            <thead>
              <tr style={{ background: "#f1f5f9", borderBottom: "1.5px solid #000" }}>
                <th
                  style={{
                    width: "45%",
                    padding: "10px 14px",
                    textAlign: "right",
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    borderLeft: "1.5px solid #000",
                  }}
                >
                  القائمة (أ)
                </th>
                <th
                  style={{
                    width: "12%",
                    padding: "10px",
                    textAlign: "center",
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    borderLeft: "1.5px solid #000",
                  }}
                >
                  الرقم
                </th>
                <th
                  style={{
                    width: "43%",
                    padding: "10px 14px",
                    textAlign: "right",
                    fontWeight: "bold",
                    fontSize: "15.5px",
                  }}
                >
                  القائمة (ب)
                </th>
              </tr>
            </thead>
            <tbody>
              {matchingQuestions.map((q, idx) => {
                const bItem = groupBDisplay[idx];
                const isRevealed = !!matchState[idx];

                return (
                  <tr
                    key={idx}
                    onClick={() => toggleMatch(idx)}
                    style={{
                      cursor: "pointer",
                      transition: "background-color 0.15s",
                      borderBottom:
                        idx !== matchingQuestions.length - 1 ? "1px solid #cbd5e1" : "none",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#f8fafc";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    {/* Item A */}
                    <td
                      style={{
                        padding: "10px 14px",
                        fontWeight: "bold",
                        fontSize: "15.5px",
                        borderLeft: "1.5px solid #000",
                        color: "#0f172a",
                      }}
                    >
                      ({toArabicDigits(q.id)}) &nbsp; {q.textA}
                    </td>

                    {/* Match Number in center */}
                    <td
                      style={{
                        padding: "10px",
                        textAlign: "center",
                        borderLeft: "1.5px solid #000",
                        fontWeight: "bold",
                        fontSize: "16px",
                      }}
                    >
                      (&nbsp;&nbsp;
                      {isRevealed || showExplanations ? (
                        <span
                          style={{
                            color: "#15803d",
                            background: "#dcfce7",
                            padding: "2px 8px",
                            borderRadius: "3px",
                            fontWeight: "bold",
                            fontSize: "16px",
                          }}
                        >
                          {toArabicDigits(bItem.id)}
                        </span>
                      ) : (
                        <span style={{ color: "#cbd5e1" }}>&nbsp;&nbsp;&nbsp;&nbsp;</span>
                      )}
                      &nbsp;&nbsp;)
                    </td>

                    {/* Item B */}
                    <td
                      style={{
                        padding: "10px 14px",
                        fontWeight: "bold",
                        fontSize: "15px",
                        color: "#334155",
                      }}
                    >
                      {bItem.text}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer Note */}
        <div
          style={{
            marginTop: "24px",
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

export default SocialG4U1Page;
