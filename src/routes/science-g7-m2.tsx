import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/science-g7-m2")({
  head: () => ({
    meta: [
      {
        title:
          "اختبار مادة العلوم - الصف الأول المتوسط - الفترة الثانية 1448 | منصة مناهل العلم",
      },
      {
        name: "description",
        content:
          "اختبار مادة العلوم للصف الأول المتوسط - الفترة الثانية - الفصل الدراسي الأول 1448 هـ - بنية الذرة، العناصر والمركبات، التغيرات الفيزيائية والكيميائية، والجدول الدوري مع نموذج الإجابة والتحميل المباشر PDF.",
      },
    ],
  }),
  component: ScienceG7M2Page,
});

/* =========================================================================
   1. EXAM DATA (GRADE 7 SCIENCE - PERIOD 2 - 1448 AH)
   Strict adherence to:
   - Calibri 15.5pt
   - Strictly masculine phrasing (أكمل، اكتب، تعرّف، اختر، أجب)
   - Approved concise answers ONLY (No explanations in Science - Rule 6)
   ========================================================================= */

const q1WordBank = [
  "قانون حفظ الكتلة",
  "التغير الكيميائي",
  "المركب",
  "التغير الفيزيائي",
  "قانون حفظ المادة",
  "الذرة",
  "العدد الكتلي",
];

const q1Terms = [
  {
    id: 1,
    definition: "مجموع عدد البروتونات وعدد النيوترونات في نواة الذرة.",
    answer: "العدد الكتلي",
  },
  {
    id: 2,
    definition: "المادة لا تفنى ولا تُستحدث ولكن تتحول من شكل إلى آخر.",
    answer: "قانون حفظ المادة",
  },
  {
    id: 3,
    definition: "أصغر جزء من المادة.",
    answer: "الذرة",
  },
  {
    id: 4,
    definition: "تغير يطرأ على المادة ويغير من تركيبها الأصلي وينتج مواد جديدة.",
    answer: "التغير الكيميائي",
  },
  {
    id: 5,
    definition: "كتلة المواد المتفاعلة يساوي كتلة المواد الناتجة.",
    answer: "قانون حفظ الكتلة",
  },
  {
    id: 6,
    definition: "يتكون من اتحاد عنصرين أو أكثر وتختلف خواصه عن خواص مكوناته.",
    answer: "المركب",
  },
];

interface ElementTableRow {
  name: string;
  protons: { val: string; given: boolean };
  electrons: { val: string; given: boolean };
  neutrons: { val: string; given: boolean };
  atomicNum: { val: string; given: boolean };
  massNum: { val: string; given: boolean };
}

const q1ElementsTable: ElementTableRow[] = [
  {
    name: "الصوديوم Na",
    protons: { val: "١١", given: false },
    electrons: { val: "١١", given: true },
    neutrons: { val: "١٢", given: false },
    atomicNum: { val: "١١", given: false },
    massNum: { val: "٢٣", given: true },
  },
  {
    name: "المغنيسيوم Mg",
    protons: { val: "١٢", given: true },
    electrons: { val: "١٢", given: false },
    neutrons: { val: "١٢", given: true },
    atomicNum: { val: "١٢", given: false },
    massNum: { val: "٢٤", given: false },
  },
  {
    name: "الكلور Cl",
    protons: { val: "١٧", given: false },
    electrons: { val: "١٧", given: false },
    neutrons: { val: "١٨", given: false },
    atomicNum: { val: "١٧", given: true },
    massNum: { val: "٣٥", given: true },
  },
];

// Measured exact centers (%) of the 4 empty orange boxes in public/science_g7_m2_assets/g7_q2_atom_diagram.png
const atomLabelOverlays = [
  { text: "نيوترون", top: "28.89%", left: "8.81%" },
  { text: "بروتون", top: "67.72%", left: "8.77%" },
  { text: "إلكترون", top: "91.64%", left: "31.17%" },
  { text: "نواة الذرة", top: "46.54%", left: "65.84%" },
];

const q2SodiumInfo = [
  { label: "اسم العنصر :", answer: "الصوديوم" },
  { label: "رمز العنصر :", answer: "Na" },
  { label: "العدد الذري :", answer: "11" },
  { label: "الكتلة الذرية :", answer: "22.989" },
];

interface MCQItem {
  id: number;
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
}

const q2MCQs: MCQItem[] = [
  {
    id: 1,
    questionText: "١- عناصر قابلة للطرق والسحب وموصلة للحرارة والكهرباء :",
    options: ["الفلزات", "أشباه الفلزات", "اللافلزات"],
    correctAnswerIndex: 0,
  },
  {
    id: 2,
    questionText: "٢- درجة غليان الماء :",
    options: ["١٠٠٠ درجة مئوية", "١٠ درجات مئوية", "١٠٠ درجة مئوية"],
    correctAnswerIndex: 2,
  },
  {
    id: 3,
    questionText: "٣- جسيمات سالبة الشحنة :",
    options: ["البروتونات", "الإلكترونات", "النيوترونات"],
    correctAnswerIndex: 1,
  },
  {
    id: 4,
    questionText: "٤- الأعمدة في الجدول الدوري تسمى :",
    options: ["مجموعات", "دورات", "مركبات"],
    correctAnswerIndex: 0,
  },
];

const getAtomDiagramHTML = (isAnswerKey: boolean, widthPx: number) => `
  <div style="position: relative; width: 100%; max-width: ${widthPx}px; margin: 0 auto; font-family: 'Calibri', sans-serif;">
    <img src="/science_g7_m2_assets/g7_q2_atom_diagram.png" alt="مخطط تركيب الذرة" style="width: 100%; height: auto; display: block;" />
    ${
      isAnswerKey
        ? atomLabelOverlays
            .map(
              (lbl) => `
          <div style="position: absolute; top: ${lbl.top}; left: ${lbl.left}; transform: translate(-50%, -50%); color: #dc2626; font-weight: bold; font-size: ${
                widthPx >= 460 ? "15px" : "11px"
              }; white-space: nowrap; pointer-events: none;">
            ${lbl.text}
          </div>
        `
            )
            .join("")
        : ""
    }
  </div>
`;

/* =========================================================================
   2. HIGH-PRECISION PDF EXPORT (EXACT 2 BALANCED A4 PAGES, 10MM MARGINS)
   ========================================================================= */

function generateScienceG7M2PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-science-g7-m2-${id}`;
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
    'اختبار مادة العلوم: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
  );
  const l1 = getHeaderVal("l1", "المادة: العلوم");
  const l2 = getHeaderVal("l2", "الصف: الأول المتوسط");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const letters = ["أ", "ب", "جـ"];

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة العلوم - أول متوسط - الفترة الثانية 1448</title>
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
      margin-bottom: 5px;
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
      line-height: 1.22;
    }
    .header-center {
      width: 40%;
      text-align: center;
      line-height: 1.22;
    }
    .header-left {
      width: 30%;
      text-align: right;
      line-height: 1.22;
    }
    .header-logo {
      height: 40px;
      max-width: 115px;
      object-fit: contain;
      margin: 0 auto 2px auto;
      display: block;
    }
    .exam-title-box {
      font-size: 10pt;
      font-weight: bold;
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

    /* Student Bar */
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

    /* Section Header */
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

    /* Cards & Tables */
    .step-box {
      border: 1.2px solid #000;
      border-radius: 4px;
      padding: 6px 10px;
      margin-bottom: 7px;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
      background: #ffffff;
      font-size: 10pt;
    }
    .sub-heading {
      font-weight: bold;
      font-size: 10.2pt;
      color: #0f172a;
      margin-bottom: 5px;
      background: #f1f5f9;
      padding: 3px 8px;
      border-radius: 3px;
      border-right: 3px solid #0284c7;
    }
    .word-bank {
      background: #fef2f2;
      border: 1px solid #fecaca;
      border-radius: 4px;
      padding: 4px 8px;
      text-align: center;
      font-weight: bold;
      color: #991b1b;
      margin-bottom: 7px;
      font-size: 9.8pt;
    }
    .custom-table {
      width: 100%;
      border-collapse: collapse;
      margin: 4px 0;
      font-size: 9.8pt;
      text-align: center;
    }
    .custom-table th, .custom-table td {
      border: 1px solid #000;
      padding: 4px 6px;
    }
    .custom-table th {
      background: #e2e8f0;
      font-weight: bold;
    }
    .custom-table tr {
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }

    /* MCQ Box */
    .mcq-box {
      border: 1px solid #000;
      border-radius: 4px;
      margin-bottom: 4px;
      background: #ffffff;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
      overflow: hidden;
    }
    .mcq-q {
      padding: 3px 8px;
      font-weight: bold;
      font-size: 9.8pt;
      border-bottom: 1px solid #cbd5e1;
      background: #f8fafc;
    }
    .mcq-opts {
      display: flex;
      flex-direction: row;
      width: 100%;
    }
    .mcq-opt {
      flex: 1;
      padding: 3px 6px;
      font-size: 9.5pt;
      display: flex;
      align-items: center;
      gap: 5px;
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
      width: 16px;
      height: 16px;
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

    .ans-red {
      color: #dc2626;
      font-weight: bold;
    }
    .exam-footer-note {
      margin-top: 10px;
      padding-top: 5px;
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
       PAGE 1: Official Header + Student Bar + Question 1 (Part A & Part B)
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
        <td style="width: 35%;"><strong>صف ١ /</strong> ........................</td>
      </tr>
    </table>

    <!-- السؤال الأول: (٩ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الأول : أجب عن الآتي :</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">٩</span>
      </div>
    </div>

    <!-- أ ) المصطلح العلمي (٦ درجات) -->
    <div class="step-box">
      <div class="sub-heading" style="display: flex; justify-content: space-between; align-items: center;">
        <span>أ ) ما المصطلح العلمي المناسب للعبارات التالية :</span>
        <span>( ٦ درجات )</span>
      </div>

      <div class="word-bank">
        ( ${q1WordBank.join(" ، ")} )
      </div>

      <div style="line-height: 2.05;">
        ${q1Terms
          .map(
            (t) => `
          <div>
            <strong>${t.id}-</strong>
            ( <span style="display: inline-block; min-width: 118px; text-align: center; font-weight: bold; color: ${
              isAnswerKey ? "#dc2626" : "#64748b"
            };">${isAnswerKey ? t.answer : "........................."}</span> )
            <span>${t.definition}</span>
          </div>
        `
          )
          .join("")}
      </div>
    </div>

    <!-- ب ) أكمل الجدول التالي (٣ درجات) -->
    <div class="step-box">
      <div class="sub-heading" style="display: flex; justify-content: space-between; align-items: center;">
        <span>ب ) أكمل الجدول التالي :</span>
        <span>( ٣ درجات )</span>
      </div>

      <table class="custom-table">
        <thead>
          <tr>
            <th style="width: 22%;">العنصر</th>
            <th>عدد البروتونات</th>
            <th>عدد الإلكترونات</th>
            <th>عدد النيوترونات</th>
            <th>العدد الذري</th>
            <th>العدد الكتلي</th>
          </tr>
        </thead>
        <tbody>
          ${q1ElementsTable
            .map((row) => {
              const cell = (c: { val: string; given: boolean }) =>
                c.given
                  ? `<td style="font-weight: bold;">${c.val}</td>`
                  : `<td style="font-weight: bold; color: ${
                      isAnswerKey ? "#dc2626" : "#94a3b8"
                    };">${isAnswerKey ? c.val : "........"}</td>`;
              return `
              <tr>
                <td style="font-weight: bold; background: #f8fafc;">${row.name}</td>
                ${cell(row.protons)}
                ${cell(row.electrons)}
                ${cell(row.neutrons)}
                ${cell(row.atomicNum)}
                ${cell(row.massNum)}
              </tr>
            `;
            })
            .join("")}
        </tbody>
      </table>
    </div>
  </div>

  <!-- =====================================================================
       PAGE 2: Question 2 (Part A Fill + Atom Diagram, Part B Sodium + MCQs)
       ===================================================================== -->
  <div class="page-container page-break">
    <div class="section-title">
      <div class="section-heading">السؤال الثاني : أجب عن الآتي :</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">١١</span>
      </div>
    </div>

    <!-- أ ) أكمل الفراغ + مخطط الذرة -->
    <div class="step-box">
      <div class="sub-heading" style="display: flex; justify-content: space-between; align-items: center;">
        <span>أ ) أكمل الفراغات التالية، ثم اكتب البيانات على الرسم المجاور :</span>
        <span>( ٥ درجات )</span>
      </div>

      <div style="line-height: 1.75; margin-bottom: 6px;">
        <div>
          <strong>١- أنواع المخاليط :</strong>
          &nbsp; أ- <span class="${isAnswerKey ? "ans-red" : ""}" style="color: ${
    isAnswerKey ? "#dc2626" : "#64748b"
  };">${isAnswerKey ? "مخاليط متجانسة" : "................................"}</span>
          &nbsp;&nbsp; ب- <span class="${isAnswerKey ? "ans-red" : ""}" style="color: ${
    isAnswerKey ? "#dc2626" : "#64748b"
  };">${isAnswerKey ? "مخاليط غير متجانسة" : "................................"}</span>
        </div>

        <div>
          <strong>٢- حالات المادة :</strong>
          &nbsp; أ- <span style="font-weight: bold; color: ${
            isAnswerKey ? "#dc2626" : "#64748b"
          };">${isAnswerKey ? "صلبة" : "................."}</span>
          &nbsp; ب- <span style="font-weight: bold; color: ${
            isAnswerKey ? "#dc2626" : "#64748b"
          };">${isAnswerKey ? "سائلة" : "................."}</span>
          &nbsp; جـ- <span style="font-weight: bold; color: ${
            isAnswerKey ? "#dc2626" : "#64748b"
          };">${isAnswerKey ? "غازية" : "................."}</span>
          &nbsp; د- <span style="font-weight: bold; color: ${
            isAnswerKey ? "#dc2626" : "#64748b"
          };">${isAnswerKey ? "بلازما" : "................."}</span>
        </div>

        <div>
          <strong>٣- تنقسم العناصر في الجدول الدوري إلى :</strong>
          &nbsp; ١- <span style="font-weight: bold; color: ${
            isAnswerKey ? "#dc2626" : "#64748b"
          };">${isAnswerKey ? "فلزات" : "...................."}</span>
          &nbsp; ٢- <span style="font-weight: bold; color: ${
            isAnswerKey ? "#dc2626" : "#64748b"
          };">${isAnswerKey ? "أشباه فلزات" : "...................."}</span>
          &nbsp; ٣- <span style="font-weight: bold; color: ${
            isAnswerKey ? "#dc2626" : "#64748b"
          };">${isAnswerKey ? "لافلزات" : "...................."}</span>
        </div>
      </div>

      ${getAtomDiagramHTML(isAnswerKey, 355)}
    </div>

    <!-- ب ) بطاقة الصوديوم + اختيار من متعدد -->
    <div class="step-box">
      <div class="sub-heading" style="display: flex; justify-content: space-between; align-items: center;">
        <span>ب ) تعرّف على العنصر التالي واذكر ما يلي :</span>
        <span>( درجتان )</span>
      </div>

      <table class="custom-table" style="margin-bottom: 7px;">
        <tbody>
          ${q2SodiumInfo
            .map(
              (item, idx) => `
            <tr>
              <td style="width: 24%; font-weight: bold; background: #f8fafc; text-align: right; padding-right: 10px;">${item.label}</td>
              <td style="width: 44%; font-weight: bold; color: ${
                isAnswerKey ? "#dc2626" : "#94a3b8"
              };">${isAnswerKey ? item.answer : ".............................."}</td>
              ${
                idx === 0
                  ? `<td rowspan="4" style="width: 32%; background: #ffffff;">
                      <img src="/science_g7_m2_assets/g7_q2b_sodium_tile.png" alt="بطاقة عنصر الصوديوم" style="width: 82px; height: auto; display: block; margin: 0 auto;" />
                    </td>`
                  : ""
              }
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>

      <div class="sub-heading" style="display: flex; justify-content: space-between; align-items: center;">
        <span>جـ ) اختر الإجابة الصحيحة فيما يلي :</span>
        <span>( ٤ درجات )</span>
      </div>

      ${q2MCQs
        .map(
          (q) => `
        <div class="mcq-box">
          <div class="mcq-q">${q.questionText}</div>
          <div class="mcq-opts">
            ${q.options
              .map((opt, idx) => {
                const isCorrect = isAnswerKey && idx === q.correctAnswerIndex;
                return `
                <div class="mcq-opt ${idx !== 0 ? "mcq-opt-sep" : ""} ${
                  isCorrect ? "correct" : ""
                }">
                  <span class="opt-badge">${letters[idx]}</span>
                  <span>${opt}</span>
                </div>
              `;
              })
              .join("")}
          </div>
        </div>
      `
        )
        .join("")}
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
   3. INTERACTIVE REACT COMPONENT (SCREEN VIEW)
   ========================================================================= */

function ScienceG7M2Page() {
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

  const letters = ["أ", "ب", "جـ"];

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
          onClick={() => generateScienceG7M2PDF(true)}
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
          onClick={() => generateScienceG7M2PDF(false)}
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

        {/* 4. Fourth button (bottom: 104px, right: 16px): Audio Player (minimized by default) */}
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
          pageId="science-g7-m2"
          grade="الصف الأول المتوسط"
          subject="العلوم"
          defaultTitle='اختبار مادة العلوم: <span style="color: red; text-decoration: underline;">الفترة الثانية</span> العام الدراسي 1448 هـ'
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
            صف ١ / ........................
          </div>
        </div>

        {/* =================================================================
            QUESTION 1: أ (SCIENTIFIC TERMS) & ب (ATOMS TABLE) - 9 MARKS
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
              السؤال الأول : أجب عن الآتي :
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
              <div style={{ padding: "4px 16px" }}>٩</div>
            </div>
          </div>

          {/* أ ) المصطلح العلمي */}
          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "16px",
              marginBottom: "14px",
              backgroundColor: "#ffffff",
            }}
          >
            <div
              style={{
                fontWeight: "bold",
                fontSize: "16px",
                marginBottom: "12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>أ ) ما المصطلح العلمي المناسب للعبارات التالية :</span>
              <span style={{ fontSize: "14.5px", color: "#475569" }}>
                ( ٦ درجات )
              </span>
            </div>

            <div
              style={{
                backgroundColor: "#fef2f2",
                border: "1px solid #fecaca",
                borderRadius: "6px",
                padding: "8px 14px",
                textAlign: "center",
                fontWeight: "bold",
                color: "#991b1b",
                marginBottom: "14px",
              }}
            >
              ( {q1WordBank.join(" ، ")} )
            </div>

            <div style={{ lineHeight: "2.2" }}>
              {q1Terms.map((item) => {
                const isRevealed =
                  showAllAnswers || revealedItems[`q1a-${item.id}`];

                return (
                  <div
                    key={item.id}
                    onClick={() => toggleItem(`q1a-${item.id}`)}
                    style={{
                      cursor: "pointer",
                      padding: "4px 8px",
                      borderRadius: "4px",
                      backgroundColor: isRevealed ? "#f8fafc" : "transparent",
                    }}
                  >
                    <strong>{item.id}- </strong>
                    <span>
                      ( &nbsp;
                      <span
                        style={{
                          display: "inline-block",
                          minWidth: "150px",
                          textAlign: "center",
                          fontWeight: "bold",
                          color: isRevealed ? "#dc2626" : "#94a3b8",
                        }}
                      >
                        {isRevealed ? item.answer : "........................."}
                      </span>
                      &nbsp; )
                    </span>{" "}
                    <span>{item.definition}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ب ) أكمل الجدول التالي */}
          {(() => {
            const isRevealed = showAllAnswers || revealedItems["q1b"];

            return (
              <div
                onClick={() => toggleItem("q1b")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    fontWeight: "bold",
                    fontSize: "16px",
                    marginBottom: "12px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>ب ) أكمل الجدول التالي :</span>
                  <span style={{ fontSize: "14.5px", color: "#475569" }}>
                    ( ٣ درجات )
                  </span>
                </div>

                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    textAlign: "center",
                    border: "1.5px solid #000000",
                    fontSize: "15.5px",
                  }}
                >
                  <thead>
                    <tr style={{ backgroundColor: "#e2e8f0" }}>
                      <th style={{ border: "1px solid #000", padding: "8px", width: "22%" }}>
                        العنصر
                      </th>
                      <th style={{ border: "1px solid #000", padding: "8px" }}>
                        عدد البروتونات
                      </th>
                      <th style={{ border: "1px solid #000", padding: "8px" }}>
                        عدد الإلكترونات
                      </th>
                      <th style={{ border: "1px solid #000", padding: "8px" }}>
                        عدد النيوترونات
                      </th>
                      <th style={{ border: "1px solid #000", padding: "8px" }}>
                        العدد الذري
                      </th>
                      <th style={{ border: "1px solid #000", padding: "8px" }}>
                        العدد الكتلي
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {q1ElementsTable.map((row, rIdx) => {
                      const cells = [
                        row.protons,
                        row.electrons,
                        row.neutrons,
                        row.atomicNum,
                        row.massNum,
                      ];
                      return (
                        <tr key={rIdx}>
                          <td
                            style={{
                              border: "1px solid #000",
                              padding: "8px",
                              fontWeight: "bold",
                              backgroundColor: "#f8fafc",
                            }}
                          >
                            {row.name}
                          </td>
                          {cells.map((c, cIdx) => (
                            <td
                              key={cIdx}
                              style={{
                                border: "1px solid #000",
                                padding: "8px",
                                fontWeight: "bold",
                                color: c.given
                                  ? "#0f172a"
                                  : isRevealed
                                  ? "#dc2626"
                                  : "#94a3b8",
                              }}
                            >
                              {c.given ? c.val : isRevealed ? c.val : "........"}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            );
          })()}
        </div>

        {/* =================================================================
            QUESTION 2: أ (FILL + ATOM) & ب (SODIUM CARD) & جـ (MCQs) - 11 MARKS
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
              السؤال الثاني : أجب عن الآتي :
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
              <div style={{ padding: "4px 16px" }}>١١</div>
            </div>
          </div>

          {/* أ ) أكمل الفراغ + مخطط الذرة */}
          {(() => {
            const isRevealed = showAllAnswers || revealedItems["q2a"];

            return (
              <div
                onClick={() => toggleItem("q2a")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px",
                  marginBottom: "14px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    fontWeight: "bold",
                    fontSize: "16px",
                    marginBottom: "12px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>أ ) أكمل الفراغات التالية، ثم اكتب البيانات على الرسم المجاور :</span>
                  <span style={{ fontSize: "14.5px", color: "#475569" }}>
                    ( ٥ درجات )
                  </span>
                </div>

                <div style={{ lineHeight: "2.1", marginBottom: "14px" }}>
                  <div>
                    <strong>١- أنواع المخاليط : </strong>
                    أ-{" "}
                    <span
                      style={{
                        fontWeight: "bold",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                      }}
                    >
                      {isRevealed ? "مخاليط متجانسة" : "................................"}
                    </span>
                    &nbsp;&nbsp;&nbsp; ب-{" "}
                    <span
                      style={{
                        fontWeight: "bold",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                      }}
                    >
                      {isRevealed ? "مخاليط غير متجانسة" : "................................"}
                    </span>
                  </div>

                  <div>
                    <strong>٢- حالات المادة : </strong>
                    أ-{" "}
                    <span
                      style={{
                        fontWeight: "bold",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                      }}
                    >
                      {isRevealed ? "صلبة" : "................."}
                    </span>
                    &nbsp;&nbsp; ب-{" "}
                    <span
                      style={{
                        fontWeight: "bold",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                      }}
                    >
                      {isRevealed ? "سائلة" : "................."}
                    </span>
                    &nbsp;&nbsp; جـ-{" "}
                    <span
                      style={{
                        fontWeight: "bold",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                      }}
                    >
                      {isRevealed ? "غازية" : "................."}
                    </span>
                    &nbsp;&nbsp; د-{" "}
                    <span
                      style={{
                        fontWeight: "bold",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                      }}
                    >
                      {isRevealed ? "بلازما" : "................."}
                    </span>
                  </div>

                  <div>
                    <strong>٣- تنقسم العناصر في الجدول الدوري إلى : </strong>
                    ١-{" "}
                    <span
                      style={{
                        fontWeight: "bold",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                      }}
                    >
                      {isRevealed ? "فلزات" : "...................."}
                    </span>
                    &nbsp;&nbsp; ٢-{" "}
                    <span
                      style={{
                        fontWeight: "bold",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                      }}
                    >
                      {isRevealed ? "أشباه فلزات" : "...................."}
                    </span>
                    &nbsp;&nbsp; ٣-{" "}
                    <span
                      style={{
                        fontWeight: "bold",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                      }}
                    >
                      {isRevealed ? "لافلزات" : "...................."}
                    </span>
                  </div>
                </div>

                <div
                  dangerouslySetInnerHTML={{
                    __html: getAtomDiagramHTML(isRevealed, 580),
                  }}
                />
              </div>
            );
          })()}

          {/* ب ) تعرّف على العنصر التالي (الصوديوم) */}
          {(() => {
            const isRevealed = showAllAnswers || revealedItems["q2b"];

            return (
              <div
                onClick={() => toggleItem("q2b")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px",
                  marginBottom: "14px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    fontWeight: "bold",
                    fontSize: "16px",
                    marginBottom: "12px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>ب ) تعرّف على العنصر التالي واذكر ما يلي :</span>
                  <span style={{ fontSize: "14.5px", color: "#475569" }}>
                    ( درجتان )
                  </span>
                </div>

                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    border: "1.5px solid #000000",
                    textAlign: "center",
                  }}
                >
                  <tbody>
                    {q2SodiumInfo.map((item, idx) => (
                      <tr key={idx}>
                        <td
                          style={{
                            border: "1px solid #000000",
                            padding: "8px 12px",
                            fontWeight: "bold",
                            backgroundColor: "#f8fafc",
                            width: "26%",
                            textAlign: "right",
                          }}
                        >
                          {item.label}
                        </td>
                        <td
                          style={{
                            border: "1px solid #000000",
                            padding: "8px 12px",
                            fontWeight: "bold",
                            width: "44%",
                            color: isRevealed ? "#dc2626" : "#94a3b8",
                          }}
                        >
                          {isRevealed ? item.answer : ".............................."}
                        </td>
                        {idx === 0 && (
                          <td
                            rowSpan={4}
                            style={{
                              border: "1px solid #000000",
                              padding: "10px",
                              width: "30%",
                              backgroundColor: "#ffffff",
                            }}
                          >
                            <img
                              src="/science_g7_m2_assets/g7_q2b_sodium_tile.png"
                              alt="بطاقة عنصر الصوديوم Na"
                              style={{
                                width: "120px",
                                height: "auto",
                                display: "block",
                                margin: "0 auto",
                              }}
                            />
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })()}

          {/* جـ ) اختر الإجابة الصحيحة (٤ درجات) */}
          <div
            style={{
              fontWeight: "bold",
              fontSize: "16px",
              marginBottom: "10px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>جـ ) اختر الإجابة الصحيحة فيما يلي :</span>
            <span style={{ fontSize: "14.5px", color: "#475569" }}>
              ( ٤ درجات )
            </span>
          </div>

          {q2MCQs.map((q) => {
            const isRevealed =
              showAllAnswers || revealedItems[`q2c-mcq-${q.id}`];

            return (
              <div
                key={q.id}
                onClick={() => toggleItem(`q2c-mcq-${q.id}`)}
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
                <div
                  style={{
                    backgroundColor: "#f8fafc",
                    padding: "10px 14px",
                    fontWeight: "bold",
                    fontSize: "15.5px",
                    borderBottom: "1px solid #cbd5e1",
                  }}
                >
                  {q.questionText}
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
              </div>
            );
          })}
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

