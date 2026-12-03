import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/english-g8-m1")({
  head: () => ({
    meta: [
      { title: "اختبار إنجليزي ثاني متوسط الفترة الأولى 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة اللغة الإنجليزية للصف الثاني المتوسط - الفترة الأولى - الفصل الدراسي الأول للعام الدراسي 1448 هـ" },
    ],
  }),
  component: EnglishG8M1Page,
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
   2. EXAM DATA (GRADE 8 ENGLISH - PERIOD 1)
   ========================================================================= */

// Question 1: Reading Comprehension (5 items - 5 marks)
const engG8Passage = `Ali wanted to try a new sport. One day, he joined a karate class in his town. At first, he was afraid because karate looked difficult. The teacher gave him a white uniform and white belt. Ali started to learn how to kick, block, and punch. With practice, he became stronger and more confident. His teacher told him that karate is not just about fighting, but also about respect and self-control. After many months, Ali worked hard and earned a yellow belt. Karate helped Ali become healthy, brave, and focused.`;

const engG8Comprehension = [
  {
    id: 1,
    questionText: "1- What sport did Ali join?",
    options: ["Karate", "basketball", "tennis"],
    correctAnswer: "Karate",
    correctIndex: 0, // a
  },
  {
    id: 2,
    questionText: "2- The teacher gave him...............",
    options: ["uniform and belt", "Short and cap", "Books and pens"],
    correctAnswer: "uniform and belt",
    correctIndex: 0, // a
  },
  {
    id: 3,
    questionText: "3- How did Ali feel at first in the karate class?",
    options: ["hungry", "afraid", "sad"],
    correctAnswer: "afraid",
    correctIndex: 1, // b
  },
  {
    id: 4,
    questionText: "4- Which belt did Ali earn ?",
    options: ["Green", "Blue", "Yellow"],
    correctAnswer: "Yellow",
    correctIndex: 2, // c
  },
  {
    id: 5,
    questionText: "5- Karate helped Ali become.......",
    options: ["lazy", "tired", "brave"],
    correctAnswer: "brave",
    correctIndex: 2, // c
  },
];

// Question 2: Grammar MCQs (10 items - 5 marks, 0.5 each)
const engG8GrammarMCQs = [
  {
    id: 1,
    questionText: "1- Riyadh...........in Saudi Arabia.",
    options: ["are", "is", "am"],
    correctAnswer: "is",
    correctIndex: 1, // b
  },
  {
    id: 2,
    questionText: "2- Are you ..............?",
    options: ["sleep", "sleeping", "sleeps"],
    correctAnswer: "sleeping",
    correctIndex: 1, // b
  },
  {
    id: 3,
    questionText: "3- .............old are you?",
    options: ["Where", "How", "What"],
    correctAnswer: "How",
    correctIndex: 1, // b
  },
  {
    id: 4,
    questionText: "4- Sara is ............. a cake.",
    options: ["make", "makes", "making"],
    correctAnswer: "making",
    correctIndex: 2, // c
  },
  {
    id: 5,
    questionText: "5- ..........the book please.",
    options: ["opens", "open", "opened"],
    correctAnswer: "open",
    correctIndex: 1, // b
  },
  {
    id: 6,
    questionText: "6- Aisha and Fadwa .......... at the mall.",
    options: ["am", "is", "are"],
    correctAnswer: "are",
    correctIndex: 2, // c
  },
  {
    id: 7,
    questionText: "7- The pizza .............. good.",
    options: ["smell", "smells", "smelling"],
    correctAnswer: "smells",
    correctIndex: 1, // b
  },
  {
    id: 8,
    questionText: "8- Who ................your teacher?",
    options: ["is", "are", "am"],
    correctAnswer: "is",
    correctIndex: 0, // a
  },
  {
    id: 9,
    questionText: "9- Don't ............. junk food.",
    options: ["eating", "eats", "eat"],
    correctAnswer: "eat",
    correctIndex: 2, // c
  },
  {
    id: 10,
    questionText: "10- I ................martial arts films.",
    options: ["liking", "likes", "like"],
    correctAnswer: "like",
    correctIndex: 2, // c
  },
];

// Question 3: Grammar Brackets (2 items - 2 marks)
const engG8Brackets = [
  {
    id: 1,
    type: "a-( make a Yes or No question)",
    prompt: "They are working now.",
    answer: "Are they working now?",
  },
  {
    id: 2,
    type: "b-( Reorder)",
    prompt: "are \\ Where \\ from \\ you \\ ?",
    answer: "Where are you from?",
  },
];

// Question 4: Vocabulary Picture Matching (4 items - 4 marks)
const engG8VocabPics = [
  {
    id: 1,
    imageSrc: "/english_g8/volcano.png",
    alt: "volcano",
    word: "volcano",
  },
  {
    id: 2,
    imageSrc: "/english_g8/elevator.png",
    alt: "elevator",
    word: "elevator",
  },
  {
    id: 3,
    imageSrc: "/english_g8/karate.png",
    alt: "karate",
    word: "karate",
  },
  {
    id: 4,
    imageSrc: "/english_g8/credit_card.png",
    alt: "credit card",
    word: "credit card",
  },
];

// Question 5: Vocabulary MCQs (2 items - 2 marks)
const engG8VocabMCQs = [
  {
    id: 1,
    questionText: "1- ( script - soup - sofa ) is the words of a movie, play, or speech.",
    options: ["script", "soup", "sofa"],
    correctAnswer: "script",
    correctIndex: 0,
  },
  {
    id: 2,
    questionText: "2- I'd like to make a table ( business – reservation – mall ) for two people for nine o'clock.",
    options: ["business", "reservation", "mall"],
    correctAnswer: "reservation",
    correctIndex: 1,
  },
];

// Question 6: Spelling MCQs with missing letter in place of dots (4 items - 2 marks, 0.5 each)
const engG8SpellingMCQs = [
  {
    id: 1,
    num: "1-",
    beforeText: "I had just returned from the Cannes Film ",
    prefix: "Fe",
    suffix: "tival.",
    missingLetter: "s",
    afterText: "",
    options: ["q", "s", "w"],
    correctIndex: 1, // s (Festival)
  },
  {
    id: 2,
    num: "2-",
    beforeText: "",
    prefix: "",
    suffix: "ideos",
    missingLetter: "V",
    afterText: " is becoming popular tool for e-learning.",
    options: ["V", "H", "T"],
    correctIndex: 0, // V (Videos)
  },
  {
    id: 3,
    num: "3-",
    beforeText: "The camera ",
    prefix: "o",
    suffix: "erator",
    missingLetter: "p",
    afterText: " is holding the camera.",
    options: ["n", "j", "p"],
    correctIndex: 2, // p (operator)
  },
  {
    id: 4,
    num: "4-",
    beforeText: "During his summer ",
    prefix: "",
    suffix: "acation,",
    missingLetter: "v",
    afterText: " he visited Dubai.",
    options: ["d", "a", "v"],
    correctIndex: 2, // v (vacation)
  },
];

/* =========================================================================
   3. PDF GENERATION LOGIC (EXACT 2 BALANCED PAGES)
   ========================================================================= */

function generateEnglishG8M1PDF(isAnswerKey: boolean) {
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
  <title>English Exam - Grade 8 - Period 1 - ${titleSuffix}</title>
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
              الصف: الثاني المتوسط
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
        ${engG8Passage}
      </div>

      <div style="font-weight: bold; font-size: 12px; margin-bottom: 3px; color: #b91c1c; text-decoration: underline;">
        A. Choose the correct answer:
      </div>

      <div style="display: flex; flex-direction: column; gap: 2.5px; margin-bottom: 4px;">
        ${engG8Comprehension.map((q) => `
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
        ${engG8GrammarMCQs.map((q) => `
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
      <span>اختبار مادة اللغة الإنجليزية - الصف الثاني المتوسط</span>
      <span>${isAnswerKey ? "نموذج الإجابة" : "الصفحة (١) من (٢)"}</span>
      <span>الفصل الدراسي الأول - الفترة الأولى ١٤٤٨ هـ</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: Q3 (BRACKETS) + Q4 (VOCAB PICS) + Q5 (VOCAB) + Q6 (SPELLING)       -->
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
          <div style="font-weight: bold; color: #16a34a; font-size: 12px;">a-( make a Yes or No question)</div>
          <div style="font-size: 12px; margin-top: 1px;">
            They are working now.
          </div>
          <div style="margin-top: 2px; font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; padding: 2px 6px; border-radius: 3px; border-bottom: 1px ${isAnswerKey ? "solid #16a34a" : "dotted #000000"};">
            ${isAnswerKey ? "Are they working now?" : "...........................................................................................................................?"}
          </div>
        </div>

        <div>
          <div style="font-weight: bold; color: #16a34a; font-size: 12px;">b-( Reorder)</div>
          <div style="font-size: 12px; margin-top: 1px;">
            are \\ Where \\ from \\ you \\ ?
          </div>
          <div style="margin-top: 2px; font-weight: bold; color: ${isAnswerKey ? "#15803d" : "#000000"}; background: ${isAnswerKey ? "#dcfce7" : "transparent"}; padding: 2px 6px; border-radius: 3px; border-bottom: 1px ${isAnswerKey ? "solid #16a34a" : "dotted #000000"};">
            ${isAnswerKey ? "Where are you from?" : "..........................................................................................................................."}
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
        ( karate – volcano – elevator – credit card )
      </div>

      <!-- 4 Compact Images Row -->
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 6px;">
        ${engG8VocabPics.map((item) => `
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
        ${engG8VocabMCQs.map((q) => `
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

      <!-- QUESTION 6: SPELLING MCQS (4 ITEMS - 2 MARKS) -->
      <div class="section-header" style="margin-top: 2px;">
        <h3 class="section-title">6- Choose the missing letter:</h3>
        <div class="grade-badge">
          <span class="grade-label">Mark</span>
          <span class="grade-value">2</span>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 2.5px; margin-bottom: 5px;">
        ${engG8SpellingMCQs.map((q) => `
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

    </div>

    <!-- Exam Ending Closing Phrase (AGENTS.md Rule 11) -->
    <div style="margin-top: 4px; padding-top: 4px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 12px; font-weight: bold; color: #475569;" dir="rtl">
      انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح
    </div>

    <!-- Page 2 Footer -->
    <div class="footer-bar">
      <span>اختبار مادة اللغة الإنجليزية - الصف الثاني المتوسط</span>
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

function EnglishG8M1Page() {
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
        onClick={() => generateEnglishG8M1PDF(true)}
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
        onClick={() => generateEnglishG8M1PDF(false)}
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
          pageId="english-g8-m1"
          subject="اللغة الإنجليزية"
          grade="الثاني المتوسط"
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
            {engG8Passage}
          </div>

          <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "12px", color: "#b91c1c", textDecoration: "underline" }}>
            A. Choose the correct answer:
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {engG8Comprehension.map((q) => {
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
            {engG8GrammarMCQs.map((q) => {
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
            {engG8Brackets.map((b) => {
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
                  <div style={{ fontWeight: "bold", color: "#16a34a", fontSize: "14.5px" }}>{b.type}</div>
                  <div style={{ fontSize: "15.5px", fontWeight: "600", marginTop: "4px" }}>{b.prompt}</div>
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
            ( karate – volcano – elevator – credit card )
          </div>

          {/* 4 Compact Scaled-Down Images Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
            {engG8VocabPics.map((item) => {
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
            {engG8VocabMCQs.map((q) => {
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
            {engG8SpellingMCQs.map((q) => {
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
                  {/* Question bar showing missing letter directly in place of dots when revealed */}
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
