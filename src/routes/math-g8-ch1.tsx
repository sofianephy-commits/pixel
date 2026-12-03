import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/math-g8-ch1")({
  head: () => ({
    meta: [
      { title: "اختبار الفصل الأول: الأعداد النسبية - رياضيات ثاني متوسط 1448 | الفصل الدراسي الأول" },
      { name: "description", content: "اختبار مادة الرياضيات الفصل الأول: الجبر: الأعداد النسبية للصف الثاني المتوسط - الفصل الدراسي الأول 1448 هـ" },
    ],
  }),
  component: MathG8Ch1Page,
});

/* =========================================
   1. DATA & HELPERS
   ========================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// السؤال الأول: اختيار من متعدد (١١ فقرة مطابقة للاختبار مع تغيير المعطيات والقيم)
const mcqQuestions = [
  {
    id: 1,
    questionText: '١/ يكتب الكسر الاعتيادي <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">٥</span></span> على صورة كسر عشري كما يلي :',
    options: ["٠٫٦", "٠٫٧", "٠٫٨", "٠٫٤"],
    correctAnswer: "٠٫٦",
    explanation: 'لتحويل الكسر الاعتيادي إلى كسر عشري نجعل المقام ١٠ بضرب البسط والمقام في ٢: <span class="frac"><span class="frac-top">٣ × ٢</span><span class="frac-bottom">٥ × ٢</span></span> = <span class="frac"><span class="frac-top">٦</span><span class="frac-bottom">١٠</span></span> = ٠٫٦.',
  },
  {
    id: 2,
    questionText: "٢/ عند ترتيب مجموعة الأعداد { ١٥٫٤ ، -١٤٫٨ ، -١٤ ، ١٥ } من الأصغر إلى الأكبر فإن العدد الأصغر هو :",
    options: ["-١٤", "١٥٫٤", "-١٤٫٨", "١٥"],
    correctAnswer: "-١٤٫٨",
    explanation: "في الأعداد السالبة، العدد الأبعد عن الصفر جهة اليسار (الأكبر في القيمة المطلقة مع الإشارة السالبة) هو الأصغر دائماً، إذن -١٤٫٨ أصغر من -١٤.",
  },
  {
    id: 3,
    questionText: '٣/ ناتج قسمة <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">٤</span></span> ÷ ٦ في أبسط صورة يساوي :',
    options: [
      '<span class="frac"><span class="frac-top">١</span><span class="frac-bottom">٨</span></span>',
      '<span class="frac"><span class="frac-top">١</span><span class="frac-bottom">٦</span></span>',
      '<span class="frac"><span class="frac-top">١</span><span class="frac-bottom">١٢</span></span>',
      '<span class="frac"><span class="frac-top">١</span><span class="frac-bottom">١٦</span></span>',
    ],
    correctAnswer: '<span class="frac"><span class="frac-top">١</span><span class="frac-bottom">٨</span></span>',
    explanation: 'لقسمة كسر على عدد صحيح نضرب في مقلوبه: <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">٤</span></span> ÷ ٦ = <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">٤</span></span> × <span class="frac"><span class="frac-top">١</span><span class="frac-bottom">٦</span></span> = <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">٢٤</span></span>. بالتبسيط بقسمة البسط والمقام على ٣ نحصل على: <span class="frac"><span class="frac-top">١</span><span class="frac-bottom">٨</span></span>.',
  },
  {
    id: 4,
    questionText: "٤/ يكتب العدد ٠٫٠٠٠٨٣٥ بالصيغة العلمية على النحو التالي :",
    options: [
      '٨٫٣٥ × <span class="pow"><sup>٤</sup>١٠</span>',
      '٨٫٣٥ × <span class="pow"><sup>٣</sup>١٠</span>',
      '٨٫٣٥ × <span class="pow"><sup>-٤</sup>١٠</span>',
      '٨٫٣٥ × <span class="pow"><sup>-٣</sup>١٠</span>',
    ],
    correctAnswer: '٨٫٣٥ × <span class="pow"><sup>-٤</sup>١٠</span>',
    explanation: 'نحرك الفاصلة العشرية لليمين لتستقر بعد أول رقم غير صفري (بين ٨ و ٣) فتتحرك ٤ منازل، وبما أن العدد الأصلي أصغر من ١ فالأس سالب: ٨٫٣٥ × <span class="pow"><sup>-٤</sup>١٠</span>.',
  },
  {
    id: 5,
    questionText: '٥/ أي من الأعداد التالية عدد غير نسبي :',
    options: [
      '<span class="arabic-radic"><svg width="38" height="24" viewBox="0 0 38 24" style="display:inline-block; vertical-align:middle; overflow:visible;"><path d="M 36 10 L 34 8 L 29 21 L 24 3 L 2 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /><text x="13" y="19" font-family="Calibri, sans-serif" font-size="16" font-weight="bold" text-anchor="middle" fill="currentColor">١١</text></svg></span>',
      '<span class="arabic-radic" style="display:inline-flex; align-items:center; direction:rtl;"><span style="font-weight:bold; font-size:18px; margin-left:3px;">-</span><svg width="38" height="24" viewBox="0 0 38 24" style="display:inline-block; vertical-align:middle; overflow:visible;"><path d="M 36 10 L 34 8 L 29 21 L 24 3 L 2 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /><text x="13" y="19" font-family="Calibri, sans-serif" font-size="16" font-weight="bold" text-anchor="middle" fill="currentColor">١٦</text></svg></span>',
      "-٨",
      '<span class="frac"><span class="frac-top">١</span><span class="frac-bottom">٤</span></span>',
    ],
    correctAnswer: '<span class="arabic-radic"><svg width="38" height="24" viewBox="0 0 38 24" style="display:inline-block; vertical-align:middle; overflow:visible;"><path d="M 36 10 L 34 8 L 29 21 L 24 3 L 2 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /><text x="13" y="19" font-family="Calibri, sans-serif" font-size="16" font-weight="bold" text-anchor="middle" fill="currentColor">١١</text></svg></span>',
    explanation: 'العدد ١١ ليس مربعاً كاملاً، لذا جذره <span class="arabic-radic"><svg width="34" height="22" viewBox="0 0 38 24" style="display:inline-block; vertical-align:middle; overflow:visible;"><path d="M 36 10 L 34 8 L 29 21 L 24 3 L 2 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /><text x="13" y="19" font-family="Calibri, sans-serif" font-size="16" font-weight="bold" text-anchor="middle" fill="currentColor">١١</text></svg></span> هو كسر عشري غير منتهٍ وغير دوري، فيكون عدداً غير نسبي، بينما <span class="arabic-radic" style="display:inline-flex; align-items:center; direction:rtl;"><span style="font-weight:bold; font-size:16px; margin-left:2px;">-</span><svg width="34" height="22" viewBox="0 0 38 24" style="display:inline-block; vertical-align:middle; overflow:visible;"><path d="M 36 10 L 34 8 L 29 21 L 24 3 L 2 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /><text x="13" y="19" font-family="Calibri, sans-serif" font-size="16" font-weight="bold" text-anchor="middle" fill="currentColor">١٦</text></svg></span> = -٤ وهو عدد نسبي.',
  },
  {
    id: 6,
    questionText: '٦/ النظير الضربي للعدد ٤ <span class="frac"><span class="frac-top">٢</span><span class="frac-bottom">٥</span></span> هو :',
    options: [
      '<span class="frac"><span class="frac-top">٢٢</span><span class="frac-bottom">٥</span></span>',
      '- <span class="frac"><span class="frac-top">٢٢</span><span class="frac-bottom">٥</span></span>',
      '<span class="frac"><span class="frac-top">٥</span><span class="frac-bottom">٢٢</span></span>',
      '٤ <span class="frac"><span class="frac-top">٥</span><span class="frac-bottom">٢</span></span>',
    ],
    correctAnswer: '<span class="frac"><span class="frac-top">٥</span><span class="frac-bottom">٢٢</span></span>',
    explanation: 'نحول العدد الكسري إلى كسر غير فعلي: (٤ × ٥ + ٢) / ٥ = <span class="frac"><span class="frac-top">٢٢</span><span class="frac-bottom">٥</span></span>. النظير الضربي هو مقلوب الكسر دون تغيير الإشارة: <span class="frac"><span class="frac-top">٥</span><span class="frac-bottom">٢٢</span></span>.',
  },
  {
    id: 7,
    questionText: "٧/ كتابة العدد العشري ٣٫٦ كعدد كسري في أبسط صورة :",
    options: [
      '٣ <span class="frac"><span class="frac-top">٦</span><span class="frac-bottom">١٠</span></span>',
      '١ <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">٥</span></span>',
      '<span class="frac"><span class="frac-top">٣٦</span><span class="frac-bottom">١٠</span></span>',
      '٣ <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">٥</span></span>',
    ],
    correctAnswer: '٣ <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">٥</span></span>',
    explanation: '٣٫٦ = ٣ و <span class="frac"><span class="frac-top">٦</span><span class="frac-bottom">١٠</span></span>. نبسط الكسر بالقسمة على القاسم المشترك الأكبر (٢): ٦ ÷ ٢ = ٣ و ١٠ ÷ ٢ = ٥ ⟵ الناتج: ٣ <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">٥</span></span>.',
  },
  {
    id: 8,
    questionText: '٨/ قيمة ( <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">٤</span></span> )<span class="pow"><sup>٣</sup></span> تساوي :',
    options: [
      '<span class="frac"><span class="frac-top">٩</span><span class="frac-bottom">١٢</span></span>',
      '<span class="frac"><span class="frac-top">٩</span><span class="frac-bottom">٦٤</span></span>',
      '<span class="frac"><span class="frac-top">٢٧</span><span class="frac-bottom">١٦</span></span>',
      '<span class="frac"><span class="frac-top">٢٧</span><span class="frac-bottom">٦٤</span></span>',
    ],
    correctAnswer: '<span class="frac"><span class="frac-top">٢٧</span><span class="frac-bottom">٦٤</span></span>',
    explanation: 'نوزع الأس ٣ على كل من البسط والمقام: <span class="frac"><span class="frac-top"><span class="pow"><sup>٣</sup>٣</span></span><span class="frac-bottom"><span class="pow"><sup>٣</sup>٤</span></span></span> = <span class="frac"><span class="frac-top">٣ × ٣ × ٣</span><span class="frac-bottom">٤ × ٤ × ٤</span></span> = <span class="frac"><span class="frac-top">٢٧</span><span class="frac-bottom">٦٤</span></span>.',
  },
  {
    id: 9,
    questionText: "٩/ ناتج العبارة ( ٥ )<span class=\"pow\"><sup>-٣</sup></span> يساوي :",
    options: [
      '<span class="frac"><span class="frac-top">١</span><span class="frac-bottom">١٢٥</span></span>',
      '<span class="frac"><span class="frac-top">١</span><span class="frac-bottom">١٥</span></span>',
      "-١٥",
      "-١٢٥",
    ],
    correctAnswer: '<span class="frac"><span class="frac-top">١</span><span class="frac-bottom">١٢٥</span></span>',
    explanation: 'القوة ذات الأس السالب تساوي مقلوب القوة ذات الأس الموجب: (٥)<span class="pow"><sup>-٣</sup></span> = <span class="frac"><span class="frac-top">١</span><span class="frac-bottom">٥<span class="pow"><sup>٣</sup></span></span></span> = <span class="frac"><span class="frac-top">١</span><span class="frac-bottom">٥ × ٥ × ٥</span></span> = <span class="frac"><span class="frac-top">١</span><span class="frac-bottom">١٢٥</span></span>.',
  },
  {
    id: 10,
    questionText: '١٠/ الصيغة القياسية للعدد ٥٫٨٤ × <span class="pow"><sup>٤</sup>١٠</span> هي :',
    options: ["٥٨٤٠", "٥٨٤٠٠٠", "٥٨٤", "٥٨٤٠٠"],
    correctAnswer: "٥٨٤٠٠",
    explanation: "بما أن الأس موجب (+٤)، نحرك الفاصلة ٤ منازل جهة اليمين. منزلتان لتجاوز ٨٤ ثم نضيف صفرين للمنزلتين الباقيتين: ٥٨٤٠٠.",
  },
  {
    id: 11,
    questionText: "١١/ نكتب العبارة ٣ × ٣ × ٣ × ٥ × ٥ بالصيغة الأسية كالتالي :",
    options: [
      '٣<span class="pow"><sup>٤</sup></span> × ٥<span class="pow"><sup>٢</sup></span>',
      '٣<span class="pow"><sup>٣</sup></span> × ٥<span class="pow"><sup>٣</sup></span>',
      '٣<span class="pow"><sup>٢</sup></span> × ٥<span class="pow"><sup>٣</sup></span>',
      '٣<span class="pow"><sup>٣</sup></span> × ٥<span class="pow"><sup>٢</sup></span>',
    ],
    correctAnswer: '٣<span class="pow"><sup>٣</sup></span> × ٥<span class="pow"><sup>٢</sup></span>',
    explanation: "العدد ٣ تكرر ضربه في نفسه ٣ مرات فيكتب: ٣<span class=\"pow\"><sup>٣</sup></span> ، والعدد ٥ تكرر ضربه في نفسه مرتين فيكتب: ٥<span class=\"pow\"><sup>٢</sup></span> ⟵ الناتج: ٣<span class=\"pow\"><sup>٣</sup></span> × ٥<span class=\"pow\"><sup>٢</sup></span>.",
  },
];

// السؤال الثاني: اكتب رقم الإجابة الصحيحة في العمود المقابل (٥ فقرات)
interface MatchingQuestion {
  id: number;
  questionHtml: string;
  correctAnswer: string;
  explanation: string;
}

const matchingQuestions: MatchingQuestion[] = [
  {
    id: 1,
    questionHtml: 'قيمة العبارة أ - ب إذا كان أ = <span class="frac"><span class="frac-top">٢</span><span class="frac-bottom">٣</span></span> ، ب = <span class="frac"><span class="frac-top">١</span><span class="frac-bottom">٤</span></span> في أبسط صورة تساوي :',
    correctAnswer: '<span class="frac"><span class="frac-top">٥</span><span class="frac-bottom">١٢</span></span>',
    explanation: 'نوحد المقامات بإيجاد المضاعف المشترك الأصغر للمقامين ٣ و ٤ وهو ١٢: <span class="frac"><span class="frac-top">٢ × ٤</span><span class="frac-bottom">١٢</span></span> - <span class="frac"><span class="frac-top">١ × ٣</span><span class="frac-bottom">١٢</span></span> = <span class="frac"><span class="frac-top">٨</span><span class="frac-bottom">١٢</span></span> - <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">١٢</span></span> = <span class="frac"><span class="frac-top">٥</span><span class="frac-bottom">١٢</span></span>.',
  },
  {
    id: 2,
    questionHtml: 'قيمة س + ص إذا كان : س = - <span class="frac"><span class="frac-top">٧</span><span class="frac-bottom">١٥</span></span> ، ص = - <span class="frac"><span class="frac-top">٢</span><span class="frac-bottom">١٥</span></span> في أبسط صورة تساوي :',
    correctAnswer: '- <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">٥</span></span>',
    explanation: 'المقامات موحدة (١٥): نجمع البسطين: (-٧) + (-٢) = -٩ ⟵ الناتج: - <span class="frac"><span class="frac-top">٩</span><span class="frac-bottom">١٥</span></span>. بالتبسيط بقسمة البسط والمقام على ٣ نحصل على: - <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">٥</span></span>.',
  },
  {
    id: 3,
    questionHtml: 'ناتج ضرب <span class="frac"><span class="frac-top">٥</span><span class="frac-bottom">٦</span></span> × ٩ في أبسط صورة يساوي :',
    correctAnswer: '<span class="frac"><span class="frac-top">١٥</span><span class="frac-bottom">٢</span></span>',
    explanation: 'نجعل مقام العدد ٩ هو ١: <span class="frac"><span class="frac-top">٥</span><span class="frac-bottom">٦</span></span> × <span class="frac"><span class="frac-top">٩</span><span class="frac-bottom">١</span></span>. نبسط بقسمة ٦ و ٩ على ٣ (تصبحان ٢ و ٣): <span class="frac"><span class="frac-top">٥ × ٣</span><span class="frac-bottom">٢ × ١</span></span> = <span class="frac"><span class="frac-top">١٥</span><span class="frac-bottom">٢</span></span>.',
  },
  {
    id: 4,
    questionHtml: 'ناتج - <span class="frac"><span class="frac-top">٤</span><span class="frac-bottom">٩</span></span> × <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">٨</span></span> في أبسط صورة يساوي :',
    correctAnswer: '- <span class="frac"><span class="frac-top">١</span><span class="frac-bottom">٦</span></span>',
    explanation: 'نبسط العوامل المشتركة قبل الضرب: ٤ تختصر مع ٨ (١ و ٢)، و ٣ تختصر مع ٩ (١ و ٣): - <span class="frac"><span class="frac-top">١ × ١</span><span class="frac-bottom">٣ × ٢</span></span> = - <span class="frac"><span class="frac-top">١</span><span class="frac-bottom">٦</span></span>.',
  },
  {
    id: 5,
    questionHtml: 'الكسر العشري الدوري ٠٫<span style="text-decoration:overline; font-weight:bold;">١٨</span> على صورة كسر اعتيادي في أبسط صورة :',
    correctAnswer: '<span class="frac"><span class="frac-top">٢</span><span class="frac-bottom">١١</span></span>',
    explanation: 'الكسر العشري الدوري ذو المنزلتين يكتب على ٩٩: <span class="frac"><span class="frac-top">١٨</span><span class="frac-bottom">٩٩</span></span>. بالتبسيط بالقسمة على ٩: ١٨ ÷ ٩ = ٢ و ٩٩ ÷ ٩ = ١١ ⟵ الناتج: <span class="frac"><span class="frac-top">٢</span><span class="frac-bottom">١١</span></span>.',
  },
];

// عمود الإجابات في السؤال الثاني (بترتيب مبعثر)
const matchingAnswers = [
  { id: "A", text: '<span class="frac"><span class="frac-top">١٥</span><span class="frac-bottom">٢</span></span>', mapsToQuestion: 3 },
  { id: "B", text: '- <span class="frac"><span class="frac-top">١</span><span class="frac-bottom">٦</span></span>', mapsToQuestion: 4 },
  { id: "C", text: '<span class="frac"><span class="frac-top">٥</span><span class="frac-bottom">١٢</span></span>', mapsToQuestion: 1 },
  { id: "D", text: '<span class="frac"><span class="frac-top">٢</span><span class="frac-bottom">١١</span></span>', mapsToQuestion: 5 },
  { id: "E", text: '- <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">٥</span></span>', mapsToQuestion: 2 },
];

// السؤال الثالث: ضع إشارة > أو < أو = في الفراغ (٣ مقارنات)
interface ComparisonCard {
  id: number;
  rightValHtml: string;
  leftValHtml: string;
  correctSymbol: string;
  explanation: string;
}

const comparisonCards: ComparisonCard[] = [
  {
    id: 1,
    rightValHtml: '٢ <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">٧</span></span>',
    leftValHtml: '٢ <span class="frac"><span class="frac-top">١</span><span class="frac-bottom">٢</span></span>',
    correctSymbol: "<",
    explanation: 'العددان الكليان متساويان (٢)، وبمقارنة الكسرين: <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">٧</span></span> = <span class="frac"><span class="frac-top">٦</span><span class="frac-bottom">١٤</span></span> ، بينما <span class="frac"><span class="frac-top">١</span><span class="frac-bottom">٢</span></span> = <span class="frac"><span class="frac-top">٧</span><span class="frac-bottom">١٤</span></span>. بما أن ٦ &lt; ٧ إذن ٢ <span class="frac"><span class="frac-top">٣</span><span class="frac-bottom">٧</span></span> &lt; ٢ <span class="frac"><span class="frac-top">١</span><span class="frac-bottom">٢</span></span>.',
  },
  {
    id: 2,
    rightValHtml: '<span class="frac"><span class="frac-top">٢</span><span class="frac-bottom">٣</span></span>',
    leftValHtml: "٠٫٦",
    correctSymbol: ">",
    explanation: 'الكسر <span class="frac"><span class="frac-top">٢</span><span class="frac-bottom">٣</span></span> يكتب كعشري دوري: ٠٫٦٦٦... بينما ٠٫٦ = ٠٫٦٠٠. بمقارنة الأجزاء العشرية نجد أن ٠٫٦٦٦ &gt; ٠٫٦٠٠ إذن <span class="frac"><span class="frac-top">٢</span><span class="frac-bottom">٣</span></span> &gt; ٠٫٦.',
  },
  {
    id: 3,
    rightValHtml: "-٣٫٥٩",
    leftValHtml: "-٣٫٥٨",
    correctSymbol: "<",
    explanation: 'في الأعداد النسبية السالبة، العدد الأقرب إلى الصفر على خط الأعداد هو الأكبر (-٣٫٥٨ أكبر من -٣٫٥٩ لأنها أقرب للصفر) ⟵ إذن -٣٫٥٩ &lt; -٣٫٥٨.',
  },
];

/* =========================================
   2. MAIN COMPONENT
   ========================================= */

function MathG8Ch1Page() {
  const [mcqState, setMcqState] = useState<Record<number, boolean>>({});
  const [matchingState, setMatchingState] = useState<Record<number, boolean>>({});
  const [cardState, setCardState] = useState<Record<number, boolean>>({});

  const [showExplanations, setShowExplanations] = useState(false);

  const toggleMCQ = (id: number) => {
    setMcqState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleMatching = (id: number) => {
    setMatchingState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleCard = (id: number) => {
    setCardState((prev) => ({ ...prev, [id]: !prev[id] }));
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
        const domEl = document.getElementById(`editable-header-v2-math-g8-ch1-${id}`);
        if (domEl && domEl.innerHTML && domEl.innerHTML.trim()) {
          return domEl.innerHTML;
        }
        return localStorage.getItem(`editable-header-v2-math-g8-ch1-${id}`) || fallback;
      }
      return fallback;
    };
    const r1 = getHeaderVal("r1", "المملكة العربية السعودية");
    const r2 = getHeaderVal("r2", "وزارة التعليم");
    const r3 = getHeaderVal("r3", "إدارة تعليم .........");
    const r4 = getHeaderVal("r4", "مدرسة ....................");
    const m1 = getHeaderVal("m1", 'اختبار الفصل الأول: <span style="color: red;">الأعداد النسبية</span> العام الدراسي 1448 هـ');
    const l1 = getHeaderVal("l1", "المادة: الرياضيات");
    const l2 = getHeaderVal("l2", "الصف: الثاني المتوسط");
    const l3 = getHeaderVal("l3", "الزمن: ساعة ونصف");

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="utf-8" />
        <title>اختبار-الفصل-الأول-الأعداد-النسبية-ثاني-متوسط</title>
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
          .pow {
            white-space: nowrap;
            display: inline-block;
            direction: rtl;
          }
          .pow sup, sup {
            font-size: 0.7em;
            vertical-align: 0.45em;
            font-weight: bold;
            margin-left: 1px;
          }
          .radic {
            display: inline-flex;
            align-items: center;
            white-space: nowrap;
            direction: rtl;
            vertical-align: middle;
          }
          .radic-sym {
            font-size: 1.2em;
            line-height: 1;
          }
          .radic-val {
            border-top: 1.5px solid currentColor;
            padding: 0 3px;
            margin-top: 1px;
          }
          .match-table {
            width: 100%;
            border-collapse: collapse;
            border: 1.5px solid #000;
            margin-bottom: 6px;
          }
          .match-table th, .match-table td {
            border: 1px solid #000;
            padding: 5px 6px;
            font-size: 12.5px;
          }
          .comp-card-wrap {
            display: flex;
            justify-content: space-between;
            gap: 12px;
            margin-top: 10px;
            margin-bottom: 8px;
          }
          .comp-card {
            flex: 1;
            border: 2px solid #16a34a;
            border-radius: 12px;
            padding: 12px 10px;
            display: flex;
            align-items: center;
            justify-content: space-around;
            background: #ffffff;
            font-size: 15px;
            font-weight: bold;
          }
          .comp-circle {
            width: 34px;
            height: 34px;
            border: 2px solid #16a34a;
            border-radius: 50%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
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

          <!-- Question 1: MCQ (11 items) -->
          <div class="question-block">
            <div class="section-title">السؤال الأول : اختر الإجابة الصحيحة من بين الخيارات الآتية : (١١ درجة)</div>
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
          <!-- Question 2: Matching Table (5 items) -->
          <div class="question-block">
            <div class="section-title">السؤال الثاني : اكتب رقم الإجابة الصحيحة في العمود المقابل : (٥ درجات)</div>
            <table class="match-table">
              <thead>
                <tr style="background: #f1f5f9; text-align: center; font-weight: bold;">
                  <th style="width: 8%;">الرقم</th>
                  <th style="width: 62%;">العبـارة الرياضيـة</th>
                  <th style="width: 20%;">الإجابـات المقابلـة</th>
                  <th style="width: 10%;">اختيار الرقم</th>
                </tr>
              </thead>
              <tbody>
                ${matchingQuestions.map((q, idx) => `
                  <tr>
                    <td style="text-align: center; font-weight: bold;">${toArabicDigits(q.id)}</td>
                    <td style="font-weight: bold; padding-right: 8px;">${q.questionHtml}</td>
                    <td style="text-align: center; font-weight: bold;">${matchingAnswers[idx].text}</td>
                    <td style="text-align: center; font-weight: bold;">( &nbsp;&nbsp;&nbsp;&nbsp; )</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- Question 3: Comparison Cards with Circles (3 items) -->
          <div class="question-block" style="margin-top: 14px;">
            <div class="section-title">السؤال الثالث : ضع إشارة &gt; أو &lt; أو = في الفراغ لتكون الجملة الآتية صحيحة : (٤ درجات)</div>
            
            <div class="comp-card-wrap">
              ${comparisonCards.map(c => `
                <div class="comp-card">
                  <div>${c.rightValHtml}</div>
                  <div class="comp-circle"></div>
                  <div>${c.leftValHtml}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Official Questions Footer -->
          <div style="margin-top: 24px; padding-top: 6px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 12.5px; font-weight: bold; color: #64748b;">
            انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح
          </div>
        </div>
      </body>
      </html>
    `);
    doc.close();

    iframe.contentWindow?.focus();
    setTimeout(() => {
      iframe.contentWindow?.print();
      document.body.removeChild(iframe);
    }, 500);
  };

  // Official Answer Key PDF Export Handler (Concise approved answers, 10mm margins, 2 pages)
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
        const domEl = document.getElementById(`editable-header-v2-math-g8-ch1-${id}`);
        if (domEl && domEl.innerHTML && domEl.innerHTML.trim()) {
          return domEl.innerHTML;
        }
        return localStorage.getItem(`editable-header-v2-math-g8-ch1-${id}`) || fallback;
      }
      return fallback;
    };
    const r1 = getHeaderVal("r1", "المملكة العربية السعودية");
    const r2 = getHeaderVal("r2", "وزارة التعليم");
    const r3 = getHeaderVal("r3", "إدارة تعليم .........");
    const r4 = getHeaderVal("r4", "مدرسة ....................");
    const m1 = getHeaderVal("m1", 'اختبار الفصل الأول: <span style="color: red;">الأعداد النسبية</span> العام الدراسي 1448 هـ');
    const l1 = getHeaderVal("l1", "المادة: الرياضيات");
    const l2 = getHeaderVal("l2", "الصف: الثاني المتوسط");
    const l3 = getHeaderVal("l3", "الزمن: ساعة ونصف");

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="utf-8" />
        <title>نموذج-إجابة-اختبار-رياضيات-ثاني-متوسط</title>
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
          .opt-correct {
            background: #dcfce7 !important;
            font-weight: bold !important;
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
          .pow {
            white-space: nowrap;
            display: inline-block;
            direction: rtl;
          }
          .pow sup, sup {
            font-size: 0.7em;
            vertical-align: 0.45em;
            font-weight: bold;
            margin-left: 1px;
          }
          .radic {
            display: inline-flex;
            align-items: center;
            white-space: nowrap;
            direction: rtl;
            vertical-align: middle;
          }
          .radic-sym {
            font-size: 1.2em;
            line-height: 1;
          }
          .radic-val {
            border-top: 1.5px solid currentColor;
            padding: 0 3px;
            margin-top: 1px;
          }
          .match-table {
            width: 100%;
            border-collapse: collapse;
            border: 1.5px solid #000;
            margin-bottom: 6px;
          }
          .match-table th, .match-table td {
            border: 1px solid #000;
            padding: 5px 6px;
            font-size: 12.5px;
          }
          .comp-card-wrap {
            display: flex;
            justify-content: space-between;
            gap: 12px;
            margin-top: 10px;
            margin-bottom: 8px;
          }
          .comp-card {
            flex: 1;
            border: 2px solid #16a34a;
            border-radius: 12px;
            padding: 12px 10px;
            display: flex;
            align-items: center;
            justify-content: space-around;
            background: #ffffff;
            font-size: 15px;
            font-weight: bold;
          }
          .comp-circle {
            width: 34px;
            height: 34px;
            border: 2px solid #16a34a;
            border-radius: 50%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background: #dcfce7;
            color: #15803d;
            font-size: 18px;
            font-weight: bold;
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
            <p style="font-size: 13px; font-weight: bold; color: #000000; margin: 0;">
              نستعن بالله ثم نبدأ بالإجابة على الأسئلة التالية
            </p>
          </div>

          <!-- Question 1: MCQ (11 items) - Answers Highlighted -->
          <div class="question-block">
            <div class="section-title">السؤال الأول : اختر الإجابة الصحيحة من بين الخيارات الآتية : (١١ درجة)</div>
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
          <!-- Question 2: Matching Table - Answers Completed -->
          <div class="question-block">
            <div class="section-title">السؤال الثاني : إجابات العمود المقابل موضحاً الاختيار الصحيح : (٥ درجات)</div>
            <table class="match-table">
              <thead>
                <tr style="background: #f1f5f9; text-align: center; font-weight: bold;">
                  <th style="width: 8%;">الرقم</th>
                  <th style="width: 62%;">العبـارة الرياضيـة</th>
                  <th style="width: 20%;">الإجابـات المقابلـة</th>
                  <th style="width: 10%;">اختيار الرقم</th>
                </tr>
              </thead>
              <tbody>
                ${matchingQuestions.map((q, idx) => `
                  <tr>
                    <td style="text-align: center; font-weight: bold;">${toArabicDigits(q.id)}</td>
                    <td style="font-weight: bold; padding-right: 8px;">${q.questionHtml}</td>
                    <td style="text-align: center; font-weight: bold; background: #f0fdf4;">${matchingAnswers[idx].text}</td>
                    <td style="text-align: center; font-weight: bold; color: #15803d; background: #dcfce7;">
                      ( ${toArabicDigits(matchingAnswers[idx].mapsToQuestion)} )
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <!-- Question 3: Comparison Cards with Answers Filled In -->
          <div class="question-block" style="margin-top: 14px;">
            <div class="section-title">السؤال الثالث : مقارنة الأعداد بوضع الإشارة الصحيحة (&gt; أو &lt; أو =) : (٤ درجات)</div>
            
            <div class="comp-card-wrap">
              ${comparisonCards.map(c => `
                <div class="comp-card">
                  <div>${c.rightValHtml}</div>
                  <div class="comp-circle">${c.correctSymbol}</div>
                  <div>${c.leftValHtml}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Concise explanation notes -->
          <div style="margin-top: 10px; padding: 6px 10px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 4px; font-size: 11.5px; color: #334155;">
            <strong>ملحوظة توضيحية لنموذج الإجابة : </strong>
            • السؤال الثاني: الأرقام المقابلة للإجابات بالترتيب هي: (${matchingAnswers.map(a => toArabicDigits(a.mapsToQuestion)).join(' ، ')}).
            &nbsp;|&nbsp; • السؤال الثالث: الرموز المعتمدة بالترتيب هي (${comparisonCards.map(c => c.correctSymbol).join(' ، ')}).
          </div>

          <!-- Official Answer Key Footer -->
          <div style="margin-top: 16px; padding-top: 6px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 12.5px; font-weight: bold; color: #64748b;">
            تم بحمد الله • نموذج الإجابة
          </div>
        </div>
      </body>
      </html>
    `);
    doc.close();

    iframe.contentWindow?.focus();
    setTimeout(() => {
      iframe.contentWindow?.print();
      document.body.removeChild(iframe);
    }, 500);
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
        .pow {
          white-space: nowrap;
          display: inline-block;
          direction: rtl;
        }
        .pow sup, sup {
          font-size: 0.7em;
          vertical-align: 0.45em;
          font-weight: bold;
          margin-left: 1px;
        }
        .radic {
          display: inline-flex;
          align-items: center;
          white-space: nowrap;
          direction: rtl;
          vertical-align: middle;
        }
        .radic-sym {
          font-size: 1.2em;
          line-height: 1;
        }
        .radic-val {
          border-top: 1.5px solid currentColor;
          padding: 0 3px;
          margin-top: 1px;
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
          pageId="math-g8-ch1"
          subject="الرياضيات"
          grade="الثاني المتوسط"
          time="ساعة ونصف"
          defaultTitle="اختبار الفصل الأول: الأعداد النسبية العام الدراسي 1448 هـ"
          coloredTitlePart="الأعداد النسبية"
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
            السؤال الأول : اختر الإجابة الصحيحة من بين الخيارات الآتية (١١ فقرة)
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
            السؤال الأول : اختر الإجابة الصحيحة من بين الخيارات الآتية : (١١ درجة)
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
            السؤال الثاني : اكتب رقم الإجابة الصحيحة في العمود المقابل (٥ درجات)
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
            السؤال الثاني : اكتب رقم الإجابة الصحيحة في العمود المقابل : (٥ درجات)
          </h2>

          <div
            style={{
              border: "1.5px solid #000",
              borderRadius: "4px",
              overflow: "hidden",
            }}
          >
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f1f5f9", textAlign: "center", fontWeight: "bold" }}>
                  <th style={{ width: "8%", padding: "8px 6px", borderBottom: "1.5px solid #000", borderLeft: "1px solid #cbd5e1" }}>الرقم</th>
                  <th style={{ width: "62%", padding: "8px 12px", borderBottom: "1.5px solid #000", borderLeft: "1px solid #cbd5e1" }}>العبـارة الرياضيـة</th>
                  <th style={{ width: "20%", padding: "8px 12px", borderBottom: "1.5px solid #000", borderLeft: "1px solid #cbd5e1" }}>الإجابـات المقابلـة</th>
                  <th style={{ width: "10%", padding: "8px 6px", borderBottom: "1.5px solid #000" }}>اختيار الرقم</th>
                </tr>
              </thead>
              <tbody>
                {matchingQuestions.map((q, idx) => {
                  const isRevealed = !!matchingState[q.id] || showExplanations;
                  const isLast = idx === matchingQuestions.length - 1;

                  return (
                    <React.Fragment key={q.id}>
                      <tr
                        onClick={() => toggleMatching(q.id)}
                        style={{
                          cursor: "pointer",
                          transition: "background-color 0.15s",
                          borderBottom: isLast && !isRevealed ? "none" : "1px solid #cbd5e1",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = "#fafafa";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                        }}
                      >
                        {/* Number */}
                        <td
                          style={{
                            textAlign: "center",
                            fontWeight: "bold",
                            fontSize: "15.5px",
                            padding: "10px 6px",
                            borderLeft: "1px solid #cbd5e1",
                            background: "#f8fafc",
                          }}
                        >
                          {toArabicDigits(q.id)}
                        </td>

                        {/* Math statement */}
                        <td
                          style={{
                            padding: "10px 14px",
                            fontWeight: "bold",
                            fontSize: "15.5px",
                            borderLeft: "1px solid #cbd5e1",
                          }}
                          dangerouslySetInnerHTML={{ __html: q.questionHtml }}
                        />

                        {/* Opposite option */}
                        <td
                          style={{
                            textAlign: "center",
                            fontWeight: "bold",
                            fontSize: "15.5px",
                            padding: "10px 10px",
                            borderLeft: "1px solid #cbd5e1",
                            background: isRevealed ? "#f0fdf4" : "transparent",
                          }}
                          dangerouslySetInnerHTML={{ __html: matchingAnswers[idx].text }}
                        />

                        {/* Matching number slot */}
                        <td
                          style={{
                            textAlign: "center",
                            fontWeight: "bold",
                            fontSize: "15.5px",
                            padding: "10px 6px",
                            background: isRevealed ? "#dcfce7" : "transparent",
                            color: isRevealed ? "#15803d" : "#64748b",
                          }}
                        >
                          {isRevealed ? `( ${toArabicDigits(matchingAnswers[idx].mapsToQuestion)} )` : "(   )"}
                        </td>
                      </tr>

                      {/* Explanation row */}
                      {isRevealed && (
                        <tr style={{ borderBottom: isLast ? "none" : "1px solid #cbd5e1" }}>
                          <td
                            colSpan={4}
                            style={{
                              padding: "10px 18px",
                              background: "#fffdf5",
                              borderTop: "1px solid #fde68a",
                              fontSize: "14.5px",
                              color: "#451a03",
                              lineHeight: "1.7",
                            }}
                          >
                            <strong style={{ color: "#b45309" }}>شرح حل الفقرة ({toArabicDigits(q.id)}): </strong>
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
        </div>

        {/* Separator Line */}
        <div
          style={{
            borderBottom: "1.5px dotted #94a3b8",
            margin: "24px 0",
          }}
        />

        {/* =================================================================
            السؤال الثالث : ضع إشارة > أو < أو = في الفراغ لتكون الجملة صحيحة (٤ درجات)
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
            السؤال الثالث : ضع إشارة &gt; أو &lt; أو = في الفراغ لتكون الجملة الآتية صحيحة : (٤ درجات)
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "16px",
            }}
          >
            {comparisonCards.map((card) => {
              const isRevealed = !!cardState[card.id] || showExplanations;

              return (
                <div
                  key={card.id}
                  onClick={() => toggleCard(card.id)}
                  title="انقر لإظهار أو إخفاء المقارنة والشرح"
                  style={{
                    border: "2px solid #16a34a",
                    borderRadius: "14px",
                    padding: "16px 14px",
                    background: "#ffffff",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-between",
                    boxShadow: "0 2px 6px rgba(22, 163, 74, 0.08)",
                    transition: "all 0.2s ease-in-out",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 6px 16px rgba(22, 163, 74, 0.16)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow = "0 2px 6px rgba(22, 163, 74, 0.08)";
                  }}
                >
                  {/* Card Values and Circle */}
                  <div
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-around",
                      fontSize: "18px",
                      fontWeight: "bold",
                    }}
                  >
                    <div dangerouslySetInnerHTML={{ __html: card.rightValHtml }} />
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        border: "2px solid #16a34a",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: isRevealed ? "#dcfce7" : "#ffffff",
                        color: isRevealed ? "#15803d" : "transparent",
                        fontSize: "22px",
                        fontWeight: "bold",
                        transition: "all 0.2s",
                      }}
                    >
                      {isRevealed ? card.correctSymbol : ""}
                    </div>
                    <div dangerouslySetInnerHTML={{ __html: card.leftValHtml }} />
                  </div>

                  {/* Mathematical Explanation */}
                  {isRevealed && (
                    <div
                      style={{
                        marginTop: "12px",
                        padding: "8px 10px",
                        background: "#fffdf5",
                        borderTop: "1px solid #fde68a",
                        borderRadius: "0 0 10px 10px",
                        fontSize: "13px",
                        color: "#451a03",
                        textAlign: "center",
                        width: "100%",
                        lineHeight: "1.6",
                      }}
                    >
                      <strong style={{ color: "#b45309" }}>التوضيح: </strong>
                      <span dangerouslySetInnerHTML={{ __html: card.explanation }} />
                    </div>
                  )}
                </div>
              );
            })}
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
