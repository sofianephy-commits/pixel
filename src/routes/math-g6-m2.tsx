import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g6-m2")({
  head: () => ({
    meta: [
      {
        title:
          "اختبار مادة الرياضيات - الصف السادس الابتدائي - الفترة الثانية 1448 | منصة مناهل العلم",
      },
      {
        name: "description",
        content:
          "اختبار مادة الرياضيات للصف السادس الابتدائي - الفترة الثانية - الفصل الدراسي الأول 1448 هـ - أسئلة الاختيار من متعدد، الصواب والخطأ، والمسائل التطبيقية مع نموذج الإجابة الرسمي والتحميل المباشر PDF.",
      },
    ],
  }),
  component: MathG6M2Page,
});

/* =========================================================================
   1. DATA & HELPER FUNCTIONS
   ========================================================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// Component for horizontal fractions in Math (AGENTS.md strict standard)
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
      fontSize: "0.95em",
      lineHeight: "1.1",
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

// Question 1: Multiple Choice Questions (10 items - 10 marks)
interface MCQItem {
  id: number;
  questionText: React.ReactNode;
  options: React.ReactNode[];
  rawOptionsText: string[];
  correctAnswerIndex: number;
  explanation: React.ReactNode;
}

const mathMCQs: MCQItem[] = [
  {
    id: 1,
    questionText: "١) القاسم المشترك الأكبر ( ق . م . أ ) للعددين ١٨ ، ٢٧ هو:",
    options: ["٢", "٣", "٦", "٩"],
    rawOptionsText: ["٢", "٣", "٦", "٩"],
    correctAnswerIndex: 3, // د) ٩
    explanation: (
      <span>
        قواسم العدد ١٨ هي: (١، ٢، ٣، ٦، ٩، ١٨)، وقواسم العدد ٢٧ هي: (١، ٣، ٩،
        ٢٧). القواسم المشتركة بينهما هي (١، ٣، ٩)، وأكبرها هو القاسم المشترك
        الأكبر ( ق . م . أ ) = ٩.
      </span>
    ),
  },
  {
    id: 2,
    questionText: (
      <span>
        ٢) رسمتْ عبيرُ مستطيلاً طولُه ٤{" "}
        <MathFraction num="٣" den="٤" /> سم. اكتبْ هذا العددَ الكسريَّ في صورةِ
        كسرٍ غيرِ فعليّ:
      </span>
    ),
    options: [
      <span>
        <MathFraction num="١١" den="٤" />
      </span>,
      <span>
        <MathFraction num="١٦" den="٢" />
      </span>,
      <span>
        <MathFraction num="١٩" den="٤" />
      </span>,
      <span>
        <MathFraction num="٢٨" den="٢" />
      </span>,
    ],
    rawOptionsText: [
      '<span class="frac"><span class="frac-top">١١</span><span class="frac-bot">٤</span></span>',
      '<span class="frac"><span class="frac-top">١٦</span><span class="frac-bot">٢</span></span>',
      '<span class="frac"><span class="frac-top">١٩</span><span class="frac-bot">٤</span></span>',
      '<span class="frac"><span class="frac-top">٢٨</span><span class="frac-bot">٢</span></span>',
    ],
    correctAnswerIndex: 2, // جـ) ١٩/٤
    explanation: (
      <span>
        لتحويل العدد الكسري إلى كسر غير فعلي: نضرب العدد الكلي في المقام ونجمع
        عليه البسط: (٤ × ٤) + ٣ = ١٦ + ٣ = ١٩، ونبقي المقام كما هو (٤). إذن
        الكسر غير الفعلي هو <MathFraction num="١٩" den="٤" />.
      </span>
    ),
  },
  {
    id: 3,
    questionText: "٣) ناتج ضرب ٢,٧ × ٦ يساوي:",
    options: ["٠,١٦٢", "١,٦٢", "٦١٦,٠٢", "١٦,٢"],
    rawOptionsText: ["٠,١٦٢", "١,٦٢", "٦١٦,٠٢", "١٦,٢"],
    correctAnswerIndex: 3, // د) ١٦,٢
    explanation: (
      <span>
        نضرب كأعداد صحيحة: ٢٧ × ٦ = ١٦٢. وبما أن الفاصلة العشرية في العدد ٢,٧
        تقع بعد منزلة عشرية واحدة، نضع الفاصلة بعد منزلة واحدة من اليمين فيكون
        الناتج: ١٦,٢.
      </span>
    ),
  },
  {
    id: 4,
    questionText: "٤) ناتجُ قسمةِ ٣٩,٣٩ ÷ ٣ =",
    options: ["١٣,١٣", "١٣,٣١", "١٣,٣٩", "٣٩,١٣"],
    rawOptionsText: ["١٣,١٣", "١٣,٣١", "١٣,٣٩", "٣٩,١٣"],
    correctAnswerIndex: 0, // أ) ١٣,١٣
    explanation: (
      <span>
        نقسم من اليسار: ٣ ÷ ٣ = ١ ، ٩ ÷ ٣ = ٣ ، ثم نضع الفاصلة العشرية ، ثم ٣ ÷ ٣
        = ١ ، ٩ ÷ ٣ = ٣. فيكون ناتج القسمة هو ١٣,١٣.
      </span>
    ),
  },
  {
    id: 5,
    questionText: "٥) تقدير ناتج الطرح مستعملاً الحد الأدنى، ٣٥,٨٩ - ٢١,٤٥ هو:",
    options: ["١٥", "١٠", "٧", "٥"],
    rawOptionsText: ["١٥", "١٠", "٧", "٥"],
    correctAnswerIndex: 1, // ب) ١٠
    explanation: (
      <span>
        في التقدير للحد الأدنى، نثبت الرقم في المنزلة الكبرى ونستبدل باقي
        الأرقام عن يمينه بأصفار: ٣٥,٨٩ تصبح ٣٠ ، و ٢١,٤٥ تصبح ٢٠. إذن التقدير هو:
        ٣٠ - ٢٠ = ١٠.
      </span>
    ),
  },
  {
    id: 6,
    questionText:
      "٦) في إحدى ليالي الشتاء، كانت كمية الأمطار الساقطة في المنطقة الغربية ١٢,٠٨ ملم. ما العدد الكسري الذي يمثل كمية الأمطار الساقطة في أبسط صورة؟",
    options: [
      <span>
        ١٢ <MathFraction num="٨" den="١٠" />
      </span>,
      <span>
        ١٢ <MathFraction num="٤" den="٥" />
      </span>,
      <span>
        ١٢ <MathFraction num="٤" den="٢٥" />
      </span>,
      <span>
        ١٢ <MathFraction num="٢" den="٢٥" />
      </span>,
    ],
    rawOptionsText: [
      '١٢ <span class="frac"><span class="frac-top">٨</span><span class="frac-bot">١٠</span></span>',
      '١٢ <span class="frac"><span class="frac-top">٤</span><span class="frac-bot">٥</span></span>',
      '١٢ <span class="frac"><span class="frac-top">٤</span><span class="frac-bot">٢٥</span></span>',
      '١٢ <span class="frac"><span class="frac-top">٢</span><span class="frac-bot">٢٥</span></span>',
    ],
    correctAnswerIndex: 3, // د) ١٢ و ٢/٢٥
    explanation: (
      <span>
        الكسر العشري ٠,٠٨ يُكتب في صورة كسر اعتيادي:{" "}
        <MathFraction num="٨" den="١٠٠" />. وبقسمة البسط والمقام على ٤ للتبسيط:{" "}
        <MathFraction num="٨ ÷ ٤" den="١٠٠ ÷ ٤" /> ={" "}
        <MathFraction num="٢" den="٢٥" />. فيكون العدد الكسري في أبسط صورة: ١٢{" "}
        <MathFraction num="٢" den="٢٥" />.
      </span>
    ),
  },
  {
    id: 7,
    questionText:
      "٧) لدى نَجَّار لوح من الخشب طوله ٧,٥٠ متر، قَطَع منه ٢,٧٥ متر، فكم متراً بقي منه؟",
    options: ["٢,٧٥", "٤,٢٥", "٤,٧٥", "١٠,٢٥"],
    rawOptionsText: ["٢,٧٥", "٤,٢٥", "٤,٧٥", "١٠,٢٥"],
    correctAnswerIndex: 2, // جـ) ٤,٧٥
    explanation: (
      <span>
        لحساب الطول المتبقي نطرح ما تم قطعه من الطول الكلي: ٧,٥٠ - ٢,٧٥ = ٤,٧٥
        أمتار.
      </span>
    ),
  },
  {
    id: 8,
    questionText: (
      <span>
        ٨) أيُّ الكسور الآتية يقل عن <MathFraction num="١" den="٢" />؟
      </span>
    ),
    options: [
      <span>
        <MathFraction num="٣" den="٨" />
      </span>,
      <span>
        <MathFraction num="٥" den="٨" />
      </span>,
      <span>
        <MathFraction num="٥" den="٧" />
      </span>,
      <span>
        <MathFraction num="٩" den="١٦" />
      </span>,
    ],
    rawOptionsText: [
      '<span class="frac"><span class="frac-top">٣</span><span class="frac-bot">٨</span></span>',
      '<span class="frac"><span class="frac-top">٥</span><span class="frac-bot">٨</span></span>',
      '<span class="frac"><span class="frac-top">٥</span><span class="frac-bot">٧</span></span>',
      '<span class="frac"><span class="frac-top">٩</span><span class="frac-bot">١٦</span></span>',
    ],
    correctAnswerIndex: 0, // أ) ٣/٨
    explanation: (
      <span>
        نقارن البسط بنصف المقام: في الكسر <MathFraction num="٣" den="٨" /> نصف
        المقام ٨ هو ٤، وبما أن البسط ٣ أصغر من ٤، فإن الكسر يقل عن{" "}
        <MathFraction num="١" den="٢" />. أما باقي الخيارات فبسطها أكبر من نصف
        مقامها فتزيد عن النصف.
      </span>
    ),
  },
  {
    id: 9,
    questionText: (
      <span>
        ٩) يصلُ طولُ النمرِ سيبيري إلى ٣{" "}
        <MathFraction num="٣" den="٥" /> أمتارٍ تقريبًا. اكتبْ هذا الطولَ في
        صورةِ كسرٍ عشريّ:
      </span>
    ),
    options: ["١,٦", "٣,٣", "٣,٥", "٣,٦"],
    rawOptionsText: ["١,٦", "٣,٣", "٣,٥", "٣,٦"],
    correctAnswerIndex: 3, // د) ٣,٦
    explanation: (
      <span>
        لتحويل الكسر <MathFraction num="٣" den="٥" /> إلى كسر عشري، نضرب البسط
        والمقام في ٢ ليصبح المقام ١٠:{" "}
        <MathFraction num="٣ × ٢" den="٥ × ٢" /> ={" "}
        <MathFraction num="٦" den="١٠" /> = ٠,٦. وبإضافة العدد الصحيح ٣، يصبح
        الطول ٣,٦ أمتار.
      </span>
    ),
  },
  {
    id: 10,
    questionText:
      "١٠) يراد تقسيم قطعة مستطيلة من الخشب طولها ١,٥ متر إلى قطع متساوية طول الواحدة منها ٠,٢٥ متر. عدد هذه القطع يساوي:",
    options: ["٣", "٤", "٥", "٦"],
    rawOptionsText: ["٣", "٤", "٥", "٦"],
    correctAnswerIndex: 3, // د) ٦
    explanation: (
      <span>
        عدد القطع = ١,٥ ÷ ٠,٢٥. نضرب كلا العددين في ١٠٠ للتخلص من الفواصل
        العشرية: ١٥٠ ÷ ٢٥ = ٦ قطع.
      </span>
    ),
  },
];

// Question 2: True/False Questions (8 items - 8 marks)
const mathTrueFalse = [
  {
    id: 1,
    statement: "العدد سبعة وخمسون من ألف مكتوب بالصيغة القياسية ( ٠,٥٧ )",
    isCorrect: false, // ( ✗ )
    explanation:
      "سبعة وخمسون من ألف يُكتب بالصيغة القياسية: ٠,٠٥٧ (ثلاث منازل عشرية)، أما ٠,٥٧ فهو سبعة وخمسون من مئة. إذن العبارة خاطئة ( ✗ ).",
  },
  {
    id: 2,
    statement: "ناتج ٢١,٤ × ٣,٨ يساوي ٨١٣,٢",
    isCorrect: false, // ( ✗ )
    explanation:
      "ضرب ٢١٤ × ٣٨ = ٨١٣٢. وتوضع الفاصلة العشرية بعد منزلتين (منزلة من كل عدد مضروب): ٨١,٣٢ وليس ٨١٣,٢. إذن العبارة خاطئة ( ✗ ).",
  },
  {
    id: 3,
    statement: "تقريب العدد ٢٧٢,٣٣٩ إلى أقرب جُزء من مئة هو ٢٧٢,٣٤",
    isCorrect: true, // ( ✓ )
    explanation:
      "الرقم في أجزاء الألف هو ٩ (٩ ≥ ٥)، فنضيف ١ إلى منزلة أجزاء المئة ٣ فتصبح ٤: ٢٧٢,٣٤. إذن العبارة صحيحة ( ✓ ).",
  },
  {
    id: 4,
    statement: "القاسم المشترك الأكبر للعددين ١٨ ، ٣٠ هو ٦",
    isCorrect: true, // ( ✓ )
    explanation:
      "قواسم ١٨: (١، ٢، ٣، ٦، ٩، ١٨)، وقواسم ٣٠: (١، ٢، ٣، ٥، ٦، ١٠، ١٥، ٣٠). القواسم المشتركة: (١، ٢، ٣، ٦)، وأكبرها هو ٦. إذن العبارة صحيحة ( ✓ ).",
  },
  {
    id: 5,
    statement:
      "يبلغُ ثَمَنُ حباتٍ من البسكويت ٦,٨٥ ريالات. تقريبُ هذا الثمنِ إلى أقربِ ريالٍ هو ٧ ريالات.",
    isCorrect: true, // ( ✓ )
    explanation:
      "عند التقريب إلى أقرب ريال (إلى أقرب عدد كلي)، ننظر إلى رقم أجزاء العشرة ٨ (٨ ≥ ٥)، فنقرب بزيادة ١ ليصبح الثمن ٧ ريالات. إذن العبارة صحيحة ( ✓ ).",
  },
  {
    id: 6,
    statement: "ناتجُ قسمةِ ٨,٤ ÷ ٠,٢ يساوي ٤,٢",
    isCorrect: false, // ( ✗ )
    explanation:
      "بضرب طرفي القسمة في ١٠ لجعل المقسوم عليه عدداً كلياً: ٨٤ ÷ ٢ = ٤٢ وليس ٤,٢. إذن العبارة خاطئة ( ✗ ).",
  },
  {
    id: 7,
    statement: (
      <span>
        يبعدُ بيتُ طلالٍ مسافة ٣,٢٥ كيلومتر عن المدرسةِ. تُكتبُ هذه المسافة في
        صورةِ عددٍ كسريّ في أبسط صورة ٣{" "}
        <MathFraction num="١" den="٤" />
      </span>
    ),
    isCorrect: true, // ( ✓ )
    explanation: (
      <span>
        الكسر العشري ٠,٢٥ يكافئ <MathFraction num="٢٥" den="١٠٠" /> ={" "}
        <MathFraction num="١" den="٤" /> بالقسمة على ٢٥، فيكون العدد الكسري ٣{" "}
        <MathFraction num="١" den="٤" />. إذن العبارة صحيحة ( ✓ ).
      </span>
    ),
  },
  {
    id: 8,
    statement: "ناتج ضرب ٠,٤ × ٠,٧ يساوي ٢,٨",
    isCorrect: false, // ( ✗ )
    explanation:
      "نضرب ٤ × ٧ = ٢٨. الفاصلة بعد منزلة في كل عدد (مجموع منزلتين)، فيكون الناتج ٠,٢٨ وليس ٢,٨. إذن العبارة خاطئة ( ✗ ).",
  },
];

/* =========================================================================
   2. HIGH-PRECISION PDF EXPORT (2 BALANCED A4 PAGES)
   ========================================================================= */

function generateMathG6M2PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  // Dynamic header lookup
  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-math-g6-m2-${id}`;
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
  const l2 = getHeaderVal("l2", "الصف: السادس الابتدائي");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة الرياضيات - الفترة الثانية - سادس ابتدائي 1448</title>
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
      font-size: 11pt;
      line-height: 1.3;
      color: #000;
      background: #fff;
      direction: rtl;
    }
    .page-container {
      width: 100%;
      min-height: 297mm;
      padding: 10mm;
      box-sizing: border-box;
      position: relative;
    }
    .page-break {
      page-break-before: always;
      break-before: page;
    }

    /* Official Exam Header Table */
    .header-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 6px;
    }
    .header-table td {
      border: 1.5px solid #000;
      padding: 3px 6px;
      vertical-align: middle;
      font-size: 9.5pt;
    }
    .header-right {
      width: 30%;
      text-align: right;
      line-height: 1.25;
    }
    .header-center {
      width: 40%;
      text-align: center;
      line-height: 1.25;
    }
    .header-left {
      width: 30%;
      text-align: right;
      line-height: 1.25;
    }
    .header-logo {
      height: 44px;
      max-width: 120px;
      object-fit: contain;
      margin: 0 auto 2px auto;
      display: block;
    }
    .exam-title-box {
      font-size: 10.5pt;
      font-weight: bold;
      margin-top: 1px;
    }
    .key-badge {
      display: inline-block;
      margin-top: 2px;
      padding: 1px 6px;
      font-size: 9pt;
      font-weight: bold;
      color: #15803d;
      background: #dcfce7;
      border: 1px solid #16a34a;
      border-radius: 3px;
    }

    /* Student Info Bar */
    .student-bar {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 6px;
      font-size: 9.5pt;
    }
    .student-bar td {
      border: 1.5px solid #000;
      padding: 3px 8px;
    }

    /* Section Container & Badges */
    .section-title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 5px;
      border-bottom: 1.5px solid #000;
      padding-bottom: 2px;
    }
    .section-heading {
      font-size: 11pt;
      font-weight: bold;
      color: #000;
      text-decoration: underline;
    }
    .section-grade-box {
      border: 1.5px solid #000;
      border-radius: 3px;
      display: inline-flex;
      font-size: 9pt;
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

    /* MCQ Box */
    .mcq-box {
      border: 1px solid #94a3b8;
      border-radius: 4px;
      margin-bottom: 4px;
      background: #ffffff;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
    .mcq-q {
      padding: 3px 8px;
      font-weight: bold;
      font-size: 10pt;
      border-bottom: 1px solid #e2e8f0;
      background: #f8fafc;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .mcq-opts {
      display: flex;
      flex-direction: row-reverse;
      width: 100%;
    }
    .mcq-opt {
      flex: 1;
      padding: 3px 5px;
      font-size: 9.5pt;
      display: flex;
      align-items: center;
      gap: 4px;
      border-right: 1px solid #cbd5e1;
      box-sizing: border-box;
    }
    .mcq-opt:last-child {
      border-right: none;
    }
    .mcq-opt.correct {
      background-color: #dcfce7 !important;
      font-weight: bold;
      color: #15803d;
    }
    .opt-badge {
      width: 17px;
      height: 17px;
      border-radius: 50%;
      border: 1px solid #64748b;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 8.5pt;
      font-weight: bold;
      flex-shrink: 0;
      background: #ffffff;
    }
    .mcq-opt.correct .opt-badge {
      border-color: #16a34a;
      background: #16a34a;
      color: #ffffff;
    }

    /* Explanation Box */
    .exp-box {
      background: #f0fdf4;
      border-top: 1px dashed #86efac;
      padding: 2px 8px;
      font-size: 8.5pt;
      color: #166534;
      line-height: 1.25;
    }

    /* Horizontal Math Fraction in PDF */
    .frac {
      display: inline-flex;
      flex-direction: column;
      vertical-align: middle;
      text-align: center;
      padding: 0 2px;
      font-size: 0.9em;
      line-height: 1.05;
    }
    .frac-top {
      border-bottom: 1.5px solid currentColor;
      padding-bottom: 1px;
      display: block;
    }
    .frac-bot {
      padding-top: 1px;
      display: block;
    }

    /* True/False Table */
    .tf-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 6px;
    }
    .tf-table th, .tf-table td {
      border: 1px solid #cbd5e1;
      padding: 3px 6px;
      font-size: 9.5pt;
    }
    .tf-table th {
      background: #f1f5f9;
      font-weight: bold;
      text-align: center;
    }

    /* Applied Steps Boxes */
    .step-box {
      border: 1px solid #94a3b8;
      border-radius: 4px;
      padding: 4px 8px;
      margin-bottom: 5px;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
      background: #fff;
      font-size: 9.5pt;
    }
    .ans-tag {
      background: #dcfce7;
      color: #15803d;
      padding: 1px 6px;
      border-radius: 3px;
      font-weight: bold;
      border: 1px solid #86efac;
      display: inline-block;
    }

    /* Exam Ending Footer Note (Rule 11) */
    .exam-footer-note {
      margin-top: 14px;
      padding-top: 6px;
      border-top: 1px dashed #cbd5e1;
      text-align: center;
      font-size: 9pt;
      font-weight: bold;
      color: #64748b;
    }
  </style>
</head>
<body>

  <!-- =====================================================================
       PAGE 1: Header + Student Bar + Question 1 (10 MCQs)
       ===================================================================== -->
  <div class="page-container">
    <!-- Official Header Table -->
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

    <!-- Student Info Bar -->
    <table class="student-bar">
      <tr>
        <td style="width: 65%;"><strong>اسم الطالب :</strong> ............................................................................................</td>
        <td style="width: 35%;"><strong>رقم الجلوس :</strong> ........................</td>
      </tr>
    </table>

    <!-- السؤال الأول: الاختيار من متعدد (١٠ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الأول : اختر الإجابة الصحيحة فيما يأتي بتظليل الحرف المناسب:</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">١٠</span>
      </div>
    </div>

    <!-- 10 MCQs -->
    ${mathMCQs
      .map((q) => {
        const letters = ["أ", "ب", "جـ", "د"];
        return `
        <div class="mcq-box">
          <div class="mcq-q">
            <span>${
              q.id === 2
                ? '٢) رسمتْ عبيرُ مستطيلاً طولُه ٤ <span class="frac"><span class="frac-top">٣</span><span class="frac-bot">٤</span></span> سم. اكتبْ هذا العددَ الكسريَّ في صورةِ كسرٍ غيرِ فعليّ:'
                : q.id === 8
                ? '٨) أيُّ الكسور الآتية يقل عن <span class="frac"><span class="frac-top">١</span><span class="frac-bot">٢</span></span>؟'
                : q.id === 9
                ? '٩) يصلُ طولُ النمرِ سيبيري إلى ٣ <span class="frac"><span class="frac-top">٣</span><span class="frac-bot">٥</span></span> أمتارٍ تقريبًا. اكتبْ هذا الطولَ في صورةِ كسرٍ عشريّ:'
                : q.questionText
            }</span>
          </div>
          <div class="mcq-opts">
            ${q.rawOptionsText
              .map((optText, i) => {
                const isCorrect = isAnswerKey && i === q.correctAnswerIndex;
                return `
                <div class="mcq-opt ${isCorrect ? "correct" : ""}">
                  <span class="opt-badge">${letters[i]}</span>
                  <span>${optText}</span>
                </div>
              `;
              })
              .reverse()
              .join("")}
          </div>
          ${
            isAnswerKey
              ? `
            <div class="exp-box">
              <strong>الشرح والتوضيح:</strong> 
              ${
                q.id === 1
                  ? "قواسم ١٨: (١، ٢، ٣، ٦، ٩، ١٨)، وقواسم ٢٧: (١، ٣، ٩، ٢٧). القواسم المشتركة هي (١، ٣، ٩)، وأكبرها ( ق . م . أ ) = ٩."
                  : q.id === 2
                  ? 'نضرب العدد الكلي في المقام ونجمع البسط: (٤ × ٤) + ٣ = ١٩، ونبقي المقام كما هو ٤: <span class="frac"><span class="frac-top">١٩</span><span class="frac-bot">٤</span></span>.'
                  : q.id === 3
                  ? "نضرب كأعداد صحيحة: ٢٧ × ٦ = ١٦٢، ونضع الفاصلة بعد منزلة واحدة: ١٦,٢."
                  : q.id === 4
                  ? "بقسمة ٣٩,٣٩ على ٣ من اليسار: ٣÷٣=١، ٩÷٣=٣، ثم الفاصلة، ٣÷٣=١، ٩÷٣=٣، فيكون الناتج ١٣,١٣."
                  : q.id === 5
                  ? "في الحد الأدنى نأخذ الرقم في المنزلة الكبرى ونضع أصفاراً: ٣٠ - ٢٠ = ١٠."
                  : q.id === 6
                  ? '٠,٠٨ = <span class="frac"><span class="frac-top">٨</span><span class="frac-bot">١٠٠</span></span> = <span class="frac"><span class="frac-top">٢</span><span class="frac-bot">٢٥</span></span>، فيكون العدد الكسري في أبسط صورة: ١٢ <span class="frac"><span class="frac-top">٢</span><span class="frac-bot">٢٥</span></span>.'
                  : q.id === 7
                  ? "طرح الكسور العشرية: ٧,٥٠ - ٢,٧٥ = ٤,٧٥ أمتار."
                  : q.id === 8
                  ? 'نصف المقام ٨ هو ٤، وبما أن البسط ٣ أصغر من ٤، فإن <span class="frac"><span class="frac-top">٣</span><span class="frac-bot">٨</span></span> يقل عن <span class="frac"><span class="frac-top">١</span><span class="frac-bot">٢</span></span>.'
                  : q.id === 9
                  ? '<span class="frac"><span class="frac-top">٣</span><span class="frac-bot">٥</span></span> = <span class="frac"><span class="frac-top">٦</span><span class="frac-bot">١٠</span></span> = ٠,٦، وبإضافة العدد الكلي ٣ نحصل على ٣,٦ أمتار.'
                  : "عدد القطع = ١,٥ ÷ ٠,٢٥ = ١٥٠ ÷ ٢٥ = ٦ قطع."
              }
            </div>
          `
              : ""
          }
        </div>
      `;
      })
      .join("")}
  </div>

  <!-- =====================================================================
       PAGE 2: Question 2 (True/False) + Question 3 (Applied Problems) + Footer
       ===================================================================== -->
  <div class="page-container page-break">
    <!-- السؤال الثاني: صح أو خطأ (٨ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الثاني : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة:</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٨</span>
      </div>
    </div>

    <table class="tf-table">
      <thead>
        <tr>
          <th style="width: 8%;">م</th>
          <th style="width: 74%;">العبــــــــــــــــــــــــــــــــــــــــارة</th>
          <th style="width: 18%;">الإجابة</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="text-align: center; font-weight: bold;">١</td>
          <td>العدد سبعة وخمسون من ألف مكتوب بالصيغة القياسية ( ٠,٥٧ )</td>
          <td style="text-align: center; font-weight: bold; font-size: 12pt; color: #dc2626;">
            ${isAnswerKey ? "( ✗ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٢</td>
          <td>ناتج ٢١,٤ × ٣,٨ يساوي ٨١٣,٢</td>
          <td style="text-align: center; font-weight: bold; font-size: 12pt; color: #dc2626;">
            ${isAnswerKey ? "( ✗ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٣</td>
          <td>تقريب العدد ٢٧٢,٣٣٩ إلى أقرب جُزء من مئة هو ٢٧٢,٣٤</td>
          <td style="text-align: center; font-weight: bold; font-size: 12pt; color: #15803d;">
            ${isAnswerKey ? "( ✓ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٤</td>
          <td>القاسم المشترك الأكبر للعددين ١٨ ، ٣٠ هو ٦</td>
          <td style="text-align: center; font-weight: bold; font-size: 12pt; color: #15803d;">
            ${isAnswerKey ? "( ✓ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٥</td>
          <td>يبلغُ ثَمَنُ حباتٍ من البسكويت ٦,٨٥ ريالات. تقريبُ هذا الثمنِ إلى أقربِ ريالٍ هو ٧ ريالات.</td>
          <td style="text-align: center; font-weight: bold; font-size: 12pt; color: #15803d;">
            ${isAnswerKey ? "( ✓ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٦</td>
          <td>ناتجُ قسمةِ ٨,٤ ÷ ٠,٢ يساوي ٤,٢</td>
          <td style="text-align: center; font-weight: bold; font-size: 12pt; color: #dc2626;">
            ${isAnswerKey ? "( ✗ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٧</td>
          <td>يبعدُ بيتُ طلالٍ مسافة ٣,٢٥ كيلومتر عن المدرسةِ. تُكتبُ هذه المسافة في صورةِ عددٍ كسريّ في أبسط صورة ٣ <span class="frac"><span class="frac-top">١</span><span class="frac-bot">٤</span></span></td>
          <td style="text-align: center; font-weight: bold; font-size: 12pt; color: #15803d;">
            ${isAnswerKey ? "( ✓ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
        <tr>
          <td style="text-align: center; font-weight: bold;">٨</td>
          <td>ناتج ضرب ٠,٤ × ٠,٧ يساوي ٢,٨</td>
          <td style="text-align: center; font-weight: bold; font-size: 12pt; color: #dc2626;">
            ${isAnswerKey ? "( ✗ )" : "( &nbsp;&nbsp;&nbsp; )"}
          </td>
        </tr>
      </tbody>
    </table>

    ${
      isAnswerKey
        ? `
      <div style="background: #f0fdf4; border: 1px dashed #86efac; border-radius: 4px; padding: 4px 8px; font-size: 8.5pt; color: #166534; margin-bottom: 8px;">
        <strong>توضيح حلول الصح والخطأ:</strong><br>
        • (١) سبعة وخمسون من ألف يُكتب ٠,٠٥٧ (خاطئة ✗).<br>
        • (٢) ٢١,٤ × ٣,٨ = ٨١,٣٢ وتوضع الفاصلة بعد منزلتين عشريتين (خاطئة ✗).<br>
        • (٣) الرقم ٩ في أجزاء الألف يرفع أجزاء المئة ٣ إلى ٤: ٢٧٢,٣٤ (صحيحة ✓).<br>
        • (٤) قواسم ١٨ و ٣٠ المشتركة هي ١، ٢، ٣، ٦ وأكبرها ٦ (صحيحة ✓).<br>
        • (٥) الرقم ٨ بعد الفاصلة يرفع ٦ ريالات إلى ٧ ريالات (صحيحة ✓).<br>
        • (٦) بالضرب في ١٠ تصبح ٨٤ ÷ ٢ = ٤٢ وليس ٤,٢ (خاطئة ✗).<br>
        • (٧) ٠,٢٥ = <span class="frac"><span class="frac-top">١</span><span class="frac-bot">٤</span></span> فيكون العدد الكسري ٣ <span class="frac"><span class="frac-top">١</span><span class="frac-bot">٤</span></span> (صحيحة ✓).<br>
        • (٨) ٤ × ٧ = ٢٨ والفاصلة بعد منزلتين فالناتج ٠,٢٨ (خاطئة ✗).
      </div>
    `
        : ""
    }

    <!-- السؤال الثالث: المسائل التطبيقية (٢ درجة) -->
    <div class="section-title" style="margin-top: 6px;">
      <div class="section-heading">السؤال الثالث : أجب عن الأسئلة التالية موضحاً خطوات الحل:</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٢</span>
      </div>
    </div>

    <!-- فقرة أ: مبيعات المجلات -->
    <div class="step-box">
      <div style="font-weight: bold;">أ- بيعت ٦,٦ آلاف نسخة من إحدى المجلات الاقتصادية، و ٤,١ آلاف نسخة من مجلة أخرى. ما الفرق بين مبيعات هاتين المجلتين؟</div>
      <div style="margin-top: 3px;">
        ${
          isAnswerKey
            ? `
          <div>الفرق بين المبيعات = ٦,٦ - ٤,١ = <span class="ans-tag">٢,٥ ألف نسخة</span> (أي ٢٥٠٠ نسخة).</div>
        `
            : `
          <div>الحل: ................................................................................................................................</div>
        `
        }
      </div>
    </div>

    <!-- فقرة ب: مشتريات علي -->
    <div class="step-box">
      <div style="font-weight: bold;">ب- اشترى عليٌّ أقلاماً بمبلغ ١٠,٥ ريالات، ودفاترَ بمبلغ ١٤,٥ ريالاً. فإذا أعطى البائعَ ٥٠ ريالاً، فما المبلغ الذي سيعيده إليه البائعُ؟</div>
      <div style="margin-top: 3px;">
        ${
          isAnswerKey
            ? `
          <div>• مجموع ما اشتراه علي = ١٠,٥ + ١٤,٥ = ٢٥ ريالاً.</div>
          <div>• المبلغ الذي سيعيده البائع = ٥٠ - ٢٥ = <span class="ans-tag">٢٥ ريالاً</span>.</div>
        `
            : `
          <div>الحل: ................................................................................................................................</div>
        `
        }
      </div>
    </div>

    <!-- فقرة جـ: زيارة المكتبة العامة -->
    <div class="step-box">
      <div style="font-weight: bold;">جـ- شاهد إسماعيل زميله ماجداً في المكتبة العامة في أحد الأيام. فإذا كان إسماعيل يزور المكتبة كل ٤ أيام، وماجد كل ١٠ أيام، فبعد كم يوم سيزورانها معاً في المرة القادمة؟</div>
      <div style="margin-top: 3px;">
        ${
          isAnswerKey
            ? `
          <div>• مضاعفات العدد ٤: ٤ ، ٨ ، ١٢ ، ١٦ ، ٢٠ ، ٢٤ ، ...</div>
          <div>• مضاعفات العدد ١٠: ١٠ ، ٢٠ ، ٣٠ ، ...</div>
          <div>المضاعف المشترك الأصغر ( م . م . أ ) للعددين ٤ و ١٠ هو ٢٠ ⇐ سيزوران المكتبة معاً بعد <span class="ans-tag">٢٠ يوماً</span>.</div>
        `
            : `
          <div>الحل: ................................................................................................................................</div>
        `
        }
      </div>
    </div>

    <!-- فقرة د: العدد المجهول في النمط -->
    <div class="step-box">
      <div style="font-weight: bold;">د- أوجد العدد المجهول في النمط الآتي: &nbsp;&nbsp; ٠,١ &nbsp;،&nbsp; ....... &nbsp;،&nbsp; ٠,٧ &nbsp;،&nbsp; ١,٠ &nbsp;،&nbsp; ١,٣</div>
      <div style="margin-top: 3px;">
        ${
          isAnswerKey
            ? `
          <div>قاعدة النمط هي إضافة ٠,٣ في كل خطوة (١,٣ - ١,٠ = ٠,٣) ⇐ العدد المجهول = ٠,١ + ٠,٣ = <span class="ans-tag">٠,٤</span>.</div>
        `
            : `
          <div>العدد المجهول هو: ....................................................................................................................</div>
        `
        }
      </div>
    </div>

    <!-- Mandatory Exam Ending Footer Note (Rule 11) -->
    <div class="exam-footer-note">
      ${isAnswerKey ? "تم بحمد الله • نموذج الإجابة" : "انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح"}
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
  }, 350);
}

/* =========================================================================
   3. INTERACTIVE REACT COMPONENT (SCREEN VIEW)
   ========================================================================= */

function MathG6M2Page() {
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
          FLOATING ACTION BUTTONS STACK (Mandatory Rule)
          =================================================================== */}
      <div style={{ position: "fixed", zIndex: 9999 }}>
        {/* Top button (bottom: 288px, right: 16px): Green Answer Key PDF */}
        <button
          onClick={() => generateMathG6M2PDF(true)}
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

        {/* Second button (bottom: 228px, right: 16px): Blue Blank Exam PDF */}
        <button
          onClick={() => generateMathG6M2PDF(false)}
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

        {/* Third button (bottom: 168px, right: 16px): Yellow Bulb Toggle */}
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

        {/* Fourth button (bottom: 104px, right: 16px): Audio Player */}
        <AudioPlayer defaultMinimized={true} />
      </div>

      {/* ===================================================================
          MAIN EXAM CONTAINER (920px Standard across all Math exams)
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
        {/* Official Three-Column Editable Exam Header */}
        <ExamHeader
          pageId="math-g6-m2"
          grade="الصف السادس الابتدائي"
          subject="الرياضيات"
          defaultTitle='اختبار مادة الرياضيات: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
          coloredTitlePart="الفترة الثانية"
        />

        {/* Student Name and Seating Info */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 220px",
            border: "1.5px solid #000",
            borderRadius: "6px",
            marginBottom: "24px",
            fontSize: "15px",
            fontWeight: "bold",
          }}
        >
          <div style={{ padding: "8px 12px", borderLeft: "1.5px solid #000" }}>
            اسم الطالب: ............................................................................................
          </div>
          <div style={{ padding: "8px 12px" }}>
            رقم الجلوس: ..............................
          </div>
        </div>

        {/* =================================================================
            QUESTION 1: MCQs (10 Items - 10 Marks)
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
              السؤال الأول : اختر الإجابة الصحيحة فيما يأتي بتظليل الحرف المناسب:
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

          {/* 10 MCQ Items */}
          {mathMCQs.map((q) => {
            const isRevealed =
              showAllAnswers || revealedItems[`mcq-${q.id}`];

            return (
              <div
                key={q.id}
                onClick={() => toggleItem(`mcq-${q.id}`)}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  marginBottom: "10px",
                  overflow: "hidden",
                  cursor: "pointer",
                  backgroundColor: "#ffffff",
                  transition: "all 0.15s",
                }}
              >
                {/* Question Text */}
                <div
                  style={{
                    backgroundColor: "#f8fafc",
                    padding: "10px 14px",
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    borderBottom: "1px solid #cbd5e1",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>{q.questionText}</span>
                </div>

                {/* Options Row (RTL) */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row-reverse",
                    width: "100%",
                  }}
                >
                  {q.options
                    .map((option, idx) => {
                      const letter = ["أ", "ب", "جـ", "د"][idx];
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
                            fontSize: "15px",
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
                            {letter}
                          </span>
                          <span>{option}</span>
                        </div>
                      );
                    })
                    .reverse()}
                </div>

                {/* Explanation Box */}
                {isRevealed && (
                  <div
                    style={{
                      padding: "10px 14px",
                      backgroundColor: "#f0fdf4",
                      borderTop: "1px dashed #86efac",
                      color: "#166534",
                      fontSize: "14px",
                      lineHeight: "1.6",
                    }}
                  >
                    <strong>الشرح والتوضيح:</strong> {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Separator Line */}
        <div
          style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }}
        />

        {/* =================================================================
            QUESTION 2: TRUE / FALSE (8 Items - 8 Marks)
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
              السؤال الثاني : ضع علامة ( ✓ ) أمام العبارة الصحيحة وعلامة ( ✗ ) أمام العبارة الخاطئة:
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
              <div style={{ padding: "4px 16px" }}>٨</div>
            </div>
          </div>

          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              overflow: "hidden",
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
              }}
            >
              <thead>
                <tr style={{ backgroundColor: "#f1f5f9" }}>
                  <th
                    style={{
                      border: "1px solid #cbd5e1",
                      padding: "8px 12px",
                      width: "8%",
                      textAlign: "center",
                    }}
                  >
                    م
                  </th>
                  <th
                    style={{
                      border: "1px solid #cbd5e1",
                      padding: "8px 12px",
                      width: "74%",
                    }}
                  >
                    العبــــــــــــــــــــــــــــــــــــــــارة
                  </th>
                  <th
                    style={{
                      border: "1px solid #cbd5e1",
                      padding: "8px 12px",
                      width: "18%",
                      textAlign: "center",
                    }}
                  >
                    الإجابة
                  </th>
                </tr>
              </thead>
              <tbody>
                {mathTrueFalse.map((item) => {
                  const isRevealed =
                    showAllAnswers || revealedItems[`tf-${item.id}`];

                  return (
                    <React.Fragment key={item.id}>
                      <tr
                        onClick={() => toggleItem(`tf-${item.id}`)}
                        style={{
                          cursor: "pointer",
                          backgroundColor:
                            item.id % 2 === 0 ? "#f8fafc" : "#ffffff",
                          transition: "background 0.15s",
                        }}
                      >
                        <td
                          style={{
                            border: "1px solid #cbd5e1",
                            padding: "10px 12px",
                            textAlign: "center",
                            fontWeight: "bold",
                          }}
                        >
                          {toArabicDigits(item.id)}
                        </td>
                        <td
                          style={{
                            border: "1px solid #cbd5e1",
                            padding: "10px 12px",
                            fontWeight: "500",
                          }}
                        >
                          {item.statement}
                        </td>
                        <td
                          style={{
                            border: "1px solid #cbd5e1",
                            padding: "10px 12px",
                            textAlign: "center",
                            fontWeight: "bold",
                            fontSize: "17px",
                            color: item.isCorrect ? "#15803d" : "#dc2626",
                          }}
                        >
                          {isRevealed ? (
                            <span>{item.isCorrect ? "( ✓ )" : "( ✗ )"}</span>
                          ) : (
                            <span style={{ color: "#94a3b8" }}>
                              ( &nbsp;&nbsp;&nbsp; )
                            </span>
                          )}
                        </td>
                      </tr>
                      {isRevealed && (
                        <tr>
                          <td
                            colSpan={3}
                            style={{
                              backgroundColor: "#f0fdf4",
                              border: "1px solid #cbd5e1",
                              padding: "6px 14px",
                              fontSize: "13.5px",
                              color: "#166534",
                              lineHeight: "1.4",
                            }}
                          >
                            <strong>توضيح: </strong> {item.explanation}
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Separator Line */}
        <div
          style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }}
        />

        {/* =================================================================
            QUESTION 3: APPLIED PROBLEMS (4 Items - 2 Marks)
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
              السؤال الثالث : أجب عن الأسئلة التالية موضحاً خطوات الحل:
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

          {/* فقرة أ: مبيعات المجلات */}
          {(() => {
            const isRevealed =
              showAllAnswers || revealedItems["app-step1"];

            return (
              <div
                onClick={() => toggleItem("app-step1")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px 18px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                  marginBottom: "14px",
                  transition: "all 0.15s",
                }}
              >
                <div
                  style={{
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    marginBottom: "8px",
                  }}
                >
                  أ- بيعت ٦,٦ آلاف نسخة من إحدى المجلات الاقتصادية، و ٤,١ آلاف نسخة من مجلة أخرى. ما الفرق بين مبيعات هاتين المجلتين؟
                </div>

                {isRevealed ? (
                  <div
                    style={{
                      backgroundColor: "#f0fdf4",
                      padding: "12px 14px",
                      borderRadius: "6px",
                      border: "1px dashed #86efac",
                      color: "#166534",
                      lineHeight: "1.7",
                    }}
                  >
                    <div>
                      <strong>خطوات الحل:</strong> لمعرفة الفرق بين مبيعات المجلتين نجري عملية الطرح:
                    </div>
                    <div>
                      ٦,٦ - ٤,١ ={" "}
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontWeight: "bold",
                        }}
                      >
                        ٢,٥ ألف نسخة
                      </span>{" "}
                      (أي ٢٥٠٠ نسخة).
                    </div>
                  </div>
                ) : (
                  <div style={{ color: "#64748b" }}>
                    الحل: ............................................................................................................................
                  </div>
                )}
              </div>
            );
          })()}

          {/* فقرة ب: مشتريات علي */}
          {(() => {
            const isRevealed =
              showAllAnswers || revealedItems["app-step2"];

            return (
              <div
                onClick={() => toggleItem("app-step2")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px 18px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                  marginBottom: "14px",
                  transition: "all 0.15s",
                }}
              >
                <div
                  style={{
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    marginBottom: "8px",
                  }}
                >
                  ب- اشترى عليٌّ أقلاماً بمبلغ ١٠,٥ ريالات، ودفاترَ بمبلغ ١٤,٥ ريالاً. فإذا أعطى البائعَ ٥٠ ريالاً، فما المبلغ الذي سيعيده إليه البائعُ؟
                </div>

                {isRevealed ? (
                  <div
                    style={{
                      backgroundColor: "#f0fdf4",
                      padding: "12px 14px",
                      borderRadius: "6px",
                      border: "1px dashed #86efac",
                      color: "#166534",
                      lineHeight: "1.7",
                    }}
                  >
                    <div>
                      <strong>خطوات الحل:</strong>
                    </div>
                    <div>
                      • ثمن الأقلام والدفاتر معاً: ١٠,٥ + ١٤,٥ = ٢٥ ريالاً.
                    </div>
                    <div>
                      • المبلغ الذي سيعيده البائع: ٥٠ - ٢٥ ={" "}
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontWeight: "bold",
                        }}
                      >
                        ٢٥ ريالاً
                      </span>
                    </div>
                  </div>
                ) : (
                  <div style={{ color: "#64748b" }}>
                    الحل: ............................................................................................................................
                  </div>
                )}
              </div>
            );
          })()}

          {/* فقرة جـ: زيارة المكتبة العامة وم.م.أ */}
          {(() => {
            const isRevealed =
              showAllAnswers || revealedItems["app-step3"];

            return (
              <div
                onClick={() => toggleItem("app-step3")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px 18px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                  marginBottom: "14px",
                  transition: "all 0.15s",
                }}
              >
                <div
                  style={{
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    marginBottom: "8px",
                  }}
                >
                  جـ- شاهد إسماعيل زميله ماجداً في المكتبة العامة في أحد الأيام. فإذا كان إسماعيل يزور المكتبة كل ٤ أيام، وماجد كل ١٠ أيام، فبعد كم يوم سيزورانها معاً في المرة القادمة؟
                </div>

                {isRevealed ? (
                  <div
                    style={{
                      backgroundColor: "#f0fdf4",
                      padding: "12px 14px",
                      borderRadius: "6px",
                      border: "1px dashed #86efac",
                      color: "#166534",
                      lineHeight: "1.7",
                    }}
                  >
                    <div>
                      <strong>خطوات الحل:</strong> نوجد المضاعف المشترك الأصغر ( م . م . أ ) للعددين ٤ و ١٠:
                    </div>
                    <div>• مضاعفات العدد ٤: ٤ ، ٨ ، ١٢ ، ١٦ ، ٢٠ ، ٢٤ ، ...</div>
                    <div>• مضاعفات العدد ١٠: ١٠ ، ٢٠ ، ٣٠ ، ...</div>
                    <div>
                      المضاعف المشترك الأصغر هو ٢٠ ⇐ سيزوران المكتبة معاً بعد{" "}
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontWeight: "bold",
                        }}
                      >
                        ٢٠ يوماً
                      </span>
                      .
                    </div>
                  </div>
                ) : (
                  <div style={{ color: "#64748b" }}>
                    الحل: ............................................................................................................................
                  </div>
                )}
              </div>
            );
          })()}

          {/* فقرة د: العدد المجهول في النمط */}
          {(() => {
            const isRevealed =
              showAllAnswers || revealedItems["app-step4"];

            return (
              <div
                onClick={() => toggleItem("app-step4")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px 18px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <div
                  style={{
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    marginBottom: "8px",
                  }}
                >
                  د- أوجد العدد المجهول في النمط الآتي: &nbsp;&nbsp; ٠,١ &nbsp;،&nbsp; ....... &nbsp;،&nbsp; ٠,٧ &nbsp;،&nbsp; ١,٠ &nbsp;،&nbsp; ١,٣
                </div>

                {isRevealed ? (
                  <div
                    style={{
                      backgroundColor: "#f0fdf4",
                      padding: "12px 14px",
                      borderRadius: "6px",
                      border: "1px dashed #86efac",
                      color: "#166534",
                      lineHeight: "1.7",
                    }}
                  >
                    <div>
                      <strong>خطوات الحل:</strong> بملاحظة الفرق بين الحدود المتتالية: ١,٣ - ١,٠ = ٠,٣ ، وكذلك ١,٠ - ٠,٧ = ٠,٣.
                    </div>
                    <div>
                      قاعدة النمط هي: إضافة ٠,٣ في كل خطوة ⇐ العدد المجهول = ٠,١ + ٠,٣ ={" "}
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontWeight: "bold",
                        }}
                      >
                        ٠,٤
                      </span>
                      .
                    </div>
                  </div>
                ) : (
                  <div style={{ color: "#64748b" }}>
                    العدد المجهول هو: ................................................................................................................
                  </div>
                )}
              </div>
            );
          })()}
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
