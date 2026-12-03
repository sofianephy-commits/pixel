import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/math-g9-ch1")({
  head: () => ({
    meta: [
      { title: "اختبار الفصل الأول: الجبر والدوال - رياضيات أول متوسط 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار الفصل الأول: الجبر والدوال في مادة الرياضيات للصف الأول المتوسط - الفصل الدراسي الأول 1448 هـ" },
    ],
  }),
  component: MathG9Ch1Page,
});

/* =========================================
   1. DATA & HELPERS
   ========================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// السؤال الأول: اختيار من متعدد (١٠ فقرات مقتبسة من اختبار الفيديو مع تغيير المعطيات)
const mcqQuestions = [
  {
    id: 1,
    questionText: "١/ الخطوة الثالثة من الخطوات الأربع لحل المسألة هي :",
    options: ["أفهم", "خطط", "حل", "تحقق"],
    correctAnswer: "حل",
    explanation: "الخطوات الأربع لحل المسألة بالترتيب المعتمد هي: ١) أفهم (تحديد المعطيات والمطلوب)، ٢) خطط (اختيار خطة واستراتيجية الحل)، ٣) حل (تنفيذ الخطة)، ٤) تحقق (التأكد من معقولية وصحة الإجابة). لذا الخطوة الثالثة هي «حل».",
  },
  {
    id: 2,
    questionText: '٢/ تُكتب القوة <span class="pow"><sup>٣</sup>٥</span> بالصيغة القياسية على صورة ضرب العامل في نفسه كالتالي :',
    options: ["٥ × ٣", "٥ + ٥ + ٥", "٥ × ٥ × ٥", "٣ × ٣ × ٣ × ٣ × ٣"],
    correctAnswer: "٥ × ٥ × ٥",
    explanation: "الأس (٣) يمثل عدد مرات تكرار ضرب الأساس (٥) في نفسه، وتُكتب بالصيغة القياسية: ٥ × ٥ × ٥ = ١٢٥.",
  },
  {
    id: 3,
    questionText: "٣/ ناتج المقدار العددي : ٣٦ ÷ ( ٥ + ٤ ) × ٢ باتباع ترتيب العمليات يساوي :",
    options: ["٢", "٨", "١٦", "١٨"],
    correctAnswer: "٨",
    explanation: "حسب قواعد ترتيب العمليات: ١) نحسب ما بداخل الأقواس أولاً: (٥ + ٤) = ٩. ٢) نقوم بالقسمة والضرب من اليمين لليسار: ٣٦ ÷ ٩ = ٤. ٣) نضرب الناتج: ٤ × ٢ = ٨.",
  },
  {
    id: 4,
    questionText: "٤/ المعادلة الجبرية التي تعبر عن الجملة : «أقل من عدد بمقدار ٨ يساوي ٢٤» هي :",
    options: ["س + ٨ = ٢٤", "س - ٨ = ٢٤", "٨ - س = ٢٤", "٨ س = ٢٤"],
    correctAnswer: "س - ٨ = ٢٤",
    explanation: "نفرض أن العدد هو المتغير (س)، وعبارة «أقل بمقدار ٨» تعني طرح ٨ من المتغير (س - ٨)، وبما أنها «تساوي ٢٤» تصبح المعادلة: س - ٨ = ٢٤.",
  },
  {
    id: 5,
    questionText: "٥/ حل المعادلة ذهنياً : م + ١٢ = ٣٠ هو :",
    options: ["م = ١٦", "م = ١٨", "م = ٢٢", "م = ٤٢"],
    correctAnswer: "م = ١٨",
    explanation: "لحل المعادلة ذهنياً نتساءل: ما العدد الذي إذا أضفنا إليه ١٢ كان الناتج ٣٠؟ الإجابة هي ١٨ (لأن ١٨ + ١٢ = ٣٠)، أو بطرح ١٢ من الطرفين: م = ٣٠ - ١٢ = ١٨.",
  },
  {
    id: 6,
    questionText: "٦/ قيمة العبارة الجبرية : ٤ س - ٥ عندما س = ٦ تساوي :",
    options: ["١٥", "١٩", "٢٤", "٢٩"],
    correctAnswer: "١٩",
    explanation: "نعوض عن المتغير (س) بالعدد ٦: ٤(٦) - ٥ = ٢٤ - ٥ = ١٩.",
  },
  {
    id: 7,
    questionText: '٧/ إذا كانت ن = ٣ ، فإن قيمة العبارة : ٢ <span class="pow"><sup>٢</sup>ن</span> + ١ تساوي :',
    options: ["١٣", "١٩", "٣٧", "٣٦"],
    correctAnswer: "١٩",
    explanation: 'نعوض عن ن بالعدد ٣، ونبدأ بحساب القوى أولاً: <span class="pow"><sup>٢</sup>ن</span> = <span class="pow"><sup>٢</sup>٣</span> = ٩، ثم نضرب في ٢: ٢ × ٩ = ١٨، ثم نضيف ١: ١٨ + ١ = ١٩.',
  },
  {
    id: 8,
    questionText: "٨/ حل المعادلة : ٤ ك = ٤٨ هو :",
    options: ["ك = ٨", "ك = ١١", "ك = ١٢", "ك = ١٦"],
    correctAnswer: "ك = ١٢",
    explanation: "المتغير ك مضروب في ٤، لذا نتخلص من العدد ٤ بقسمة كلا طرفي المعادلة على ٤: ك = ٤٨ ÷ ٤ = ١٢.",
  },
  {
    id: 9,
    questionText: "٩/ اشترى فيصل كتاباً بمبلغ ٣٥ ريالاً، وهو يزيد بمقدار ٧ ريالات عن ثمن الدفتر (د)، المعادلة الصحيحة التي تمثل ثمن الدفتر هي :",
    options: ["د + ٧ = ٣٥", "د - ٧ = ٣٥", "٣٥ + د = ٧", "٧ د = ٣٥"],
    correctAnswer: "د + ٧ = ٣٥",
    explanation: "ثمن الدفتر هو (د)، وثمن الكتاب (٣٥ ريالاً) يزيد عنه بـ ٧ ريالات، أي أن ثمن الدفتر مضافاً إليه ٧ يساوي ٣٥: د + ٧ = ٣٥.",
  },
  {
    id: 10,
    questionText: "١٠/ تسمى مجموعة قيم المخرجات في الدالة بـ :",
    options: ["المجال", "المدى", "قاعدة الدالة", "جدول الدالة"],
    correctAnswer: "المدى",
    explanation: "مجموعة قيم المدخلات تسمى «المجال»، بينما مجموعة قيم المخرجات الناتجة بعد تطبيق قاعدة الدالة تسمى «المدى».",
  },
];

// السؤال الثاني: صح أو خطأ (٦ عبارات مقتبسة من الفيديو مع تغيير المعطيات)
const trueFalseQuestions = [
  {
    id: 1,
    statement: "تسمى مجموعة قيم المدخلات في جدول الدالة بالمجال.",
    isCorrect: true,
    symbol: "✓",
    explanation: "صحيح (✓) - المدخلات هي القيم التي يتم إدخالها في قاعدة الدالة وتسمى مجموعة المجال.",
  },
  {
    id: 2,
    statement: "العبارة : ٦ × ( ٤ + ٥ ) = ( ٦ × ٤ ) + ( ٦ × ٥ ) تعبر عن خاصية التوزيع.",
    isCorrect: true,
    symbol: "✓",
    explanation: "صحيح (✓) - تم توزيع الضرب الخارجي (٦) على حدي الجمع الداخليين (٤ و ٥)، وهي خاصية التوزيع.",
  },
  {
    id: 3,
    statement: "الخاصية الموضحة في الجملة العددية : ٨ + ٠ = ٨ هي خاصية الإبدال.",
    isCorrect: false,
    symbol: "×",
    explanation: "خطأ (×) - هذه الخاصية هي خاصية «العنصر المحايد الجمعي» (الصفر)، بينما خاصية الإبدال تكون مثل: ٨ + ٢ = ٢ + ٨.",
  },
  {
    id: 4,
    statement: "المعادلة هي جملة رياضية تحتوي على إشارة المساواة ( = ) تفصل بين عبارتين.",
    isCorrect: true,
    symbol: "✓",
    explanation: "صحيح (✓) - هذا هو التعريف الرياضي المعتمد للمعادلة، بوجود إشارة المساواة بين طرفين متكافئين.",
  },
  {
    id: 5,
    statement: 'قيمة القوة <span class="pow"><sup>٤</sup>٢</span> بالصيغة القياسية تساوي ٨.',
    isCorrect: false,
    symbol: "×",
    explanation: 'خطأ (×) - القوة <span class="pow"><sup>٤</sup>٢</span> تعني ضرب العدد ٢ في نفسه ٤ مرات: ٢ × ٢ × ٢ × ٢ = ١٦ (وليس ٨ لأن ٨ = ٢ × ٤ أو <span class="pow"><sup>٣</sup>٢</span>).',
  },
  {
    id: 6,
    statement: "التعبير الجبري للجملة «حفظ أحمد ٥ أجزاء زيادة على ما حفظه خالد (خ)» هو : خ + ٥.",
    isCorrect: true,
    symbol: "✓",
    explanation: "صحيح (✓) - ما حفظه خالد يُمثّل بالمتغير خ، وكلمة «زيادة» تعني عملية الجمع (+ ٥)، فيكون التعبير: خ + ٥.",
  },
];

// السؤال الثالث: أجب عن الأسئلة الآتية موضحاً خطوات الحل الرياضي (٥ مسائل تطبيقية شاملة مقتبسة من الفيديو)
interface AppliedProblem {
  id: number;
  title: string;
  questionText: string;
  steps: string[];
  finalAnswer: string;
  explanation: string;
  tableData?: { x: number; rule: string; y: number; pair: string }[];
}

const appliedQuestions: AppliedProblem[] = [
  {
    id: 1,
    title: "إكمال جدول الدالة وتحديد المجال والمدى :",
    questionText: "أكمل جدول الدالة الآتية، ثم حدد كلاً من مجال الدالة ومداها، إذا كانت قاعدة الدالة : ص = ٢ س + ١ للمدخلات س ∈ { ٠ ، ١ ، ٢ ، ٣ } :",
    tableData: [
      { x: 0, rule: "٢(٠) + ١ = ٠ + ١", y: 1, pair: "(٠ ، ١)" },
      { x: 1, rule: "٢(١) + ١ = ٢ + ١", y: 3, pair: "(١ ، ٣)" },
      { x: 2, rule: "٢(٢) + ١ = ٤ + ١", y: 5, pair: "(٢ ، ٥)" },
      { x: 3, rule: "٢(٣) + ١ = ٦ + ١", y: 7, pair: "(٣ ، ٧)" },
    ],
    steps: [
      "التعويض بالمدخلات في قاعدة الدالة (ص = ٢ س + ١) :",
      "• عند س = ٠ : ص = ٢(٠) + ١ = ١",
      "• عند س = ١ : ص = ٢(١) + ١ = ٣",
      "• عند س = ٢ : ص = ٢(٢) + ١ = ٥",
      "• عند س = ٣ : ص = ٢(٣) + ١ = ٧",
      "• المجال (قيم المدخلات س) = { ٠ ، ١ ، ٢ ، ٣ }",
      "• المدى (قيم المخرجات ص) = { ١ ، ٣ ، ٥ ، ٧ }",
    ],
    finalAnswer: "المجال = { ٠ ، ١ ، ٢ ، ٣ } ، المدى = { ١ ، ٣ ، ٥ ، ٧ }",
    explanation: "يتم حساب كل مخرجة بالضرب في المعامل ٢ أولاً ثم إضافة ١، وتؤخذ قيم المجال من العمود الأول وقيم المدى من عمود المخرجات ص.",
  },
  {
    id: 2,
    title: "حساب قيمة العبارة باتباع ترتيب العمليات :",
    questionText: "احسب قيمة العبارة العددية الآتية موضحاً خطوات الحل : ١٦ + ١٢ ÷ ٣ - ( ٤ × ٢ )",
    steps: [
      "الخطوة ١ (فك ما بداخل الأقواس أولاً) : ٤ × ٢ = ٨ ⟵ تصبح العبارة : ١٦ + ١٢ ÷ ٣ - ٨",
      "الخطوة ٢ (إجراء عملية القسمة) : ١٢ ÷ ٣ = ٤ ⟵ تصبح العبارة : ١٦ + ٤ - ٨",
      "الخطوة ٣ (إجراء الجمع والطرح من اليمين إلى اليسار) : ١٦ + ٤ = ٢٠ ، ثم ٢٠ - ٨ = ١٢",
    ],
    finalAnswer: "قيمة العبارة = ١٢",
    explanation: "ترتيب العمليات الحسابية القياسي: ١) الأقواس، ٢) الأسس، ٣) الضرب والقسمة، ٤) الجمع والطرح.",
  },
  {
    id: 3,
    title: "الصيغة الأسية والصيغة القياسية :",
    questionText: 'أ) اكتب بالصيغة الأسية : ٧ × ٧ × ٧ × ٧ &nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp; ب) احسب قيمة القوة بالصيغة القياسية : <span class="pow"><sup>٤</sup>٣</span>',
    steps: [
      'الخطوة ١ (كتابة الصيغة الأسية) : الأساس هو العدد ٧ وتكرر ضربه ٤ مرات ⟵ يُكتب بالصيغة الأسية : <span class="pow"><sup>٤</sup>٧</span>',
      'الخطوة ٢ (حساب الصيغة القياسية) : القوة <span class="pow"><sup>٤</sup>٣</span> تعني تكرار ضرب العدد ٣ في نفسه ٤ مرات : ٣ × ٣ × ٣ × ٣ = ٩ × ٩ = ٨١',
    ],
    finalAnswer: 'أ) <span class="pow"><sup>٤</sup>٧</span> &nbsp;&nbsp; | &nbsp;&nbsp; ب) ٨١',
    explanation: "الأساس هو العامل المشترك المتكرر ضربه، والأس هو عدد مرات التكرار.",
  },
  {
    id: 4,
    title: "استعمال خاصية التوزيع لحساب قيمة عبارة عددية :",
    questionText: "استعمل خاصية التوزيع لإعادة كتابة العبارة الآتية ثم احسب قيمتها : ٦ ( ٣ + ٧ )",
    steps: [
      "الخطوة ١ (توزيع الضرب على الجمع داخل القوس) : ٦ ( ٣ + ٧ ) = ( ٦ × ٣ ) + ( ٦ × ٧ )",
      "الخطوة ٢ (إجراء عمليات الضرب) : = ١٨ + ٤٢",
      "الخطوة ٣ (إيجاد الناتج النهائي بالجمع) : = ٦٠",
    ],
    finalAnswer: "( ٦ × ٣ ) + ( ٦ × ٧ ) = ١٨ + ٤٢ = ٦٠",
    explanation: "خاصية التوزيع تنص على أن أ ( ب + جـ ) = أ ب + أ جـ، ثم نوجد ناتج ضرب كل حد ونجمعهما.",
  },
  {
    id: 5,
    title: "حل المعادلة بالخطوات الجبرية :",
    questionText: "حل المعادلة الآتية موضحاً خطوات الحل الجبري والتحقق : ص + ٤٫٦ = ١٨٫٨",
    steps: [
      "الخطوة ١ (طرح ٤٫٦ من طرفي المعادلة للتخلص من الجمع) : ص = ١٨٫٨ - ٤٫٦",
      "الخطوة ٢ (إجراء عملية طرح الأعداد العشرية) : ٨ أعشار - ٦ أعشار = ٢ جزء من عشرة ، و ١٨ - ٤ = ١٤ ⟵ ص = ١٤٫٢",
      "التحقق من صحة الحل : بالتعويض في الطرف الأيمن : ١٤٫٢ + ٤٫٦ = ١٨٫٨ = الطرف الأيسر (الحل صحيح ✓)",
    ],
    finalAnswer: "ص = ١٤٫٢",
    explanation: "لحذف الجمع نستخدم العملية العكسية وهي الطرح من كلا الطرفين مع محاذاة الفواصل العشرية عند الطرح.",
  },
];

/* =========================================
   2. MAIN COMPONENT
   ========================================= */

function MathG9Ch1Page() {
  const [mcqState, setMcqState] = useState<Record<number, boolean>>({});
  const [tfState, setTfState] = useState<Record<number, boolean>>({});
  const [stepState, setStepState] = useState<Record<number, boolean>>({});

  const [showExplanations, setShowExplanations] = useState(false);

  // Clear legacy cached header values from previous grade 9 exam
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const oldKeys = [
          "editable-header-v2-math-g9-ch1-r1",
          "editable-header-v2-math-g9-ch1-r2",
          "editable-header-v2-math-g9-ch1-r3",
          "editable-header-v2-math-g9-ch1-r4",
          "editable-header-v2-math-g9-ch1-m1",
          "editable-header-v2-math-g9-ch1-l1",
          "editable-header-v2-math-g9-ch1-l2",
          "editable-header-v2-math-g9-ch1-l3",
        ];
        oldKeys.forEach((k) => localStorage.removeItem(k));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const toggleMCQ = (id: number) => {
    setMcqState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleTF = (id: number) => {
    setTfState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleStep = (id: number) => {
    setStepState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Professional PDF Export Handler (Questions-only, preserved layout, anti-split, 10mm margins)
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
        const domEl = document.getElementById(`editable-header-v2-math-g7-ch1-${id}`);
        if (domEl && domEl.innerHTML && domEl.innerHTML.trim()) {
          return domEl.innerHTML;
        }
        return localStorage.getItem(`editable-header-v2-math-g7-ch1-${id}`) || fallback;
      }
      return fallback;
    };
    const r1 = getHeaderVal("r1", "المملكة العربية السعودية");
    const r2 = getHeaderVal("r2", "وزارة التعليم");
    const r3 = getHeaderVal("r3", "إدارة تعليم .........");
    const r4 = getHeaderVal("r4", "مدرسة ....................");
    const m1 = getHeaderVal("m1", 'اختبار الفصل الأول: <span style="color: red;">الجبر والدوال</span> العام الدراسي 1448 هـ');
    const l1 = getHeaderVal("l1", "المادة: الرياضيات");
    const l2 = getHeaderVal("l2", "الصف: الأول المتوسط");
    const l3 = getHeaderVal("l3", "الزمن: ساعة ونصف");

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="utf-8" />
        <title>اختبار-الفصل-الأول-الجبر-والدوال-أول-متوسط</title>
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
          .section-title {
            background: #f1f5f9;
            border: 1.5px solid #000;
            color: #000000;
            font-size: 13.5px;
            font-weight: bold;
            margin: 3px 0;
            padding: 3px 6px;
          }
          .tf-table {
            width: 100%;
            border-collapse: collapse;
            border: 1.5px solid #000;
            margin-bottom: 4px;
          }
          .tf-table td {
            border: 1px solid #000;
            padding: 2.5px 6px;
            font-weight: bold;
            font-size: 12.5px;
          }
          .mcq-box {
            border: 1.5px solid #000;
            margin-bottom: 2.5px;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          .mcq-header {
            background: #f1f5f9;
            padding: 2.5px 6px;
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
            font-size: 12.5px;
            font-weight: normal;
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
          .frac {
            display: inline-flex;
            flex-direction: column;
            vertical-align: middle;
            text-align: center;
            padding: 0 3px;
            line-height: 1.05;
            font-size: 0.95em;
          }
          .frac-top {
            border-bottom: 1.5px solid currentColor;
            padding-bottom: 1px;
            display: block;
          }
          .frac-bottom {
            padding-top: 1px;
            display: block;
          }
          .step-box {
            border: 1.5px solid #000;
            border-radius: 4px;
            padding: 4px 8px;
            margin-bottom: 4px;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          .func-table {
            width: 100%;
            border-collapse: collapse;
            border: 1.5px solid #000;
            margin: 3px 0;
          }
          .func-table th, .func-table td {
            border: 1px solid #000;
            padding: 2px 4px;
            text-align: center;
            font-size: 12px;
          }
          .func-table th {
            background: #f8fafc;
            font-weight: bold;
          }
          .pow {
            white-space: nowrap;
            display: inline-block;
          }
          .pow sup, sup {
            font-size: 0.7em;
            vertical-align: 0.45em;
            font-weight: bold;
            margin-left: 1px;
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
          <div style="text-align: center; margin-bottom: 4px;">
            <p style="font-size: 13px; font-weight: bold; color: #000000; margin: 0;">
              نستعن بالله ثم نبدأ بالإجابة على الأسئلة التالية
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
          <!-- Question 2: True / False (6 items) -->
          <div class="question-block">
            <div class="section-title">السؤال الثاني : ضع علامة (✓) أو (×) أمام ما يناسبها من عبارات : (٦ درجات)</div>
            <table class="tf-table">
              <tbody>
                ${trueFalseQuestions.map(q => `
                  <tr>
                    <td style="width: 84%;">${toArabicDigits(q.id)}- ${q.statement}</td>
                    <td style="width: 16%; text-align: center; border-right: 1.5px solid #000;">( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; )</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- Question 3: Applied & Step Problems (5 items) -->
          <div class="question-block">
            <div class="section-title">السؤال الثالث : أجب عن الأسئلة الآتية موضحاً خطوات الحل الرياضي : (١٤ درجة)</div>
            
            <!-- Problem 1: Function Table -->
            <div class="step-box">
              <div style="font-weight: bold; font-size: 12.5px;">
                ١) أكمل جدول الدالة الآتية، ثم حدد كلاً من مجال الدالة ومداها (قاعدة الدالة : ص = ٢ س + ١) :
              </div>
              <table class="func-table">
                <thead>
                  <tr>
                    <th style="width: 20%;">المدخلات (س)</th>
                    <th style="width: 40%;">قاعدة الدالة : ٢ س + ١</th>
                    <th style="width: 20%;">المخرجات (ص)</th>
                    <th style="width: 20%;">الزوج المرتب (س ، ص)</th>
                  </tr>
                </thead>
                <tbody>
                  ${[0, 1, 2, 3].map(x => `
                    <tr>
                      <td style="font-weight: bold;">${toArabicDigits(x)}</td>
                      <td style="color: #94a3b8;">&nbsp;</td>
                      <td style="color: #94a3b8;">&nbsp;</td>
                      <td style="color: #94a3b8;">&nbsp;</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
              <div style="display: flex; justify-content: space-around; font-size: 12px; margin-top: 2px;">
                <div>المجال = { ............................................................ }</div>
                <div>المدى = { ............................................................ }</div>
              </div>
            </div>

            <!-- Problem 2: Order of Operations -->
            <div class="step-box">
              <div style="font-weight: bold; font-size: 12.5px; margin-bottom: 2px;">
                ٢) احسب قيمة العبارة العددية الآتية موضحاً خطوات الحل : &nbsp; ١٦ + ١٢ ÷ ٣ - ( ٤ × ٢ )
              </div>
              <div style="border: 1px dashed #94a3b8; border-radius: 3px; padding: 12px; background: #fafafa; text-align: center; color: #94a3b8; font-size: 11.5px;">
                ( مساحة مخصصة للخطوات والحل )
              </div>
            </div>

            <!-- Problem 3: Powers & Exponents -->
            <div class="step-box">
              <div style="font-weight: bold; font-size: 12.5px; margin-bottom: 2px;">
                ٣) أ) اكتب بالصيغة الأسية : ٧ × ٧ × ٧ × ٧ &nbsp;&nbsp;&nbsp;&nbsp; | &nbsp;&nbsp;&nbsp;&nbsp; ب) احسب قيمة القوة بالصيغة القياسية : <span class="pow"><sup>٤</sup>٣</span>
              </div>
              <div style="border: 1px dashed #94a3b8; border-radius: 3px; padding: 12px; background: #fafafa; text-align: center; color: #94a3b8; font-size: 11.5px;">
                ( مساحة مخصصة للخطوات والحل )
              </div>
            </div>

            <!-- Problem 4: Distributive Property -->
            <div class="step-box">
              <div style="font-weight: bold; font-size: 12.5px; margin-bottom: 2px;">
                ٤) استعمل خاصية التوزيع لإعادة كتابة العبارة الآتية ثم احسب قيمتها : &nbsp; ٦ ( ٣ + ٧ )
              </div>
              <div style="border: 1px dashed #94a3b8; border-radius: 3px; padding: 12px; background: #fafafa; text-align: center; color: #94a3b8; font-size: 11.5px;">
                ( مساحة مخصصة للخطوات والحل )
              </div>
            </div>

            <!-- Problem 5: Decimal Equation -->
            <div class="step-box">
              <div style="font-weight: bold; font-size: 12.5px; margin-bottom: 2px;">
                ٥) حل المعادلة الآتية موضحاً خطوات الحل الجبري والتحقق : &nbsp; ص + ٤٫٦ = ١٨٫٨
              </div>
              <div style="border: 1px dashed #94a3b8; border-radius: 3px; padding: 12px; background: #fafafa; text-align: center; color: #94a3b8; font-size: 11.5px;">
                ( مساحة مخصصة للخطوات والحل )
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div style="margin-top: 6px; padding-top: 4px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 12.5px; font-weight: bold; color: #64748b;">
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

  // Professional Answer Key PDF Export Handler (Answers marked, concise steps, 10mm margins)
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
        const domEl = document.getElementById(`editable-header-v2-math-g7-ch1-${id}`);
        if (domEl && domEl.innerHTML && domEl.innerHTML.trim()) {
          return domEl.innerHTML;
        }
        return localStorage.getItem(`editable-header-v2-math-g7-ch1-${id}`) || fallback;
      }
      return fallback;
    };
    const r1 = getHeaderVal("r1", "المملكة العربية السعودية");
    const r2 = getHeaderVal("r2", "وزارة التعليم");
    const r3 = getHeaderVal("r3", "إدارة تعليم .........");
    const r4 = getHeaderVal("r4", "مدرسة ....................");
    const m1 = getHeaderVal("m1", 'اختبار الفصل الأول: <span style="color: red;">الجبر والدوال</span> العام الدراسي 1448 هـ');
    const l1 = getHeaderVal("l1", "المادة: الرياضيات");
    const l2 = getHeaderVal("l2", "الصف: الأول المتوسط");
    const l3 = getHeaderVal("l3", "الزمن: ساعة ونصف");

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="utf-8" />
        <title>نموذج-إجابة-اختبار-الفصل-الأول-الجبر-والدوال-أول-متوسط</title>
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
          .section-title {
            background: #f1f5f9;
            border: 1.5px solid #000;
            color: #000000;
            font-size: 13.5px;
            font-weight: bold;
            margin: 3px 0;
            padding: 3px 6px;
          }
          .tf-table {
            width: 100%;
            border-collapse: collapse;
            border: 1.5px solid #000;
            margin-bottom: 4px;
          }
          .tf-table td {
            border: 1px solid #000;
            padding: 2.5px 6px;
            font-weight: bold;
            font-size: 12.5px;
          }
          .mcq-box {
            border: 1.5px solid #000;
            margin-bottom: 2.5px;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          .mcq-header {
            background: #f1f5f9;
            padding: 2.5px 6px;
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
            font-size: 12.5px;
            font-weight: normal;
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
          .step-box {
            border: 1.5px solid #000;
            border-radius: 4px;
            padding: 3.5px 7px;
            margin-bottom: 3.5px;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          .func-table {
            width: 100%;
            border-collapse: collapse;
            border: 1.5px solid #000;
            margin: 2px 0;
          }
          .func-table th, .func-table td {
            border: 1px solid #000;
            padding: 1.5px 4px;
            text-align: center;
            font-size: 12px;
          }
          .func-table th {
            background: #f8fafc;
            font-weight: bold;
          }
          .pow {
            white-space: nowrap;
            display: inline-block;
          }
          .pow sup, sup {
            font-size: 0.7em;
            vertical-align: 0.45em;
            font-weight: bold;
            margin-left: 1px;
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
          <div style="text-align: center; margin-bottom: 4px;">
            <p style="font-size: 13px; font-weight: bold; color: #16a34a; margin: 0;">
              الإجابات المعتمدة لأسئلة الفصل الأول (الجبر والدوال)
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
          <!-- Question 2: True / False (6 items) - Answers Marked -->
          <div class="question-block">
            <div class="section-title">السؤال الثاني : ضع علامة (✓) أو (×) أمام ما يناسبها من عبارات : (٦ درجات)</div>
            <table class="tf-table">
              <tbody>
                ${trueFalseQuestions.map(q => `
                  <tr>
                    <td style="width: 84%;">${toArabicDigits(q.id)}- ${q.statement}</td>
                    <td style="width: 16%; text-align: center; border-right: 1.5px solid #000; font-weight: bold; font-size: 13.5px;">
                      ( <span style="color: ${q.isCorrect ? '#16a34a' : '#dc2626'};">${q.symbol}</span> )
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- Question 3: Applied & Step Problems (5 items) - Concise Approved Answers -->
          <div class="question-block">
            <div class="section-title">السؤال الثالث : إجابات الأسئلة التطبيقية موضحاً خطوات الحل : (١٤ درجة)</div>
            
            <!-- Problem 1: Completed Function Table -->
            <div class="step-box">
              <div style="font-weight: bold; font-size: 12px; margin-bottom: 2px;">
                ١) جدول الدالة ص = ٢ س + ١ وتحديد المجال والمدى :
              </div>
              <table class="func-table">
                <thead>
                  <tr>
                    <th style="width: 18%;">المدخلات (س)</th>
                    <th style="width: 38%;">قاعدة الدالة : ص = ٢ س + ١</th>
                    <th style="width: 22%;">المخرجات (ص)</th>
                    <th style="width: 22%;">الزوج المرتب</th>
                  </tr>
                </thead>
                <tbody>
                  ${appliedQuestions[0].tableData?.map(row => `
                    <tr>
                      <td style="font-weight: bold;">${toArabicDigits(row.x)}</td>
                      <td>${row.rule}</td>
                      <td style="font-weight: bold; color: #15803d; background: #f0fdf4;">${toArabicDigits(row.y)}</td>
                      <td style="color: #1e3a8a;">${row.pair}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
              <div style="display: flex; justify-content: space-around; font-size: 12px; font-weight: bold; margin-top: 2px; color: #15803d;">
                <div>المجال = { ٠ ، ١ ، ٢ ، ٣ }</div>
                <div>المدى = { ١ ، ٣ ، ٥ ، ٧ }</div>
              </div>
            </div>

            <!-- Problem 2: Order of Operations Answer -->
            <div class="step-box">
              <div style="font-weight: bold; font-size: 12px; color: #000;">
                ٢) حساب العبارة : ١٦ + ١٢ ÷ ٣ - ( ٤ × ٢ )
              </div>
              <div style="padding: 2.5px 6px; background: #f0fdf4; border: 1px solid #86efac; border-radius: 3px; font-size: 12px; color: #0f172a;">
                • فك الأقواس : ٤ × ٢ = ٨ ⟵ ١٦ + ١٢ ÷ ٣ - ٨ &nbsp;|&nbsp; • القسمة : ١٢ ÷ ٣ = ٤ ⟵ ١٦ + ٤ - ٨ = <strong>١٢</strong>
              </div>
            </div>

            <!-- Problem 3: Exponents Answer -->
            <div class="step-box">
              <div style="font-weight: bold; font-size: 12px; color: #000;">
                ٣) الصيغة الأسية والقياسية :
              </div>
              <div style="padding: 2.5px 6px; background: #f0fdf4; border: 1px solid #86efac; border-radius: 3px; font-size: 12px; color: #0f172a;">
                • أ) الصيغة الأسية لـ ( ٧ × ٧ × ٧ × ٧ ) = <strong><span class="pow"><sup>٤</sup>٧</span></strong> &nbsp;&nbsp;|&nbsp;&nbsp; • ب) قيمة <span class="pow"><sup>٤</sup>٣</span> = ٣ × ٣ × ٣ × ٣ = <strong>٨١</strong>
              </div>
            </div>

            <!-- Problem 4: Distributive Property Answer -->
            <div class="step-box">
              <div style="font-weight: bold; font-size: 12px; color: #000;">
                ٤) خاصية التوزيع للعبارة ٦ ( ٣ + ٧ ) :
              </div>
              <div style="padding: 2.5px 6px; background: #f0fdf4; border: 1px solid #86efac; border-radius: 3px; font-size: 12px; color: #0f172a;">
                • توزيع الضرب على الجمع : = ( ٦ × ٣ ) + ( ٦ × ٧ ) = ١٨ + ٤٢ = <strong>٦٠</strong>
              </div>
            </div>

            <!-- Problem 5: Decimal Equation Answer -->
            <div class="step-box">
              <div style="font-weight: bold; font-size: 12px; color: #000;">
                ٥) حل المعادلة ص + ٤٫٦ = ١٨٫٨ :
              </div>
              <div style="padding: 2.5px 6px; background: #f0fdf4; border: 1px solid #86efac; border-radius: 3px; font-size: 12px; color: #0f172a;">
                • بطرح ٤٫٦ من الطرفين : ص = ١٨٫٨ - ٤٫٦ ⟵ <strong>ص = ١٤٫٢</strong> &nbsp;&nbsp;(التحقق : ١٤٫٢ + ٤٫٦ = ١٨٫٨ ✓)
              </div>
            </div>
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
        .frac {
          display: inline-flex;
          flex-direction: column;
          vertical-align: middle;
          text-align: center;
          padding: 0 4px;
          line-height: 1.1;
          font-size: 0.95em;
        }
        .frac-top {
          border-bottom: 1.5px solid currentColor;
          padding-bottom: 1px;
          display: block;
        }
        .frac-bottom {
          padding-top: 1px;
          display: block;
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
          pageId="math-g7-ch1"
          subject="الرياضيات"
          grade="الأول المتوسط"
          time="ساعة ونصف"
          defaultTitle="اختبار الفصل الأول: الجبر والدوال العام الدراسي 1448 هـ"
          coloredTitlePart="الجبر والدوال"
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
            نستعن بالله ثم نبدأ بالإجابة على الأسئلة التالية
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
            السؤال الأول : اختر الإجابة الصحيحة من بين الخيارات الآتية : (١٠ درجات)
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
                      dangerouslySetInnerHTML={{ __html: q.questionText }}
                    />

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
                            <span style={{ fontSize: "15.5px" }} dangerouslySetInnerHTML={{ __html: opt }} />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Scientific & Mathematical Explanation (Only in Math) */}
                  {(isRevealed || showExplanations) && (
                    <div
                      style={{
                        padding: "10px 18px",
                        background: "#fffdf5",
                        borderTop: "1px solid #fde68a",
                        fontSize: "14.5px",
                        color: "#451a03",
                        lineHeight: "1.7",
                      }}
                    >
                      <strong style={{ color: "#b45309" }}>طريقة الحل والشرح الرياضي:</strong>{" "}
                      <span dangerouslySetInnerHTML={{ __html: q.explanation }} />
                    </div>
                  )}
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
            السؤال الثاني : ضع علامة (✓) أو (×) أمام ما يناسبها من عبارات (٦ فقرات)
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
            السؤال الثاني : ضع علامة (✓) أو (×) أمام ما يناسبها من عبارات : (٦ درجات)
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
                        dangerouslySetInnerHTML={{ __html: toArabicDigits(q.id) + "- " + q.statement }}
                      />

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

                    {/* Mathematical Explanation */}
                    {(isRevealed || showExplanations) && (
                      <tr>
                        <td
                          colSpan={2}
                          style={{
                            padding: "10px 18px",
                            background: "#fffdf5",
                            borderBottom: "1px solid #fde68a",
                            fontSize: "14.5px",
                            color: "#451a03",
                            lineHeight: "1.7",
                          }}
                        >
                          <strong style={{ color: "#b45309" }}>التعليل والتوضيح:</strong>{" "}
                          <span dangerouslySetInnerHTML={{ __html: q.explanation }} />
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

        {/* =================================================================
            السؤال الثالث : أجب عن الأسئلة الآتية موضحاً خطوات الحل الرياضي :
            (٥ مسائل تطبيقية - النقر المباشر يظهر خطوات الحل والشرح)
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
            السؤال الثالث : أجب عن الأسئلة الآتية موضحاً خطوات الحل الرياضي : (١٤ درجة)
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {appliedQuestions.map((q) => {
              const isRevealed = !!stepState[q.id];
              return (
                <div
                  key={q.id}
                  onClick={() => toggleStep(q.id)}
                  style={{
                    border: "1.5px solid #000",
                    borderRadius: "6px",
                    overflow: "hidden",
                    cursor: "pointer",
                    transition: "all 0.15s ease-in-out",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#0284c7";
                    e.currentTarget.style.boxShadow = "0 2px 8px rgba(2,132,199,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#000";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {/* Problem Header */}
                  <div
                    style={{
                      background: isRevealed || showExplanations ? "#f0f9ff" : "#f8fafc",
                      padding: "16px 20px",
                      borderBottom: isRevealed || showExplanations ? "1.5px solid #0284c7" : "none",
                      transition: "background-color 0.15s",
                    }}
                  >
                    <div style={{ fontWeight: "bold", fontSize: "16px", color: "#000000", marginBottom: "4px" }}>
                      {toArabicDigits(q.id)}) {q.title}
                    </div>
                    <div
                      style={{ fontSize: "15px", color: "#334155", lineHeight: "1.6" }}
                      dangerouslySetInnerHTML={{ __html: q.questionText }}
                    />

                    {/* Table displayed with the question: unfilled initially, filled when revealed */}
                    {q.tableData && (
                      <div style={{ marginTop: "14px" }}>
                        <table
                          style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            border: "1.5px solid #0284c7",
                            background: "#ffffff",
                            marginBottom: "10px",
                            boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                          }}
                        >
                          <thead>
                            <tr style={{ background: "#e0f2fe" }}>
                              <th style={{ border: "1px solid #0284c7", padding: "8px", fontSize: "14.5px", color: "#0369a1" }}>المدخلات (س)</th>
                              <th style={{ border: "1px solid #0284c7", padding: "8px", fontSize: "14.5px", color: "#0369a1" }}>قاعدة الدالة : ص = ٢ س + ١</th>
                              <th style={{ border: "1px solid #0284c7", padding: "8px", fontSize: "14.5px", color: "#0369a1" }}>المخرجات (ص)</th>
                              <th style={{ border: "1px solid #0284c7", padding: "8px", fontSize: "14.5px", color: "#0369a1" }}>الزوج المرتب (س ، ص)</th>
                            </tr>
                          </thead>
                          <tbody>
                            {q.tableData.map((row) => {
                              const isFilled = isRevealed || showExplanations;
                              return (
                                <tr key={row.x} style={{ textAlign: "center", transition: "background-color 0.2s" }}>
                                  <td style={{ border: "1px solid #cbd5e1", padding: "8px", fontWeight: "bold", fontSize: "15px", width: "18%" }}>
                                    {toArabicDigits(row.x)}
                                  </td>
                                  <td style={{
                                    border: "1px solid #cbd5e1",
                                    padding: "8px",
                                    fontSize: "14.5px",
                                    width: "38%",
                                    color: isFilled ? "#0f172a" : "#94a3b8",
                                    background: isFilled ? "#f8fafc" : "#ffffff",
                                    fontWeight: isFilled ? "bold" : "normal",
                                    transition: "all 0.2s",
                                  }}>
                                    {isFilled ? row.rule : "...................................."}
                                  </td>
                                  <td style={{
                                    border: "1px solid #cbd5e1",
                                    padding: "8px",
                                    fontWeight: "bold",
                                    fontSize: "15px",
                                    width: "22%",
                                    color: isFilled ? "#15803d" : "#94a3b8",
                                    background: isFilled ? "#f0fdf4" : "#ffffff",
                                    transition: "all 0.2s",
                                  }}>
                                    {isFilled ? (
                                      <span style={{
                                        background: "#dcfce7",
                                        padding: "2px 10px",
                                        borderRadius: "4px",
                                        border: "1px solid #86efac",
                                        display: "inline-block",
                                      }}>
                                        {toArabicDigits(row.y)}
                                      </span>
                                    ) : (
                                      "......"
                                    )}
                                  </td>
                                  <td style={{
                                    border: "1px solid #cbd5e1",
                                    padding: "8px",
                                    fontSize: "15px",
                                    fontWeight: isFilled ? "bold" : "normal",
                                    width: "22%",
                                    color: isFilled ? "#0369a1" : "#94a3b8",
                                    background: isFilled ? "#f0f9ff" : "#ffffff",
                                    transition: "all 0.2s",
                                  }}>
                                    {isFilled ? row.pair : "( .... ، .... )"}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>

                        {/* Domain & Range boxes */}
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-around",
                            alignItems: "center",
                            fontSize: "14.5px",
                            padding: "8px 14px",
                            background: isRevealed || showExplanations ? "#f0fdf4" : "#ffffff",
                            border: isRevealed || showExplanations ? "1.5px solid #86efac" : "1px dashed #cbd5e1",
                            borderRadius: "4px",
                            transition: "all 0.2s",
                          }}
                        >
                          <div>
                            <strong>المجال :</strong>{" "}
                            {isRevealed || showExplanations ? (
                              <span style={{ color: "#15803d", fontWeight: "bold" }}>{"{ ٠ ، ١ ، ٢ ، ٣ }"}</span>
                            ) : (
                              <span style={{ color: "#94a3b8" }}>{"{ .................................... }"}</span>
                            )}
                          </div>
                          <div>
                            <strong>المدى :</strong>{" "}
                            {isRevealed || showExplanations ? (
                              <span style={{ color: "#15803d", fontWeight: "bold" }}>{"{ ١ ، ٣ ، ٥ ، ٧ }"}</span>
                            ) : (
                              <span style={{ color: "#94a3b8" }}>{"{ .................................... }"}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Revealed Step-by-Step Solution */}
                  {(isRevealed || showExplanations) && (
                    <div style={{ padding: "18px 22px", background: "#ffffff" }}>

                      <div style={{ fontWeight: "bold", color: "#0284c7", marginBottom: "8px", fontSize: "15px" }}>
                        خطوات الحل بالتفصيل :
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "12px" }}>
                        {q.steps.map((step, idx) => (
                          <div
                            key={idx}
                            style={{
                              padding: "6px 14px",
                              background: "#f0f9ff",
                              borderRadius: "4px",
                              borderRight: "3px solid #0284c7",
                              fontSize: "15px",
                              fontWeight: "bold",
                              color: "#0f172a",
                            }}
                            dangerouslySetInnerHTML={{ __html: step }}
                          />
                        ))}
                      </div>

                      <div
                        style={{
                          padding: "8px 14px",
                          background: "#f0fdf4",
                          border: "1.5px solid #86efac",
                          borderRadius: "4px",
                          fontWeight: "bold",
                          color: "#166534",
                          fontSize: "15.5px",
                          marginBottom: "10px",
                        }}
                        dangerouslySetInnerHTML={{ __html: "النتيجة النهائية المعتمدة : " + q.finalAnswer }}
                      />

                      <div
                        style={{
                          padding: "8px 14px",
                          background: "#fffdf5",
                          borderTop: "1px solid #fde68a",
                          fontSize: "14.5px",
                          color: "#451a03",
                          lineHeight: "1.6",
                        }}
                      >
                        <strong style={{ color: "#b45309" }}>القاعدة والشرح الرياضي:</strong> {q.explanation}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: "32px",
            paddingTop: "14px",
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

export default MathG9Ch1Page;
