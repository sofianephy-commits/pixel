import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/english-g7-m1")({
  head: () => ({
    meta: [
      { title: "اختبار إنجليزي أول متوسط الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة اللغة الإنجليزية للصف الأول المتوسط - الفترة الأولى - الفصل الدراسي الأول للعام الدراسي 1448 هـ" },
    ],
  }),
  component: EnglishG7M1Page,
});

/* =========================================================================
   1. HELPER COMPONENTS
   ========================================================================= */

// SVG MCQ Badge for English (a, b, c)
const EnglishBadgeSVG = ({ letter, isHighlighted = false, size = 20 }: { letter: string; isHighlighted?: boolean; size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0, marginRight: "5px" }}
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
      fontSize="12.5"
      fontWeight="bold"
      fontFamily="'Calibri', 'Segoe UI', Tahoma, sans-serif"
    >
      {letter}
    </text>
  </svg>
);

/* =========================================================================
   2. EXAM DATA (GRADE 7 ENGLISH - PERIOD 1)
   ========================================================================= */

// Question 1: Reading Comprehension (5 items - 5 marks)
const engG7Passage = `Ahmad and his friend Ali love spending time together. On Tuesday, they went to the zoo. On Thursday, they played football in the park. On Saturday, they visited the library and read stories. They had a lot of fun every day they were together.`;

const engG7Comprehension = [
  {
    id: 1,
    questionText: "1- Ahmad and Ali are ........",
    options: ["friends", "brothers", "cousins"],
    correctAnswer: "friends",
    correctIndex: 0, // a
  },
  {
    id: 2,
    questionText: "2- What day did Ahmad and Ali go to the zoo?",
    options: ["Tuesday", "Friday", "Wednesday"],
    correctAnswer: "Tuesday",
    correctIndex: 0, // a
  },
  {
    id: 3,
    questionText: "3- What did they do on Thursday?",
    options: ["studied", "played football", "went shopping"],
    correctAnswer: "played football",
    correctIndex: 1, // b
  },
  {
    id: 4,
    questionText: "4- Where did Ahmad and Ali go on Saturday?",
    options: ["restaurant", "gym", "library"],
    correctAnswer: "library",
    correctIndex: 2, // c
  },
  {
    id: 5,
    questionText: "5- Who did Ahmad spend time with?",
    options: ["Sami", "Ali", "Mohammad"],
    correctAnswer: "Ali",
    correctIndex: 1, // b
  },
];

// Question 2: Grammar MCQs (10 items - 5 marks, 0.5 each)
const engG7GrammarMCQs = [
  {
    id: 1,
    questionText: "1- Omar ………………a student.",
    options: ["is", "am", "are"],
    correctAnswer: "is",
    correctIndex: 0, // a
  },
  {
    id: 2,
    questionText: "2- ………day is today?",
    options: ["What", "Where", "Why"],
    correctAnswer: "What",
    correctIndex: 0, // a
  },
  {
    id: 3,
    questionText: "3- Please …………..your book.",
    options: ["open", "opens", "opening"],
    correctAnswer: "open",
    correctIndex: 0, // a
  },
  {
    id: 4,
    questionText: "4- You ………a doctor.",
    options: ["are", "is", "am"],
    correctAnswer: "are",
    correctIndex: 0, // a
  },
  {
    id: 5,
    questionText: "5- …………names are Yahya and Adel.",
    options: ["My", "Her", "Our"],
    correctAnswer: "Our",
    correctIndex: 2, // c
  },
  {
    id: 6,
    questionText: "6- ……………are you?",
    options: ["When", "What", "How"],
    correctAnswer: "How",
    correctIndex: 2, // c
  },
  {
    id: 7,
    questionText: "7- They are excited about ……graduation day.",
    options: ["she", "we", "their"],
    correctAnswer: "their",
    correctIndex: 2, // c
  },
  {
    id: 8,
    questionText: "8- The exam is ………..Monday.",
    options: ["in", "on", "at"],
    correctAnswer: "on",
    correctIndex: 1, // b
  },
  {
    id: 9,
    questionText: "9- I’m a student. …………..name is Alan.",
    options: ["Her", "My", "His"],
    correctAnswer: "My",
    correctIndex: 1, // b
  },
  {
    id: 10,
    questionText: "10- This is my friend .She ……. a teacher.",
    options: ["am", "are", "is"],
    correctAnswer: "is",
    correctIndex: 2, // c
  },
];

// Question 3: Grammar Brackets (2 items - 2 marks)
const engG7Brackets = [
  {
    id: 1,
    type: "( correct)",
    prompt: "1- This is the teacher. My name is Mr. Ahmed.",
    answer: "This is the teacher. His name is Mr. Ahmed.",
  },
  {
    id: 2,
    type: "(write the negative)",
    prompt: "2- close the door.",
    answer: "Don't close the door.",
  },
];

// Question 4: Vocabulary Picture Matching (4 items - 4 marks)
const engG7VocabPics = [
  {
    id: 1,
    imageSrc: "/english_g7/dolphin.png",
    alt: "dolphin",
    word: "dolphin",
  },
  {
    id: 2,
    imageSrc: "/english_g7/paints.png",
    alt: "paints",
    word: "paints",
  },
  {
    id: 3,
    imageSrc: "/english_g7/horse.png",
    alt: "horse",
    word: "horse",
  },
  {
    id: 4,
    imageSrc: "/english_g7/eraser.png",
    alt: "eraser",
    word: "eraser",
  },
];

// Question 5: Vocabulary MCQs (2 items - 2 marks)
const engG7VocabMCQs = [
  {
    id: 1,
    questionText: "1- We ( cut – color – read ) with scissors.",
    options: ["cut", "color", "read"],
    correctAnswer: "cut",
    correctIndex: 0,
  },
  {
    id: 2,
    questionText: "2- ( Life span - Turtle – Baby ) is the number of years an animal can live.",
    options: ["Life span", "Turtle", "Baby"],
    correctAnswer: "Life span",
    correctIndex: 0,
  },
];

// Question 6: Spelling MCQs (2 items - 2 marks)
const engG7SpellingMCQs = [
  {
    id: 1,
    num: "1-",
    beforeText: "I'm ",
    prefix: "star",
    suffix: "ing .",
    missingLetter: "v",
    afterText: " I haven't eaten anything all day .",
    options: ["v", "d", "w"],
    correctIndex: 0, // v (starving)
  },
  {
    id: 2,
    num: "2-",
    beforeText: "My dad has a ",
    prefix: "",
    suffix: "eeting",
    missingLetter: "m",
    afterText: " today.",
    options: ["c", "m", "g"],
    correctIndex: 1, // m (meeting)
  },
];

// Question 7: Spelling with pictures (2 items - 2 marks)
const engG7SpellingPics = [
  {
    id: 1,
    imageSrc: "/english_g7/book.png",
    alt: "book",
    prefix: "Boo",
    suffix: "",
    missingLetter: "k",
  },
  {
    id: 2,
    imageSrc: "/english_g7/mouse.png",
    alt: "mouse",
    prefix: "",
    suffix: "ouse",
    missingLetter: "m",
  },
];

/* =========================================================================
   3. PDF GENERATION LOGIC (EXACT 2 BALANCED PAGES)
   ========================================================================= */

function generateEnglishG7M1PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار.");
    return;
  }

  const titleSuffix = isAnswerKey ? "نموذج الإجابة" : "الأسئلة";

  const renderBadgeSVGHTML = (letter: string, highlight: boolean, size = 14) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" style="display: inline-block; vertical-align: middle; flex-shrink: 0; margin-right: 4px;">
      <circle cx="12" cy="12" r="10.5" fill="${highlight ? '#16a34a' : '#ffffff'}" stroke="${highlight ? '#16a34a' : '#000000'}" stroke-width="1.5" />
      <text x="12" y="12.8" text-anchor="middle" dominant-baseline="central" fill="${highlight ? '#ffffff' : '#000000'}" font-size="12.5" font-weight="bold" font-family="'Calibri', sans-serif">${letter}</text>
    </svg>
  `;

  const letterCodes = ["a", "b", "c", "d"];

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>English Exam - Grade 7 - Period 1 - ${titleSuffix}</title>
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

    /* Section Titles */
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 4px;
      margin-bottom: 3px;
    }
    .section-title {
      font-size: 13.5px;
      font-weight: bold;
      color: #000000;
      margin: 0;
      text-decoration: underline;
    }
    .grade-badge {
      display: inline-flex;
      border: 1.5px solid #000000;
      border-radius: 3px;
      overflow: hidden;
      font-size: 11px;
      font-weight: bold;
      flex-shrink: 0;
    }
    .grade-label {
      background: #f1f5f9;
      padding: 1px 8px;
      border-right: 1.5px solid #000000;
    }
    .grade-value {
      padding: 1px 8px;
      background: #ffffff;
    }

    /* Passages & Boxes */
    .passage-box {
      border: 1.5px solid #000000;
      border-radius: 4px;
      padding: 6px 10px;
      background-color: #f8fafc;
      font-size: 12.5px;
      line-height: 1.45;
      text-align: justify;
      margin-bottom: 5px;
    }

    /* MCQ Box */
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 3px;
      margin-bottom: 3px;
      break-inside: avoid !important;
      page-break-inside: avoid !important;
      background: #ffffff;
    }
    .mcq-question-bar {
      padding: 2.5px 8px;
      background-color: #f8fafc;
      font-weight: bold;
      font-size: 12px;
      border-bottom: 1px solid #cbd5e1;
    }
    .mcq-options-grid {
      display: grid;
      background: #ffffff;
    }
    .mcq-option {
      padding: 2.5px 6px;
      display: flex;
      align-items: center;
      font-size: 11.5px;
    }

    /* Picture Cards */
    .pic-card {
      border: 1.5px solid #000000;
      border-radius: 4px;
      padding: 4px 6px;
      text-align: center;
      background: #ffffff;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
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
      direction: rtl;
    }
  </style>
</head>
<body>

  <!-- ========================================================================= -->
  <!-- PAGE 1: EXAM HEADER + Q1 (COMPREHENSION) + Q2 (GRAMMAR MCQS)              -->
  <!-- ========================================================================= -->
  <div class="page-container">
    <div class="page-content">

      <!-- Official Exam Header Table (Matching AGENTS.md Rule 9) -->
      <table style="width: 100%; border-collapse: collapse; border: 1.5px solid #000000; font-family: 'Calibri', sans-serif; text-align: center; margin-bottom: 5px;" dir="rtl">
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
                اختبار مادة اللغة الإنجليزية: <span style="color: red;">الفترة الأولى</span> العام الدراسي 1448 هـ
              </div>
              ${isAnswerKey ? `
                <div style="display: inline-block; margin-top: 2px; padding: 1px 12px; border: 1px solid #16a34a; font-weight: bold; border-radius: 3px; background: #dcfce7; color: #15803d; font-size: 10.5px;">
                  [ نموذج الإجابة ]
                </div>
              ` : ""}
            </td>
            <td style="width: 25%; border: 1.5px solid #000000; padding: 2px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 11.5px;">
              المادة: اللغة الإنجليزية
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

      <!-- QUESTION 1: READING COMPREHENSION (5 MARKS) -->
      <div class="section-header">
        <h3 class="section-title">1- Read the following passage and answer the questions below:</h3>
        <div class="grade-badge">
          <span class="grade-label">Mark</span>
          <span class="grade-value">5</span>
        </div>
      </div>

      <div class="passage-box">
        ${engG7Passage}
      </div>

      <div style="font-weight: bold; font-size: 12px; margin-bottom: 3px; color: #b91c1c; text-decoration: underline;">
        A. Choose the correct answer:
      </div>

      <div style="display: flex; flex-direction: column; gap: 2.5px; margin-bottom: 4px;">
        ${engG7Comprehension.map((q) => `
          <div class="mcq-box">
            <div class="mcq-question-bar">
              <span>${q.questionText}</span>
            </div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(3, 1fr);">
              ${q.options.map((opt, oIdx) => {
                const isCorrect = isAnswerKey && oIdx === q.correctIndex;
                const borderLeft = oIdx !== 0 ? "border-left: 1px solid #cbd5e1;" : "";
                const bg = isCorrect ? "background-color: #dcfce7; font-weight: bold; color: #15803d;" : "";
                return `
                  <div class="mcq-option" style="${borderLeft} ${bg}">
                    ${renderBadgeSVGHTML(letterCodes[oIdx], isCorrect, 12.5)}
                    <span>${opt}</span>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `).join("")}
      </div>

      <!-- QUESTION 2: GRAMMAR MCQS (10 ITEMS - 5 MARKS) -->
      <div class="section-header" style="margin-top: 2px;">
        <h3 class="section-title">2- Choose the correct answer:</h3>
        <div class="grade-badge">
          <span class="grade-label">Mark</span>
          <span class="grade-value">5</span>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 2.5px;">
        ${engG7GrammarMCQs.map((q) => `
          <div class="mcq-box">
            <div class="mcq-question-bar">
              <span>${q.questionText}</span>
            </div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(3, 1fr);">
              ${q.options.map((opt, oIdx) => {
                const isCorrect = isAnswerKey && oIdx === q.correctIndex;
                const borderLeft = oIdx !== 0 ? "border-left: 1px solid #cbd5e1;" : "";
                const bg = isCorrect ? "background-color: #dcfce7; font-weight: bold; color: #15803d;" : "";
                return `
                  <div class="mcq-option" style="${borderLeft} ${bg}">
                    ${renderBadgeSVGHTML(letterCodes[oIdx], isCorrect, 12)}
                    <span>${opt}</span>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `).join("")}
      </div>

    </div>

    <!-- Page 1 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة اللغة الإنجليزية - الصف الأول المتوسط</span>
      <span>${isAnswerKey ? "نموذج الإجابة" : "الصفحة (١) من (٢)"}</span>
      <span>الفصل الدراسي الأول - الفترة الأولى ١٤٤٨ هـ</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: Q3 (BRACKETS) + Q4 (VOCAB PICS) + Q5 (VOCAB) + Q6 + Q7 (SPELLING)   -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- QUESTION 3: DO AS SHOWN BETWEEN BRACKETS (2 MARKS) -->
      <div class="section-header" style="margin-top: 0;">
        <h3 class="section-title">3- Do as shown between brackets:</h3>
        <div class="grade-badge">
          <span class="grade-label">Mark</span>
          <span class="grade-value">2</span>
        </div>
      </div>

      <div style="border: 1.5px solid #000000; border-radius: 4px; padding: 5px 10px; margin-bottom: 5px; background: #ffffff;">
        <div style="margin-bottom: 4px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div style="font-size: 12px; font-weight: bold;">
              1- This is the teacher. <span style="text-decoration: underline;">My</span> name is Mr. Ahmed.
            </div>
            <div style="color: #16a34a; font-weight: bold; font-size: 11.5px;">( correct)</div>
          </div>
          <div style="margin-top: 2px; font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; padding: 2px 6px; border-radius: 3px; border-bottom: 1px ${isAnswerKey ? "solid #16a34a" : "dotted #000000"};">
            ${isAnswerKey ? "This is the teacher. His name is Mr. Ahmed." : "..........................................................................................................................."}
          </div>
        </div>

        <div>
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div style="font-size: 12px; font-weight: bold;">
              2- close the door.
            </div>
            <div style="color: #16a34a; font-weight: bold; font-size: 11.5px;">(write the negative)</div>
          </div>
          <div style="margin-top: 2px; font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; padding: 2px 6px; border-radius: 3px; border-bottom: 1px ${isAnswerKey ? "solid #16a34a" : "dotted #000000"};">
            ${isAnswerKey ? "Don't close the door." : "..........................................................................................................................."}
          </div>
        </div>
      </div>

      <!-- QUESTION 4: WRITE THE CORRECT WORD UNDER EACH PICTURE (4 MARKS) -->
      <div class="section-header" style="margin-top: 2px;">
        <h3 class="section-title">4- Write the correct word under each picture :</h3>
        <div class="grade-badge">
          <span class="grade-label">Mark</span>
          <span class="grade-value">4</span>
        </div>
      </div>

      <div style="text-align: center; font-weight: bold; font-size: 12px; color: #16a34a; margin-bottom: 4px; background: #f0fdf4; border: 1px dashed #16a34a; padding: 2px; border-radius: 3px;">
        ( eraser – horse – dolphin – paints )
      </div>

      <!-- 4 Compact Images Row -->
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 6px;">
        ${engG7VocabPics.map((item) => `
          <div class="pic-card">
            <div style="height: 68px; display: flex; align-items: center; justify-content: center;">
              <img src="${item.imageSrc}" alt="${item.alt}" style="max-height: 64px; max-width: 90px; object-fit: contain; display: block; margin: 0 auto;" />
            </div>
            <div style="width: 100%; border-top: 1px dashed #cbd5e1; padding-top: 3px; margin-top: 3px;">
              <div style="font-weight: bold; font-size: 12px; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; padding: 1px 4px; border-radius: 3px; border-bottom: 1px ${isAnswerKey ? "solid #16a34a" : "dotted #000000"};">
                ${isAnswerKey ? item.word : "........................"}
              </div>
            </div>
          </div>
        `).join("")}
      </div>

      <!-- QUESTION 5: VOCABULARY MCQS (2 MARKS) -->
      <div class="section-header" style="margin-top: 2px;">
        <h3 class="section-title">5- Choose the correct answer:</h3>
        <div class="grade-badge">
          <span class="grade-label">Mark</span>
          <span class="grade-value">2</span>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 2.5px; margin-bottom: 5px;">
        ${engG7VocabMCQs.map((q) => `
          <div class="mcq-box">
            <div class="mcq-question-bar">
              <span>${q.questionText}</span>
            </div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(3, 1fr);">
              ${q.options.map((opt, oIdx) => {
                const isCorrect = isAnswerKey && oIdx === q.correctIndex;
                const borderLeft = oIdx !== 0 ? "border-left: 1px solid #cbd5e1;" : "";
                const bg = isCorrect ? "background-color: #dcfce7; font-weight: bold; color: #15803d;" : "";
                return `
                  <div class="mcq-option" style="${borderLeft} ${bg}">
                    ${renderBadgeSVGHTML(letterCodes[oIdx], isCorrect, 12)}
                    <span>${opt}</span>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `).join("")}
      </div>

      <!-- QUESTION 6: SPELLING MCQS (2 MARKS) -->
      <div class="section-header" style="margin-top: 2px;">
        <h3 class="section-title">6- Choose the missing letter:</h3>
        <div class="grade-badge">
          <span class="grade-label">Mark</span>
          <span class="grade-value">2</span>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 2.5px; margin-bottom: 5px;">
        ${engG7SpellingMCQs.map((q) => `
          <div class="mcq-box">
            <div class="mcq-question-bar">
              <span>${q.num} ${q.beforeText}</span>
              ${isAnswerKey ? `
                <span>${q.prefix}</span>
                <span style="color: #15803d; background: #dcfce7; padding: 0 4px; border-radius: 3px; border-bottom: 2px solid #16a34a; font-weight: bold; margin: 0 1px;">${q.missingLetter}</span>
                <span>${q.suffix}</span>
              ` : `
                <span>${q.prefix}</span>
                <span style="letter-spacing: 2px; border-bottom: 1.5px dotted #000000; padding: 0 6px; margin: 0 1px;">....</span>
                <span>${q.suffix}</span>
              `}
              <span>${q.afterText}</span>
            </div>
            <div class="mcq-options-grid" style="grid-template-columns: repeat(3, 1fr);">
              ${q.options.map((opt, oIdx) => {
                const isCorrect = isAnswerKey && oIdx === q.correctIndex;
                const borderLeft = oIdx !== 0 ? "border-left: 1px solid #cbd5e1;" : "";
                const bg = isCorrect ? "background-color: #dcfce7; font-weight: bold; color: #15803d;" : "";
                return `
                  <div class="mcq-option" style="${borderLeft} ${bg}">
                    ${renderBadgeSVGHTML(letterCodes[oIdx], isCorrect, 12)}
                    <span>${opt}</span>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `).join("")}
      </div>

      <!-- QUESTION 7: WRITE THE MISSING LETTER UNDER PICTURE (2 MARKS) -->
      <div class="section-header" style="margin-top: 2px;">
        <h3 class="section-title">7- Write the missing letter:</h3>
        <div class="grade-badge">
          <span class="grade-label">Mark</span>
          <span class="grade-value">2</span>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; margin-bottom: 4px;">
        ${engG7SpellingPics.map((item) => `
          <div class="pic-card" style="padding: 6px 12px;">
            <div style="height: 72px; display: flex; align-items: center; justify-content: center;">
              <img src="${item.imageSrc}" alt="${item.alt}" style="max-height: 68px; max-width: 100px; object-fit: contain; display: block; margin: 0 auto;" />
            </div>
            <div style="width: 100%; border-top: 1px dashed #cbd5e1; padding-top: 5px; margin-top: 4px; display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: bold;">
              ${isAnswerKey ? `
                <span>${item.prefix}</span>
                <span style="color: #15803d; background: #dcfce7; padding: 0 4px; border-radius: 3px; border-bottom: 2px solid #16a34a; margin: 0 1px;">${item.missingLetter}</span>
                <span>${item.suffix}</span>
              ` : `
                <span>${item.prefix}</span>
                <span style="letter-spacing: 2px; border-bottom: 1.5px dotted #000000; padding: 0 8px; margin: 0 2px;">.....</span>
                <span>${item.suffix}</span>
              `}
            </div>
          </div>
        `).join("")}
      </div>

    </div>

    <!-- Exam Ending Closing Phrase (AGENTS.md Rule 11) -->
    <div style="margin-top: 4px; padding-top: 4px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 12px; font-weight: bold; color: #475569;" dir="rtl">
      انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح
    </div>

    <!-- Page 2 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة اللغة الإنجليزية - الصف الأول المتوسط</span>
      <span>${isAnswerKey ? "تم بحمد الله • نموذج الإجابة" : "الصفحة (٢) من (٢)"}</span>
      <span>الفصل الدراسي الأول - الفترة الأولى ١٤٤٨ هـ</span>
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

function EnglishG7M1Page() {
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

  const letterBadges = ["a", "b", "c", "d"];

  return (
    <div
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
        onClick={() => generateEnglishG7M1PDF(true)}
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
        onClick={() => generateEnglishG7M1PDF(false)}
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

      {/* 4. Audio Player (bottom: 104px, right: 16px - minimized by default) */}
      <AudioPlayer />

      {/* Main Exam Container */}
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
        {/* Exam Official Header (Rule 9) */}
        <ExamHeader
          pageId="english-g7-m1"
          subject="اللغة الإنجليزية"
          grade="الأول المتوسط"
          time="......"
          defaultTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الأولى"
        />

        {/* Separator Line */}
        <div style={{ borderBottom: "2px solid #000000", margin: "20px 0" }} />

        {/* =================================================================
            1- READING COMPREHENSION (5 MARKS)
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
              1- Read the following passage and answer the questions below:
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderRight: "1.5px solid #000" }}>Mark</div>
              <div style={{ padding: "4px 16px" }}>5</div>
            </div>
          </div>

          {/* Passage Box */}
          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "16px 20px",
              backgroundColor: "#f8fafc",
              fontSize: "15.5px",
              lineHeight: "1.65",
              textAlign: "justify",
              marginBottom: "16px",
            }}
          >
            {engG7Passage}
          </div>

          <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "12px", color: "#b91c1c", textDecoration: "underline" }}>
            A. Choose the correct answer:
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {engG7Comprehension.map((q) => {
              const isRevealed = showAllAnswers || revealedItems[`comp_${q.id}`];

              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`comp_${q.id}`)}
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
                      fontSize: "15px",
                      borderBottom: "1px solid #cbd5e1",
                    }}
                  >
                    {q.questionText}
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      background: "#ffffff",
                    }}
                  >
                    {q.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === q.correctIndex;
                      const isHighlighted = isRevealed && isCorrect;
                      const borderLeft = oIdx !== 0 ? "1px solid #cbd5e1" : "none";

                      return (
                        <div
                          key={oIdx}
                          style={{
                            padding: "8px 12px",
                            borderLeft: borderLeft,
                            backgroundColor: isHighlighted ? "#dcfce7" : "transparent",
                            color: isHighlighted ? "#15803d" : "#000000",
                            fontWeight: isHighlighted ? "bold" : "normal",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            transition: "background-color 0.15s ease",
                          }}
                        >
                          <EnglishBadgeSVG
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
            2- GRAMMAR MCQS (5 MARKS)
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
              2- Choose the correct answer:
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderRight: "1.5px solid #000" }}>Mark</div>
              <div style={{ padding: "4px 16px" }}>5</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {engG7GrammarMCQs.map((q) => {
              const isRevealed = showAllAnswers || revealedItems[`gram_${q.id}`];

              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`gram_${q.id}`)}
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
                      fontSize: "15px",
                      borderBottom: "1px solid #cbd5e1",
                    }}
                  >
                    {q.questionText}
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      background: "#ffffff",
                    }}
                  >
                    {q.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === q.correctIndex;
                      const isHighlighted = isRevealed && isCorrect;
                      const borderLeft = oIdx !== 0 ? "1px solid #cbd5e1" : "none";

                      return (
                        <div
                          key={oIdx}
                          style={{
                            padding: "8px 12px",
                            borderLeft: borderLeft,
                            backgroundColor: isHighlighted ? "#dcfce7" : "transparent",
                            color: isHighlighted ? "#15803d" : "#000000",
                            fontWeight: isHighlighted ? "bold" : "normal",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            transition: "background-color 0.15s ease",
                          }}
                        >
                          <EnglishBadgeSVG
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
            3- DO AS SHOWN BETWEEN BRACKETS (2 MARKS)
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
              3- Do as shown between brackets:
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderRight: "1.5px solid #000" }}>Mark</div>
              <div style={{ padding: "4px 16px" }}>2</div>
            </div>
          </div>

          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "8px",
              padding: "16px 20px",
              background: "#ffffff",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {engG7Brackets.map((b) => {
              const isRevealed = showAllAnswers || revealedItems[`brack_${b.id}`];

              return (
                <div
                  key={b.id}
                  onClick={() => toggleItem(`brack_${b.id}`)}
                  style={{
                    cursor: "pointer",
                    padding: "10px 14px",
                    borderRadius: "6px",
                    background: isRevealed ? "#f0fdf4" : "#f8fafc",
                    border: isRevealed ? "1.5px solid #86efac" : "1px solid #e2e8f0",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontSize: "15.5px", fontWeight: "600" }}>{b.prompt}</div>
                    <div style={{ fontWeight: "bold", color: "#16a34a", fontSize: "14px" }}>{b.type}</div>
                  </div>
                  <div style={{ marginTop: "6px" }}>
                    {isRevealed ? (
                      <span
                        style={{
                          background: "#dcfce7",
                          color: "#15803d",
                          padding: "4px 14px",
                          borderRadius: "4px",
                          fontWeight: "bold",
                          border: "1.5px solid #16a34a",
                          display: "inline-block",
                        }}
                      >
                        {b.answer}
                      </span>
                    ) : (
                      <span style={{ color: "#94a3b8", letterSpacing: "2px" }}>
                        ...................................................................................................................
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            4- WRITE THE CORRECT WORD UNDER EACH PICTURE (4 MARKS)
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
              4- Write the correct word under each picture:
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderRight: "1.5px solid #000" }}>Mark</div>
              <div style={{ padding: "4px 16px" }}>4</div>
            </div>
          </div>

          {/* Word Bank */}
          <div
            style={{
              textAlign: "center",
              fontWeight: "bold",
              fontSize: "15px",
              color: "#16a34a",
              marginBottom: "16px",
              background: "#f0fdf4",
              border: "1.5px dashed #16a34a",
              padding: "8px 16px",
              borderRadius: "6px",
            }}
          >
            ( eraser – horse – dolphin – paints )
          </div>

          {/* 4 Compact Scaled-Down Images Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
            {engG7VocabPics.map((item) => {
              const isRevealed = showAllAnswers || revealedItems[`vocab_pic_${item.id}`];

              return (
                <div
                  key={item.id}
                  onClick={() => toggleItem(`vocab_pic_${item.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "8px",
                    padding: "12px",
                    textAlign: "center",
                    background: "#ffffff",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-between",
                    cursor: "pointer",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
                    transition: "transform 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div style={{ height: "90px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <img
                      src={item.imageSrc}
                      alt={item.alt}
                      style={{
                        maxHeight: "85px",
                        maxWidth: "110px",
                        objectFit: "contain",
                        display: "block",
                        margin: "0 auto",
                      }}
                    />
                  </div>
                  <div style={{ width: "100%", borderTop: "1px dashed #cbd5e1", paddingTop: "8px", marginTop: "8px" }}>
                    {isRevealed ? (
                      <span
                        style={{
                          background: "#dcfce7",
                          color: "#15803d",
                          padding: "3px 12px",
                          borderRadius: "4px",
                          fontWeight: "bold",
                          fontSize: "15px",
                          border: "1.5px solid #16a34a",
                          display: "inline-block",
                        }}
                      >
                        {item.word}
                      </span>
                    ) : (
                      <span style={{ color: "#94a3b8", letterSpacing: "2px" }}>........................</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            5- VOCABULARY MCQS (2 MARKS)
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
              5- Choose the correct answer:
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderRight: "1.5px solid #000" }}>Mark</div>
              <div style={{ padding: "4px 16px" }}>2</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {engG7VocabMCQs.map((q) => {
              const isRevealed = showAllAnswers || revealedItems[`v_mcq_${q.id}`];

              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`v_mcq_${q.id}`)}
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
                      fontSize: "15px",
                      borderBottom: "1px solid #cbd5e1",
                    }}
                  >
                    {q.questionText}
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      background: "#ffffff",
                    }}
                  >
                    {q.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === q.correctIndex;
                      const isHighlighted = isRevealed && isCorrect;
                      const borderLeft = oIdx !== 0 ? "1px solid #cbd5e1" : "none";

                      return (
                        <div
                          key={oIdx}
                          style={{
                            padding: "8px 12px",
                            borderLeft: borderLeft,
                            backgroundColor: isHighlighted ? "#dcfce7" : "transparent",
                            color: isHighlighted ? "#15803d" : "#000000",
                            fontWeight: isHighlighted ? "bold" : "normal",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            transition: "background-color 0.15s ease",
                          }}
                        >
                          <EnglishBadgeSVG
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
            6- SPELLING MCQS (2 MARKS)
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
              6- Choose the missing letter:
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderRight: "1.5px solid #000" }}>Mark</div>
              <div style={{ padding: "4px 16px" }}>2</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {engG7SpellingMCQs.map((q) => {
              const isRevealed = showAllAnswers || revealedItems[`spell_mcq_${q.id}`];

              return (
                <div
                  key={q.id}
                  onClick={() => toggleItem(`spell_mcq_${q.id}`)}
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
                      fontSize: "15px",
                      borderBottom: "1px solid #cbd5e1",
                    }}
                  >
                    <span>{q.num} {q.beforeText}</span>
                    {isRevealed ? (
                      <>
                        <span>{q.prefix}</span>
                        <span
                          style={{
                            color: "#15803d",
                            backgroundColor: "#dcfce7",
                            padding: "0 6px",
                            borderRadius: "4px",
                            borderBottom: "2.5px solid #16a34a",
                            margin: "0 2px",
                            fontSize: "16px",
                          }}
                        >
                          {q.missingLetter}
                        </span>
                        <span>{q.suffix}</span>
                      </>
                    ) : (
                      <>
                        <span>{q.prefix}</span>
                        <span
                          style={{
                            color: "#94a3b8",
                            letterSpacing: "3px",
                            borderBottom: "2px dotted #000000",
                            padding: "0 6px",
                            margin: "0 2px",
                          }}
                        >
                          ....
                        </span>
                        <span>{q.suffix}</span>
                      </>
                    )}
                    <span>{q.afterText}</span>
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3, 1fr)",
                      background: "#ffffff",
                    }}
                  >
                    {q.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === q.correctIndex;
                      const isHighlighted = isRevealed && isCorrect;
                      const borderLeft = oIdx !== 0 ? "1px solid #cbd5e1" : "none";

                      return (
                        <div
                          key={oIdx}
                          style={{
                            padding: "8px 12px",
                            borderLeft: borderLeft,
                            backgroundColor: isHighlighted ? "#dcfce7" : "transparent",
                            color: isHighlighted ? "#15803d" : "#000000",
                            fontWeight: isHighlighted ? "bold" : "normal",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            transition: "background-color 0.15s ease",
                          }}
                        >
                          <EnglishBadgeSVG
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
            7- WRITE THE MISSING LETTER UNDER PICTURE (2 MARKS)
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
              7- Write the missing letter:
            </h2>
            <div style={{ display: "flex", border: "1.5px solid #000", borderRadius: "4px", overflow: "hidden", fontWeight: "bold" }}>
              <div style={{ background: "#f1f5f9", padding: "4px 14px", borderRight: "1.5px solid #000" }}>Mark</div>
              <div style={{ padding: "4px 16px" }}>2</div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "20px" }}>
            {engG7SpellingPics.map((item) => {
              const isRevealed = showAllAnswers || revealedItems[`spell_pic_${item.id}`];

              return (
                <div
                  key={item.id}
                  onClick={() => toggleItem(`spell_pic_${item.id}`)}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "8px",
                    padding: "16px",
                    textAlign: "center",
                    background: "#ffffff",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-between",
                    cursor: "pointer",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
                    transition: "transform 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div style={{ height: "100px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <img
                      src={item.imageSrc}
                      alt={item.alt}
                      style={{
                        maxHeight: "95px",
                        maxWidth: "130px",
                        objectFit: "contain",
                        display: "block",
                        margin: "0 auto",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      width: "100%",
                      borderTop: "1px dashed #cbd5e1",
                      paddingTop: "10px",
                      marginTop: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "18px",
                      fontWeight: "bold",
                    }}
                  >
                    {isRevealed ? (
                      <>
                        <span>{item.prefix}</span>
                        <span
                          style={{
                            color: "#15803d",
                            backgroundColor: "#dcfce7",
                            padding: "0 6px",
                            borderRadius: "4px",
                            borderBottom: "2.5px solid #16a34a",
                            margin: "0 2px",
                            fontSize: "19px",
                          }}
                        >
                          {item.missingLetter}
                        </span>
                        <span>{item.suffix}</span>
                      </>
                    ) : (
                      <>
                        <span>{item.prefix}</span>
                        <span
                          style={{
                            color: "#94a3b8",
                            letterSpacing: "3px",
                            borderBottom: "2px dotted #000000",
                            padding: "0 8px",
                            margin: "0 2px",
                          }}
                        >
                          .....
                        </span>
                        <span>{item.suffix}</span>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ===================================================================
            EXAM ENDING FOOTER NOTE (AGENTS.md RULE 11)
            =================================================================== */}
        <div
          dir="rtl"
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
