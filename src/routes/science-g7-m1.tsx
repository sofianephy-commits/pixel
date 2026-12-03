import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/science-g7-m1")({
  head: () => ({
    meta: [
      { title: "اختبار علوم أول متوسط الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة العلوم للصف الأول المتوسط - الفترة الأولى - الفصل الدراسي الأول للعام الدراسي 1448 هـ" },
    ],
  }),
  component: ScienceG7M1Page,
});

/* =========================================================================
   1. HELPER COMPONENTS
   ========================================================================= */

// High-precision SVG MCQ Badge
const McqBadgeSVG = ({ letter, isHighlighted = false, size = 20 }: { letter: string; isHighlighted?: boolean; size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0, marginLeft: "4px" }}
  >
    <circle
      cx="12"
      cy="12"
      r="10.5"
      fill={isHighlighted ? "#16a34a" : "#ffffff"}
      stroke={isHighlighted ? "#16a34a" : "#000000"}
      strokeWidth="1.5"
    />
    <text
      x="12"
      y="12.8"
      textAnchor="middle"
      dominantBaseline="central"
      fill={isHighlighted ? "#ffffff" : "#000000"}
      fontSize="13"
      fontWeight="bold"
      fontFamily="'Calibri', 'Segoe UI', Tahoma, sans-serif"
    >
      {letter}
    </text>
  </svg>
);

/* =========================================================================
   2. EXAM DATA (GRADE 7 SCIENCE - PERIOD 1)
   ========================================================================= */

// Question 1: MCQs (12 items - 12 marks)
const sciG7MCQs = [
  {
    id: 1,
    questionText: "١. يطلق على العلوم التي تهتم بدراسة المادة وتفاعلاتها :",
    options: ["علم الأحياء", "علم الكيمياء", "علم الأرض", "علم الفيزياء"],
    correctAnswer: "علم الكيمياء",
    correctIndex: 1, // ( ب )
  },
  {
    id: 2,
    questionText: "٢. يطلق على العوامل التي يتم تغييرها أثناء التجربة متغيرات :",
    options: ["مستقلة", "تابعة", "ضابطة", "ثابتة"],
    correctAnswer: "مستقلة",
    correctIndex: 0, // ( أ )
  },
  {
    id: 3,
    questionText: "٣. يطلق على القواعد التي تصف نمطاً أو سلوكاً معيناً في الطبيعة وتلاحظ مراراً كثيرة مسمى :",
    options: ["نظرية علمية", "مهارات علمية", "قانون علمي", "طريقة علمية"],
    correctAnswer: "قانون علمي",
    correctIndex: 2, // ( ج )
  },
  {
    id: 4,
    questionText: "٤. تسمى الصورة ثلاثية الأبعاد لبناء معين تم الحصول عليها باستخدام الحاسوب :",
    options: ["نموذج مادي", "نموذج حاسوبي", "نموذج عقلي", "نموذج فكري"],
    correctAnswer: "نموذج حاسوبي",
    correctIndex: 1, // ( ب )
  },
  {
    id: 5,
    questionText: "٥. عندما يسير الجسم بسرعة منتظمة فإن تسارعه :",
    options: ["يقل بانتظام", "يزداد بانتظام", "يتغير بانتظام", "تسارع = صفر"],
    correctAnswer: "تسارع = صفر",
    correctIndex: 3, // ( د )
  },
  {
    id: 6,
    questionText: "٦. لكل فعل ردة فعل تساوي في المقدار وتعاكسه في الاتجاه :",
    options: ["قانون نيوتن الأول", "القصور الذاتي", "قانون نيوتن الثاني", "قانون نيوتن الثالث"],
    correctAnswer: "قانون نيوتن الثالث",
    correctIndex: 3, // ( د )
  },
  {
    id: 7,
    questionText: "٧. إذا أثرت قوة مقدارها ١٠ نيوتن على جسم كتلته ٢ كجم ، فإن تسارعه ؟",
    options: ["٥ م / ث²", "٠,٢ م / ث²", "٢٠ م / ث²", "١٢ م / ث²"],
    correctAnswer: "٥ م / ث²",
    correctIndex: 0, // ( أ )
  },
  {
    id: 8,
    questionText: "٨. عند ركل كرة بالرجل ، الكرة تتحرك للأمام ، والرجل تشعر بقوة للخلف . هذا مثال على :",
    options: ["قانون نيوتن الأول", "القصور الذاتي", "قانون نيوتن الثاني", "قانون نيوتن الثالث"],
    correctAnswer: "قانون نيوتن الثالث",
    correctIndex: 3, // ( د )
  },
  {
    id: 9,
    questionText: "٩. الكتلة من أمثلة :",
    options: ["خاصية كيميائية", "تغير كيميائي", "تغير فيزيائي", "خاصية فيزيائية"],
    correctAnswer: "خاصية فيزيائية",
    correctIndex: 3, // ( د )
  },
  {
    id: 10,
    questionText: "١٠. تأخذ شكل الوعاء المحبوسة فيه :",
    options: ["البلازما", "الصلبة", "السائلة", "الغازية"],
    correctAnswer: "الغازية",
    correctIndex: 3, // ( د )
  },
  {
    id: 11,
    questionText: "١١. أي مما يلي يمثل تغيراً كيميائياً :",
    options: ["تقطيع الورق", "تجميد الماء", "كسر الزجاج", "احتراق الخشب"],
    correctAnswer: "احتراق الخشب",
    correctIndex: 3, // ( د )
  },
  {
    id: 12,
    questionText: "١٢. في التغير الكيميائي :",
    options: ["لا تتغير المادة", "تتغير الحالة فقط", "تتكون مادة جديدة", "تتغير الكتلة فقط"],
    correctAnswer: "تتكون مادة جديدة",
    correctIndex: 2, // ( ج )
  },
];

// Question 2: States of Matter (2 items - 2 marks)
const sciG7States = [
  {
    id: 1,
    prompt: "١ - الدقائق في الوعاء ( أ ) هي دقائق :",
    answer: "صلبة",
    altAnswer: "دقائق صلبة",
  },
  {
    id: 2,
    prompt: "٢ - إذا كانت الأوعية الثلاثة تحتوي على ماء في حالاته الثلاث فإن الوعاء ( ج ) يمثل حالة :",
    answer: "غازية",
    altAnswer: "الحالة الغازية",
  },
];

// Question 3: Applied Physics Problem (Saudi Airplane) (2 marks)
const sciG7Problem = {
  text: "تقطع طائرة للخطوط السعودية ١٣٥٠ كم في ٣ ساعات . احسب سرعتها المتوسطة ؟",
  given: "المسافة (ف) = ١٣٥٠ كم  ،  الزمن (ز) = ٣ ساعات",
  required: "حساب سرعتها المتوسطة (ع)",
  formula: "السرعة المتوسطة = المسافة ÷ الزمن",
  solution: "السرعة = ١٣٥٠ ÷ ٣ = ٤٥٠ كم / ساعة",
};

// Question 4: Scientific Terms (4 items - 4 marks)
const sciG7Terms = [
  {
    id: 1,
    definition: "الجواب أو التفسير المنطقي المحتمل الذي يعتمد على معرفتك وملاحظاتك :",
    term: "الفرضية",
  },
  {
    id: 2,
    definition: "العلماء الذين يدرسون المخلوقات الحية من خلال الملاحظة :",
    term: "علماء الأحياء",
  },
  {
    id: 3,
    definition: "عملية التوصل إلى استنتاجات بناءً على مشاهدات علمية :",
    term: "الاستدلال",
  },
  {
    id: 4,
    definition: "العوامل التي لا يمكن أن تتغير أثناء التجربة :",
    term: "الثوابت",
  },
];

/* =========================================================================
   3. PDF GENERATION LOGIC (EXACT 2 BALANCED PAGES)
   ========================================================================= */

function generateScienceG7M1PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار.");
    return;
  }

  const titleSuffix = isAnswerKey ? "نموذج الإجابة" : "الأسئلة";

  const renderBadgeSVGHTML = (letter: string, highlight: boolean, size = 15) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" style="display: inline-block; vertical-align: middle; flex-shrink: 0; margin-left: 3px;">
      <circle cx="12" cy="12" r="10.5" fill="${highlight ? '#16a34a' : '#ffffff'}" stroke="${highlight ? '#16a34a' : '#000000'}" stroke-width="1.5" />
      <text x="12" y="12.8" text-anchor="middle" dominant-baseline="central" fill="${highlight ? '#ffffff' : '#000000'}" font-size="13" font-weight="bold" font-family="'Calibri', sans-serif">${letter}</text>
    </svg>
  `;

  const html = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>اختبار علوم أول متوسط - الفترة الأولى - ${titleSuffix}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    body {
      margin: 0;
      padding: 0;
      font-family: 'Calibri', 'Segoe UI', Tahoma, sans-serif;
      font-size: 13px;
      line-height: 1.35;
      color: #000000;
      background-color: #ffffff;
      direction: rtl;
    }

    /* Page Container with exact 10mm (1cm) padding */
    .page-container {
      width: 210mm;
      min-height: 297mm;
      height: 297mm;
      padding: 10mm;
      box-sizing: border-box;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: #ffffff;
      page-break-after: always;
      break-after: page;
    }
    .page-break {
      page-break-before: always;
      break-before: page;
    }
    .page-content {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    /* Section Header */
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 3px 0 2px 0;
      border-bottom: 1.5px solid #000000;
      padding-bottom: 1.5px;
    }
    .section-title {
      font-weight: bold;
      font-size: 12.5px;
      color: #000000;
      margin: 0;
    }
    .grade-badge {
      display: flex;
      border: 1px solid #000000;
      border-radius: 3px;
      overflow: hidden;
      font-size: 11px;
      font-weight: bold;
    }
    .grade-label {
      background: #f1f5f9;
      padding: 1px 5px;
      border-left: 1px solid #000000;
    }
    .grade-value {
      padding: 1px 5px;
    }

    /* MCQ Question Box */
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 4px;
      margin-bottom: 3.5px;
      page-break-inside: avoid;
      break-inside: avoid;
      overflow: hidden;
    }
    .mcq-question-bar {
      background: #f1f5f9;
      padding: 2px 8px;
      font-weight: bold;
      font-size: 11.5px;
      border-bottom: 1px solid #cbd5e1;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .mcq-options-grid {
      display: grid;
      width: 100%;
      background: #ffffff;
      direction: rtl;
    }
    .mcq-option {
      padding: 2px 5px;
      font-size: 11px;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      gap: 3px;
      text-align: center;
      direction: rtl;
    }

    /* Custom Tables */
    .custom-table {
      width: 100%;
      border-collapse: collapse;
      margin: 3px 0;
      font-size: 11.5px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .custom-table th, .custom-table td {
      border: 1px solid #000000;
      padding: 3px 6px;
      text-align: center;
    }
    .custom-table th {
      background: #f1f5f9;
      font-weight: bold;
    }

    /* Footer Bar */
    .footer-bar {
      margin-top: 3px;
      padding-top: 3px;
      border-top: 1px dashed #64748b;
      display: flex;
      justify-content: space-between;
      font-size: 10.5px;
      color: #334155;
      font-weight: bold;
    }
  </style>
</head>
<body>

  <!-- ========================================================================= -->
  <!-- PAGE 1: EXAM HEADER + QUESTION 1 (MCQS 1-12)                               -->
  <!-- ========================================================================= -->
  <div class="page-container">
    <div class="page-content">

      <!-- Official Exam Header Table (Matching AGENTS.md Rule 9) -->
      <table style="width: 100%; border-collapse: collapse; border: 1.5px solid #000000; font-family: 'Calibri', sans-serif; text-align: center; margin-bottom: 5px;">
        <tbody>
          <tr>
            <td style="width: 25%; border: 1.5px solid #000000; padding: 3px; vertical-align: middle; line-height: 1.35; font-size: 11.5px; font-weight: bold; text-align: center;" rowspan="3">
              <div>المملكة العربية السعودية</div>
              <div>وزارة التعليم</div>
              <div>إدارة تعليم .........</div>
              <div>مدرسة ....................</div>
            </td>
            <td style="width: 50%; border: 1.5px solid #000000; padding: 3px; vertical-align: middle; text-align: center;" rowspan="3">
              <img src="/loog.png" alt="Vision 2030" style="display: block; margin: 0 auto 2px auto; max-width: 80px; height: auto;" />
              <div style="text-decoration: underline; font-weight: bold; font-size: 12.5px;">
                اختبار مادة العلوم: <span style="color: red;">الفترة الأولى</span> العام الدراسي 1448 هـ
              </div>
              ${isAnswerKey ? `
                <div style="display: inline-block; margin-top: 2px; padding: 1px 12px; border: 1px solid #16a34a; font-weight: bold; border-radius: 3px; background: #dcfce7; color: #15803d; font-size: 10.5px;">
                  [ نموذج الإجابة ]
                </div>
              ` : ""}
            </td>
            <td style="width: 25%; border: 1.5px solid #000000; padding: 2px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 11.5px;">
              المادة: علوم
            </td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 2px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 11.5px;">
              الصف: الأول المتوسط
            </td>
          </tr>
          <tr>
            <td style="border: 1.5px solid #000000; padding: 2px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 11.5px;">
              الزمن: ......
            </td>
          </tr>
        </tbody>
      </table>

      <!-- QUESTION 1: MCQs (12 ITEMS - 12 MARKS) -->
      <div class="section-header">
        <h3 class="section-title">السؤال الأول : اختر الإجابة الصحيحة علمياً لكل من العبارات التالية :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">١٢</span>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 3.5px; margin-bottom: 4px;">
        ${sciG7MCQs.map((q) => {
          const letterCodes = ["أ", "ب", "ج", "د"];
          return `
            <div class="mcq-box">
              <div class="mcq-question-bar">
                <span>${q.questionText}</span>
              </div>
              <div class="mcq-options-grid" style="grid-template-columns: repeat(4, 1fr);">
                ${q.options.map((opt, oIdx) => {
                  const isCorrect = isAnswerKey && oIdx === q.correctIndex;
                  const borderRight = oIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
                  const bg = isCorrect ? "background-color: #dcfce7; font-weight: bold; color: #15803d;" : "";
                  return `
                    <div class="mcq-option" style="${borderRight} ${bg}">
                      ${renderBadgeSVGHTML(letterCodes[oIdx], isCorrect, 13)}
                      <span>${opt}</span>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>

    </div>

    <!-- Page 1 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة العلوم - الصف الأول المتوسط</span>
      <span>${isAnswerKey ? "نموذج الإجابة" : "الصفحة (١) من (٢)"}</span>
      <span>الفصل الدراسي الأول - الفترة الأولى ١٤٤٨ هـ</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: Q2 (STATES OF MATTER) + Q3 (AIRPLANE PROBLEM) + Q4 (TERMS)         -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- QUESTION 2: STATES OF MATTER (2 MARKS) -->
      <div class="section-header" style="margin-top: 0;">
        <h3 class="section-title">السؤال الثاني : من خلال الشكل المقابل أجب عما يلي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <div style="display: flex; align-items: center; justify-content: space-between; gap: 14px; border: 1.5px solid #000000; border-radius: 6px; padding: 8px 14px; margin-bottom: 8px; background: #ffffff;">
        <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
          ${sciG7States.map((item) => `
            <div style="font-size: 12.5px; line-height: 1.6;">
              <span style="font-weight: bold;">${item.prompt}</span>
              <span style="font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; padding: 2px 10px; border-radius: 4px; border-bottom: 1.5px ${isAnswerKey ? "solid #16a34a" : "dotted #000000"}; margin-right: 6px;">
                ${isAnswerKey ? item.answer : "..................................."}
              </span>
            </div>
          `).join("")}
        </div>
        <!-- Compact Jars Image -->
        <div style="width: 190px; flex-shrink: 0; text-align: center;">
          <img src="/states_of_matter_jars_labeled.png" alt="حالات المادة" style="width: 100%; max-width: 180px; height: auto; display: block; margin: 0 auto; border-radius: 4px;" />
        </div>
      </div>

      <!-- QUESTION 3: APPLIED SPEED PROBLEM (SAUDI AIRPLANE) (2 MARKS) -->
      <div class="section-header" style="margin-top: 4px;">
        <h3 class="section-title">السؤال الثالث : ${sciG7Problem.text}</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <div style="display: flex; align-items: center; justify-content: space-between; gap: 14px; border: 1.5px solid #000000; border-radius: 6px; padding: 8px 14px; margin-bottom: 8px; background: #ffffff;">
        <div style="flex: 1;">
          <table class="custom-table" style="margin: 0;">
            <tr>
              <th style="width: 25%;">المعطيات</th>
              <td style="text-align: right; padding-right: 10px; font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"};">
                ${isAnswerKey ? sciG7Problem.given : "...................................................................................."}
              </td>
            </tr>
            <tr>
              <th>المطلوب</th>
              <td style="text-align: right; padding-right: 10px; font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"};">
                ${isAnswerKey ? sciG7Problem.required : "...................................................................................."}
              </td>
            </tr>
            <tr>
              <th>القانون المستخدم</th>
              <td style="text-align: right; padding-right: 10px; font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"};">
                ${isAnswerKey ? sciG7Problem.formula : "...................................................................................."}
              </td>
            </tr>
            <tr>
              <th>الحل</th>
              <td style="text-align: right; padding-right: 10px; font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; font-size: 13px;">
                ${isAnswerKey ? sciG7Problem.solution : "...................................................................................."}
              </td>
            </tr>
          </table>
        </div>
        <!-- Compact Airplane Image -->
        <div style="width: 200px; flex-shrink: 0; text-align: center;">
          <img src="/airplane_model.png" alt="طائرة الخطوط السعودية" style="width: 100%; max-width: 190px; height: auto; display: block; margin: 0 auto; border-radius: 4px;" />
        </div>
      </div>

      <!-- QUESTION 4: SCIENTIFIC TERMS (4 MARKS) -->
      <div class="section-header" style="margin-top: 4px;">
        <h3 class="section-title">السؤال الرابع : اكتب المصطلح العلمي المناسب للعبارات التالية :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      <table class="custom-table" style="margin-top: 4px;">
        <thead>
          <tr>
            <th style="width: 8%;">م</th>
            <th style="width: 62%; text-align: right; padding-right: 10px;">العبارة / التعريف</th>
            <th style="width: 30%;">المصطلح العلمي</th>
          </tr>
        </thead>
        <tbody>
          ${sciG7Terms.map((t) => `
            <tr>
              <td style="font-weight: bold;">${t.id}</td>
              <td style="text-align: right; padding-right: 10px; font-size: 12px;">${t.definition}</td>
              <td style="font-weight: bold; font-size: 13px; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"};">
                ${isAnswerKey ? t.term : "..................................."}
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>

    </div>

    <!-- Page 2 Footer (With Rule 11 Closing Phrase) -->
    <div class="footer-bar">
      <span>اختبار مادة العلوم - الصف الأول المتوسط</span>
      <span>${isAnswerKey ? "تم بحمد الله • نموذج الإجابة" : "انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح"}</span>
      <span>الصفحة (٢) من (٢)</span>
    </div>
  </div>

  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 350);
    };
  </script>
</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}

/* =========================================================================
   4. REACT INTERACTIVE SCREEN VIEW COMPONENT
   ========================================================================= */

function ScienceG7M1Page() {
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

  const letterBadges = ["أ", "ب", "ج", "د"];

  return (
    <div
      dir="rtl"
      style={{
        backgroundColor: "#f8fafc",
        minHeight: "100vh",
        padding: "24px 16px 64px 16px",
        fontFamily: "'Calibri', 'Segoe UI', Tahoma, sans-serif",
        fontSize: "15.5px",
        color: "#000000",
      }}
    >
      {/* ===================================================================
          FLOATING ACTION BUTTONS STACK (UNIFIED SPECIFICATION)
          =================================================================== */}

      {/* 1. Green button: Download Answer Key PDF (bottom: 288px) */}
      <button
        onClick={() => generateScienceG7M1PDF(true)}
        title="تحميل نموذج الإجابة PDF"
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
        onClick={() => generateScienceG7M1PDF(false)}
        title="تحميل نموذج الأسئلة فقط PDF"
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

      {/* 4. Audio Player (bottom: 104px, right: 16px - minimized by default per AGENTS.md rule) */}
      <AudioPlayer />

      {/* Main Exam Paper Container */}
      <div
        style={{
          maxWidth: 920,
          margin: "0 auto",
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          border: "1px solid #cbd5e1",
          boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
          padding: "36px 40px",
        }}
      >
        {/* Exam Official Header (Matching Rule 9) */}
        <ExamHeader
          pageId="science-g7-m1"
          subject="علوم"
          grade="الأول المتوسط"
          time="......"
          defaultTitle="اختبار مادة العلوم: الفترة الأولى العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الأولى"
        />

        {/* Separator Line */}
        <div style={{ borderBottom: "2px solid #000000", margin: "20px 0" }} />

        {/* =================================================================
            السؤال الأول : اختر الإجابة الصحيحة (١٢ درجة)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الأول : اختر الإجابة الصحيحة علمياً لكل من العبارات التالية :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>١٢</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {sciG7MCQs.map((q) => {
              const isRevealed = showAllAnswers || revealedItems[`mcq_${q.id}`];

              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`mcq_${q.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "6px",
                    overflow: "hidden",
                    cursor: "pointer",
                    transition: "border-color 0.15s ease",
                  }}
                >
                  {/* Question Prompt Bar (Rule 8: Never show answer badge here) */}
                  <div
                    style={{
                      background: "#f1f5f9",
                      padding: "8px 14px",
                      fontWeight: "bold",
                      fontSize: "15px",
                      borderBottom: "1px solid #cbd5e1",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span>{q.questionText}</span>
                  </div>

                  {/* Options Grid (Rule 5: RTL border separation) */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(4, 1fr)",
                      background: "#ffffff",
                      direction: "rtl",
                    }}
                  >
                    {q.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === q.correctIndex;
                      const isHighlighted = isRevealed && isCorrect;
                      const borderRight = oIdx !== 0 ? "1px solid #cbd5e1" : "none";

                      return (
                        <div
                          key={oIdx}
                          style={{
                            padding: "8px 10px",
                            textAlign: "center",
                            borderRight: borderRight,
                            backgroundColor: isHighlighted ? "#dcfce7" : "transparent",
                            color: isHighlighted ? "#15803d" : "#000000",
                            fontWeight: isHighlighted ? "bold" : "normal",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            direction: "rtl",
                            gap: "6px",
                            transition: "background-color 0.15s ease",
                          }}
                        >
                          <McqBadgeSVG
                            letter={letterBadges[oIdx]}
                            isHighlighted={isHighlighted}
                            size={20}
                          />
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
            السؤال الثاني : حالات المادة (درجتان) - مع الصورة المصغرة
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الثاني : من خلال الشكل المقابل أجب عما يلي :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٢</div>
            </div>
          </div>

          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "8px",
              padding: "16px 20px",
              background: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "20px",
            }}
          >
            <div style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: "16px", fontSize: "16px" }}>
              {sciG7States.map((item) => {
                const isRevealed = showAllAnswers || revealedItems[`state_${item.id}`];

                return (
                  <div
                    key={item.id}
                    onClick={() => toggleItem(`state_${item.id}`)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      backgroundColor: isRevealed ? "#f0fdf4" : "transparent",
                      border: isRevealed ? "1px solid #86efac" : "1px solid #f1f5f9",
                      transition: "all 0.15s ease",
                    }}
                  >
                    <span style={{ fontWeight: "bold" }}>{item.prompt}</span>
                    <span
                      style={{
                        fontWeight: "bold",
                        color: isRevealed ? "#15803d" : "#64748b",
                      }}
                    >
                      {isRevealed ? (
                        <span
                          style={{
                            background: "#dcfce7",
                            color: "#15803d",
                            padding: "3px 14px",
                            borderRadius: "4px",
                            border: "1.5px solid #16a34a",
                          }}
                        >
                          {item.answer}
                        </span>
                      ) : (
                        <span style={{ color: "#94a3b8", letterSpacing: "2px" }}>...................................</span>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Compact Scaled-Down Jars Image (max-width: 240px) */}
            <div
              style={{
                width: "240px",
                textAlign: "center",
                flexShrink: 0,
                border: "1px solid #cbd5e1",
                borderRadius: "6px",
                padding: "8px",
                background: "#f8fafc",
              }}
            >
              <img
                src="/states_of_matter_jars_labeled.png"
                alt="حالات المادة"
                style={{ width: "100%", maxWidth: "230px", height: "auto", display: "block", margin: "0 auto", borderRadius: "4px" }}
              />
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثالث : مسألة السرعة المتوسطة (درجتان) - مع صورة الطائرة المصغرة
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الثالث : {sciG7Problem.text}
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٢</div>
            </div>
          </div>

          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "8px",
              padding: "16px 20px",
              background: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "20px",
            }}
          >
            <div style={{ flex: "1 1 360px" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  border: "1.5px solid #000000",
                  textAlign: "center",
                  fontSize: "15px",
                }}
              >
                <tbody>
                  {[
                    { label: "المعطيات", val: sciG7Problem.given, key: "g7_given" },
                    { label: "المطلوب", val: sciG7Problem.required, key: "g7_req" },
                    { label: "القانون المستخدم", val: sciG7Problem.formula, key: "g7_law" },
                    { label: "الحل", val: sciG7Problem.solution, key: "g7_sol" },
                  ].map((row, rIdx) => {
                    const isRevealed = showAllAnswers || revealedItems[row.key];

                    return (
                      <tr
                        key={rIdx}
                        onClick={() => toggleItem(row.key)}
                        style={{ cursor: "pointer" }}
                      >
                        <th
                          style={{
                            width: "28%",
                            border: "1.5px solid #000",
                            background: "#f1f5f9",
                            padding: "8px 10px",
                            fontWeight: "bold",
                            fontSize: "14.5px",
                          }}
                        >
                          {row.label}
                        </th>
                        <td
                          style={{
                            border: "1.5px solid #000",
                            padding: "8px 14px",
                            textAlign: "right",
                            fontWeight: "bold",
                            backgroundColor: isRevealed ? "#f0fdf4" : "transparent",
                            color: isRevealed ? "#15803d" : "#64748b",
                          }}
                        >
                          {isRevealed ? (
                            <span style={{ color: "#15803d" }}>{row.val}</span>
                          ) : (
                            <span style={{ color: "#94a3b8" }}>...........................................................................</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Compact Scaled-Down Airplane Image (max-width: 240px) */}
            <div
              style={{
                width: "240px",
                textAlign: "center",
                flexShrink: 0,
                border: "1px solid #cbd5e1",
                borderRadius: "6px",
                padding: "8px",
                background: "#f8fafc",
              }}
            >
              <img
                src="/airplane_model.png"
                alt="طائرة الخطوط السعودية"
                style={{ width: "100%", maxWidth: "230px", height: "auto", display: "block", margin: "0 auto", borderRadius: "4px" }}
              />
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الرابع : اكتب المصطلح العلمي (٤ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
            <h2
              style={{
                color: "#000000",
                fontSize: "17.5px",
                fontWeight: "bold",
                margin: 0,
                textDecoration: "underline",
              }}
            >
              السؤال الرابع : اكتب المصطلح العلمي المناسب للعبارات التالية :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٤</div>
            </div>
          </div>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              border: "1.5px solid #000000",
              textAlign: "center",
              fontSize: "15px",
            }}
          >
            <thead>
              <tr style={{ background: "#f1f5f9" }}>
                <th style={{ width: "8%", border: "1.5px solid #000", padding: "8px" }}>م</th>
                <th style={{ width: "62%", border: "1.5px solid #000", padding: "8px 12px", textAlign: "right" }}>العبارة / التعريف</th>
                <th style={{ width: "30%", border: "1.5px solid #000", padding: "8px" }}>المصطلح العلمي</th>
              </tr>
            </thead>
            <tbody>
              {sciG7Terms.map((item) => {
                const isRevealed = showAllAnswers || revealedItems[`term_${item.id}`];

                return (
                  <tr
                    key={item.id}
                    onClick={() => toggleItem(`term_${item.id}`)}
                    style={{ cursor: "pointer" }}
                  >
                    <td style={{ border: "1.5px solid #000", padding: "8px", fontWeight: "bold" }}>{item.id}</td>
                    <td style={{ border: "1.5px solid #000", padding: "8px 12px", textAlign: "right" }}>{item.definition}</td>
                    <td
                      style={{
                        border: "1.5px solid #000",
                        padding: "8px",
                        fontWeight: "bold",
                        backgroundColor: isRevealed ? "#dcfce7" : "transparent",
                        color: isRevealed ? "#15803d" : "#64748b",
                        fontSize: "16px",
                      }}
                    >
                      {isRevealed ? item.term : <span style={{ color: "#94a3b8" }}>...................................</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* ===================================================================
            EXAM ENDING FOOTER NOTE (AGENTS.md RULE 11)
            =================================================================== */}
        <div
          style={{
            marginTop: "36px",
            paddingTop: "14px",
            borderTop: "1px dashed #cbd5e1",
            textAlign: "center",
            fontSize: "15px",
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
