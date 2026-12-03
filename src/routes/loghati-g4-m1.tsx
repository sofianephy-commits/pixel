import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/loghati-g4-m1")({
  head: () => ({
    meta: [
      { title: "اختبار لغتي الجميلة رابع الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة لغتي الجميلة للصف الرابع الابتدائي - الفترة الأولى - الفصل الدراسي الأول للعام الدراسي 1448 هـ" },
    ],
  }),
  component: LoghatiG4M1Page,
});

/* =========================================
   1. DATA & HELPERS
   ========================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// نص فهم المقروء
const readingPassage = `في صَبَاحِ يَوْمٍ مُشْمِسٍ، قَرَّرَتْ مَدْرَسَةُ الحَيِّ تَنْظِيمَ رِحْلَةٍ إِلَى الْمَحْمِيَّةِ الطَّبِيعِيَّةِ. وَفِي أَثْنَاءِ الطَّرِيقِ سَأَلَ سَامِي مُعَلِّمَهُ: مَاذَا تَعْنِي الْمَحْمِيَّةُ الطَّبِيعِيَّةُ؟ أَجَابَ الْمُعَلِّمُ: الْمَحْمِيَّةُ هِيَ مِنْطَقَةٌ جُغْرَافِيَّةٌ تُحَدِّدُهَا الدَّوْلَةُ، تَحْتَوِي عَلَى نَبَاتَاتٍ طَبِيعِيَّةٍ وَحَيَوَانَاتٍ مُعَرَّضَةٍ لِلانْقِرَاضِ؛ لِلْمُحَافَظَةِ عَلَيْهَا.
كَانَ سَامِي وَرِفَاقُهُ مُتَحَمِّسِينَ جِدًّا لِهَذِهِ الْمُغَامَرَةِ، فَقَدْ سَمِعُوا كَثِيرًا عَنْ جَمَالِ الْمَحْمِيَّاتِ فِي الْمَمْلَكَةِ، إِلَّا أَنَّهُمْ لَمْ يَزُورُوهَا مِنْ قَبْلُ. عِنْدَ وُصُولِهِمِ اسْتَقْبَلَهُمْ مُرْشِدٌ بِيئِيٌّ يُدْعَى عَادِلٌ، ثُمَّ شَرَحَ لَهُمْ أَهَمِّيَّةَ الْمُحَافَظَةِ عَلَى الْبِيئَةِ، فَقَالَ: «إِنَّ الْحَيَوَانَاتِ هُنَا تَعْتَمِدُ عَلَى نَظَافَةِ غَابَاتِهَا وَمِيَاهِهَا لِتَعِيشَ بِأَمَانٍ، فَيَجِبُ عَلَيْنَا أَلَّا نَتْرُكَ خَلْفَنَا أَيَّ نُفَايَاتٍ».
سَارَ التَّلَامِيذُ عَبْرَ مَمْشًى خَشَبِيٍّ طَوِيلٍ يَمُرُّ بَيْنَ الْأَشْجَارِ الْكَثِيفَةِ. شَاهَدُوا غَزَالًا يَقِفُ بَعِيدًا، وَنَعَامَةً مُسْرِعَةً، وَلِأَوَّلِ مَرَّةٍ يُشَاهِدُونَ النَّمِرَ الْعَرَبِيَّ.
شَعَرَ سَامِي بِسَعَادَةٍ كَبِيرَةٍ، وَقَالَ لِرَفِيقِهِ: لَمْ أَتَخَيَّلْ أَنَّ الطَّبِيعَةَ بِهَذَا الْجَمَالِ! فِي نِهَايَةِ الرِّحْلَةِ اجْتَمَعَ الْجَمِيعُ لِزِرَاعَةِ شَجَرَةٍ صَغِيرَةٍ؛ تَعْبِيرًا عَنْ شُكْرِهِمْ لِلْمَحْمِيَّةِ. عَادَ التَّلَامِيذُ إِلَى الْمَدْرَسَةِ وَهُمْ يُدْرِكُونَ أَنَّ حِمَايَةَ الْبِيئَةِ مَسْؤُولِيَّةٌ يَشْتَرِكُ فِيهَا الْجَمِيعُ.`;

// السؤال الأول: فهم المقروء (٥ فقرات اختيار من متعدد) (٥ درجات)
const q1MCQs = [
  {
    id: 1,
    questionText: "١- أَيْنَ قَرَّرَتْ مَدْرَسَةُ الْحَيِّ تَنْظِيمَ الرِّحْلَةِ؟",
    options: ["إِلَى الْحَدِيقَةِ الْعَامَّةِ", "إِلَى الْمَحْمِيَّةِ الطَّبِيعِيَّةِ", "إِلَى شَاطِئِ الْبَحْرِ"],
    correctAnswer: "إِلَى الْمَحْمِيَّةِ الطَّبِيعِيَّةِ",
  },
  {
    id: 2,
    questionText: "٢- مَنْ الَّذِي اسْتَقْبَلَ الطُّلَّابَ عِنْدَ وُصُولِهِمْ؟",
    options: ["مُعَلِّمُ الرِّيَاضِيَّاتِ", "سَائِقُ الْحَافِلَةِ", "مُرْشِدٌ بِيئِيٌّ يُدْعَى عَادِلٌ"],
    correctAnswer: "مُرْشِدٌ بِيئِيٌّ يُدْعَى عَادِلٌ",
  },
  {
    id: 3,
    questionText: '٣- مضاد كلمة " الأمان"',
    options: ["الحزن", "الخوف", "الغضب"],
    correctAnswer: "الخوف",
  },
  {
    id: 4,
    questionText: "٤ – مَاذَا فَعَلَ الْجَمِيعُ فِي نِهَايَةِ الرِّحْلَةِ تَعْبِيرًا عَنْ شُكْرِهِمْ؟",
    options: ["نَظَّفُوا الْحَافِلَةَ", "زَرَعُوا شَجَرَةً صَغِيرَةً", "الْتَقَطُوا الصُّوَرَ فَقَطْ"],
    correctAnswer: "زَرَعُوا شَجَرَةً صَغِيرَةً",
  },
  {
    id: 5,
    questionText: "٥- الكلمة التي وصفت الطقس في يوم الرحلة:",
    options: ["الطبيعة", "مشمس", "النباتات"],
    correctAnswer: "مشمس",
  },
];

// السؤال الثاني: الأسلوب اللغوي (درجتان)
const q2MCQs = [
  {
    id: 1,
    questionText: "١ – الجمل الآتية جمل منفية عدا:",
    options: ["لم تتفتح الأزهار", "لن ألوث بيئتي.", "الجو لطيف"],
    correctAnswer: "الجو لطيف",
  },
  {
    id: 2,
    questionText: "٢- اللَّهُمَّ غيثًا مغيثًا. يُسمى هذا الأسلوب أسلوب:",
    options: ["استفهام", "نفي", "دعاء"],
    correctAnswer: "دعاء",
  },
];

// السؤال الثالث: الظاهرة الإملائية (٥ درجات)
const q3MatchItems = [
  { id: 1, text: "ضوءُ المصباح خافت", correctTarget: "همزة متطرفة على السطر" },
  { id: 2, text: "القرآن يزيل صدأَ القلوب", correctTarget: "همزة متطرفة على الألف ." },
  { id: 3, text: "لا يلتجئُ العبد إلا لربه .", correctTarget: "همزة متطرفة على الياء." },
];

const q3TargetOptions = [
  { label: "همزة متطرفة على الألف .", matchNum: "٢" },
  { label: "همزة متطرفة على الياء.", matchNum: "٣" },
  { label: "همزة متطرفة على الواو .", matchNum: "—" },
  { label: "همزة متطرفة على السطر", matchNum: "١" },
];

const q3MCQs = [
  {
    id: 1,
    questionText: "١ – ابتسمَ الطفل حين رأى أمه. الهمزة في كلمة (ابتسم) :",
    options: ["وصل", "قطع", "متوسطة"],
    correctAnswer: "وصل",
  },
  {
    id: 2,
    questionText: "٢- .................... بلا أخلاق لا قيمة له . الكلمة الصحيحة إملائيًا لملء الفراغ:",
    options: ["انسان", "إنسان", "آنسان"],
    correctAnswer: "إنسان",
  },
];

// السؤال الرابع: الوظيفة النحوية (٥ درجات)
const q4MCQs = [
  {
    id: 1,
    questionText: "١ – الخضرةُ مبهجة للنفس والروح . الخبر في الجملة :",
    options: ["مبهجة", "للنفس", "الروح"],
    correctAnswer: "مبهجة",
  },
  {
    id: 2,
    questionText: "٢ – الجملة الفعلية التي في أولها فعلٌ ماضٍ :",
    options: ["يتعاونُ الناسُ في الخير", "أتعاونُ في الخيرِ", "تعاونَ الناسُ في الخير."],
    correctAnswer: "تعاونَ الناسُ في الخير.",
  },
  {
    id: 3,
    questionText: '٣- النجوم لامعة " كلمة (النجوم) نوعها :',
    options: ["اسم", "فعل", "حرف"],
    correctAnswer: "اسم",
  },
];

/* =========================================
   2. PDF GENERATION LOGIC
   ========================================= */

function generateLoghatiG4M1PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار.");
    return;
  }

  const titleSuffix = isAnswerKey ? "نموذج الإجابة" : "الأسئلة";

  const html = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>اختبار لغتي الجميلة رابع - الفترة الأولى - ${titleSuffix}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }
    *, *::before, *::after {
      box-sizing: border-box;
    }
    body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #000000;
      font-family: 'Calibri', 'Segoe UI', Tahoma, sans-serif;
      font-size: 13px;
      line-height: 1.4;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .page-container {
      width: 210mm;
      min-height: 297mm;
      height: 297mm;
      padding: 10mm;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-after: always;
      overflow: hidden;
    }
    .page-container:last-child {
      page-break-after: auto;
    }
    .page-content {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    /* Header styling */
    .exam-header-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 4px;
    }
    .exam-header-table td {
      vertical-align: middle;
      font-size: 12.5px;
    }

    .main-title-box {
      text-align: center;
      margin-bottom: 6px;
    }
    .main-title {
      font-size: 15px;
      font-weight: bold;
      color: #000000;
      margin: 0 0 2px 0;
    }
    .subtitle {
      font-size: 12.5px;
      color: #1e293b;
      margin: 0;
    }

    /* Section Headings */
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 5px;
      margin-bottom: 3px;
      padding-bottom: 2px;
      border-bottom: 1.5px solid #000000;
    }
    .section-title {
      font-size: 14px;
      font-weight: bold;
      color: #000000;
      margin: 0;
    }
    .grade-badge {
      display: inline-flex;
      border: 1.5px solid #000000;
      border-radius: 3px;
      overflow: hidden;
      font-size: 11.5px;
      font-weight: bold;
    }
    .grade-label {
      background: #f1f5f9;
      padding: 1px 6px;
      border-left: 1.5px solid #000000;
    }
    .grade-value {
      padding: 1px 8px;
    }

    /* Reading Passage */
    .reading-box {
      background: #f8fafc;
      border: 1px solid #94a3b8;
      border-radius: 4px;
      padding: 6px 10px;
      font-size: 11.8px;
      line-height: 1.45;
      text-align: justify;
      margin-bottom: 5px;
    }
    .reading-box p {
      margin: 0;
    }

    /* MCQ Question Box */
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 3px;
      margin-bottom: 3px;
      page-break-inside: avoid;
      break-inside: avoid;
      overflow: hidden;
    }
    .mcq-question-bar {
      background: #f1f5f9;
      padding: 2px 8px;
      font-weight: bold;
      font-size: 12.5px;
      border-bottom: 1px solid #cbd5e1;
    }
    .mcq-options-grid {
      display: grid;
      width: 100%;
      background: #ffffff;
    }
    .mcq-option {
      padding: 2px 6px;
      font-size: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      text-align: center;
    }
    .mcq-badge {
      width: 17px;
      height: 17px;
      min-width: 17px;
      min-height: 17px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: bold;
    }

    /* Tables */
    .custom-table {
      width: 100%;
      border-collapse: collapse;
      margin: 4px 0;
      font-size: 12px;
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

    /* Written prompt box */
    .prompt-box {
      border: 1px solid #000000;
      border-radius: 3px;
      padding: 4px 8px;
      margin-bottom: 3px;
      background: #ffffff;
      page-break-inside: avoid;
      break-inside: avoid;
    }

    /* Footer styling */
    .footer-bar {
      border-top: 1.5px solid #000000;
      padding-top: 4px;
      margin-top: 4px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11.5px;
      font-weight: bold;
    }
  </style>
</head>
<body>

  <!-- ========================================================================= -->
  <!-- PAGE 1: HEADER + Q1 (READING) + Q2 (LANGUAGE STYLE)                       -->
  <!-- ========================================================================= -->
  <div class="page-container">
    <div class="page-content">

      <!-- Official Exam Header -->
      <table class="exam-header-table">
        <tr>
          <td style="width: 32%; text-align: right; line-height: 1.35;">
            <div>المملكة العربية السعودية</div>
            <div>وزارة التعليم</div>
            <div>الإدارة العامة للتعليم بمحافظة .............</div>
            <div>مدرسة: .......................................</div>
          </td>
          <td style="width: 36%; text-align: center;">
            <div style="font-weight: bold; font-size: 14.5px;">اختبار مادة لغتي الجميلة</div>
            <div style="font-size: 13px; font-weight: bold; color: #1e293b;">الصف الرابع الابتدائي</div>
            <div style="font-size: 12px;">الفصل الدراسي الأول - الفترة الأولى ١٤٤٨ هـ</div>
            <div style="display: inline-block; margin-top: 2px; padding: 1px 12px; border: 1.5px solid #000000; font-weight: bold; border-radius: 3px; background: ${isAnswerKey ? "#dcfce7" : "#f8fafc"}; color: ${isAnswerKey ? "#15803d" : "#000000"}; font-size: 12px;">
              ${isAnswerKey ? "[ نموذج الإجابة ]" : "الزمن: ساعة ونصف"}
            </div>
          </td>
          <td style="width: 32%; text-align: left; line-height: 1.35;">
            <div>اسم الطالب: ....................................</div>
            <div>رقم الجلوس: ....................................</div>
            <div>الصف: رابع ابتدائي / ......</div>
            <div>الدرجة الكلية: ( ٢٠ ) درجة</div>
          </td>
        </tr>
      </table>

      <div style="border-bottom: 2px solid #000000; margin-bottom: 4px;"></div>

      <!-- =================================================================
          السؤال الأول : فهم المقروء (٥ درجات)
          ================================================================= -->
      <div class="section-header" style="margin-top: 2px;">
        <h3 class="section-title">السؤال الأول : فهم المقروء :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٥</span>
        </div>
      </div>

      <!-- نص الفهم القرائي -->
      <div class="reading-box">
        <p>${readingPassage}</p>
      </div>

      <div style="font-weight: bold; font-size: 12.5px; margin-bottom: 3px;">
        أ- اختر الإجابة الصحيحة:
      </div>

      <!-- 5 MCQs for Reading -->
      ${q1MCQs
        .map(
          (q) => `
        <div class="mcq-box">
          <div class="mcq-question-bar">${q.questionText}</div>
          <div class="mcq-options-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
            ${q.options
              .map((opt, idx) => {
                const isCorrect = opt === q.correctAnswer;
                const optHighlight = isAnswerKey && isCorrect;
                const letter = ["أ", "ب", "جـ"][idx];
                return `
                <div class="mcq-option" style="
                  border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                  background: ${optHighlight ? "#dcfce7" : "transparent"};
                  color: ${optHighlight ? "#15803d" : "#000000"};
                  font-weight: ${optHighlight ? "bold" : "normal"};
                ">
                  <span class="mcq-badge" style="
                    border: ${optHighlight ? "1.5px solid #16a34a" : "1.5px solid #000000"};
                    background: ${optHighlight ? "#16a34a" : "#ffffff"};
                    color: ${optHighlight ? "#ffffff" : "#000000"};
                  ">${letter}</span>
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

      <!-- =================================================================
          السؤال الثاني : الأسلوب اللغوي (درجتان)
          ================================================================= -->
      <div class="section-header" style="margin-top: 6px;">
        <h3 class="section-title">السؤال الثاني : الأسلوب اللغوي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <div style="font-weight: bold; font-size: 12.5px; margin-bottom: 2px;">
        أ) اختر الإجابة الصحيحة:
      </div>

      <!-- 2 MCQs for Style -->
      ${q2MCQs
        .map(
          (q) => `
        <div class="mcq-box">
          <div class="mcq-question-bar">${q.questionText}</div>
          <div class="mcq-options-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
            ${q.options
              .map((opt, idx) => {
                const isCorrect = opt === q.correctAnswer;
                const optHighlight = isAnswerKey && isCorrect;
                const letter = ["أ", "ب", "جـ"][idx];
                return `
                <div class="mcq-option" style="
                  border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                  background: ${optHighlight ? "#dcfce7" : "transparent"};
                  color: ${optHighlight ? "#15803d" : "#000000"};
                  font-weight: ${optHighlight ? "bold" : "normal"};
                ">
                  <span class="mcq-badge" style="
                    border: ${optHighlight ? "1.5px solid #16a34a" : "1.5px solid #000000"};
                    background: ${optHighlight ? "#16a34a" : "#ffffff"};
                    color: ${optHighlight ? "#ffffff" : "#000000"};
                  ">${letter}</span>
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

      <!-- ب) جدول التمييز بين الجملة المثبتة والمنفية -->
      <div class="prompt-box" style="margin-top: 3px;">
        <div style="font-weight: bold; margin-bottom: 2px;">
          ب) ميّز نوع الجملة بحسب المطلوب في الجدول:
          <span style="font-weight: normal; margin-right: 8px;">( - ما أورقت الأشجار في الربيع. &nbsp;&nbsp;&nbsp; - المتنزه جميل )</span>
        </div>
        <table class="custom-table" style="margin: 2px 0;">
          <tr>
            <th style="width: 50%;">جملة مثبتة</th>
            <th style="width: 50%;">جملة منفية</th>
          </tr>
          <tr>
            <td style="padding: 4px; font-weight: ${isAnswerKey ? "bold" : "normal"}; color: ${isAnswerKey ? "#15803d" : "#000000"};">
              ${isAnswerKey ? "المتنزه جميل" : "&nbsp;"}
            </td>
            <td style="padding: 4px; font-weight: ${isAnswerKey ? "bold" : "normal"}; color: ${isAnswerKey ? "#15803d" : "#000000"};">
              ${isAnswerKey ? "ما أورقت الأشجار في الربيع" : "&nbsp;"}
            </td>
          </tr>
        </table>
      </div>

      <!-- جـ) أكمل بأسلوب دعاء -->
      <div class="prompt-box">
        <div style="font-weight: bold; margin-bottom: 2px;">
          جـ) أكمل العبارة بأسلوب دعاء:
        </div>
        <div style="font-size: 13px;">
          لا تتأخر عليَّ يا أبي
          ${
            isAnswerKey
              ? `<span style="font-weight: bold; color: #15803d; text-decoration: underline;"> حَفِظَكَ اللهُ ( أو: رَعَاكَ اللهُ ) </span>`
              : `<span style="border-bottom: 1px dotted #000; display: inline-block; width: 220px;"></span>`
          }
        </div>
      </div>

    </div>

    <!-- Page 1 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة لغتي الجميلة - الصف الرابع الابتدائي - الفصل الدراسي الأول</span>
      <span>الصفحة ( ١ ) من ( ٢ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: Q3 (SPELLING) + Q4 (GRAMMAR) + Q5 (CALLIGRAPHY) + FOOTER          -->
  <!-- ========================================================================= -->
  <div class="page-container">
    <div class="page-content">

      <!-- =================================================================
          السؤال الثالث : الظاهرة الإملائية (٥ درجات)
          ================================================================= -->
      <div class="section-header" style="margin-top: 0;">
        <h3 class="section-title">السؤال الثالث: الظاهرة الإملائية:</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٥</span>
        </div>
      </div>

      <!-- أ) صل العمود ( أ ) بما يناسبه من العمود ( ب ) -->
      <div class="prompt-box">
        <div style="font-weight: bold; margin-bottom: 2px;">
          أ) صل العمود ( أ ) بما يناسبه من العمود ( ب ) بوضع الرقم المناسب أمام العمود ( ب ) لما تحته خط فيما يأتي:
        </div>
        <table class="custom-table" style="margin: 2px 0;">
          <tr>
            <th style="width: 7%;">م</th>
            <th style="width: 43%;">العمود الأول</th>
            <th style="width: 10%; white-space: nowrap;">م</th>
            <th style="width: 40%;">العمود الثاني</th>
          </tr>
          <tr>
            <td>١</td>
            <td style="text-align: right; padding-right: 8px;"><u>ضوءُ</u> المصباح خافت</td>
            <td style="font-weight: bold; white-space: nowrap; color: ${isAnswerKey ? "#15803d" : "#000000"};">
              ${isAnswerKey ? "( ٢ )" : "( &nbsp;&nbsp;&nbsp; )"}
            </td>
            <td style="text-align: right; padding-right: 8px;">همزة متطرفة على الألف .</td>
          </tr>
          <tr>
            <td>٢</td>
            <td style="text-align: right; padding-right: 8px;">القرآن يزيل <u>صدأَ</u> القلوب</td>
            <td style="font-weight: bold; white-space: nowrap; color: ${isAnswerKey ? "#15803d" : "#000000"};">
              ${isAnswerKey ? "( ٣ )" : "( &nbsp;&nbsp;&nbsp; )"}
            </td>
            <td style="text-align: right; padding-right: 8px;">همزة متطرفة على الياء.</td>
          </tr>
          <tr>
            <td>٣</td>
            <td style="text-align: right; padding-right: 8px;">لا <u>يلتجئُ</u> العبد إلا لربه .</td>
            <td style="font-weight: bold; white-space: nowrap; color: ${isAnswerKey ? "#94a3b8" : "#000000"};">
              ${isAnswerKey ? "( — )" : "( &nbsp;&nbsp;&nbsp; )"}
            </td>
            <td style="text-align: right; padding-right: 8px;">همزة متطرفة على الواو .</td>
          </tr>
          <tr>
            <td style="background: #f8fafc;"></td>
            <td style="background: #f8fafc;"></td>
            <td style="font-weight: bold; white-space: nowrap; color: ${isAnswerKey ? "#15803d" : "#000000"};">
              ${isAnswerKey ? "( ١ )" : "( &nbsp;&nbsp;&nbsp; )"}
            </td>
            <td style="text-align: right; padding-right: 8px;">همزة متطرفة على السطر</td>
          </tr>
        </table>
      </div>

      <!-- ب) اختر الإجابة الصحيحة فيما يلي (فقرتان) -->
      <div style="font-weight: bold; font-size: 12.5px; margin-top: 3px; margin-bottom: 2px;">
        ب- اختر الإجابة الصحيحة فيما يلي:
      </div>

      ${q3MCQs
        .map(
          (q) => `
        <div class="mcq-box">
          <div class="mcq-question-bar">${q.questionText}</div>
          <div class="mcq-options-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
            ${q.options
              .map((opt, idx) => {
                const isCorrect = opt === q.correctAnswer;
                const optHighlight = isAnswerKey && isCorrect;
                const letter = ["أ", "ب", "جـ"][idx];
                return `
                <div class="mcq-option" style="
                  border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                  background: ${optHighlight ? "#dcfce7" : "transparent"};
                  color: ${optHighlight ? "#15803d" : "#000000"};
                  font-weight: ${optHighlight ? "bold" : "normal"};
                ">
                  <span class="mcq-badge" style="
                    border: ${optHighlight ? "1.5px solid #16a34a" : "1.5px solid #000000"};
                    background: ${optHighlight ? "#16a34a" : "#ffffff"};
                    color: ${optHighlight ? "#ffffff" : "#000000"};
                  ">${letter}</span>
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

      <!-- جـ) صوّب الخطأ الإملائي -->
      <div class="prompt-box" style="margin-top: 3px;">
        <div style="font-weight: bold;">
          جـ - <u>إلـاهُ</u> الكون يرعانا. { صوّب الخطأ فيما تحته خط }
        </div>
        <div style="margin-top: 2px;">
          الصواب:
          ${
            isAnswerKey
              ? `<span style="font-weight: bold; color: #15803d; text-decoration: underline;"> إلهُ (تحذف الألف بعد اللام رسماً) </span>`
              : `<span style="border-bottom: 1px dotted #000; display: inline-block; width: 200px;"></span>`
          }
        </div>
      </div>

      <!-- د) ميّز التاء المربوطة من الهاء -->
      <div class="prompt-box">
        <div style="font-weight: bold;">
          د- زرْتُ جامع <u>المدينه</u> ، وأعجبتُ <u>بمئذنته</u> { ميّز التاء المربوطة من الهاء بوضع نقطتين على التاء المربوطة ودائرة حول الهاء فيما تحته خط }:
        </div>
        <div style="margin-top: 2px; font-size: 13px;">
          ${
            isAnswerKey
              ? `<span style="font-weight: bold; color: #15803d;"> المدينةِ (وضع نقطتين فوق التاء) &nbsp;&nbsp;|&nbsp;&nbsp; بمئذنتهِ (وضع دائرة حول الهاء دون نقط) </span>`
              : `جامع ....................................... ، وأعجبتُ .......................................`
          }
        </div>
      </div>

      <!-- =================================================================
          السؤال الرابع : الوظيفة النحوية (٥ درجات)
          ================================================================= -->
      <div class="section-header" style="margin-top: 6px;">
        <h3 class="section-title">السؤال الرابع : الوظيفة النحوية :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٥</span>
        </div>
      </div>

      <div style="font-weight: bold; font-size: 12.5px; margin-bottom: 2px;">
        أ- اختر الإجابة الصحيحة فيما يلى:
      </div>

      <!-- 3 MCQs for Grammar -->
      ${q4MCQs
        .map(
          (q) => `
        <div class="mcq-box">
          <div class="mcq-question-bar">${q.questionText}</div>
          <div class="mcq-options-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
            ${q.options
              .map((opt, idx) => {
                const isCorrect = opt === q.correctAnswer;
                const optHighlight = isAnswerKey && isCorrect;
                const letter = ["أ", "ب", "جـ"][idx];
                return `
                <div class="mcq-option" style="
                  border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                  background: ${optHighlight ? "#dcfce7" : "transparent"};
                  color: ${optHighlight ? "#15803d" : "#000000"};
                  font-weight: ${optHighlight ? "bold" : "normal"};
                ">
                  <span class="mcq-badge" style="
                    border: ${optHighlight ? "1.5px solid #16a34a" : "1.5px solid #000000"};
                    background: ${optHighlight ? "#16a34a" : "#ffffff"};
                    color: ${optHighlight ? "#ffffff" : "#000000"};
                  ">${letter}</span>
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

      <!-- ب) عبر عن معنى الجملة بفعل أمر -->
      <div class="prompt-box" style="margin-top: 3px;">
        <div style="font-weight: bold;">
          ب- السلام على الصغير والكبير . ( عبّر عن معنى الجملة باستخدام فعل الأمر ):
        </div>
        <div style="margin-top: 2px;">
          الإجابة:
          ${
            isAnswerKey
              ? `<span style="font-weight: bold; color: #15803d; text-decoration: underline;"> سَلِّمْ عَلَى الصَّغِيرِ وَالْكَبِيرِ. </span>`
              : `<span style="border-bottom: 1px dotted #000; display: inline-block; width: 240px;"></span>`
          }
        </div>
      </div>

      <!-- جـ) شارك في الإعراب -->
      <div class="prompt-box">
        <div style="font-weight: bold; margin-bottom: 2px;">
          جـ- شارك في إعراب ما تحته خط: &nbsp;&nbsp; <u>تتنفسُ</u> المخلوقات الهواء النقي
        </div>
        <table class="custom-table" style="margin: 2px 0;">
          <tr>
            <th style="width: 25%;">الكلمة</th>
            <th style="width: 75%;">الإعراب</th>
          </tr>
          <tr>
            <td style="font-weight: bold;">تتنفسُ :</td>
            <td style="text-align: right; padding: 4px 8px;">
              فعل
              ${
                isAnswerKey
                  ? `<span style="font-weight: bold; color: #15803d; text-decoration: underline;"> مُضَارِعٌ مَرْفُوعٌ </span>`
                  : `<span style="border-bottom: 1px dotted #000; display: inline-block; width: 110px;"></span>`
              }
              وعلامة رفعه
              ${
                isAnswerKey
                  ? `<span style="font-weight: bold; color: #15803d; text-decoration: underline;"> الضَّمَّةُ </span>`
                  : `<span style="border-bottom: 1px dotted #000; display: inline-block; width: 80px;"></span>`
              }
              الظاهرة على آخره.
            </td>
          </tr>
        </table>
      </div>

      <!-- =================================================================
          السؤال الخامس : الرسم الكتابي (٣ درجات)
          ================================================================= -->
      <div class="section-header" style="margin-top: 6px;">
        <h3 class="section-title">السؤال الخامس : الرسم الكتابي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      <div class="prompt-box" style="text-align: center; padding: 6px 12px;">
        <div style="font-weight: bold; font-size: 12.5px; margin-bottom: 4px; text-align: right;">
          اكتب ما يلي بخط جميل (خط النسخ):
        </div>
        <div style="
          font-size: 15px;
          font-weight: bold;
          color: #dc2626;
          font-family: 'Amiri', 'Traditional Arabic', Calibri, serif;
          margin: 3px 0;
        ">
          التصحر مشكلة عالمية تعرض كوكب الأرض لتدهور نظامه البيئي.
        </div>
        <div style="border-bottom: 1.5px dotted #94a3b8; height: 16px;"></div>
        <div style="border-bottom: 1.5px dotted #94a3b8; height: 16px;"></div>
      </div>

    </div>

    <!-- Page 2 Footer -->
    <div class="footer-bar">
      <span>${isAnswerKey ? "تم بحمد الله • نموذج الإجابة" : "انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح"}</span>
      <span>الصفحة ( ٢ ) من ( ٢ )</span>
    </div>
  </div>

</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}

/* =========================================
   3. MAIN REACT COMPONENT
   ========================================= */

function LoghatiG4M1Page() {
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [revealedItems, setRevealedItems] = useState<Record<string, boolean>>({});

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
        padding: "32px 16px",
        fontFamily: "'Calibri', 'Segoe UI', Tahoma, sans-serif",
        fontSize: "15.5px",
        lineHeight: 1.6,
        color: "#000000",
      }}
    >
      {/* =================================================================
          UNIFIED FLOATING ACTION BUTTONS STACK
          ================================================================= */}
      {/* 1. Green button: Download Answer Key PDF (bottom: 288px) */}
      <button
        onClick={() => generateLoghatiG4M1PDF(true)}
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
        onClick={() => generateLoghatiG4M1PDF(false)}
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

      {/* Main Container */}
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
        {/* Header Component */}
        <ExamHeader
          title="اختبار مادة لغتي الجميلة - الصف الرابع الابتدائي"
          subtitle="الفترة الأولى - الفصل الدراسي الأول للعام الدراسي ١٤٤٨ هـ"
          grade="الدرجة الكلية: ( ٢٠ ) درجة"
        />

        {/* Separator Line */}
        <div style={{ borderBottom: "2px solid #000000", margin: "20px 0" }} />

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

          {/* Reading Box */}
          <div
            style={{
              backgroundColor: "#f8fafc",
              border: "1.5px solid #94a3b8",
              borderRadius: "6px",
              padding: "16px 20px",
              fontSize: "15px",
              lineHeight: "1.8",
              textAlign: "justify",
              marginBottom: "16px",
            }}
          >
            {readingPassage}
          </div>

          <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
            أ- اختر الإجابة الصحيحة:
          </div>

          {/* 5 MCQs */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {q1MCQs.map((q) => {
              const isRevealed = showAllAnswers || revealedItems[`q1_${q.id}`];
              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`q1_${q.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "6px",
                    overflow: "hidden",
                    cursor: "pointer",
                    transition: "border-color 0.15s ease",
                  }}
                >
                  <div
                    style={{
                      background: "#f1f5f9",
                      padding: "8px 14px",
                      fontWeight: "bold",
                      fontSize: "15.5px",
                      borderBottom: "1px solid #cbd5e1",
                    }}
                  >
                    {q.questionText}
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
                            {["أ", "ب", "جـ"][optIdx]}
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
            السؤال الثاني : الأسلوب اللغوي (درجتان)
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
              السؤال الثاني : الأسلوب اللغوي :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٢</div>
            </div>
          </div>

          <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
            أ) اختر الإجابة الصحيحة:
          </div>

          {/* 2 MCQs for Style */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "16px" }}>
            {q2MCQs.map((q) => {
              const isRevealed = showAllAnswers || revealedItems[`q2_${q.id}`];
              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`q2_${q.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "6px",
                    overflow: "hidden",
                    cursor: "pointer",
                    transition: "border-color 0.15s ease",
                  }}
                >
                  <div
                    style={{
                      background: "#f1f5f9",
                      padding: "8px 14px",
                      fontWeight: "bold",
                      fontSize: "15.5px",
                      borderBottom: "1px solid #cbd5e1",
                    }}
                  >
                    {q.questionText}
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
                            {["أ", "ب", "جـ"][optIdx]}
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

          {/* ب) جدول التمييز */}
          <div
            onClick={() => toggleItem("q2_table")}
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "12px 16px",
              marginBottom: "14px",
              cursor: "pointer",
              background: "#ffffff",
            }}
          >
            <div style={{ fontWeight: "bold", marginBottom: "8px" }}>
              ب) ميّز نوع الجملة بحسب المطلوب في الجدول:
              <span style={{ fontWeight: "normal", marginRight: "8px" }}>( - ما أورقت الأشجار في الربيع. &nbsp;&nbsp;&nbsp; - المتنزه جميل )</span>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "center" }}>
              <thead>
                <tr style={{ background: "#f1f5f9" }}>
                  <th style={{ border: "1px solid #000", padding: "6px" }}>جملة مثبتة</th>
                  <th style={{ border: "1px solid #000", padding: "6px" }}>جملة منفية</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ border: "1px solid #000", padding: "10px", fontWeight: (showAllAnswers || revealedItems["q2_table"]) ? "bold" : "normal", color: (showAllAnswers || revealedItems["q2_table"]) ? "#15803d" : "#000" }}>
                    {(showAllAnswers || revealedItems["q2_table"]) ? "المتنزه جميل" : "..................................."}
                  </td>
                  <td style={{ border: "1px solid #000", padding: "10px", fontWeight: (showAllAnswers || revealedItems["q2_table"]) ? "bold" : "normal", color: (showAllAnswers || revealedItems["q2_table"]) ? "#15803d" : "#000" }}>
                    {(showAllAnswers || revealedItems["q2_table"]) ? "ما أورقت الأشجار في الربيع" : "..................................."}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* جـ) إكمال العبارة بأسلوب دعاء */}
          <div
            onClick={() => toggleItem("q2_dua")}
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "12px 16px",
              cursor: "pointer",
              background: "#ffffff",
            }}
          >
            <div style={{ fontWeight: "bold", marginBottom: "4px" }}>
              جـ) أكمل العبارة بأسلوب دعاء:
            </div>
            <div style={{ fontSize: "16px" }}>
              لا تتأخر عليَّ يا أبي{" "}
              {(showAllAnswers || revealedItems["q2_dua"]) ? (
                <span style={{ fontWeight: "bold", color: "#15803d", textDecoration: "underline" }}>
                  حَفِظَكَ اللهُ ( أو: رَعَاكَ اللهُ )
                </span>
              ) : (
                <span style={{ color: "#94a3b8" }}>......................................................</span>
              )}
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثالث : الظاهرة الإملائية (٥ درجات)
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
              السؤال الثالث : الظاهرة الإملائية :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٥</div>
            </div>
          </div>

          {/* أ) صل العمودين */}
          <div
            onClick={() => toggleItem("q3_match")}
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "12px 16px",
              marginBottom: "16px",
              cursor: "pointer",
              background: "#ffffff",
            }}
          >
            <div style={{ fontWeight: "bold", marginBottom: "8px" }}>
              أ) صل العمود ( أ ) بما يناسبه من العمود ( ب ) بوضع الرقم المناسب أمام العمود ( ب ) لما تحته خط فيما يأتي:
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "center" }}>
              <thead>
                <tr style={{ background: "#f1f5f9" }}>
                  <th style={{ border: "1px solid #000", padding: "8px 6px", width: "7%" }}>م</th>
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "43%", textAlign: "right" }}>العمود الأول</th>
                  <th style={{ border: "1px solid #000", padding: "8px 6px", width: "10%", whiteSpace: "nowrap" }}>م</th>
                  <th style={{ border: "1px solid #000", padding: "8px 12px", width: "40%", textAlign: "right" }}>العمود الثاني</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ border: "1px solid #000", padding: "8px 6px" }}>١</td>
                  <td style={{ border: "1px solid #000", padding: "8px 12px", textAlign: "right" }}><u>ضوءُ</u> المصباح خافت</td>
                  <td style={{ border: "1px solid #000", padding: "8px 6px", fontWeight: "bold", whiteSpace: "nowrap", color: (showAllAnswers || revealedItems["q3_match"]) ? "#15803d" : "#64748b" }}>
                    {(showAllAnswers || revealedItems["q3_match"]) ? "( ٢ )" : "(     )"}
                  </td>
                  <td style={{ border: "1px solid #000", padding: "8px 12px", textAlign: "right" }}>همزة متطرفة على الألف .</td>
                </tr>
                <tr>
                  <td style={{ border: "1px solid #000", padding: "8px 6px" }}>٢</td>
                  <td style={{ border: "1px solid #000", padding: "8px 12px", textAlign: "right" }}>القرآن يزيل <u>صدأَ</u> القلوب</td>
                  <td style={{ border: "1px solid #000", padding: "8px 6px", fontWeight: "bold", whiteSpace: "nowrap", color: (showAllAnswers || revealedItems["q3_match"]) ? "#15803d" : "#64748b" }}>
                    {(showAllAnswers || revealedItems["q3_match"]) ? "( ٣ )" : "(     )"}
                  </td>
                  <td style={{ border: "1px solid #000", padding: "8px 12px", textAlign: "right" }}>همزة متطرفة على الياء.</td>
                </tr>
                <tr>
                  <td style={{ border: "1px solid #000", padding: "8px 6px" }}>٣</td>
                  <td style={{ border: "1px solid #000", padding: "8px 12px", textAlign: "right" }}>لا <u>يلتجئُ</u> العبد إلا لربه .</td>
                  <td style={{ border: "1px solid #000", padding: "8px 6px", fontWeight: "bold", whiteSpace: "nowrap", color: "#94a3b8" }}>
                    {(showAllAnswers || revealedItems["q3_match"]) ? "( — )" : "(     )"}
                  </td>
                  <td style={{ border: "1px solid #000", padding: "8px 12px", textAlign: "right" }}>همزة متطرفة على الواو .</td>
                </tr>
                <tr>
                  <td style={{ border: "1px solid #000", padding: "8px 6px", background: "#f8fafc" }}></td>
                  <td style={{ border: "1px solid #000", padding: "8px 12px", background: "#f8fafc" }}></td>
                  <td style={{ border: "1px solid #000", padding: "8px 6px", fontWeight: "bold", whiteSpace: "nowrap", color: (showAllAnswers || revealedItems["q3_match"]) ? "#15803d" : "#64748b" }}>
                    {(showAllAnswers || revealedItems["q3_match"]) ? "( ١ )" : "(     )"}
                  </td>
                  <td style={{ border: "1px solid #000", padding: "8px 12px", textAlign: "right" }}>همزة متطرفة على السطر</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
            ب- اختر الإجابة الصحيحة فيما يلي:
          </div>

          {/* 2 MCQs for Spelling */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "14px" }}>
            {q3MCQs.map((q) => {
              const isRevealed = showAllAnswers || revealedItems[`q3_${q.id}`];
              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`q3_${q.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "6px",
                    overflow: "hidden",
                    cursor: "pointer",
                    transition: "border-color 0.15s ease",
                  }}
                >
                  <div
                    style={{
                      background: "#f1f5f9",
                      padding: "8px 14px",
                      fontWeight: "bold",
                      fontSize: "15.5px",
                      borderBottom: "1px solid #cbd5e1",
                    }}
                  >
                    {q.questionText}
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
                            {["أ", "ب", "جـ"][optIdx]}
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

          {/* جـ) تصويب الخطأ الإملائي */}
          <div
            onClick={() => toggleItem("q3_error")}
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "12px 16px",
              marginBottom: "14px",
              cursor: "pointer",
              background: "#ffffff",
            }}
          >
            <div style={{ fontWeight: "bold" }}>
              جـ - <u>إلـاهُ</u> الكون يرعانا. {" { صوّب الخطأ فيما تحته خط } "}
            </div>
            <div style={{ marginTop: "4px" }}>
              الصواب:{" "}
              {(showAllAnswers || revealedItems["q3_error"]) ? (
                <span style={{ fontWeight: "bold", color: "#15803d", textDecoration: "underline" }}>
                  إلهُ (تحذف الألف بعد اللام رسماً)
                </span>
              ) : (
                <span style={{ color: "#94a3b8" }}>......................................................</span>
              )}
            </div>
          </div>

          {/* د) تمييز التاء المربوطة من الهاء */}
          <div
            onClick={() => toggleItem("q3_taa")}
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "12px 16px",
              cursor: "pointer",
              background: "#ffffff",
            }}
          >
            <div style={{ fontWeight: "bold" }}>
              د- زرْتُ جامع <u>المدينه</u> ، وأعجبتُ <u>بمئذنته</u> {" { ميّز التاء المربوطة من الهاء بوضع نقطتين على التاء المربوطة ودائرة حول الهاء فيما تحته خط } "}:
            </div>
            <div style={{ marginTop: "4px" }}>
              {(showAllAnswers || revealedItems["q3_taa"]) ? (
                <span style={{ fontWeight: "bold", color: "#15803d" }}>
                  المدينةِ (وضع نقطتين فوق التاء المربوطة) &nbsp;&nbsp;|&nbsp;&nbsp; بمئذنتهِ (وضع دائرة حول الهاء دون نقاط)
                </span>
              ) : (
                <span style={{ color: "#94a3b8" }}>جامع ....................................... ، وأعجبتُ .......................................</span>
              )}
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الرابع : الوظيفة النحوية (٥ درجات)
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
              السؤال الرابع : الوظيفة النحوية :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٥</div>
            </div>
          </div>

          <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
            أ- اختر الإجابة الصحيحة فيما يلى:
          </div>

          {/* 3 MCQs for Grammar */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "14px" }}>
            {q4MCQs.map((q) => {
              const isRevealed = showAllAnswers || revealedItems[`q4_${q.id}`];
              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`q4_${q.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "6px",
                    overflow: "hidden",
                    cursor: "pointer",
                    transition: "border-color 0.15s ease",
                  }}
                >
                  <div
                    style={{
                      background: "#f1f5f9",
                      padding: "8px 14px",
                      fontWeight: "bold",
                      fontSize: "15.5px",
                      borderBottom: "1px solid #cbd5e1",
                    }}
                  >
                    {q.questionText}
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
                            {["أ", "ب", "جـ"][optIdx]}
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

          {/* ب) عبر عن المعنى باستخدام فعل أمر */}
          <div
            onClick={() => toggleItem("q4_amr")}
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "12px 16px",
              marginBottom: "14px",
              cursor: "pointer",
              background: "#ffffff",
            }}
          >
            <div style={{ fontWeight: "bold" }}>
              ب- السلام على الصغير والكبير . ( عبّر عن معنى الجملة باستخدام فعل الأمر ):
            </div>
            <div style={{ marginTop: "4px" }}>
              الإجابة:{" "}
              {(showAllAnswers || revealedItems["q4_amr"]) ? (
                <span style={{ fontWeight: "bold", color: "#15803d", textDecoration: "underline" }}>
                  سَلِّمْ عَلَى الصَّغِيرِ وَالْكَبِيرِ.
                </span>
              ) : (
                <span style={{ color: "#94a3b8" }}>......................................................</span>
              )}
            </div>
          </div>

          {/* جـ) شارك في الإعراب */}
          <div
            onClick={() => toggleItem("q4_irab")}
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "12px 16px",
              cursor: "pointer",
              background: "#ffffff",
            }}
          >
            <div style={{ fontWeight: "bold", marginBottom: "8px" }}>
              جـ- شارك في إعراب ما تحته خط: &nbsp;&nbsp; <u>تتنفسُ</u> المخلوقات الهواء النقي
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td style={{ border: "1px solid #000", padding: "8px 12px", width: "20%", fontWeight: "bold", background: "#f1f5f9" }}>
                    تتنفسُ :
                  </td>
                  <td style={{ border: "1px solid #000", padding: "8px 12px" }}>
                    فعل{" "}
                    {(showAllAnswers || revealedItems["q4_irab"]) ? (
                      <span style={{ fontWeight: "bold", color: "#15803d", textDecoration: "underline" }}>
                        مُضَارِعٌ مَرْفُوعٌ
                      </span>
                    ) : (
                      <span style={{ color: "#94a3b8" }}>............</span>
                    )}{" "}
                    وعلامة رفعه{" "}
                    {(showAllAnswers || revealedItems["q4_irab"]) ? (
                      <span style={{ fontWeight: "bold", color: "#15803d", textDecoration: "underline" }}>
                        الضَّمَّةُ
                      </span>
                    ) : (
                      <span style={{ color: "#94a3b8" }}>............</span>
                    )}{" "}
                    الظاهرة على آخره.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الخامس : الرسم الكتابي (٣ درجات)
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
              السؤال الخامس : الرسم الكتابي :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٣</div>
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
            <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "#1e293b", marginBottom: "8px", textAlign: "right" }}>
              اكتب ما يلي بخط جميل (خط النسخ):
            </div>
            <div
              style={{
                fontSize: "23px",
                fontWeight: "bold",
                color: "#dc2626",
                fontFamily: "'Amiri', 'Traditional Arabic', Calibri, serif",
                margin: "12px 0",
              }}
            >
              التصحر مشكلة عالمية تعرض كوكب الأرض لتدهور نظامه البيئي.
            </div>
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
