import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/loghati-g9-m1")({
  head: () => ({
    meta: [
      { title: "اختبار لغتي الخالدة ثالث متوسط الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة لغتي الخالدة للصف الثالث المتوسط - الفترة الأولى - الوحدة الأولى (حقوق وواجبات) للعام الدراسي 1448 هـ" },
    ],
  }),
  component: LoghatiG9M1Page,
});

/* =========================================
   1. DATA & HELPERS
   ========================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// نص الفهم القرائي
const readingText = `«إِنَّ بِرَّ الوَالِدَيْنِ مِنْ أَعْظَمِ أَعْمَالِ الخَيْرِ، وَسَبَبٌ لِنَيْلِ الأَجْرِ وَالثَّوَابِ العَظِيمِ فِي الدُّنْيَا وَالآخِرَةِ. وَالمُسْلِمُ الصَّادِقُ يَحْرِصُ عَلَى بِرِّ وَالِدَيْهِ فِي حَيَاتِهِمَا وَبَعْدَ مَوْتِهِمَا.

فَمِنْ شَوَاهِدِ البِرِّ فِي حَيَاتِهِمَا: لِينُ الجَانِبِ، وَخَفْضُ جَنَاحِ الذُّلِّ رَحْمَةً وَاحْتِرَامًا، وَمُخَاطَبَتُهُمَا بِأَعْذَبِ القَوْلِ، وَالإِنْصَاتُ إِلَى حَدِيثِهِمَا بِقَلْبٍ خَاشِعٍ لا يَعْرِفُ الضَّجَرَ وَلا يَمَسُّهُ الضِّيقُ. أَمَّا بَعْدَ أَنْ يُوَارِيَهُمَا الثَّرَى، فَإِنَّ أَبْوَابَ البِرِّ لا تُغْلَقُ؛ بَلْ تَمْتَدُّ عَبْرَ الصَّدَقَاتِ الجَارِيَةِ، وَالدُّعَاءِ الصَّادِقِ بِالرَّحْمَةِ وَالمَغْفِرَةِ، وَوَفَاءِ عُهُودِهِمَا، وَإِكْرَامِ مَنْ كَانَا يُحِبَّانِ مِنَ الصَّحْبِ وَالأَصْدِقَاءِ؛ فَالْوَالِدَانِ هُمَا أَهْلُ الفَضْلِ وَأَوْلَى الخَلْقِ بِالإِحْسَانِ، وَمَا بَرَّهُمَا أَحَدٌ إِلَّا وَغَمَرَتْهُ السَّعَادَةُ.

وَفِي المُقَابِلِ، فَإِنَّ عُقُوقَ الوَالِدَيْنِ مِنْ أَعْظَمِ الذُّنُوبِ، وَعَاقِبَتُهُ خَطِيرَةٌ؛ فَقَدْ أَوْضَحَ النَّبِيُّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ أَنَّ اللهَ قَدْ يُؤَخِّرُ عِقَابَ الذُّنُوبِ إِلَى يَوْمِ القِيَامَةِ، إِلَّا عُقُوقَ الوَالِدَيْنِ، فَإِنَّهُ يُعَاقِبُ صَاحِبَهُ فِي الدُّنْيَا قَبْلَ الآخِرَةِ. فَعَنْهُ صلى الله عليه وسلم: «كُلُّ الذُّنُوبِ يُؤَخِّرُ اللهُ تَعَالَى مَا شَاءَ مِنْهَا إِلَى يَوْمِ القِيَامَةِ، إِلَّا عُقُوقَ الوَالِدَيْنِ، فَإِنَّ اللهَ يُعَجِّلُهُ لِصَاحِبِهِ فِي الحَيَاةِ قَبْلَ المَوْتِ».

وَمِنْ جَلِيلِ عِنَايَةِ الإِسْلَامِ بِهَذَا المَقَامِ، أَنَّ قَرَنَ اللهُ جَلَّ جَلَالُهُ الشُّكْرَ لَهُمَا بِتَوْحِيدِهِ العَظِيمِ، فَقَالَ سُبْحَانَهُ: ﴿وَقَضَى رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا﴾، لِيَكُونَ هَذَا الاقْتِرَانُ شَاهِدًا عَلَى عِظَمِ حَقِّهِمَا، وَتَأْكِيدًا عَلَى رِفْعَةِ مَكَانَتِهِمَا.»`;

// السؤال الأول: الفهم القرائي (٥ درجات)
const readingMCQQuestions = [
  {
    id: 1,
    questionText: "١- ضِدُّ كَلِمَةِ «عقوق» الوَارِدَةِ في النَّصِّ هُوَ:",
    options: [
      "الهجر",
      "العصيان",
      "البر",
      "القطيعة",
    ],
    correctAnswer: "البر",
  },
  {
    id: 2,
    questionText: "٢- اقترانُ عِبادَةِ اللهِ بالإِحْسَانِ إِلى الوَالِدَيْنِ في الآيَةِ الكَرِيمَةِ يَدُلُّ عَلَى:",
    options: [
      "صُعُوبَةِ بِرِّ الوَالِدَيْنِ",
      "عِظَمِ حَقِّهِمَا وَرِفْعَةِ مَكَانَتِهِمَا",
      "أَنَّ البرَّ أَهَمُّ مِنَ العِبادَةِ",
      "وُجُوبِ البِرِّ فِي الحَيَاةِ دُونَ المَمَاتِ",
    ],
    correctAnswer: "عِظَمِ حَقِّهِمَا وَرِفْعَةِ مَكَانَتِهِمَا",
  },
  {
    id: 3,
    questionText: '٣- الخَاصِيَّةُ الَّتِي يَنْفَرِدُ بِهَا ذَنْبُ "عُقُوقِ الوَالِدَيْنِ" عَنْ بَقِيَّةِ الذُّنُوبِ كَمَا وَرَدَ في الحَدِيثِ الشَّرِيفِ هِيَ:',
    options: [
      "أَنَّهُ لا يُغْفَرُ أَبَدًا",
      "أَنَّهُ لا يُكَفَّرُ إِلا بِالصَّدَقَةِ",
      "يُوجِبُ العُقُوبَةِ في الدُّنْيَا قَبْلَ الآخِرَةِ",
      "عُقُوبَتُهُ تُؤَخَّرُ إِلَى يَوْمِ القِيَامَةِ",
    ],
    correctAnswer: "يُوجِبُ العُقُوبَةِ في الدُّنْيَا قَبْلَ الآخِرَةِ",
  },
];

// السؤال الثاني: الصنف اللغوي (٣ درجات)
const nounMCQs = [
  {
    id: 1,
    questionText: "١. الجملة التي اشتملت على اسم فاعلٍ هي:",
    options: [
      "الفَتَى صَبُورٌ على التَّعَلُّم.",
      "العِلْمُ نافعٌ للإنسانِ.",
      "الدرس مكتوب بخط جميل",
      "الكتاب مقروء بعناية",
    ],
    correctAnswer: "العِلْمُ نافعٌ للإنسانِ.",
  },
  {
    id: 2,
    questionText: "٢ . اسْمُ الفَاعِلِ المُشْتَقُّ من الفِعْلِ (اسْتَمَعَ) هو:",
    options: [
      "مَسْمُوع",
      "اسْتِمَاع",
      "سميع",
      "مستمع.",
    ],
    correctAnswer: "مستمع.",
  },
];

// السؤال الثالث: الأسلوب اللغوي (٣ درجات)
const styleMCQs = [
  {
    id: 1,
    questionText: "١. الجملة التي جاء فيها أسلوبُ القَسَمِ بالفِعْلِ هي:",
    options: [
      "واللهِ إِنَّكَ لَصَادِقٌ",
      "يَمِينُ اللهِ ما قَصَّرْتُ",
      "أَحْلِفُ باللهِ أَنِّي حاضرٌ",
      "تَاللهِ إِنَّ الصِّدْقَ مَنْجاةٌ.",
    ],
    correctAnswer: "أَحْلِفُ باللهِ أَنِّي حاضرٌ",
  },
  {
    id: 2,
    questionText: "٢. والله لأدافعن عن وطني ما حييت ، أداة القسم هي",
    options: [
      "الواو",
      "الله",
      "اللام",
      "عن.",
    ],
    correctAnswer: "الواو",
  },
];

// السؤال الرابع: الوظيفة النحوية (٤ درجات)
const grammarMCQs = [
  {
    id: 1,
    questionText: "١. (عادَ المُبْتَعَثُ إِلى وَطَنِهِ يَفِيضُ قَلْبُهُ شَوْقًا وحُبًّا). نَوْعُ الحال في الجملةِ السَّابِقَةِ:",
    options: [
      "مفرد",
      "شبه جملة",
      "جملة فعلية",
      "جملة اسمية.",
    ],
    correctAnswer: "جملة فعلية",
  },
  {
    id: 2,
    questionText: "٢. (أنشد الشاعر قصيدته واقفًا على المسرح) إعراب ما تحته خط:",
    options: [
      "مفعول به",
      "حال",
      "خبر",
      "فاعل",
    ],
    correctAnswer: "حال",
  },
  {
    id: 3,
    questionText: "٣. (أقبلت الفتياتُ على العملِ نشيطاتٍ). الحالُ في الجملة السابقة:",
    options: [
      "أقبلت",
      "الفتياتُ",
      "العمل",
      "نشيطات",
    ],
    correctAnswer: "نشيطات",
  },
];

// السؤال الخامس: الرسم الإملائي (٣ درجات)
const spellingMCQs = [
  {
    id: 1,
    questionText: "١. أصل الألف اللينة في الفعل (سعى):",
    options: [
      "الألف",
      "الياء",
      "الواو",
      "الهمزة",
    ],
    correctAnswer: "الياء",
  },
  {
    id: 2,
    questionText: "٢ . سما المؤمن بخلقه. كتبت الألف في كلمة ( سما ) قائمة لأنها",
    options: [
      "ثالثة وأصلها واو",
      "ثالثة وأصلها ياء",
      "ثالثة وأصلها ألف",
      "غير ثالثة",
    ],
    correctAnswer: "ثالثة وأصلها واو",
  },
];

/* =========================================
   2. PDF GENERATION LOGIC
   ========================================= */

function generateLoghatiG9M1PDF(isAnswerKey: boolean) {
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
  <title>اختبار لغتي الخالدة ثالث متوسط - الفترة الأولى - ${titleSuffix}</title>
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
      font-size: 13.5px;
      line-height: 1.45;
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
      margin-bottom: 6px;
    }
    .exam-header-table td {
      vertical-align: middle;
      font-size: 13px;
    }

    .main-title-box {
      text-align: center;
      margin-bottom: 8px;
    }
    .main-title {
      font-size: 15.5px;
      font-weight: bold;
      color: #000000;
      margin: 0 0 2px 0;
    }
    .subtitle {
      font-size: 13px;
      color: #1e293b;
      margin: 0;
    }

    /* Section Headings */
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 6px;
      margin-bottom: 4px;
      padding-bottom: 2px;
      border-bottom: 1.5px solid #000000;
    }
    .section-title {
      font-size: 14.5px;
      font-weight: bold;
      color: #000000;
      margin: 0;
    }
    .grade-badge {
      display: inline-flex;
      border: 1.5px solid #000000;
      border-radius: 3px;
      overflow: hidden;
      font-size: 12px;
      font-weight: bold;
    }
    .grade-label {
      background: #f1f5f9;
      padding: 1px 8px;
      border-left: 1.5px solid #000000;
    }
    .grade-value {
      padding: 1px 10px;
    }

    /* Reading Passage */
    .reading-box {
      background: #f8fafc;
      border: 1px solid #94a3b8;
      border-radius: 4px;
      padding: 8px 12px;
      font-size: 12.5px;
      line-height: 1.5;
      text-align: justify;
      margin-bottom: 6px;
    }
    .reading-box p {
      margin: 0 0 4px 0;
    }
    .reading-box p:last-child {
      margin-bottom: 0;
    }

    /* MCQ Question Box */
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 3px;
      margin-bottom: 4px;
      page-break-inside: avoid;
      break-inside: avoid;
      overflow: hidden;
    }
    .mcq-question-bar {
      background: #f1f5f9;
      padding: 3px 10px;
      font-weight: bold;
      font-size: 13px;
      border-bottom: 1px solid #cbd5e1;
    }
    .mcq-options-grid {
      display: grid;
      width: 100%;
      background: #ffffff;
    }
    .mcq-option {
      padding: 3px 6px;
      font-size: 12.5px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      text-align: center;
    }
    .mcq-badge {
      width: 18px;
      height: 18px;
      min-width: 18px;
      min-height: 18px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: bold;
      border: 1px solid #000000;
    }
    .mcq-badge.highlighted {
      background: #16a34a;
      color: #ffffff;
      border-color: #16a34a;
    }
    .mcq-option.highlighted {
      background: #f0fdf4;
      font-weight: bold;
      color: #15803d;
    }

    /* Answer box */
    .ans-box {
      border: 1px solid #000000;
      border-radius: 3px;
      padding: 5px 10px;
      margin-bottom: 4px;
      page-break-inside: avoid;
      break-inside: avoid;
      background: #ffffff;
    }
    .ans-text-key {
      color: #15803d;
      font-weight: bold;
      background: #dcfce7;
      padding: 2px 8px;
      border-radius: 3px;
    }

    /* Calligraphy */
    .calligraphy-box {
      border: 1px solid #000000;
      border-radius: 4px;
      padding: 8px 12px;
      text-align: center;
      background: #ffffff;
      margin-top: 4px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .calligraphy-sample {
      font-size: 17px;
      font-weight: bold;
      color: #000000;
      font-family: 'Aref Ruqaa', 'Ruqaa', Calibri, cursive;
      margin: 4px 0 8px 0;
    }
    .dotted-line {
      border-bottom: 1px dotted #94a3b8;
      height: 18px;
    }

    /* Footer */
    .page-footer {
      text-align: center;
      font-size: 12px;
      font-weight: bold;
      color: #475569;
      border-top: 1px dashed #cbd5e1;
      padding-top: 4px;
      margin-top: 4px;
    }

    @media print {
      body {
        margin: 0;
        padding: 0;
      }
      .page-container {
        height: 297mm;
        page-break-after: always;
      }
    }
  </style>
</head>
<body>

  <!-- ==================== PAGE 1 ==================== -->
  <div class="page-container">
    <div class="page-content">
      <!-- Official Header -->
      <table class="exam-header-table">
        <tr>
          <td style="width: 32%; text-align: right; line-height: 1.5;">
            <div>المملكة العربية السعودية</div>
            <div>وزارة التعليم</div>
            <div>الإدارة العامة للتعليم</div>
            <div>مدرسة: ................................</div>
          </td>
          <td style="width: 36%; text-align: center;">
            <div style="font-weight: bold; font-size: 16px;">بسم الله الرحمن الرحيم</div>
            <div style="font-size: 13px; color: #475569; margin-top: 2px;">مادة لغتي الخالدة</div>
            <div style="font-weight: bold; font-size: 14px; color: ${isAnswerKey ? "#15803d" : "#0284c7"}; margin-top: 3px;">
              [ ${isAnswerKey ? "نموذج الإجابة" : "نموذج الأسئلة"} ]
            </div>
          </td>
          <td style="width: 32%; text-align: left; line-height: 1.5;">
            <div>الصف: الثالث المتوسط</div>
            <div>الفصل الدراسي الأول 1448 هـ</div>
            <div>الزمن: حصة دراسية واحدة</div>
            <div>الدرجة الكلية: ( ٢٠ ) درجة</div>
          </td>
        </tr>
      </table>

      <!-- Main Title -->
      <div class="main-title-box">
        <h1 class="main-title">اختبار مادة لغتي الخالدة - الفترة الأولى - العام الدراسي 1448 هـ</h1>
        <p class="subtitle">نستعن بالله ثم نبدأ بالإجابة عن الأسئلة الآتية</p>
      </div>

      <!-- السؤال الأول : الفهم القرائي (٥ درجات) -->
      <div class="section-header">
        <h2 class="section-title">السؤال الأول : الفهم القرائي :</h2>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٥</span>
        </div>
      </div>

      <!-- Reading Passage -->
      <div class="reading-box">
        ${readingText
          .split("\n\n")
          .map((p) => `<p>${p}</p>`)
          .join("")}
      </div>

      <!-- Reading Questions (3 MCQs) -->
      ${readingMCQQuestions
        .map((q) => {
          return `
          <div class="mcq-box">
            <div class="mcq-question-bar">${q.questionText}</div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
                .map((opt, optIdx) => {
                  const isCorrect = opt === q.correctAnswer;
                  const highlighted = isAnswerKey && isCorrect;
                  const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
                  return `
                  <div class="mcq-option ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                    <span class="mcq-badge ${highlighted ? "highlighted" : ""}">${["أ", "ب", "ج", "د"][optIdx]}</span>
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

      <!-- Reading Written Questions 4 and 5 -->
      <div class="ans-box">
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 2px;">
          ٤- اذكر اثنين من مظاهر البر بالوالدين في حياتهما؟
        </div>
        <div style="font-size: 13px; font-weight: bold;">
          ج/ ${
            isAnswerKey
              ? `<span class="ans-text-key">لين الجانب، ومخاطبتهما بأعذب القول، وخفض جناح الذل رحمة واحترامًا، والإنصات لحديثهما.</span>`
              : `<span>.......................................................................................................................</span>`
          }
        </div>
      </div>

      <div class="ans-box">
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 2px;">
          ٥- "أبواب البر لا تُغلق بموت الوالدين"؛ وضّح كيف يستمر أثر البر بعد الرحيل من خلال ما ورد في الفقرة الثانية:
        </div>
        <div style="font-size: 13px; font-weight: bold;">
          ج/ ${
            isAnswerKey
              ? `<span class="ans-text-key">عبر الصدقات الجارية، والدعاء الصادق بالرحمة والمغفرة، ووفاء عهودهما، وإكرام أصدقائهما.</span>`
              : `<span>.......................................................................................................................</span>`
          }
        </div>
      </div>

      <!-- السؤال الثاني : الصنف اللغوي (٣ درجات) -->
      <div class="section-header" style="margin-top: 6px;">
        <h2 class="section-title">السؤال الثاني : الصنف اللغوي :</h2>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      ${nounMCQs
        .map((q) => {
          return `
          <div class="mcq-box">
            <div class="mcq-question-bar">${q.questionText}</div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
                .map((opt, optIdx) => {
                  const isCorrect = opt === q.correctAnswer;
                  const highlighted = isAnswerKey && isCorrect;
                  const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
                  return `
                  <div class="mcq-option ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                    <span class="mcq-badge ${highlighted ? "highlighted" : ""}">${["أ", "ب", "ج", "د"][optIdx]}</span>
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
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 2px;">
          ٣. حول ما تحته خط في الجملة التالية إلى اسم فاعل: (الجار <u>يحسن</u> إلى جاره)
        </div>
        <div style="font-size: 13px; font-weight: bold;">
          ج/ ${
            isAnswerKey
              ? `<span class="ans-text-key">الجارُ مُحْسِنٌ إلى جارهِ.</span>`
              : `<span>.......................................................................................................................</span>`
          }
        </div>
      </div>
    </div>

    <!-- Page 1 Footer -->
    <div class="page-footer">
      الصفحة ( ١ ) • تابع الأسئلة في الصفحة التالية
    </div>
  </div>

  <!-- ==================== PAGE 2 ==================== -->
  <div class="page-container">
    <div class="page-content">
      <!-- السؤال الثالث : الأسلوب اللغوي (٣ درجات) -->
      <div class="section-header" style="margin-top: 0;">
        <h2 class="section-title">السؤال الثالث : الأسلوب اللغوي : اختر الإجابة الصحيحة :</h2>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      ${styleMCQs
        .map((q) => {
          return `
          <div class="mcq-box">
            <div class="mcq-question-bar">${q.questionText}</div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
                .map((opt, optIdx) => {
                  const isCorrect = opt === q.correctAnswer;
                  const highlighted = isAnswerKey && isCorrect;
                  const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
                  return `
                  <div class="mcq-option ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                    <span class="mcq-badge ${highlighted ? "highlighted" : ""}">${["أ", "ب", "ج", "د"][optIdx]}</span>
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
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 2px;">
          ٣- (المواطن المخلص يحمي وطنه) حوّل معنى الجملة السابقة إلى أسلوب قسم وغير ما يلزم:
        </div>
        <div style="font-size: 13px; font-weight: bold;">
          ج/ ${
            isAnswerKey
              ? `<span class="ans-text-key">واللهِ لَيَحْمِيَنَّ المواطنُ المخلصُ وطنه. (أو: واللهِ إنَّ المواطنَ المخلصَ ليحمي وطنه)</span>`
              : `<span>.......................................................................................................................</span>`
          }
        </div>
      </div>

      <!-- السؤال الرابع : الوظيفة النحوية (٤ درجات) -->
      <div class="section-header" style="margin-top: 6px;">
        <h2 class="section-title">السؤال الرابع : الوظيفة النحوية : اختر الإجابة الصحيحة :</h2>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      ${grammarMCQs
        .map((q) => {
          return `
          <div class="mcq-box">
            <div class="mcq-question-bar">${q.questionText}</div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
                .map((opt, optIdx) => {
                  const isCorrect = opt === q.correctAnswer;
                  const highlighted = isAnswerKey && isCorrect;
                  const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
                  return `
                  <div class="mcq-option ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                    <span class="mcq-badge ${highlighted ? "highlighted" : ""}">${["أ", "ب", "ج", "د"][optIdx]}</span>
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
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 2px;">
          ٤- (وهو مطمئن) ضع العبارة السابقة في جملة مفيدة بحيث تكون حالًا:
        </div>
        <div style="font-size: 13px; font-weight: bold;">
          ج/ ${
            isAnswerKey
              ? `<span class="ans-text-key">أَدَّى المؤمنُ صلاتَهُ وهو مطمئنٌ. (أو: عَادَ المسافرُ إلى بلاده وهو مطمئنٌ)</span>`
              : `<span>.......................................................................................................................</span>`
          }
        </div>
      </div>

      <!-- السؤال الخامس : الرسم الإملائي (٣ درجات) -->
      <div class="section-header" style="margin-top: 6px;">
        <h2 class="section-title">السؤال الخامس : الرسم الإملائي : اختر الإجابة الصحيحة :</h2>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٣</span>
        </div>
      </div>

      ${spellingMCQs
        .map((q) => {
          return `
          <div class="mcq-box">
            <div class="mcq-question-bar">${q.questionText}</div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(${q.options.length}, 1fr);">
              ${q.options
                .map((opt, optIdx) => {
                  const isCorrect = opt === q.correctAnswer;
                  const highlighted = isAnswerKey && isCorrect;
                  const borderRight = optIdx !== 0 ? "border-right: 1px solid #cbd5e1;" : "";
                  return `
                  <div class="mcq-option ${highlighted ? "highlighted" : ""}" style="${borderRight}">
                    <span class="mcq-badge ${highlighted ? "highlighted" : ""}">${["أ", "ب", "ج", "د"][optIdx]}</span>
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
        <div style="font-weight: bold; font-size: 13px; margin-bottom: 2px;">
          ٣- صَوِّبِ الأَخْطَاءَ الإمْلائِيَّةَ في الكَلِمَاتِ الَّتِي بَيْنَ الأَقْوَاسِ: (نَمَى) النباتُ سريعًا بعد هطول المطر.
        </div>
        <div style="font-size: 13px; font-weight: bold;">
          التصويب : ${
            isAnswerKey
              ? `<span class="ans-text-key">نَمَا (لأن أصلها واو: ينمو نمواً)</span>`
              : `<span>.......................................................................................................................</span>`
          }
        </div>
      </div>

      <!-- السؤال السادس : الرسم الكتابي (درجتان) -->
      <div class="section-header" style="margin-top: 6px;">
        <h2 class="section-title">السؤال السادس : الرسم الكتابي :</h2>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٢</span>
        </div>
      </div>

      <div class="calligraphy-box">
        <div style="font-size: 13px; font-weight: bold; color: #1e293b; margin-bottom: 2px;">
          أكْتُب الجملة الآتية بخطّ الرقعةِ وفقَ القواعدِ الصحيحةِ:
        </div>
        <div class="calligraphy-sample">
          قُمْ لِلْمُعَلِّمِ وَفِّهِ التَّبْجِيلا ... كَادَ الْمُعَلِّمُ أَنْ يَكُونَ رَسُولَا
        </div>
        <div class="dotted-line"></div>
        <div class="dotted-line"></div>
        <div class="dotted-line"></div>
      </div>
    </div>

    <!-- Page 2 Footer -->
    <div class="page-footer">
      ${isAnswerKey ? "تم بحمد الله • نموذج الإجابة" : "انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح"}
    </div>
  </div>

  <script>
    window.onload = function() {
      window.print();
    };
  </script>
</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}

/* =========================================
   3. MAIN REACT COMPONENT
   ========================================= */

function LoghatiG9M1Page() {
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
      {/* 1. Green button: Download Answer Key PDF */}
      <button
        onClick={() => generateLoghatiG9M1PDF(true)}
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

      {/* 2. Blue button: Download Blank Questions PDF */}
      <button
        onClick={() => generateLoghatiG9M1PDF(false)}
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

      {/* 3. Yellow bulb button: Toggle All Answers on Screen */}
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
          background: "#ffffff",
          padding: "32px 36px",
          border: "1px solid #e2e8f0",
          borderRadius: "8px",
          boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
        }}
      >
        {/* Exam Header */}
        <ExamHeader
          showAnswers={showAllAnswers}
          subject="لغتي الخالدة"
          grade="الثالث المتوسط"
          academicYear="1448 هـ"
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
            السؤال الأول : الفهم القرائي (٥ درجات)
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
              السؤال الأول : الفهم القرائي :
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
              fontSize: "15.5px",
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

          {/* Reading MCQs */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "16px" }}>
            {readingMCQQuestions.map((q) => {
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
                  {/* Clean Header: strictly question text only */}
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
                              lineHeight: 1,
                              flexShrink: 0,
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

          {/* Reading Written Questions 4 and 5 */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {(() => {
              const isRevealed = !!revealedItems["reading_4"] || showAllAnswers;
              return (
                <div
                  onClick={() => toggleItem("reading_4")}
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
                    ٤- اذكر اثنين من مظاهر البر بالوالدين في حياتهما؟
                  </div>
                  <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "#334155" }}>
                    ج/{" "}
                    {isRevealed ? (
                      <span style={{ color: "#15803d", background: "#dcfce7", padding: "2px 12px", borderRadius: "4px" }}>
                        لين الجانب، ومخاطبتهما بأعذب القول، وخفض جناح الذل رحمة واحترامًا، والإنصات لحديثهما.
                      </span>
                    ) : (
                      <span style={{ color: "#64748b" }}>....................................................................................................................</span>
                    )}
                  </div>
                </div>
              );
            })()}

            {(() => {
              const isRevealed = !!revealedItems["reading_5"] || showAllAnswers;
              return (
                <div
                  onClick={() => toggleItem("reading_5")}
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
                    ٥- "أبواب البر لا تُغلق بموت الوالدين"؛ وضّح كيف يستمر أثر البر بعد الرحيل من خلال ما ورد في الفقرة الثانية:
                  </div>
                  <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "#334155" }}>
                    ج/{" "}
                    {isRevealed ? (
                      <span style={{ color: "#15803d", background: "#dcfce7", padding: "2px 12px", borderRadius: "4px" }}>
                        عبر الصدقات الجارية، والدعاء الصادق بالرحمة والمغفرة، ووفاء عهودهما، وإكرام أصدقائهما.
                      </span>
                    ) : (
                      <span style={{ color: "#64748b" }}>....................................................................................................................</span>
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

          <div style={{ border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", marginBottom: "14px" }}>
            {nounMCQs.map((q, qIndex) => {
              const isRevealed = !!revealedItems[`noun_${q.id}`] || showAllAnswers;
              return (
                <div
                  key={q.id}
                  style={{
                    borderBottom: qIndex !== nounMCQs.length - 1 ? "1.5px solid #000000" : "none",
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
                </div>
              );
            })}
          </div>

          {/* Noun Written Question */}
          {(() => {
            const isRevealed = !!revealedItems["noun_written"] || showAllAnswers;
            return (
              <div
                onClick={() => toggleItem("noun_written")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "4px",
                  padding: "14px 18px",
                  background: isRevealed ? "#f0fdf4" : "#ffffff",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "8px" }}>
                  ٣. حول ما تحته خط في الجملة التالية إلى اسم فاعل: (الجار <u>يحسن</u> إلى جاره)
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "15.5px", fontWeight: "bold" }}>
                  <span>الإجابة : </span>
                  {isRevealed ? (
                    <span style={{ color: "#15803d", background: "#dcfce7", padding: "2px 12px", borderRadius: "4px" }}>
                      الجارُ مُحْسِنٌ إلى جارهِ.
                    </span>
                  ) : (
                    <span style={{ color: "#64748b" }}>.............................................................................................</span>
                  )}
                </div>
              </div>
            );
          })()}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثالث : الأسلوب اللغوي (٣ درجات)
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
              السؤال الثالث : الأسلوب اللغوي : اختر الإجابة الصحيحة :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٣</div>
            </div>
          </div>

          <div style={{ border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", marginBottom: "14px" }}>
            {styleMCQs.map((q, qIndex) => {
              const isRevealed = !!revealedItems[`style_${q.id}`] || showAllAnswers;
              return (
                <div
                  key={q.id}
                  style={{
                    borderBottom: qIndex !== styleMCQs.length - 1 ? "1.5px solid #000000" : "none",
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
                  ٣- (المواطن المخلص يحمي وطنه) حوّل معنى الجملة السابقة إلى أسلوب قسم وغير ما يلزم:
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "15.5px", fontWeight: "bold" }}>
                  <span>أسلوب القسم : </span>
                  {isRevealed ? (
                    <span style={{ color: "#15803d", background: "#dcfce7", padding: "2px 12px", borderRadius: "4px" }}>
                      واللهِ لَيَحْمِيَنَّ المواطنُ المخلصُ وطنه. (أو: واللهِ إنَّ المواطنَ المخلصَ ليحمي وطنه)
                    </span>
                  ) : (
                    <span style={{ color: "#64748b" }}>.............................................................................................</span>
                  )}
                </div>
              </div>
            );
          })()}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الرابع : الوظيفة النحوية (٤ درجات)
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
              السؤال الرابع : الوظيفة النحوية : اختر الإجابة الصحيحة :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٤</div>
            </div>
          </div>

          <div style={{ border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", marginBottom: "14px" }}>
            {grammarMCQs.map((q, qIndex) => {
              const isRevealed = !!revealedItems[`grammar_${q.id}`] || showAllAnswers;
              return (
                <div
                  key={q.id}
                  style={{
                    borderBottom: qIndex !== grammarMCQs.length - 1 ? "1.5px solid #000000" : "none",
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
                <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "8px" }}>
                  ٤- (وهو مطمئن) ضع العبارة السابقة في جملة مفيدة بحيث تكون حالًا:
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "15.5px", fontWeight: "bold" }}>
                  <span>الجملة : </span>
                  {isRevealed ? (
                    <span style={{ color: "#15803d", background: "#dcfce7", padding: "2px 12px", borderRadius: "4px" }}>
                      أَدَّى المؤمنُ صلاتَهُ وهو مطمئنٌ. (أو: عَادَ المسافرُ إلى بلاده وهو مطمئنٌ)
                    </span>
                  ) : (
                    <span style={{ color: "#64748b" }}>.............................................................................................</span>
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
              السؤال الخامس : الرسم الإملائي : اختر الإجابة الصحيحة :
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderLeft: "1.5px solid #000" }}>الدرجة</div>
              <div style={{ padding: "4px 16px" }}>٣</div>
            </div>
          </div>

          <div style={{ border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", marginBottom: "14px" }}>
            {spellingMCQs.map((q, qIndex) => {
              const isRevealed = !!revealedItems[`spelling_${q.id}`] || showAllAnswers;
              return (
                <div
                  key={q.id}
                  style={{
                    borderBottom: qIndex !== spellingMCQs.length - 1 ? "1.5px solid #000000" : "none",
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
                </div>
              );
            })}
          </div>

          {/* Spelling Written Question */}
          {(() => {
            const isRevealed = !!revealedItems["spelling_written"] || showAllAnswers;
            return (
              <div
                onClick={() => toggleItem("spelling_written")}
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
                  ٣- صَوِّبِ الأَخْطَاءَ الإمْلائِيَّةَ في الكَلِمَاتِ الَّتِي بَيْنَ الأَقْوَاسِ:
                </div>
                <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "10px", color: "#334155" }}>
                  - (نَمَى) النباتُ سريعًا بعد هطول المطر.
                </div>
                <div style={{ display: "flex", gap: "20px", fontSize: "15.5px", fontWeight: "bold" }}>
                  <span>التصويب : </span>
                  {isRevealed ? (
                    <span style={{ color: "#15803d", background: "#dcfce7", padding: "2px 14px", borderRadius: "4px" }}>
                      نَمَا (لأن أصلها واو: ينمو نمواً)
                    </span>
                  ) : (
                    <span style={{ color: "#64748b" }}>.............................................................................................</span>
                  )}
                </div>
              </div>
            );
          })()}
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
              السؤال السادس : الرسم الكتابي :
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
            <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "#1e293b", marginBottom: "8px" }}>
              أكْتُب الجملة الآتية بخطّ الرقعةِ وفقَ القواعدِ الصحيحةِ:
            </div>
            <div style={{ fontSize: "16px", fontWeight: "bold", color: "#334155", marginBottom: "8px" }}>
              (قُمْ لِلْمُعَلِّمِ وَفِّهِ التَّبْجِيلا ... كَادَ الْمُعَلِّمُ أَنْ يَكُونَ رَسُولَا)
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
              (قُمْ لِلْمُعَلِّمِ وَفِّهِ التَّبْجِيلا ... كَادَ الْمُعَلِّمُ أَنْ يَكُونَ رَسُولَا)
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
