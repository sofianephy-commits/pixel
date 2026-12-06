import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g9-p2")({
  head: () => ({
    meta: [
      {
        title:
          "اختبار مادة الرياضيات - الصف الثالث المتوسط - الفترة الثانية 1448 | منصة مناهل العلم",
      },
      {
        name: "description",
        content:
          "اختبار مادة الرياضيات للصف الثالث المتوسط - الفترة الثانية - الفصل الدراسي الأول 1448 هـ - معادلات المستقيم، المستقيمات المتوازية والمتعامدة، حل المتباينات المركبة ومتباينات القيمة المطلقة مع الشرح ونموذج الإجابة.",
      },
    ],
  }),
  component: MathG9P2Page,
});

/* =========================================================================
   1. HORIZONTAL FRACTION HELPERS (React & PDF HTML - Mandatory Rule)
   ========================================================================= */

const MathFraction = ({
  num,
  den,
}: {
  num: React.ReactNode;
  den: React.ReactNode;
}) => (
  <span
    style={{
      display: "inline-flex",
      flexDirection: "column",
      verticalAlign: "middle",
      textAlign: "center",
      padding: "0 4px",
      fontSize: "0.92em",
      lineHeight: "1.1",
      margin: "0 2px",
    }}
  >
    <span
      style={{
        borderBottom: "1.5px solid currentColor",
        paddingBottom: "1px",
        display: "block",
      }}
    >
      {num}
    </span>
    <span style={{ paddingTop: "1px", display: "block" }}>{den}</span>
  </span>
);

const pdfFracHTML = (num: string, den: string) =>
  `<span style="display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; padding: 0 3px; font-size: 0.9em; line-height: 1.08; margin: 0 2px;"><span style="border-bottom: 1.3px solid currentColor; padding-bottom: 1px; display: block;">${num}</span><span style="padding-top: 1px; display: block;">${den}</span></span>`;

/* =========================================================================
   2. EXAM DATA (GRADE 9 MATH - PERIOD 2 - 1448 AH)
   Strict adherence to Calibri 15.5, horizontal fractions, RTL arrow ⇐,
   masculine voice ONLY, and concise/clear Math explanations
   ========================================================================= */

interface MCQItem {
  id: number;
  questionText: string;
  imageSrc?: string;
  imageAlt?: string;
  imageStyleReact?: React.CSSProperties;
  imageStylePDF?: string;
  options: React.ReactNode[];
  optionsHTML: string[];
  correctAnswerIndex: number;
  explanation: React.ReactNode;
  pdfConciseStepHTML: string;
}

const q1MCQs: MCQItem[] = [
  {
    id: 1,
    questionText: "١- معادلة المستقيم الذي ميله ٥ ومقطعه الصادي -٤ هي :",
    options: [
      "ص = ٥ س - ٤",
      "س = ٥ ص - ٤",
      "ص = -٤ س + ٥",
      "ص = س + ١",
    ],
    optionsHTML: [
      "ص = ٥ س - ٤",
      "س = ٥ ص - ٤",
      "ص = -٤ س + ٥",
      "ص = س + ١",
    ],
    correctAnswerIndex: 0,
    explanation:
      "بصيغة الميل والمقطع: ص = م س + ب. بالتعويض عن الميل م = ٥ والمقطع الصادي ب = -٤ ⇐ ص = ٥ س - ٤.",
    pdfConciseStepHTML: "صيغة الميل والمقطع (ص = م س + ب) ⇐ ص = ٥ س - ٤.",
  },
  {
    id: 2,
    questionText: "٢- معادلة المستقيم المار بالنقطة ( ١ ، ٣ ) وميله ٤ هي :",
    options: [
      "ص = ٤ س - ١",
      "ص = ٤ س + ٧",
      "س = ٤ ص - ١",
      "ص = ٤ س + ٣",
    ],
    optionsHTML: [
      "ص = ٤ س - ١",
      "ص = ٤ س + ٧",
      "س = ٤ ص - ١",
      "ص = ٤ س + ٣",
    ],
    correctAnswerIndex: 0,
    explanation:
      "نعوّض في ص = م س + ب: ٣ = ٤(١) + ب ⇐ ٣ = ٤ + ب ⇐ ب = ٣ - ٤ = -١ ⇐ المعادلة: ص = ٤ س - ١.",
    pdfConciseStepHTML: "٣ = ٤(١) + ب ⇐ ب = -١ ⇐ ص = ٤ س - ١.",
  },
  {
    id: 3,
    questionText: "٣- ميل المستقيم الموازي للمستقيم الذي معادلته ٤ ص = ٨ س - ٤ هو :",
    options: ["-١", "٢", "٤", "٨"],
    optionsHTML: ["-١", "٢", "٤", "٨"],
    correctAnswerIndex: 1,
    explanation:
      "نقسم طرفي المعادلة على ٤: ص = ٢ س - ١ ⇐ ميل المستقيم = ٢. وبما أن المستقيمات المتوازية لها نفس الميل ⇐ ميل الموازي = ٢.",
    pdfConciseStepHTML: "بقسمة المعادلة على ٤: ص = ٢ س - ١ ⇐ ميل الموازي = ٢.",
  },
  {
    id: 4,
    questionText: "٤- معادلة المستقيم الممثل بيانياً هي :",
    imageSrc: "/math_g9_p2_assets/g9_q4_line_graph.png",
    imageAlt: "التمثيل البياني لمعادلة المستقيم المار بالنقطتين (-٣، ٠) و(٠، ٢)",
    imageStyleReact: { width: "185px", height: "auto" },
    imageStylePDF: "width: 96px; height: auto;",
    options: [
      <span>ص = -<MathFraction num="٢" den="٣" /> س + ٢</span>,
      <span>ص = <MathFraction num="٢" den="٣" /> س + ٢</span>,
      <span>ص = -<MathFraction num="٣" den="٢" /> س + ٢</span>,
      <span>ص = <MathFraction num="٣" den="٢" /> س + ٢</span>,
    ],
    optionsHTML: [
      `ص = -${pdfFracHTML("٢", "٣")} س + ٢`,
      `ص = ${pdfFracHTML("٢", "٣")} س + ٢`,
      `ص = -${pdfFracHTML("٣", "٢")} س + ٢`,
      `ص = ${pdfFracHTML("٣", "٢")} س + ٢`,
    ],
    correctAnswerIndex: 1,
    explanation: (
      <span>
        المستقيم يمر بالنقطتين ( -٣ ، ٠ ) و ( ٠ ، ٢ )، فالمقطع الصادي ب = ٢.
        نحسب الميل: م ={" "}
        <MathFraction num="٢ - ٠" den="٠ - (-٣)" /> ={" "}
        <MathFraction num="٢" den="٣" /> ⇐ المعادلة: ص ={" "}
        <MathFraction num="٢" den="٣" /> س + ٢.
      </span>
    ),
    pdfConciseStepHTML: `يمر بـ (-٣، ٠) و (٠، ٢) ⇐ ب = ٢ ، م = ${pdfFracHTML("٢", "٣")} ⇐ ص = ${pdfFracHTML("٢", "٣")} س + ٢.`,
  },
  {
    id: 5,
    questionText: "٥- معادلة المستقيم الأفقي ويمر بالنقطة ( -٣ ، -١ ) هي :",
    options: ["ص = -٣ س", "س = -٣", "ص = -١", "ص = - س"],
    optionsHTML: ["ص = -٣ س", "س = -٣", "ص = -١", "ص = - س"],
    correctAnswerIndex: 2,
    explanation:
      "المستقيم الأفقي ميله يساوي صفراً ومعادلته دائماً ص = الإحداثي الصادي للنقطة، أي ص = -١.",
    pdfConciseStepHTML: "المستقيم الأفقي معادلته ص = الإحداثي الصادي ⇐ ص = -١.",
  },
  {
    id: 6,
    questionText: "٦- المستقيمان ص = س + ٧ و ص = - س + ٢ :",
    options: ["متوازيان", "متقاطعان", "متعامدان", "متطابقان"],
    optionsHTML: ["متوازيان", "متقاطعان", "متعامدان", "متطابقان"],
    correctAnswerIndex: 2,
    explanation:
      "ميل المستقيم الأول م₁ = ١، وميل المستقيم الثاني م₂ = -١. بما أن حاصل ضرب الميلين = ١ × (-١) = -١ ⇐ المستقيمان متعامدان.",
    pdfConciseStepHTML: "م₁ = ١ ، م₂ = -١ ، وحاصل ضربهما = -١ ⇐ متعامدان.",
  },
  {
    id: 7,
    questionText: "٧- حل المتباينة ٣ س ≥ ١٠ - ٢ س هو :",
    options: ["س ≤ ٥", "س < ٢", "س ≥ ٥", "س ≥ ٢"],
    optionsHTML: ["س ≤ ٥", "س &lt; ٢", "س ≥ ٥", "س ≥ ٢"],
    correctAnswerIndex: 3,
    explanation:
      "نضيف ٢ س للطرفين: ٣ س + ٢ س ≥ ١٠ ⇐ ٥ س ≥ ١٠. نقسم على ٥ ⇐ س ≥ ٢.",
    pdfConciseStepHTML: "٣ س + ٢ س ≥ ١٠ ⇐ ٥ س ≥ ١٠ ⇐ س ≥ ٢.",
  },
  {
    id: 8,
    questionText: "٨- حل المتباينة المركبة في التمثيل المجاور هي :",
    imageSrc: "/math_g9_p2_assets/g9_q8_number_line.png",
    imageAlt: "خط أعداد يمثل الفترة المغلقة بين -١ و ٢",
    imageStyleReact: { width: "280px", height: "auto" },
    imageStylePDF: "width: 195px; height: auto;",
    options: [
      "-١ < س < ٢",
      "-١ ≤ س أو س ≥ ٢",
      "س ≤ -١ أو س < ٢",
      "-١ ≤ س ≤ ٢",
    ],
    optionsHTML: [
      "-١ &lt; س &lt; ٢",
      "-١ ≤ س أو س ≥ ٢",
      "س ≤ -١ أو س &lt; ٢",
      "-١ ≤ س ≤ ٢",
    ],
    correctAnswerIndex: 3,
    explanation:
      "الدائرتان مغلقتان عند (-١) و(٢) والتظليل بينهما ⇐ المتباينة تضم القيم المحصورة بينهما شاملة للطرفين: -١ ≤ س ≤ ٢.",
    pdfConciseStepHTML: "دائرتان مغلقتان عند (-١) و (٢) والتظليل بينهما ⇐ -١ ≤ س ≤ ٢.",
  },
  {
    id: 9,
    questionText:
      "٩- يدّخر سعد في العادة ٥٠٠ ريال شهرياً، بزيادة أو نقصان لا يتجاوز ٦٠ ريالاً، مدى المبلغ الذي يدخره سعد شهرياً هو :",
    options: [
      "س ≥ ٤٤٠",
      "س ≤ ٥٦٠",
      "٤٤٠ ≤ س ≤ ٥٦٠",
      "٤٤٠ ≥ س ≥ ٥٦٠",
    ],
    optionsHTML: [
      "س ≥ ٤٤٠",
      "س ≤ ٥٦٠",
      "٤٤٠ ≤ س ≤ ٥٦٠",
      "٤٤٠ ≥ س ≥ ٥٦٠",
    ],
    correctAnswerIndex: 2,
    explanation:
      "الحد الأدنى للمبلغ = ٥٠٠ - ٦٠ = ٤٤٠ ريالاً، والحد الأقصى = ٥٠٠ + ٦٠ = ٥٦٠ ريالاً ⇐ ٤٤٠ ≤ س ≤ ٥٦٠.",
    pdfConciseStepHTML: "الأدنى = ٥٠٠ - ٦٠ = ٤٤٠ ، الأقصى = ٥٠٠ + ٦٠ = ٥٦٠ ⇐ ٤٤٠ ≤ س ≤ ٥٦٠.",
  },
  {
    id: 10,
    questionText: "١٠- أي المتباينات الآتية حلّها مبيّن في التمثيل البياني المجاور ؟",
    imageSrc: "/math_g9_p2_assets/g9_q10_number_line.png",
    imageAlt: "خط أعداد يمثل س ≤ -١ أو س ≥ ٥",
    imageStyleReact: { width: "300px", height: "auto" },
    imageStylePDF: "width: 210px; height: auto;",
    options: [
      "| س - ٢ | < ٣",
      "| س - ٢ | > ٣",
      "| س - ٢ | ≤ ٣",
      "| س - ٢ | ≥ ٣",
    ],
    optionsHTML: [
      "| س - ٢ | &lt; ٣",
      "| س - ٢ | &gt; ٣",
      "| س - ٢ | ≤ ٣",
      "| س - ٢ | ≥ ٣",
    ],
    correctAnswerIndex: 3,
    explanation: (
      <span>
        نقطة المنتصف بين (-١) و(٥) ={" "}
        <MathFraction num="-١ + ٥" den="٢" /> = ٢، والمسافة من ٢ إلى ٥ (أو إلى
        -١) = ٣. وبما أن التظليل للخارج والدائرتين مغلقتان ⇐ | س - ٢ | ≥ ٣.
      </span>
    ),
    pdfConciseStepHTML: `نقطة المنتصف = ${pdfFracHTML("-١ + ٥", "٢")} = ٢ ، البعد = ٣ ، التظليل للخارج بدائرتين مغلقتين ⇐ | س - ٢ | ≥ ٣.`,
  },
];

interface TrueFalseItem {
  id: number;
  statement: string;
  isTrue: boolean;
  explanation: string;
  pdfCorrection: string;
}

const q2TrueFalse: TrueFalseItem[] = [
  {
    id: 1,
    statement: "معادلة المستقيم ص - ٩ = ٦ ( س + ٤ ) يمر بالنقطة ( -٤ ، ٩ )",
    isTrue: true,
    explanation:
      "عبارة صحيحة؛ بالتعويض عن س = -٤ و ص = ٩: الأيمن (٩ - ٩ = ٠) والأيسر ٦(-٤ + ٤) = ٠.",
    pdfCorrection: "بالتعويض: ٩ - ٩ = ٦(-٤ + ٤) ⇐ ٠ = ٠.",
  },
  {
    id: 2,
    statement:
      "تكتب المعادلة ص - ٣ = ٥ ( س + ٢ ) بالصورة القياسية كالتالي : ٥ س + ص = -١٣",
    isTrue: false,
    explanation:
      "عبارة خاطئة؛ بفك القوس: ص - ٣ = ٥ س + ١٠ ⇐ الصورة القياسية الصحيحة هي: ٥ س - ص = -١٣ (بإشارة سالب أمام ص وليس موجب).",
    pdfCorrection: "التصحيح: ص - ٣ = ٥ س + ١٠ ⇐ ٥ س - ص = -١٣.",
  },
  {
    id: 3,
    statement: "حل المتباينة | ٢ س - ٥ | ≥ -٣ هو ∅",
    isTrue: false,
    explanation:
      "عبارة خاطئة؛ القيمة المطلقة دائماً أكبر من أو تساوي صفراً، فهي دائماً أكبر من -٣ ⇐ مجموعة الحل هي مجموعة الأعداد الحقيقية (ح) وليس ∅.",
    pdfCorrection: "التصحيح: مجموعة الحل = ح (مجموعة الأعداد الحقيقية) وليس ∅.",
  },
  {
    id: 4,
    statement: "الصفة المميزة هي الطريقة المختصرة لكتابة مجموعة الحل",
    isTrue: true,
    explanation:
      "عبارة صحيحة؛ الصفة المميزة تُستعمل لاختصار كتابة مجموعة الحل على الصورة { س | ... }.",
    pdfCorrection: "صحيحة: تُكتب مجموعة الحل بالصفة المميزة { س | ... }.",
  },
  {
    id: 5,
    statement: "حل المتباينة -٣ ك ≤ ١٨ هو ك ≤ -٦",
    isTrue: false,
    explanation:
      "عبارة خاطئة؛ عند قسمة طرفي المتباينة على العدد السالب (-٣) يجب قلب إشارة التباين ⇐ ك ≥ -٦.",
    pdfCorrection: "التصحيح: بالقسمة على (-٣) تنعكس الإشارة ⇐ ك ≥ -٦.",
  },
  {
    id: 6,
    statement:
      "تُكتب الجملة ( ستة أمثال عدد ناقصاً تسعة لا يتجاوز ٤٠ ) كالتالي : ٦ س - ٩ ≥ ٤٠",
    isTrue: false,
    explanation:
      "عبارة خاطئة؛ عبارة «لا يتجاوز» تعني (أصغر من أو يساوي ≤) ⇐ ٦ س - ٩ ≤ ٤٠.",
    pdfCorrection: "التصحيح: «لا يتجاوز» تعني ≤ ⇐ ٦ س - ٩ ≤ ٤٠.",
  },
];

/* =========================================================================
   3. HIGH-PRECISION PDF EXPORT (EXACT 2 BALANCED A4 PAGES, 10MM MARGINS)
   ========================================================================= */

function generateMathG9P2PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-math-g9-p2-${id}`;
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
    'اختبار مادة الرياضيات: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
  );
  const l1 = getHeaderVal("l1", "المادة: الرياضيات");
  const l2 = getHeaderVal("l2", "الصف: الثالث المتوسط");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const letters = ["أ", "ب", "جـ", "د"];

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة الرياضيات - ثالث متوسط - الفترة الثانية 1448</title>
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
      font-size: 10.5pt;
      line-height: 1.24;
      color: #000;
      background: #fff;
      direction: rtl;
    }
    .page-container {
      width: 100%;
      padding: 10mm;
      box-sizing: border-box;
      position: relative;
    }
    .page-break {
      page-break-before: always;
      break-before: page;
    }

    /* Official Header Table */
    .header-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 4px;
    }
    .header-table td {
      border: 1.5px solid #000;
      padding: 2px 6px;
      vertical-align: middle;
      font-size: 9pt;
    }
    .header-right {
      width: 30%;
      text-align: right;
      line-height: 1.18;
    }
    .header-center {
      width: 40%;
      text-align: center;
      line-height: 1.18;
    }
    .header-left {
      width: 30%;
      text-align: right;
      line-height: 1.18;
    }
    .header-logo {
      height: 36px;
      max-width: 105px;
      object-fit: contain;
      margin: 0 auto 2px auto;
      display: block;
    }
    .exam-title-box {
      font-size: 9.8pt;
      font-weight: bold;
    }
    .key-badge {
      display: inline-block;
      margin-top: 2px;
      padding: 1px 6px;
      font-size: 8.5pt;
      font-weight: bold;
      color: #15803d;
      background: #dcfce7;
      border: 1px solid #16a34a;
      border-radius: 3px;
    }

    /* Student Bar */
    .student-bar {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 5px;
      font-size: 9pt;
    }
    .student-bar td {
      border: 1.5px solid #000;
      padding: 2px 8px;
    }

    /* Section Header */
    .section-title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 4px;
      border-bottom: 1.5px solid #000;
      padding-bottom: 2px;
    }
    .section-heading {
      font-size: 10.5pt;
      font-weight: bold;
      color: #000;
      text-decoration: underline;
    }
    .section-grade-box {
      border: 1.5px solid #000;
      border-radius: 3px;
      display: inline-flex;
      font-size: 8.8pt;
      font-weight: bold;
      overflow: hidden;
    }
    .section-grade-label {
      background: #f1f5f9;
      padding: 1px 6px;
      border-left: 1.5px solid #000;
    }
    .section-grade-val {
      padding: 1px 8px;
    }

    /* Compact MCQ Box so 10 MCQs fit cleanly on Page 1 */
    .mcq-box {
      border: 1px solid #64748b;
      border-radius: 3px;
      margin-bottom: 3px;
      background: #ffffff;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
      overflow: hidden;
    }
    .mcq-q {
      padding: 2px 7px;
      font-weight: bold;
      font-size: 9.2pt;
      border-bottom: 1px solid #cbd5e1;
      background: #f8fafc;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }
    .mcq-opts {
      display: flex;
      flex-direction: row;
      width: 100%;
    }
    .mcq-opt {
      flex: 1;
      padding: 2px 5px;
      font-size: 8.9pt;
      display: flex;
      align-items: center;
      gap: 4px;
      box-sizing: border-box;
    }
    .mcq-opt-sep {
      border-right: 1px solid #cbd5e1;
    }
    .mcq-opt.correct {
      background-color: #dcfce7 !important;
      font-weight: bold;
      color: #15803d;
    }
    .opt-badge {
      width: 15px;
      height: 15px;
      border-radius: 50%;
      border: 1px solid #64748b;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 8pt;
      font-weight: bold;
      flex-shrink: 0;
      background: #ffffff;
    }
    .mcq-opt.correct .opt-badge {
      border-color: #16a34a;
      background: #16a34a;
      color: #ffffff;
    }
    .exp-box {
      background: #f0fdf4;
      border-top: 1px dashed #86efac;
      padding: 1.5px 7px;
      font-size: 8pt;
      color: #166534;
      line-height: 1.18;
    }

    /* True/False Table */
    .tf-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 8px;
      font-size: 9.8pt;
    }
    .tf-table td {
      border: 1px solid #000;
      padding: 4px 8px;
    }
    .tf-table tr {
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }

    /* Step Card */
    .step-box {
      border: 1.2px solid #000;
      border-radius: 4px;
      padding: 8px 12px;
      margin-bottom: 10px;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
      background: #ffffff;
      font-size: 10pt;
    }
    .ans-red {
      color: #dc2626;
      font-weight: bold;
    }
    .exam-footer-note {
      margin-top: 16px;
      padding-top: 6px;
      border-top: 1px dashed #cbd5e1;
      text-align: center;
      font-size: 9.2pt;
      font-weight: bold;
      color: #64748b;
    }
  </style>
</head>
<body>

  <!-- =====================================================================
       PAGE 1: Header + Student Bar + Question 1 (10 MCQs = 10 Marks)
       ===================================================================== -->
  <div class="page-container">
    <table class="header-table">
      <tr>
        <td class="header-right">
          <div>${r1}</div>
          <div>${r2}</div>
          <div>${r3}</div>
          <div>${r4}</div>
        </td>
        <td class="header-center">
          <img src="/loog.png" class="header-logo" alt="Logo" onerror="this.style.display='none'" />
          <div class="exam-title-box">${m1}</div>
          ${isAnswerKey ? '<div class="key-badge">[ نموذج الإجابة ]</div>' : ""}
        </td>
        <td class="header-left">
          <div>${l1}</div>
          <div>${l2}</div>
          <div>${l3}</div>
        </td>
      </tr>
    </table>

    <table class="student-bar">
      <tr>
        <td style="width: 65%;"><strong>اسم الطالب :</strong> ............................................................................................</td>
        <td style="width: 35%;"><strong>صف ٣ /</strong> ........................</td>
      </tr>
    </table>

    <!-- السؤال الأول: ١٠ فقرات اختيار من متعدد -->
    <div class="section-title">
      <div class="section-heading">السؤال الأول : اختر الإجابة الصحيحة لكل مما يلي : &nbsp;<span style="font-size: 9pt; font-weight: normal;">( كل فقرة بدرجة واحدة )</span></div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">١٠</span>
      </div>
    </div>

    ${q1MCQs
      .map((q) => {
        const visualHTML = q.imageSrc
          ? `<img src="${q.imageSrc}" alt="${q.imageAlt || ""}" style="${
              q.imageStylePDF || ""
            } object-fit: contain; display: block; flex-shrink: 0; background: #fff;" />`
          : "";

        return `
        <div class="mcq-box">
          <div class="mcq-q">
            <span style="flex: 1;">${q.questionText}</span>
            ${visualHTML}
          </div>
          <div class="mcq-opts">
            ${q.optionsHTML
              .map((optHTML, idx) => {
                const isCorrect = isAnswerKey && idx === q.correctAnswerIndex;
                return `
                <div class="mcq-opt ${idx !== 0 ? "mcq-opt-sep" : ""} ${
                  isCorrect ? "correct" : ""
                }">
                  <span class="opt-badge">${letters[idx]}</span>
                  <span>${optHTML}</span>
                </div>
              `;
              })
              .join("")}
          </div>
          ${
            isAnswerKey
              ? `<div class="exp-box"><strong>الشرح:</strong> ${q.pdfConciseStepHTML}</div>`
              : ""
          }
        </div>
      `;
      })
      .join("")}
  </div>

  <!-- =====================================================================
       PAGE 2: Question 2 (6 T/F) + Question 3 (Word Problem) + Question 4 (Absolute Value)
       ===================================================================== -->
  <div class="page-container page-break">
    <!-- السؤال الثاني: ٦ درجات -->
    <div class="section-title">
      <div class="section-heading">السؤال الثاني : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة فيما يلي :</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٦</span>
      </div>
    </div>

    <table class="tf-table">
      ${q2TrueFalse
        .map(
          (item) => `
        <tr>
          <td style="width: 34px; text-align: center; font-weight: bold; background: #f8fafc;">${item.id}</td>
          <td style="font-weight: bold;">
            <div>${item.statement}</div>
            ${
              isAnswerKey && !item.isTrue
                ? `<div style="font-size: 8.5pt; color: #166534; font-weight: normal; margin-top: 2px;">${item.pdfCorrection}</div>`
                : ""
            }
          </td>
          <td style="width: 78px; text-align: center; font-weight: bold; font-size: 11.5pt; color: ${
            isAnswerKey ? (item.isTrue ? "#15803d" : "#dc2626") : "#64748b"
          };">
            ${isAnswerKey ? (item.isTrue ? "( ✓ )" : "( ✗ )") : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
      `
        )
        .join("")}
    </table>

    <!-- السؤال الثالث: درجتان -->
    <div class="section-title">
      <div class="section-heading">السؤال الثالث : مسألة تطبيقية :</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٢</span>
      </div>
    </div>

    <div class="step-box">
      <div style="font-weight: bold; margin-bottom: 8px;">
        اشترى محمد أجهزة كهربائية بالتقسيط حيث دفع ٧٥٠ ريالاً دفعة أولى، ويدفع ١٠٠ ريال كل أسبوع.
      </div>

      <div style="margin-bottom: 10px;">
        <div style="font-weight: bold; margin-bottom: 4px;">أ ) اكتب معادلة للمبلغ الكلي بعد ( س ) أسبوع .</div>
        <div style="padding-right: 16px; min-height: 24px;">
          ${
            isAnswerKey
              ? `<span class="ans-red">ص = م س + ب &nbsp;&nbsp;⇐&nbsp;&nbsp; ص = ١٠٠ س + ٧٥٠</span>`
              : `<span style="color: #64748b;">..................................................................................................................................</span>`
          }
        </div>
      </div>

      <div>
        <div style="font-weight: bold; margin-bottom: 4px;">ب ) أوجد المبلغ الذي سيدفعه محمد بعد ٨ أسابيع .</div>
        <div style="padding-right: 16px; min-height: 28px;">
          ${
            isAnswerKey
              ? `<div class="ans-red">ص = ١٠٠ × ٨ + ٧٥٠ = ٨٠٠ + ٧٥٠ = ١٥٥٠ ريالاً</div>`
              : `<div style="color: #64748b;">..................................................................................................................................</div>
                 <div style="color: #64748b; margin-top: 6px;">..................................................................................................................................</div>`
          }
        </div>
      </div>
    </div>

    <!-- السؤال الرابع: درجتان -->
    <div class="section-title">
      <div class="section-heading">السؤال الرابع : حل المتباينة : &nbsp; | ٢ س - ١ | ≥ ٩</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٢</span>
      </div>
    </div>

    <div class="step-box">
      ${
        isAnswerKey
          ? `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; text-align: center; padding: 6px 0;">
          <div style="border-left: 1px dashed #cbd5e1; padding-left: 12px;">
            <div style="font-weight: bold; color: #0f172a; margin-bottom: 4px;">الحالة الأولى (الموجبة):</div>
            <div class="ans-red" style="line-height: 1.55;">
              ٢ س - ١ ≥ ٩<br>
              ٢ س ≥ ٩ + ١<br>
              ٢ س ≥ ١٠<br>
              س ≥ ٥
            </div>
          </div>
          <div>
            <div style="font-weight: bold; color: #0f172a; margin-bottom: 4px;">الحالة الثانية (السالبة):</div>
            <div class="ans-red" style="line-height: 1.55;">
              ٢ س - ١ ≤ -٩<br>
              ٢ س ≤ -٩ + ١<br>
              ٢ س ≤ -٨<br>
              س ≤ -٤
            </div>
          </div>
        </div>
        <div style="margin-top: 8px; padding-top: 6px; border-top: 1px dashed #cbd5e1; text-align: center; font-weight: bold;">
          مجموعة الحل : &nbsp; <span class="ans-red" style="background: #fef2f2; padding: 2px 10px; border-radius: 4px; border: 1px solid #fca5a5;">{ س | س ≤ -٤ &nbsp; أو &nbsp; س ≥ ٥ }</span>
        </div>
      `
          : `
        <div style="color: #64748b; line-height: 2.2;">
          <div>........................................................................................................................................</div>
          <div>........................................................................................................................................</div>
          <div>........................................................................................................................................</div>
          <div>........................................................................................................................................</div>
        </div>
        <div style="margin-top: 8px; font-weight: bold;">
          مجموعة الحل : &nbsp; <span style="color: #64748b;">{ .......................................................... }</span>
        </div>
      `
      }
    </div>

    <div class="exam-footer-note">
      ${isAnswerKey ? "تم بحمد الله • نموذج الإجابة" : "انتهت الأسئلة • موادي تتمنى لكم التوفيق والنجاح"}
    </div>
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
   4. INTERACTIVE REACT COMPONENT (SCREEN VIEW)
   ========================================================================= */

function MathG9P2Page() {
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [revealedItems, setRevealedItems] = useState<Record<string, boolean>>({});

  const toggleAllAnswers = () => {
    setShowAllAnswers((prev) => !prev);
  };

  const toggleItem = (key: string) => {
    setRevealedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const letters = ["أ", "ب", "جـ", "د"];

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
      {/* ===================================================================
          FLOATING ACTION BUTTONS STACK (Mandatory Rules)
          =================================================================== */}
      <div style={{ position: "fixed", zIndex: 9999 }}>
        {/* 1. Top button (bottom: 288px, right: 16px): Green Answer Key PDF */}
        <button
          onClick={() => generateMathG9P2PDF(true)}
          title="تحميل نموذج الإجابة (PDF)"
          style={{
            position: "fixed",
            bottom: "288px",
            right: "16px",
            width: "46px",
            height: "46px",
            backgroundColor: "#16a34a",
            border: "2px solid #000000",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transition: "transform 0.15s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              backgroundColor: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              fontSize: "18px",
              color: "#16a34a",
            }}
          >
            ↓
          </div>
        </button>

        {/* 2. Second button (bottom: 228px, right: 16px): Blue Blank Questions PDF */}
        <button
          onClick={() => generateMathG9P2PDF(false)}
          title="تحميل نموذج الأسئلة فقط (PDF)"
          style={{
            position: "fixed",
            bottom: "228px",
            right: "16px",
            width: "46px",
            height: "46px",
            backgroundColor: "#0284c7",
            border: "2px solid #000000",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transition: "transform 0.15s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              backgroundColor: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              fontSize: "18px",
              color: "#0284c7",
            }}
          >
            ↓
          </div>
        </button>

        {/* 3. Third button (bottom: 168px, right: 16px): Yellow Bulb Toggle */}
        <button
          onClick={toggleAllAnswers}
          title={showAllAnswers ? "إخفاء كل الإجابات" : "إظهار كل الإجابات"}
          style={{
            position: "fixed",
            bottom: "168px",
            right: "16px",
            width: "46px",
            height: "46px",
            backgroundColor: "#eab308",
            border: "2px solid #000000",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: "22px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transition: "transform 0.15s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          💡
        </button>

        {/* 4. Fourth button (bottom: 104px, right: 16px): Audio Player */}
        <AudioPlayer />
      </div>

      {/* ===================================================================
          MAIN EXAM CONTAINER
          =================================================================== */}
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
          pageId="math-g9-p2"
          grade="الصف الثالث المتوسط"
          subject="الرياضيات"
          defaultTitle='اختبار مادة الرياضيات: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
          coloredTitlePart="الفترة الثانية"
        />

        {/* Student Info Bar */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 220px",
            border: "1.5px solid #000000",
            borderRadius: "6px",
            marginBottom: "24px",
            fontSize: "15.5px",
            fontWeight: "bold",
          }}
        >
          <div style={{ padding: "8px 12px", borderLeft: "1.5px solid #000000" }}>
            اسم الطالب : ............................................................................................
          </div>
          <div style={{ padding: "8px 12px" }}>
            صف ٣ / ........................
          </div>
        </div>

        {/* =================================================================
            QUESTION 1: 10 MCQs (10 MARKS)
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
              السؤال الأول : اختر الإجابة الصحيحة لكل مما يلي :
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
              <div
                style={{
                  background: "#f1f5f9",
                  padding: "4px 14px",
                  borderLeft: "1.5px solid #000",
                }}
              >
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>١٠</div>
            </div>
          </div>

          {q1MCQs.map((q) => {
            const isRevealed =
              showAllAnswers || revealedItems[`q1-mcq-${q.id}`];

            return (
              <div
                key={q.id}
                onClick={() => toggleItem(`q1-mcq-${q.id}`)}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  marginBottom: "12px",
                  overflow: "hidden",
                  cursor: "pointer",
                  backgroundColor: "#ffffff",
                  transition: "all 0.15s",
                }}
              >
                <div
                  style={{
                    backgroundColor: "#f8fafc",
                    padding: "12px 14px",
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    borderBottom: "1px solid #cbd5e1",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "16px",
                    flexWrap: "wrap",
                  }}
                >
                  <span style={{ flex: 1, minWidth: "240px" }}>
                    {q.questionText}
                  </span>

                  {q.imageSrc && (
                    <img
                      src={q.imageSrc}
                      alt={q.imageAlt || ""}
                      style={{
                        objectFit: "contain",
                        display: "block",
                        backgroundColor: "#ffffff",
                        borderRadius: "6px",
                        padding: "4px",
                        border: "1px solid #e2e8f0",
                        ...q.imageStyleReact,
                      }}
                    />
                  )}
                </div>

                {/* Options Row (RTL natural order, separated by border-right on idx !== 0) */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    width: "100%",
                  }}
                >
                  {q.options.map((option, idx) => {
                    const isCorrect =
                      isRevealed && idx === q.correctAnswerIndex;

                    return (
                      <div
                        key={idx}
                        style={{
                          flex: 1,
                          padding: "10px 12px",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "15.5px",
                          fontWeight: isCorrect ? "bold" : "normal",
                          backgroundColor: isCorrect
                            ? "#dcfce7"
                            : "transparent",
                          color: isCorrect ? "#15803d" : "#0f172a",
                          borderRight:
                            idx !== 0 ? "1px solid #cbd5e1" : "none",
                          transition: "background 0.2s",
                        }}
                      >
                        <span
                          style={{
                            width: "24px",
                            height: "24px",
                            borderRadius: "50%",
                            border: isCorrect
                              ? "1.5px solid #16a34a"
                              : "1.5px solid #64748b",
                            backgroundColor: isCorrect
                              ? "#16a34a"
                              : "#ffffff",
                            color: isCorrect ? "#ffffff" : "#475569",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "13px",
                            fontWeight: "bold",
                            flexShrink: 0,
                          }}
                        >
                          {letters[idx]}
                        </span>
                        <span>{option}</span>
                      </div>
                    );
                  })}
                </div>

                {isRevealed && (
                  <div
                    style={{
                      padding: "10px 14px",
                      backgroundColor: "#f0fdf4",
                      borderTop: "1px dashed #86efac",
                      color: "#166534",
                      fontSize: "14.5px",
                      lineHeight: "1.65",
                    }}
                  >
                    <strong>الشرح والتوضيح:</strong> {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* =================================================================
            QUESTION 2: TRUE OR FALSE (6 MARKS)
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
              السؤال الثاني : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة فيما يلي :
            </h2>
            <div
              style={{
                display: "flex",
                border: "1.5px solid #000",
                borderRadius: "4px",
                overflow: "hidden",
                fontWeight: "bold",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  background: "#f1f5f9",
                  padding: "4px 14px",
                  borderLeft: "1.5px solid #000",
                }}
              >
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٦</div>
            </div>
          </div>

          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              overflow: "hidden",
            }}
          >
            {q2TrueFalse.map((item, idx) => {
              const isRevealed =
                showAllAnswers || revealedItems[`q2-tf-${item.id}`];

              return (
                <div
                  key={item.id}
                  onClick={() => toggleItem(`q2-tf-${item.id}`)}
                  style={{
                    borderBottom:
                      idx !== q2TrueFalse.length - 1
                        ? "1px solid #000000"
                        : "none",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      backgroundColor: isRevealed ? "#f8fafc" : "#ffffff",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", flex: 1 }}>
                      <div
                        style={{
                          width: "44px",
                          padding: "10px",
                          textAlign: "center",
                          fontWeight: "bold",
                          backgroundColor: "#f1f5f9",
                          borderLeft: "1px solid #000000",
                          alignSelf: "stretch",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {item.id}
                      </div>
                      <div
                        style={{
                          padding: "10px 14px",
                          fontWeight: "bold",
                          fontSize: "15.5px",
                          flex: 1,
                        }}
                      >
                        {item.statement}
                      </div>
                    </div>

                    <div
                      style={{
                        width: "96px",
                        padding: "10px",
                        textAlign: "center",
                        fontWeight: "bold",
                        fontSize: "18px",
                        borderRight: "1px solid #000000",
                        alignSelf: "stretch",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: isRevealed
                          ? item.isTrue
                            ? "#15803d"
                            : "#dc2626"
                          : "#64748b",
                      }}
                    >
                      {isRevealed ? (item.isTrue ? "( ✓ )" : "( ✗ )") : "(     )"}
                    </div>
                  </div>

                  {isRevealed && (
                    <div
                      style={{
                        padding: "8px 14px",
                        backgroundColor: "#f0fdf4",
                        borderTop: "1px dashed #86efac",
                        color: "#166534",
                        fontSize: "14.5px",
                      }}
                    >
                      <strong>الشرح والتوضيح:</strong> {item.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* =================================================================
            QUESTION 3: APPLIED LINEAR EQUATION (2 MARKS)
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
              السؤال الثالث : مسألة تطبيقية :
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
              <div
                style={{
                  background: "#f1f5f9",
                  padding: "4px 14px",
                  borderLeft: "1.5px solid #000",
                }}
              >
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٢</div>
            </div>
          </div>

          {(() => {
            const isRevealed = showAllAnswers || revealedItems["q3"];
            return (
              <div
                onClick={() => toggleItem("q3")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "18px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    fontWeight: "bold",
                    fontSize: "16px",
                    marginBottom: "14px",
                  }}
                >
                  اشترى محمد أجهزة كهربائية بالتقسيط حيث دفع ٧٥٠ ريالاً دفعة أولى، ويدفع ١٠٠ ريال كل أسبوع.
                </div>

                <div style={{ marginBottom: "14px" }}>
                  <div style={{ fontWeight: "bold", marginBottom: "6px" }}>
                    أ ) اكتب معادلة للمبلغ الكلي بعد ( س ) أسبوع .
                  </div>
                  <div
                    style={{
                      paddingRight: "20px",
                      fontWeight: "bold",
                      color: isRevealed ? "#dc2626" : "#94a3b8",
                    }}
                  >
                    {isRevealed
                      ? "ص = م س + ب   ⇐   ص = ١٠٠ س + ٧٥٠"
                      : "............................................................................................................................"}
                  </div>
                </div>

                <div>
                  <div style={{ fontWeight: "bold", marginBottom: "6px" }}>
                    ب ) أوجد المبلغ الذي سيدفعه محمد بعد ٨ أسابيع .
                  </div>
                  <div
                    style={{
                      paddingRight: "20px",
                      fontWeight: "bold",
                      color: isRevealed ? "#dc2626" : "#94a3b8",
                    }}
                  >
                    {isRevealed
                      ? "ص = ١٠٠ × ٨ + ٧٥٠ = ٨٠٠ + ٧٥٠ = ١٥٥٠ ريالاً"
                      : "............................................................................................................................"}
                  </div>
                </div>

                {isRevealed && (
                  <div
                    style={{
                      marginTop: "14px",
                      padding: "10px 14px",
                      backgroundColor: "#f0fdf4",
                      borderTop: "1px dashed #86efac",
                      color: "#166534",
                      fontSize: "14.5px",
                      borderRadius: "4px",
                      lineHeight: "1.65",
                    }}
                  >
                    <strong>الشرح والتوضيح:</strong>
                    <div>
                      • الدفعة الأولى تمثل المقطع الصادي (ب = ٧٥٠)، والقسط الأسبوعي يمثل معدل التغير/الميل (م = ١٠٠) ⇐ ص = ١٠٠ س + ٧٥٠.
                    </div>
                    <div>
                      • لإيجاد المبلغ بعد ٨ أسابيع نعوّض بـ (س = ٨): ص = ١٠٠(٨) + ٧٥٠ = ٨٠٠ + ٧٥٠ = ١٥٥٠ ريالاً.
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
        </div>

        {/* =================================================================
            QUESTION 4: ABSOLUTE VALUE INEQUALITY (2 MARKS)
            ================================================================= */}
        <div style={{ marginBottom: "16px" }}>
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
              السؤال الرابع : حل المتباينة : &nbsp; | ٢ س - ١ | ≥ ٩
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
              <div
                style={{
                  background: "#f1f5f9",
                  padding: "4px 14px",
                  borderLeft: "1.5px solid #000",
                }}
              >
                الدرجة
              </div>
              <div style={{ padding: "4px 16px" }}>٢</div>
            </div>
          </div>

          {(() => {
            const isRevealed = showAllAnswers || revealedItems["q4"];
            return (
              <div
                onClick={() => toggleItem("q4")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "18px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                }}
              >
                {isRevealed ? (
                  <>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "24px",
                        textAlign: "center",
                        padding: "8px 0",
                      }}
                    >
                      <div
                        style={{
                          borderLeft: "1.5px dashed #cbd5e1",
                          paddingLeft: "16px",
                        }}
                      >
                        <div
                          style={{
                            fontWeight: "bold",
                            color: "#0f172a",
                            marginBottom: "8px",
                          }}
                        >
                          الحالة الأولى (الموجبة):
                        </div>
                        <div
                          style={{
                            color: "#dc2626",
                            fontWeight: "bold",
                            lineHeight: "1.9",
                            fontSize: "16.5px",
                          }}
                        >
                          <div>٢ س - ١ ≥ ٩</div>
                          <div>٢ س ≥ ٩ + ١</div>
                          <div>٢ س ≥ ١٠</div>
                          <div>س ≥ ٥</div>
                        </div>
                      </div>

                      <div>
                        <div
                          style={{
                            fontWeight: "bold",
                            color: "#0f172a",
                            marginBottom: "8px",
                          }}
                        >
                          الحالة الثانية (السالبة):
                        </div>
                        <div
                          style={{
                            color: "#dc2626",
                            fontWeight: "bold",
                            lineHeight: "1.9",
                            fontSize: "16.5px",
                          }}
                        >
                          <div>٢ س - ١ ≤ -٩</div>
                          <div>٢ س ≤ -٩ + ١</div>
                          <div>٢ س ≤ -٨</div>
                          <div>س ≤ -٤</div>
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        marginTop: "14px",
                        paddingTop: "10px",
                        borderTop: "1px dashed #cbd5e1",
                        textAlign: "center",
                        fontWeight: "bold",
                        fontSize: "16px",
                      }}
                    >
                      مجموعة الحل : &nbsp;
                      <span
                        style={{
                          color: "#dc2626",
                          backgroundColor: "#fef2f2",
                          padding: "4px 12px",
                          borderRadius: "6px",
                          border: "1px solid #fca5a5",
                        }}
                      >
                        {"{ س | س ≤ -٤   أو   س ≥ ٥ }"}
                      </span>
                    </div>

                    <div
                      style={{
                        marginTop: "14px",
                        padding: "10px 14px",
                        backgroundColor: "#f0fdf4",
                        borderTop: "1px dashed #86efac",
                        color: "#166534",
                        fontSize: "14.5px",
                        borderRadius: "4px",
                        lineHeight: "1.65",
                      }}
                    >
                      <strong>الشرح والتوضيح:</strong> متباينة القيمة المطلقة على الصورة | أ | ≥ جـ تنقسم إلى متباينتين مركبتين بـ «أو»: (٢ س - ١ ≥ ٩) ⇐ س ≥ ٥، أو (٢ س - ١ ≤ -٩) ⇐ س ≤ -٤.
                    </div>
                  </>
                ) : (
                  <div style={{ color: "#94a3b8", lineHeight: "2.2" }}>
                    <div>............................................................................................................................</div>
                    <div>............................................................................................................................</div>
                    <div>............................................................................................................................</div>
                    <div
                      style={{
                        marginTop: "8px",
                        fontWeight: "bold",
                        color: "#0f172a",
                      }}
                    >
                      مجموعة الحل : &nbsp;
                      <span style={{ color: "#94a3b8" }}>
                        {"{ .......................................................... }"}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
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
          انتهت الأسئلة • موادي تتمنى لكم التوفيق والنجاح
        </div>
      </div>
    </div>
  );
}

