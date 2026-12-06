import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/science-g9-m2")({
  head: () => ({
    meta: [
      { title: "اختبار علوم ثالث متوسط الفترة الثانية 1448 | الفصل الدراسي الأول" },
      {
        name: "description",
        content:
          "اختبار مادة العلوم للصف الثالث المتوسط - الفترة الثانية - الفصل الدراسي الأول للعام الدراسي 1448 هـ",
      },
    ],
  }),
  component: ScienceG9M2Page,
});

/* =========================================================================
   1. HELPER COMPONENTS & SVG DIAGRAMS (HIGH PRECISION FOR SCREEN & PDF)
   ========================================================================= */

// Horizontal Fraction (AGENTS.md mandatory standard)
const SciFraction = ({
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
      lineHeight: "1.15",
    }}
  >
    <span
      style={{
        borderBottom: "1.5px solid currentColor",
        paddingBottom: "2px",
        display: "block",
      }}
    >
      {num}
    </span>
    <span style={{ paddingTop: "2px", display: "block" }}>{den}</span>
  </span>
);

// MCQ Option Circle Badge
const McqBadgeSVG = ({
  letter,
  isHighlighted = false,
  size = 20,
}: {
  letter: string;
  isHighlighted?: boolean;
  size?: number;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    style={{
      display: "inline-block",
      verticalAlign: "middle",
      flexShrink: 0,
      marginLeft: "4px",
    }}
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

// Q2 Atom Model Image Helper (for both React and PDF HTML)
const getAtomModelSVGString = (
  variant: "correct" | "n-orbits" | "mixed-orbits" | "p-orbits",
  width = 110,
  height = 78
) => {
  const srcMap: Record<typeof variant, string> = {
    correct: "/science_m2_assets/g9_q2_atom_a.png",
    "n-orbits": "/science_m2_assets/g9_q2_atom_b.png",
    "mixed-orbits": "/science_m2_assets/g9_q2_atom_c.png",
    "p-orbits": "/science_m2_assets/g9_q2_atom_d.png",
  };
  return `<img src="${srcMap[variant]}" alt="نموذج الذرة" style="width: ${width}px; height: ${height}px; object-fit: contain; display: block; margin: 0 auto;" />`;
};

// Q7 Punnett Square HTML/JSX
const getPunnettTableHTML = (compact = false) => `
  <table dir="ltr" style="border-collapse: collapse; margin: 0 auto; background: #fff; font-family: 'Calibri', sans-serif; font-size: ${
    compact ? "11.5px" : "14px"
  }; font-weight: bold; text-align: center;">
    <tbody>
      <tr>
        <td style="border: 1.3px solid #000; width: ${compact ? "28px" : "38px"}; height: ${compact ? "20px" : "26px"}; background: #f8fafc;"></td>
        <td style="border: 1.3px solid #000; width: ${compact ? "32px" : "42px"}; background: #f1f5f9;">F</td>
        <td style="border: 1.3px solid #000; width: ${compact ? "32px" : "42px"}; background: #f1f5f9;">f</td>
      </tr>
      <tr>
        <td style="border: 1.3px solid #000; height: ${compact ? "20px" : "26px"}; background: #f1f5f9;">F</td>
        <td style="border: 1.3px solid #000;">FF</td>
        <td style="border: 1.3px solid #000;">Ff</td>
      </tr>
      <tr>
        <td style="border: 1.3px solid #000; height: ${compact ? "20px" : "26px"}; background: #f1f5f9;">F</td>
        <td style="border: 1.3px solid #000;">FF</td>
        <td style="border: 1.3px solid #000;">Ff</td>
      </tr>
    </tbody>
  </table>
`;

// Q8 Rutherford Atom Model Image
const getRutherfordSVGString = (width = 115, height = 75) =>
  `<img src="/science_m2_assets/g9_q8_rutherford.png" alt="نموذج ذرة رذرفورد" style="width: ${width}px; height: ${height}px; object-fit: contain; display: block; margin: 0 auto;" />`;

// Q9 Boron-11 Nucleus Image (5p + 6n)
const getBoronNucleusSVGString = (width = 90, height = 74) =>
  `<img src="/science_m2_assets/g9_q9_boron.png" alt="نواة ذرة البورون" style="width: ${width}px; height: ${height}px; object-fit: contain; display: block; margin: 0 auto;" />`;

// Q10 Periodic Table Key Image (Nitrogen - 7 & 14.007)
const getElementKeySVGString = (width = 148, height = 82) =>
  `<img src="/science_m2_assets/g9_q10_nitrogen_key.png" alt="مفتاح عنصر النيتروجين" style="width: ${width}px; height: ${height}px; object-fit: contain; display: block; margin: 0 auto;" />`;

// Q2c Meiosis Metaphase I & Telophase I Images
const getMeiosisMetaphaseISVG = (width = 135, height = 100) =>
  `<img src="/science_m2_assets/g9_q2c_meiosis_meta1.png" alt="الطور الاستوائي الأول" style="width: ${width}px; height: ${height}px; object-fit: contain; display: block; margin: 0 auto;" />`;

const getMeiosisTelophaseISVG = (width = 115, height = 100) =>
  `<img src="/science_m2_assets/g9_q2c_meiosis_telo1.png" alt="الطور النهائي الأول" style="width: ${width}px; height: ${height}px; object-fit: contain; display: block; margin: 0 auto;" />`;

// Q2d Cathode Ray Tube Image
const getCathodeRayTubeSVG = (width = 240, height = 112) =>
  `<img src="/science_m2_assets/g9_q2d_cathode_ray.png" alt="أنبوب الأشعة المهبطية" style="width: ${width}px; height: ${height}px; object-fit: contain; display: block; margin: 0 auto;" />`;

// Q3a Mitosis 5 Stages Horizontal Diagram (RTL titles + high-res cells illustration)
const getMitosisStagesSVG = (isAnswerKey: boolean, width = 620, height = 135) => `
  <div style="width: 100%; max-width: ${width}px; margin: 0 auto; font-family: 'Calibri', sans-serif;">
    <div style="display: grid; grid-template-columns: repeat(5, 1fr); direction: rtl; text-align: center; align-items: end; gap: 4px; margin-bottom: 4px; font-size: ${
      width >= 700 ? "13.5px" : "11.5px"
    }; font-weight: bold; line-height: 1.25;">
      <div style="color: #000000;">الطور التمهيدي</div>
      <div style="color: ${isAnswerKey ? "#dc2626" : "#64748b"};">${
        isAnswerKey ? "الطور الاستوائي" : "الطور ................"
      }</div>
      <div style="color: ${isAnswerKey ? "#dc2626" : "#64748b"};">${
        isAnswerKey ? "الطور الانفصالي" : "الطور ................"
      }</div>
      <div style="color: ${isAnswerKey ? "#dc2626" : "#64748b"};">${
        isAnswerKey ? "الطور النهائي" : "الطور ................"
      }</div>
      <div style="color: ${isAnswerKey ? "#dc2626" : "#64748b"}; font-size: ${
        width >= 700 ? "12px" : "10.5px"
      };">${isAnswerKey ? "الطور النهائي وتكوّن خليتين" : "الطور ................"}</div>
    </div>
    <img src="/science_m2_assets/g9_q3a_mitosis_cells.png" alt="مراحل الانقسام المتساوي" style="width: 100%; max-height: ${Math.max(
      height - 22,
      92
    )}px; object-fit: contain; display: block; margin: 0 auto;" />
  </div>
`;

/* =========================================================================
   2. EXAM DATA (GRADE 9 SCIENCE - PERIOD 2 - 1448 AH)
   Strict adherence to English digits inside ALL chemical formulas & symbols
   Strict adherence to NO theoretical explanations in Science (only approved answers)
   Strict adherence to masculine Arabic phrasing
   ========================================================================= */

interface SciMCQItem {
  id: number;
  questionText: React.ReactNode;
  questionHTML: string;
  options: React.ReactNode[];
  optionsHTML: string[];
  correctIndex: number;
  diagramHTML?: string;
  isDiagramOptions?: boolean;
}

const sciG9M2MCQs: SciMCQItem[] = [
  {
    id: 1,
    questionText: "١) الحمض النووي الذي يحمل الشفرة الوراثية من النواة إلى الرايبوسومات:",
    questionHTML: "١) الحمض النووي الذي يحمل الشفرة الوراثية من النواة إلى الرايبوسومات:",
    options: [
      <span dir="ltr">DNA</span>,
      <span dir="ltr">RNA</span>,
      <span dir="ltr">
        CO<sub>2</sub>
      </span>,
      <span dir="ltr">
        C<sub>6</sub>H<sub>12</sub>O<sub>2</sub>
      </span>,
    ],
    optionsHTML: [
      '<span dir="ltr">DNA</span>',
      '<span dir="ltr">RNA</span>',
      '<span dir="ltr">CO<sub>2</sub></span>',
      '<span dir="ltr">C<sub>6</sub>H<sub>12</sub>O<sub>2</sub></span>',
    ],
    correctIndex: 1, // ب) RNA
  },
  {
    id: 2,
    questionText: (
      <span>
        ٢) أي نموذج يبين الوضع الصحيح للبروتونات (<span dir="ltr">P⁺</span>) والإلكترونات (
        <span dir="ltr">e⁻</span>) والنيوترونات (<span dir="ltr">n</span>) في الذرة؟
      </span>
    ),
    questionHTML:
      '٢) أي نموذج يبين الوضع الصحيح للبروتونات (<span dir="ltr">P⁺</span>) والإلكترونات (<span dir="ltr">e⁻</span>) والنيوترونات (<span dir="ltr">n</span>) في الذرة؟',
    options: [
      <div dangerouslySetInnerHTML={{ __html: getAtomModelSVGString("correct", 104, 70) }} />,
      <div dangerouslySetInnerHTML={{ __html: getAtomModelSVGString("n-orbits", 104, 70) }} />,
      <div dangerouslySetInnerHTML={{ __html: getAtomModelSVGString("mixed-orbits", 104, 70) }} />,
      <div dangerouslySetInnerHTML={{ __html: getAtomModelSVGString("p-orbits", 104, 70) }} />,
    ],
    optionsHTML: [
      getAtomModelSVGString("correct", 82, 54),
      getAtomModelSVGString("n-orbits", 82, 54),
      getAtomModelSVGString("mixed-orbits", 82, 54),
      getAtomModelSVGString("p-orbits", 82, 54),
    ],
    correctIndex: 0, // أ
    isDiagramOptions: true,
  },
  {
    id: 3,
    questionText: (
      <span>
        ٣) تتضاعف الكروموسومات عندما يتضاعف <span dir="ltr">DNA</span> في الخلية، في أي جزء من الخلية يحدث ذلك؟
      </span>
    ),
    questionHTML:
      '٣) تتضاعف الكروموسومات عندما يتضاعف <span dir="ltr">DNA</span> في الخلية، في أي جزء من الخلية يحدث ذلك؟',
    options: ["في الميتوكوندريا", "في السيتوبلازم", "داخل النواة", "خارج النواة"],
    optionsHTML: ["في الميتوكوندريا", "في السيتوبلازم", "داخل النواة", "خارج النواة"],
    correctIndex: 2, // جـ) داخل النواة
  },
  {
    id: 4,
    questionText: "٤) تتكون نواة الذرة من .....",
    questionHTML: "٤) تتكون نواة الذرة من .....",
    options: ["البروتونات والنيترونات", "البروتونات", "النيترونات", "الإلكترونات"],
    optionsHTML: ["البروتونات والنيترونات", "البروتونات", "النيترونات", "الإلكترونات"],
    correctIndex: 0, // أ) البروتونات والنيترونات
  },
  {
    id: 5,
    questionText: "٥) في الانقسام المتساوي تتضاعف الكروموسومات خلال دورة الخلية في الطور ........:",
    questionHTML: "٥) في الانقسام المتساوي تتضاعف الكروموسومات خلال دورة الخلية في الطور ........:",
    options: ["الاستوائي", "الانفصالي", "البيني", "النهائي"],
    optionsHTML: ["الاستوائي", "الانفصالي", "البيني", "النهائي"],
    correctIndex: 2, // جـ) البيني
  },
  {
    id: 6,
    questionText: "٦) ما الحمض النووي الذي يحمل الشفرة الوراثية من النواة إلى الرايبوسومات؟",
    questionHTML: "٦) ما الحمض النووي الذي يحمل الشفرة الوراثية من النواة إلى الرايبوسومات؟",
    options: [
      <span dir="ltr">DNA</span>,
      <span dir="ltr">RNA</span>,
      "البروتين",
      "الجين",
    ],
    optionsHTML: ['<span dir="ltr">DNA</span>', '<span dir="ltr">RNA</span>', "البروتين", "الجين"],
    correctIndex: 1, // ب) RNA
  },
  {
    id: 7,
    questionText: "٧) ما الطرز الشكلية الظاهرة في الأبناء في مربع بانيت الذي أمامك؟",
    questionHTML: "٧) ما الطرز الشكلية الظاهرة في الأبناء في مربع بانيت الذي أمامك؟",
    options: [
      "كل فرد له صفة تختلف عن الآخر",
      "نصفها سائد ونصفها متنحي",
      "جميعها متنحية",
      "جميعها سائدة",
    ],
    optionsHTML: [
      "كل فرد له صفة تختلف عن الآخر",
      "نصفها سائد ونصفها متنحي",
      "جميعها متنحية",
      "جميعها سائدة",
    ],
    correctIndex: 3, // د) جميعها سائدة
    diagramHTML: getPunnettTableHTML(true),
  },
  {
    id: 8,
    questionText: "٨) الشكل التالي يمثل تصور العالم ............... للذرة:",
    questionHTML: "٨) الشكل التالي يمثل تصور العالم ............... للذرة:",
    options: ["رذرفورد", "دالتون", "طومسون", "وليام كروكس"],
    optionsHTML: ["رذرفورد", "دالتون", "طومسون", "وليام كروكس"],
    correctIndex: 0, // أ) رذرفورد
    diagramHTML: getRutherfordSVGString(95, 62),
  },
  {
    id: 9,
    questionText:
      "٩) مستعيناً بالشكل التالي: إذا كان العدد الذري للبورون ٥ فإن نظير بورون-١١ يتكون من:",
    questionHTML:
      "٩) مستعيناً بالشكل التالي: إذا كان العدد الذري للبورون ٥ فإن نظير بورون-١١ يتكون من:",
    options: ["٥ نيترونات", "١١ إلكتروناً", "٥ بروتونات", "٥ بروتونات ٦ نيترونات"],
    optionsHTML: ["٥ نيترونات", "١١ إلكتروناً", "٥ بروتونات", "٥ بروتونات ٦ نيترونات"],
    correctIndex: 3, // د) 5 بروتونات 6 نيترونات
    diagramHTML: getBoronNucleusSVGString(72, 58),
  },
  {
    id: 10,
    questionText:
      "١٠) يوضح الشكل مفتاح العنصر من الجدول الدوري، أي الأرقام (خارج الشكل) تشير إلى العدد الذري؟",
    questionHTML:
      "١٠) يوضح الشكل مفتاح العنصر من الجدول الدوري، أي الأرقام (خارج الشكل) تشير إلى العدد الذري؟",
    options: ["١", "٢", "٣", "٤"],
    optionsHTML: ["١", "٢", "٣", "٤"],
    correctIndex: 1, // ب) 2 -> 7
    diagramHTML: getElementKeySVGString(130, 68),
  },
  {
    id: 11,
    questionText: "١١) الذرة كرة من الشحنات الموجبة تنغمس فيها إلكترونات سالبة:",
    questionHTML: "١١) الذرة كرة من الشحنات الموجبة تنغمس فيها إلكترونات سالبة:",
    options: ["تصور دالتون", "نموذج رذرفورد", "نموذج طومسون", "نموذج بور"],
    optionsHTML: ["تصور دالتون", "نموذج رذرفورد", "نموذج طومسون", "نموذج بور"],
    correctIndex: 2, // جـ) نموذج طومسون
  },
  {
    id: 12,
    questionText: "١٢) تصطف أزواج الكروماتيدات في منتصف الخلية في:",
    questionHTML: "١٢) تصطف أزواج الكروماتيدات في منتصف الخلية في:",
    options: ["الدور الاستوائي", "الدور البيني", "الدور التمهيدي", "الدور الانفصالي"],
    optionsHTML: ["الدور الاستوائي", "الدور البيني", "الدور التمهيدي", "الدور الانفصالي"],
    correctIndex: 0, // أ) الدور الاستوائي
  },
];

// Question 2 - Part A: Correct the bracketed word
const q2Corrections = [
  {
    id: 1,
    statementJSX: (
      <span>
        <span dir="ltr">mRNA</span> يُسمى <strong>(الناقل)</strong> ويلعب دوراً مهمّاً في بناء البروتينات.
      </span>
    ),
    statementHTML:
      '<span dir="ltr">mRNA</span> يُسمى <strong>(الناقل)</strong> ويلعب دوراً مهمّاً في بناء البروتينات.',
    correction: "الرسول",
  },
  {
    id: 2,
    statementJSX: (
      <span>
        عنصر <strong>(الأكسجين)</strong> هو العنصر الأساسي الذي يساعد النبات على تكوين البروتينات والنمو السليم.
      </span>
    ),
    statementHTML:
      "عنصر <strong>(الأكسجين)</strong> هو العنصر الأساسي الذي يساعد النبات على تكوين البروتينات والنمو السليم.",
    correction: "النيتروجين",
  },
  {
    id: 3,
    statementJSX: (
      <span>
        <strong>(البروتون)</strong> جسيم متعادل الشحنة في النواة.
      </span>
    ),
    statementHTML: "<strong>(البروتون)</strong> جسيم متعادل الشحنة في النواة.",
    correction: "النيوترون",
  },
  {
    id: 4,
    statementJSX: (
      <span>
        الإلكترونات جسيمات <strong>(موجبة)</strong> الشحنة.
      </span>
    ),
    statementHTML: "الإلكترونات جسيمات <strong>(موجبة)</strong> الشحنة.",
    correction: "سالبة",
  },
  {
    id: 5,
    statementJSX: (
      <span>
        الصفة النقية تكون <strong>(مختلفة)</strong> الجينات.
      </span>
    ),
    statementHTML: "الصفة النقية تكون <strong>(مختلفة)</strong> الجينات.",
    correction: "متماثلة",
  },
  {
    id: 6,
    statementJSX: (
      <span>
        القطب الموجب الشحنة ويُسمى المصعد <strong>(الكاثود)</strong>.
      </span>
    ),
    statementHTML: "القطب الموجب الشحنة ويُسمى المصعد <strong>(الكاثود)</strong>.",
    correction: "الأنود",
  },
];

// Question 2 - Part B: One example
const q2Examples = [
  {
    id: 1,
    prompt: "١. مخلوق حي يتكاثر لاجنسياً:",
    answer: "الهيدرا",
  },
  {
    id: 2,
    prompt: "٢. من أنواع النقل السلبي التي تعتمد على طبيعة المادة المنتقلة عبر الغشاء البلازمي:",
    answer: "الانتشار",
  },
];

// Question 3 - Part C: Mitosis vs Meiosis Comparison
const q3ComparisonRows = [
  {
    aspect: "أين يحدث",
    mitosis: "في الخلايا الجسدية",
    meiosis: "في الخلايا التناسلية",
  },
  {
    aspect: "الهدف منه",
    mitosis: "النمو، وتعويض الخلايا التالفة",
    meiosis: "إنتاج الأمشاج (الخلايا الجنسية)، والحفاظ على ثبات عدد الكروموسومات",
  },
  {
    aspect: "عدد الكروموسومات في كل خلية",
    mitosis: "٤٦ كروموسوماً",
    meiosis: "٢٣ كروموسوماً",
  },
];

// Question 4 - Part A: Choose with justification
const q4Justify = [
  {
    id: 1,
    question: "١. تعتبر الطفرة التي تحملها خلايا جلد شخص إلى أبنائه:",
    optA: "(أ) وراثية",
    optB: "(ب) غير وراثية",
    correctOpt: "B",
    justification: "لأن الطفرة حدثت في خلايا جسدية، والطفرات الجسدية لا تنتقل من الآباء إلى الأبناء.",
  },
  {
    id: 2,
    question: "٢. عند زيادة العدد الذري بمقدار ١ وعدم تغير العدد الكتلي يؤدي إلى إنتاج جسيم:",
    optA: "(أ) ألفا",
    optB: "(ب) بيتا",
    correctOpt: "B",
    justification:
      "في جسيم بيتا يصبح النيوترون غير مستقر وينقسم إلى بروتون وإلكترون، يتحرر الإلكترون (جسيم بيتا) مع كمية عالية من الطاقة، أما البروتون فيبقى داخل النواة.",
  },
];

// Question 4 - Part B: Scientific Terms
const q4Terms = [
  {
    id: 1,
    definition: "عملية انتقال الجزيئات من الأماكن ذات التركيز المرتفع إلى الأماكن ذات التركيز المنخفض.",
    term: "الانتشار",
  },
  {
    id: 2,
    definition: "انتقال الصفات الوراثية من الآباء إلى الأبناء.",
    term: "الوراثة",
  },
  {
    id: 3,
    definition: "ذرات العنصر نفسه التي لها أعداد نيوترونات مختلفة.",
    term: "النظائر",
  },
  {
    id: 4,
    definition: "الصفات المظهرية للمخلوق الحي وسلوكه الناتجة عن الطرز الجينية.",
    term: "الطرز الشكلية",
  },
  {
    id: 5,
    definition: "جسيم غير مشحون في نواة الذرة وكتلته تساوي كتلة البروتون.",
    term: "النيوترون",
  },
];

// Question 5 - Part A: Fill in the blanks
const q5Blanks = [
  {
    id: 1,
    before: "انتقال الصفات الوراثية من الآباء إلى الأبناء",
    answer: "الوراثة",
    after: ".",
  },
  {
    id: 2,
    before: "ذرات لنفس العنصر ولكنها تختلف في عدد النيوترونات",
    answer: "النظائر",
    after: ".",
  },
  {
    id: 3,
    before: "من استخدامات النظائر المشعة",
    answer: "تشخيص وعلاج بعض الأمراض",
    middle: "و",
    answer2: "تحديد عمر الصخور",
    after: ".",
  },
  {
    id: 4,
    before: "كل عمود في الجدول الدوري للعناصر يمثل",
    answer: "مجموعة",
    middle: "وكل صف يمثل",
    answer2: "دورة",
    after: ".",
  },
];

/* =========================================================================
   3. PDF GENERATION LOGIC (BALANCED 3 PAGES - 10mm ALL-SIDES MARGINS)
   ========================================================================= */

function generateScienceG9M2PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار.");
    return;
  }

  const titleSuffix = isAnswerKey ? "نموذج الإجابة" : "الأسئلة";

  const renderBadgeSVGHTML = (letter: string, highlight: boolean, size = 14) => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" style="display: inline-block; vertical-align: middle; flex-shrink: 0; margin-left: 3px;">
      <circle cx="12" cy="12" r="10.5" fill="${highlight ? "#16a34a" : "#ffffff"}" stroke="${
        highlight ? "#16a34a" : "#000000"
      }" stroke-width="1.5" />
      <text x="12" y="12.8" text-anchor="middle" dominant-baseline="central" fill="${
        highlight ? "#ffffff" : "#000000"
      }" font-size="13" font-weight="bold" font-family="'Calibri', sans-serif">${letter}</text>
    </svg>
  `;

  const renderPDFHeader = () => `
    <table style="width: 100%; border-collapse: collapse; border: 1.5px solid #000000; font-family: 'Calibri', sans-serif; text-align: center; margin-bottom: 5px;">
      <tbody>
        <tr>
          <td style="width: 25%; border: 1.5px solid #000000; padding: 3px; vertical-align: middle; line-height: 1.3; font-size: 11.5px; font-weight: bold; text-align: center;" rowspan="3">
            <div>المملكة العربية السعودية</div>
            <div>وزارة التعليم</div>
            <div>إدارة تعليم .........</div>
            <div>مدرسة ....................</div>
          </td>
          <td style="width: 50%; border: 1.5px solid #000000; padding: 3px; vertical-align: middle; text-align: center;" rowspan="3">
            <img src="/loog.png" alt="Vision 2030" style="display: block; margin: 0 auto 2px auto; max-width: 82px; height: auto;" />
            <div style="text-decoration: underline; font-weight: bold; font-size: 13px;">
              اختبار مادة العلوم: <span style="color: red;">الفترة الثانية</span> العام الدراسي 1448 هـ
            </div>
            ${
              isAnswerKey
                ? `<div style="display: inline-block; margin-top: 2px; padding: 1px 12px; border: 1px solid #16a34a; font-weight: bold; border-radius: 3px; background: #dcfce7; color: #15803d; font-size: 11px;">[ نموذج الإجابة ]</div>`
                : ""
            }
          </td>
          <td style="width: 25%; border: 1.5px solid #000000; padding: 3px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 11.5px;">
            المادة: علوم
          </td>
        </tr>
        <tr>
          <td style="border: 1.5px solid #000000; padding: 3px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 11.5px;">
            الصف: الثالث المتوسط
          </td>
        </tr>
        <tr>
          <td style="border: 1.5px solid #000000; padding: 3px 8px; text-align: right; vertical-align: middle; font-weight: bold; font-size: 11.5px;">
            الزمن: ......
          </td>
        </tr>
      </tbody>
    </table>
  `;

  const renderMCQItemPDF = (q: SciMCQItem) => `
    <div class="mcq-box">
      <div class="mcq-question-bar" style="justify-content: space-between; gap: 6px;">
        <span style="flex: 1;">${q.questionHTML}</span>
        ${q.diagramHTML ? `<div style="flex-shrink: 0;">${q.diagramHTML}</div>` : ""}
      </div>
      <div class="mcq-options-grid" style="grid-template-columns: repeat(4, 1fr);">
        ${q.optionsHTML
          .map((opt, idx) => {
            const isCorrect = idx === q.correctIndex;
            const optHighlight = isAnswerKey && isCorrect;
            const letter = ["أ", "ب", "جـ", "د"][idx];
            return `
              <div class="mcq-option" style="
                border-right: ${idx !== 0 ? "1px solid #cbd5e1" : "none"};
                background: ${optHighlight ? "#dcfce7" : "transparent"};
                color: ${optHighlight ? "#15803d" : "#000000"};
                font-weight: ${optHighlight ? "bold" : "normal"};
              ">
                ${renderBadgeSVGHTML(letter, optHighlight, 14)}
                <span>${opt}</span>
              </div>
            `;
          })
          .join("")}
      </div>
    </div>
  `;

  const html = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>اختبار علوم ثالث متوسط - الفترة الثانية - ${titleSuffix}</title>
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
      font-size: 12.5px;
      line-height: 1.3;
      color: #000000;
      background-color: #ffffff;
      direction: rtl;
    }
    .page-container {
      width: 210mm;
      min-height: 297mm;
      height: 297mm;
      padding: 10mm;
      box-sizing: border-box;
      position: relative;
      background: #ffffff;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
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
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 4px;
      margin-bottom: 4px;
      padding-bottom: 2px;
      border-bottom: 1.5px solid #000000;
    }
    .section-title {
      font-size: 13px;
      font-weight: bold;
      color: #000000;
      margin: 0;
    }
    .grade-badge {
      display: inline-flex;
      border: 1.2px solid #000000;
      border-radius: 3px;
      overflow: hidden;
      font-size: 10.5px;
      font-weight: bold;
    }
    .grade-label {
      background: #f1f5f9;
      padding: 1px 6px;
      border-left: 1.2px solid #000000;
    }
    .grade-value {
      padding: 1px 7px;
    }
    .mcq-box {
      border: 1px solid #000000;
      border-radius: 4px;
      margin-bottom: 4px;
      page-break-inside: avoid !important;
      break-inside: avoid !important;
      overflow: hidden;
    }
    .mcq-question-bar {
      background: #f1f5f9;
      padding: 3px 7px;
      font-weight: bold;
      font-size: 11.8px;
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
      padding: 2.5px 4px;
      font-size: 11.3px;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      gap: 4px;
      text-align: center;
      direction: rtl;
    }
    .custom-table {
      width: 100%;
      border-collapse: collapse;
      margin: 4px 0;
      font-size: 11.5px;
    }
    .custom-table tr {
      page-break-inside: avoid !important;
      break-inside: avoid !important;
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
    .prompt-box {
      border: 1px solid #000000;
      border-radius: 4px;
      background: #ffffff;
      margin-top: 4px;
      padding: 5px 8px;
      page-break-inside: avoid !important;
      break-inside: avoid !important;
    }
    .sub-q-title {
      font-weight: bold;
      font-size: 12px;
      color: #000000;
      margin-bottom: 3px;
      text-decoration: underline;
    }
    .ans-inline {
      color: #15803d;
      font-weight: bold;
      background: #dcfce7;
      padding: 0 6px;
      border-radius: 3px;
    }
    .frac {
      display: inline-flex;
      flex-direction: column;
      vertical-align: middle;
      text-align: center;
      padding: 0 4px;
      font-size: 0.95em;
      line-height: 1.1;
    }
    .frac-top {
      border-bottom: 1.2px solid currentColor;
      padding-bottom: 1px;
      display: block;
    }
    .frac-bot {
      padding-top: 1px;
      display: block;
    }
    .footer-bar {
      margin-top: 4px;
      padding-top: 4px;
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
  <!-- PAGE 1: OFFICIAL HEADER + QUESTION 1 (MCQs 1 TO 12)                       -->
  <!-- ========================================================================= -->
  <div class="page-container">
    <div class="page-content">
      ${renderPDFHeader()}

      <div class="section-header">
        <h3 class="section-title">السؤال الأول : اختر الإجابة الصحيحة فيما يأتي :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٦</span>
        </div>
      </div>

      ${sciG9M2MCQs.map(renderMCQItemPDF).join("")}
    </div>

    <div class="footer-bar">
      <span>اختبار مادة العلوم - الصف الثالث المتوسط - الفصل الدراسي الأول</span>
      <span>الصفحة ( ١ ) من ( ٣ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 2: QUESTION 2 (CORRECTIONS, EXAMPLES, MEIOSIS, CRT) + QUESTION 3     -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- Question 2 Header -->
      <div class="section-header" style="margin-top: 0;">
        <h3 class="section-title">السؤال الثاني : أجب عن الأسئلة التالية :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٦</span>
        </div>
      </div>

      <!-- Q2 Part A: Table -->
      <div class="sub-q-title">( أ ) صوّب الكلمة التي بين الأقواس في كل عبارة مما يلي :</div>
      <table class="custom-table">
        <tr>
          <th style="width: 6%;">م</th>
          <th style="width: 72%;">العبارة</th>
          <th style="width: 22%;">التصويب</th>
        </tr>
        ${q2Corrections
          .map(
            (c) => `
          <tr>
            <td>${c.id}</td>
            <td style="text-align: right;">${c.statementHTML}</td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#000000"}; background: ${
              isAnswerKey ? "#fef2f2" : "transparent"
            };">
              ${isAnswerKey ? c.correction : "...................."}
            </td>
          </tr>
        `
          )
          .join("")}
      </table>

      <!-- Q2 Part B & C side-by-side / compact -->
      <div class="prompt-box">
        <div class="sub-q-title">( ب ) اذكر مثالاً واحداً فقط على كل مما يلي :</div>
        <div style="font-size: 11.5px; line-height: 1.45;">
          ${q2Examples
            .map(
              (ex) => `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px;">
              <span>${ex.prompt}</span>
              <span style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
                ${isAnswerKey ? ex.answer : ".............................."}
              </span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <!-- Q2 Part C: Meiosis Phases -->
      <div class="prompt-box">
        <div class="sub-q-title">( جـ ) اكتب اسم الطور الذي يمثله كل شكل من أطوار الانقسام المنصّف تحت كل شكل :</div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; text-align: center;">
          <div>
            ${getMeiosisMetaphaseISVG(110, 82)}
            <div style="margin-top: 2px; font-weight: bold; font-size: 11.5px; color: ${
              isAnswerKey ? "#dc2626" : "#000"
            };">
              ${isAnswerKey ? "الطور الاستوائي الأول" : ".............................."}
            </div>
          </div>
          <div>
            ${getMeiosisTelophaseISVG(96, 82)}
            <div style="margin-top: 2px; font-weight: bold; font-size: 11.5px; color: ${
              isAnswerKey ? "#dc2626" : "#000"
            };">
              ${isAnswerKey ? "الطور النهائي الأول" : ".............................."}
            </div>
          </div>
        </div>
      </div>

      <!-- Q2 Part D: Cathode Ray Tube -->
      <div class="prompt-box">
        <div class="sub-q-title">( د ) أجب حسب المطلوب منك :</div>
        <div style="display: flex; align-items: center; gap: 12px;">
          <div style="flex: 1; font-size: 11.5px; line-height: 1.5;">
            <div>
              <strong>١- ما اسم العالم الذي قام بإجراء هذه التجربة؟</strong><br />
              <span style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
                ${isAnswerKey ? "طومسون" : "........................................"}
              </span>
            </div>
            <div style="margin-top: 4px;">
              <strong>٢- لماذا أُطلق على هذا الأنبوب (أنبوب الأشعة المهبطية)؟</strong><br />
              <span style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
                ${isAnswerKey ? "لأن هذه الأشعة تنتج عن المهبط (الكاثود)." : "............................................................"}
              </span>
            </div>
          </div>
          <div style="flex-shrink: 0;">
            ${getCathodeRayTubeSVG(195, 92)}
          </div>
        </div>
      </div>

      <!-- Question 3 Header -->
      <div class="section-header" style="margin-top: 8px;">
        <h3 class="section-title">السؤال الثالث : الانقسام الخلوي والمقارنة :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤</span>
        </div>
      </div>

      <!-- Q3 Part A: Mitosis diagram -->
      <div class="prompt-box">
        <div class="sub-q-title">( أ ) اكتب مراحل الانقسام المتساوي على الرسم :</div>
        ${getMitosisStagesSVG(isAnswerKey, 610, 124)}
      </div>

      <!-- Q3 Part B: Why nuclear envelope disappears -->
      <div class="prompt-box">
        <div style="font-size: 11.5px; line-height: 1.45;">
          <strong>( ب ) لماذا يُعدّ اختفاء الغلاف النووي مهماً خلال عملية الانقسام المتساوي؟</strong>
          <div style="margin-top: 2px; font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
            ${
              isAnswerKey
                ? "لتتحرك الكروموسومات بحرية داخل الخلية وتكوّن الخيوط المغزلية."
                : "...................................................................................................................."
            }
          </div>
        </div>
      </div>

      <!-- Q3 Part C: Comparison Table -->
      <div class="sub-q-title" style="margin-top: 4px;">( جـ ) قارن بين الانقسام المتساوي والانقسام المنصف حسب الجدول التالي :</div>
      <table class="custom-table">
        <tr>
          <th style="width: 24%;">وجه المقارنة</th>
          <th style="width: 34%;">الانقسام المتساوي</th>
          <th style="width: 42%;">الانقسام المنصف (الاختزالي)</th>
        </tr>
        ${q3ComparisonRows
          .map(
            (r) => `
          <tr>
            <td style="font-weight: bold; background: #f8fafc;">${r.aspect}</td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
              ${isAnswerKey ? r.mitosis : "...................."}
            </td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
              ${isAnswerKey ? r.meiosis : "...................."}
            </td>
          </tr>
        `
          )
          .join("")}
      </table>

    </div>

    <div class="footer-bar">
      <span>اختبار مادة العلوم - الصف الثالث المتوسط - الفصل الدراسي الأول</span>
      <span>الصفحة ( ٢ ) من ( ٣ )</span>
    </div>
  </div>

  <!-- ========================================================================= -->
  <!-- PAGE 3: QUESTION 4 + QUESTION 5 + MANDATORY CLOSING FOOTER                -->
  <!-- ========================================================================= -->
  <div class="page-container page-break">
    <div class="page-content">

      <!-- Question 4 Header -->
      <div class="section-header" style="margin-top: 0;">
        <h3 class="section-title">السؤال الرابع :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤.٥</span>
        </div>
      </div>

      <!-- Q4 Part A: Choose with justification -->
      <div class="prompt-box">
        <div class="sub-q-title">( أ ) اختر الإجابة الصحيحة في الأسئلة التالية مع التبرير :</div>
        ${q4Justify
          .map(
            (item) => `
          <div style="margin-bottom: 8px; padding-bottom: 6px; border-bottom: 1px dashed #cbd5e1; font-size: 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;">
              <strong>${item.question}</strong>
              <span style="white-space: nowrap;">
                <span style="${
                  isAnswerKey && item.correctOpt === "A"
                    ? "border: 1.5px solid #16a34a; background: #dcfce7; color: #15803d; padding: 1px 8px; border-radius: 4px; font-weight: bold;"
                    : ""
                }">${item.optA}</span>
                &nbsp;&nbsp;
                <span style="${
                  isAnswerKey && item.correctOpt === "B"
                    ? "border: 1.5px solid #16a34a; background: #dcfce7; color: #15803d; padding: 1px 8px; border-radius: 4px; font-weight: bold;"
                    : ""
                }">${item.optB}</span>
              </span>
            </div>
            <div style="margin-top: 4px;">
              <strong>برر اختيارك :</strong>
              <span style="color: ${isAnswerKey ? "#dc2626" : "#64748b"}; font-weight: bold;">
                ${
                  isAnswerKey
                    ? item.justification
                    : "................................................................................................................"
                }
              </span>
            </div>
          </div>
        `
          )
          .join("")}
      </div>

      <!-- Q4 Part B: Scientific Terms -->
      <div class="prompt-box">
        <div class="sub-q-title">( ب ) اكتب المصطلح العلمي المناسب للعبارات الآتية :</div>
        <div style="font-size: 12px; line-height: 1.65;">
          ${q4Terms
            .map(
              (t) => `
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span>${t.id}. ${t.definition}</span>
              <span style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"}; white-space: nowrap;">
                ( ${isAnswerKey ? t.term : "........................"} )
              </span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <!-- Question 5 Header -->
      <div class="section-header" style="margin-top: 10px;">
        <h3 class="section-title">السؤال الخامس : أجب عن الأسئلة التالية :</h3>
        <div class="grade-badge">
          <span class="grade-label">الدرجة</span>
          <span class="grade-value">٤.٥</span>
        </div>
      </div>

      <!-- Q5 Part A: Fill blanks -->
      <div class="prompt-box">
        <div class="sub-q-title">( أ ) أكمل الفراغات التالية :</div>
        <div style="font-size: 12px; line-height: 1.7;">
          ${q5Blanks
            .map(
              (b) => `
            <div>
              ${b.id}- ${b.before}
              <span style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
                ${isAnswerKey ? b.answer : "...................."}
              </span>
              ${
                b.middle
                  ? `${b.middle} <span style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">${
                      isAnswerKey ? b.answer2 : "...................."
                    }</span>`
                  : ""
              }
              ${b.after}
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <!-- Q5 Part B: Isotope Table (English digits in chemical formula 6C12) -->
      <div class="prompt-box">
        <div class="sub-q-title">( ب ) أكمل الجدول التالي :</div>
        <table class="custom-table">
          <tr>
            <th style="width: 18%;">النظير</th>
            <th style="width: 18%;">العدد الذري</th>
            <th style="width: 20%;">عدد النيوترونات</th>
            <th style="width: 18%;">عدد الكتلة</th>
            <th style="width: 26%;">اسم النظير</th>
          </tr>
          <tr>
            <td style="font-weight: bold; font-size: 14px;" dir="ltr">
              <sup>6</sup>C<sub>12</sub>
            </td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
              ${isAnswerKey ? "٦" : "......"}
            </td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
              ${isAnswerKey ? "٦" : "......"}
            </td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
              ${isAnswerKey ? "١٢" : "......"}
            </td>
            <td style="font-weight: bold; color: ${isAnswerKey ? "#dc2626" : "#64748b"};">
              ${isAnswerKey ? "الكربون-١٢" : "............"}
            </td>
          </tr>
        </table>
      </div>

      <!-- Q5 Part C: Carbon-14 Half-Life Calculation (Horizontal Fractions) -->
      <div class="prompt-box">
        <div style="font-size: 12px; font-weight: bold; margin-bottom: 6px;">
          ( جـ ) إذا كان عمر النصف لنظير الكربون-١٤ هو ٥٧٣٠ سنة، فإذا بدأ ١٠٠ جم منه في التحلل فكم يتبقى منه بعد ١٧١٩٠ سنة؟
        </div>
        ${
          isAnswerKey
            ? `
          <div style="font-size: 12px; font-weight: bold; color: #dc2626; line-height: 2;">
            <div>
              عدد فترات عمر النصف =
              <span class="frac"><span class="frac-top">المدة الزمنية</span><span class="frac-bot">فترة عمر النصف</span></span>
              =
              <span class="frac"><span class="frac-top">١٧١٩٠</span><span class="frac-bot">٥٧٣٠</span></span>
              = ٣ فترات
            </div>
            <div>
              الكتلة المتبقية =
              <span class="frac"><span class="frac-top">الكتلة في البداية</span><span class="frac-bot">٢<sup>عدد فترات عمر النصف</sup></span></span>
              =
              <span class="frac"><span class="frac-top">١٠٠</span><span class="frac-bot">٢<sup>٣</sup></span></span>
              =
              <span class="frac"><span class="frac-top">١٠٠</span><span class="frac-bot">٨</span></span>
              = <span class="ans-inline">١٢.٥ جم</span>
            </div>
          </div>
        `
            : `
          <div style="height: 44px; border-bottom: 1px dashed #cbd5e1;"></div>
          <div style="height: 40px; border-bottom: 1px dashed #cbd5e1;"></div>
        `
        }
      </div>

    </div>

    <!-- Mandatory Exam Ending Footer Note -->
    <div class="footer-bar">
      <span>${
        isAnswerKey
          ? "تم بحمد الله • نموذج الإجابة"
          : "انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح"
      }</span>
      <span>الصفحة ( ٣ ) من ( ٣ )</span>
    </div>
  </div>

</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}

/* =========================================================================
   4. MAIN INTERACTIVE REACT COMPONENT
   ========================================================================= */

function ScienceG9M2Page() {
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
          UNIFIED FLOATING ACTION BUTTONS STACK (AGENTS.md Standard)
          ================================================================= */}
      {/* 1. Green button: Download Answer Key PDF (bottom: 288px) */}
      <button
        onClick={() => generateScienceG9M2PDF(true)}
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
        onClick={() => generateScienceG9M2PDF(false)}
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

      {/* 4. Audio Player (bottom: 104px, right: 16px - minimized by default per AGENTS.md) */}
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
        {/* Official Exam Header */}
        <ExamHeader
          pageId="science-g9-m2"
          subject="علوم"
          grade="الثالث المتوسط"
          time="......"
          defaultTitle="اختبار مادة العلوم: الفترة الثانية العام الدراسي 1448 هـ"
          coloredTitlePart="الفترة الثانية"
        />

        {/* Separator Line */}
        <div style={{ borderBottom: "2px solid #000000", margin: "20px 0" }} />

        {/* =================================================================
            السؤال الأول : اختر الإجابة الصحيحة (٦ درجات)
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "16px",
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
              السؤال الأول : اختر الإجابة الصحيحة فيما يأتي :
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
              <div style={{ padding: "4px 16px" }}>٦</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {sciG9M2MCQs.map((q) => {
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
                  {/* Question Bar (Strictly NO answer badge inside question bar per AGENTS.md Rule 8) */}
                  <div
                    style={{
                      background: "#f1f5f9",
                      padding: "10px 14px",
                      fontWeight: "bold",
                      fontSize: "15.5px",
                      borderBottom: "1px solid #cbd5e1",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                    }}
                  >
                    <span style={{ flex: 1 }}>{q.questionText}</span>
                    {q.diagramHTML && (
                      <div
                        style={{ flexShrink: 0 }}
                        dangerouslySetInnerHTML={{ __html: q.diagramHTML }}
                      />
                    )}
                  </div>

                  {/* Options Grid (RTL 4 columns with border-right separation for idx !== 0) */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(4, 1fr)",
                      background: "#ffffff",
                      direction: "rtl",
                    }}
                  >
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = optIdx === q.correctIndex;
                      const isHighlighted = isRevealed && isCorrect;

                      return (
                        <div
                          key={optIdx}
                          style={{
                            padding: q.isDiagramOptions ? "10px 8px" : "9px 10px",
                            textAlign: "center",
                            borderRight: optIdx !== 0 ? "1px solid #cbd5e1" : "none",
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
                            letter={["أ", "ب", "جـ", "د"][optIdx]}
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
            السؤال الثاني : التصويب والأمثلة والانقسام المنصف والأشعة المهبطية
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "16px",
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
              السؤال الثاني : أجب عن الأسئلة التالية :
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
              <div style={{ padding: "4px 16px" }}>٦</div>
            </div>
          </div>

          {/* فقرة أ : صوّب الكلمة التي بين الأقواس */}
          <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
            ( أ ) صوّب الكلمة التي بين الأقواس في كل عبارة مما يلي:
          </div>
          <div style={{ overflowX: "auto", marginBottom: "18px" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                backgroundColor: "#ffffff",
                border: "1.5px solid #000000",
                textAlign: "center",
              }}
            >
              <thead>
                <tr style={{ backgroundColor: "#f1f5f9" }}>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "48px" }}>م</th>
                  <th style={{ border: "1px solid #000", padding: "8px 14px", textAlign: "right" }}>
                    العبارة
                  </th>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "160px" }}>
                    التصويب
                  </th>
                </tr>
              </thead>
              <tbody>
                {q2Corrections.map((c) => {
                  const isRevealed = showAllAnswers || revealedItems[`q2_a_${c.id}`];
                  return (
                    <tr
                      key={c.id}
                      onClick={() => toggleItem(`q2_a_${c.id}`)}
                      style={{ cursor: "pointer" }}
                    >
                      <td style={{ border: "1px solid #000", padding: "8px" }}>{c.id}</td>
                      <td style={{ border: "1px solid #000", padding: "8px 14px", textAlign: "right" }}>
                        {c.statementJSX}
                      </td>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "8px",
                          fontWeight: "bold",
                          color: isRevealed ? "#dc2626" : "#94a3b8",
                          backgroundColor: isRevealed ? "#fef2f2" : "transparent",
                        }}
                      >
                        {isRevealed ? c.correction : "...................."}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* فقرة ب : اذكر مثال واحد فقط */}
          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "14px 18px",
              marginBottom: "16px",
              background: "#ffffff",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
              ( ب ) اذكر مثالاً واحداً فقط على كل مما يلي:
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {q2Examples.map((ex) => {
                const isRevealed = showAllAnswers || revealedItems[`q2_b_${ex.id}`];
                return (
                  <div
                    key={ex.id}
                    onClick={() => toggleItem(`q2_b_${ex.id}`)}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "8px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      backgroundColor: isRevealed ? "#f0fdf4" : "#f8fafc",
                      border: isRevealed ? "1px solid #86efac" : "1px solid #e2e8f0",
                    }}
                  >
                    <span style={{ fontWeight: "bold" }}>{ex.prompt}</span>
                    <span style={{ fontWeight: "bold", color: isRevealed ? "#dc2626" : "#94a3b8" }}>
                      {isRevealed ? ex.answer : ".............................."}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* فقرة جـ : أطوار الانقسام المنصف */}
          {(() => {
            const isRevealed = showAllAnswers || revealedItems["q2_c"];
            return (
              <div
                onClick={() => toggleItem("q2_c")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px 20px",
                  marginBottom: "16px",
                  background: "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "14px" }}>
                  ( جـ ) اكتب اسم الطور الذي يمثله كل شكل من أطوار <u>الانقسام المنصّف</u> تحت كل شكل:
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "16px",
                    textAlign: "center",
                  }}
                >
                  <div>
                    <div dangerouslySetInnerHTML={{ __html: getMeiosisMetaphaseISVG(150, 112) }} />
                    <div
                      style={{
                        marginTop: "8px",
                        fontWeight: "bold",
                        fontSize: "16px",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                      }}
                    >
                      {isRevealed ? "الطور الاستوائي الأول" : ".............................."}
                    </div>
                  </div>
                  <div>
                    <div dangerouslySetInnerHTML={{ __html: getMeiosisTelophaseISVG(130, 112) }} />
                    <div
                      style={{
                        marginTop: "8px",
                        fontWeight: "bold",
                        fontSize: "16px",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                      }}
                    >
                      {isRevealed ? "الطور النهائي الأول" : ".............................."}
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* فقرة د : أنبوب الأشعة المهبطية */}
          {(() => {
            const isRevealed = showAllAnswers || revealedItems["q2_d"];
            return (
              <div
                onClick={() => toggleItem("q2_d")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px 20px",
                  background: "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "12px" }}>
                  ( د ) أجب حسب المطلوب منك:
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "16px",
                  }}
                >
                  <div style={{ flex: 1, minWidth: "260px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div>
                      <div style={{ fontWeight: "bold" }}>
                        ١- ما اسم العالم الذي قام بإجراء هذه التجربة؟
                      </div>
                      <div style={{ marginTop: "4px", fontWeight: "bold", color: isRevealed ? "#dc2626" : "#94a3b8" }}>
                        {isRevealed ? "طومسون" : "........................................"}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontWeight: "bold" }}>
                        ٢- لماذا أُطلق على هذا الأنبوب (أنبوب الأشعة المهبطية)؟
                      </div>
                      <div style={{ marginTop: "4px", fontWeight: "bold", color: isRevealed ? "#dc2626" : "#94a3b8" }}>
                        {isRevealed ? "لأن هذه الأشعة تنتج عن المهبط (الكاثود)." : "............................................................"}
                      </div>
                    </div>
                  </div>
                  <div dangerouslySetInnerHTML={{ __html: getCathodeRayTubeSVG(270, 126) }} />
                </div>
              </div>
            );
          })()}
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الثالث : الانقسام المتساوي والمقارنة
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "16px",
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
              السؤال الثالث : الانقسام الخلوي والمقارنة :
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
              <div style={{ padding: "4px 16px" }}>٤</div>
            </div>
          </div>

          {/* فقرة أ : مراحل الانقسام المتساوي */}
          {(() => {
            const isRevealed = showAllAnswers || revealedItems["q3_a"];
            return (
              <div
                onClick={() => toggleItem("q3_a")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px 20px",
                  marginBottom: "16px",
                  background: "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "12px" }}>
                  ( أ ) اكتب مراحل الانقسام المتساوي على الرسم:
                </div>
                <div
                  dangerouslySetInnerHTML={{
                    __html: getMitosisStagesSVG(isRevealed, 760, 160),
                  }}
                />
              </div>
            );
          })()}

          {/* فقرة ب : لماذا يعد اختفاء الغلاف النووي مهماً */}
          {(() => {
            const isRevealed = showAllAnswers || revealedItems["q3_b"];
            return (
              <div
                onClick={() => toggleItem("q3_b")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "14px 18px",
                  marginBottom: "16px",
                  background: isRevealed ? "#f0fdf4" : "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "15.5px" }}>
                  ( ب ) لماذا يُعدّ اختفاء الغلاف النووي مهماً خلال عملية الانقسام المتساوي؟
                </div>
                <div
                  style={{
                    marginTop: "6px",
                    fontWeight: "bold",
                    color: isRevealed ? "#dc2626" : "#94a3b8",
                  }}
                >
                  {isRevealed
                    ? "لتتحرك الكروموسومات بحرية داخل الخلية وتكوّن الخيوط المغزلية."
                    : "...................................................................................................................."}
                </div>
              </div>
            );
          })()}

          {/* فقرة جـ : جدول المقارنة */}
          <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
            ( جـ ) قارن بين الانقسام المتساوي والانقسام المنصف حسب الجدول التالي:
          </div>
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                backgroundColor: "#ffffff",
                border: "1.5px solid #000000",
                textAlign: "center",
              }}
            >
              <thead>
                <tr style={{ backgroundColor: "#f1f5f9" }}>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "24%" }}>وجه المقارنة</th>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "36%" }}>
                    الانقسام المتساوي
                  </th>
                  <th style={{ border: "1px solid #000", padding: "8px", width: "40%" }}>
                    الانقسام المنصف (الاختزالي)
                  </th>
                </tr>
              </thead>
              <tbody>
                {q3ComparisonRows.map((row, idx) => {
                  const isRevealed = showAllAnswers || revealedItems[`q3_c_${idx}`];
                  return (
                    <tr
                      key={idx}
                      onClick={() => toggleItem(`q3_c_${idx}`)}
                      style={{ cursor: "pointer" }}
                    >
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "10px",
                          fontWeight: "bold",
                          background: "#f8fafc",
                        }}
                      >
                        {row.aspect}
                      </td>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "10px",
                          fontWeight: "bold",
                          color: isRevealed ? "#dc2626" : "#94a3b8",
                          backgroundColor: isRevealed ? "#fef2f2" : "#ffffff",
                        }}
                      >
                        {isRevealed ? row.mitosis : "...................."}
                      </td>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "10px",
                          fontWeight: "bold",
                          color: isRevealed ? "#dc2626" : "#94a3b8",
                          backgroundColor: isRevealed ? "#fef2f2" : "#ffffff",
                        }}
                      >
                        {isRevealed ? row.meiosis : "...................."}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الرابع : الاختيار مع التبرير + المصطلح العلمي
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "16px",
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
              السؤال الرابع :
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
              <div style={{ padding: "4px 16px" }}>٤.٥</div>
            </div>
          </div>

          {/* فقرة أ : اختر الإجابة الصحيحة مع التبرير */}
          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "16px 20px",
              marginBottom: "16px",
              background: "#ffffff",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "12px" }}>
              ( أ ) اختر الإجابة الصحيحة في الأسئلة التالية مع التبرير:
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {q4Justify.map((item) => {
                const isRevealed = showAllAnswers || revealedItems[`q4_a_${item.id}`];
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleItem(`q4_a_${item.id}`)}
                    style={{
                      padding: "10px 14px",
                      borderRadius: "6px",
                      border: "1px solid #cbd5e1",
                      background: isRevealed ? "#f0fdf4" : "#f8fafc",
                      cursor: "pointer",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "10px",
                      }}
                    >
                      <span style={{ fontWeight: "bold" }}>{item.question}</span>
                      <div style={{ display: "flex", gap: "10px" }}>
                        <span
                          style={{
                            padding: "2px 10px",
                            borderRadius: "6px",
                            border:
                              isRevealed && item.correctOpt === "A"
                                ? "2px solid #16a34a"
                                : "1px solid #cbd5e1",
                            background:
                              isRevealed && item.correctOpt === "A" ? "#dcfce7" : "#ffffff",
                            fontWeight: "bold",
                          }}
                        >
                          {item.optA}
                        </span>
                        <span
                          style={{
                            padding: "2px 10px",
                            borderRadius: "6px",
                            border:
                              isRevealed && item.correctOpt === "B"
                                ? "2px solid #16a34a"
                                : "1px solid #cbd5e1",
                            background:
                              isRevealed && item.correctOpt === "B" ? "#dcfce7" : "#ffffff",
                            fontWeight: "bold",
                          }}
                        >
                          {item.optB}
                        </span>
                      </div>
                    </div>
                    <div style={{ marginTop: "8px" }}>
                      <strong>برر اختيارك:</strong>{" "}
                      <span
                        style={{
                          fontWeight: "bold",
                          color: isRevealed ? "#dc2626" : "#94a3b8",
                        }}
                      >
                        {isRevealed
                          ? item.justification
                          : "................................................................................................................"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* فقرة ب : المصطلح العلمي */}
          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "16px 20px",
              background: "#ffffff",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "12px" }}>
              ( ب ) اكتب المصطلح العلمي المناسب للعبارات الآتية:
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {q4Terms.map((t) => {
                const isRevealed = showAllAnswers || revealedItems[`q4_b_${t.id}`];
                return (
                  <div
                    key={t.id}
                    onClick={() => toggleItem(`q4_b_${t.id}`)}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "8px",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      backgroundColor: isRevealed ? "#f0fdf4" : "transparent",
                      border: isRevealed ? "1px solid #86efac" : "1px solid #e2e8f0",
                    }}
                  >
                    <span>
                      {t.id}. {t.definition}
                    </span>
                    <span
                      style={{
                        fontWeight: "bold",
                        color: isRevealed ? "#dc2626" : "#94a3b8",
                        whiteSpace: "nowrap",
                      }}
                    >
                      ( {isRevealed ? t.term : "........................"} )
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }} />

        {/* =================================================================
            السؤال الخامس : أكمل الفراغات + جدول النظير + حساب عمر النصف
            ================================================================= */}
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "16px",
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
              السؤال الخامس : أجب عن الأسئلة التالية :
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
              <div style={{ padding: "4px 16px" }}>٤.٥</div>
            </div>
          </div>

          {/* فقرة أ : أكمل الفراغات */}
          <div
            style={{
              border: "1.5px solid #000000",
              borderRadius: "6px",
              padding: "16px 20px",
              marginBottom: "16px",
              background: "#ffffff",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
              ( أ ) أكمل الفراغات التالية:
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {q5Blanks.map((b) => {
                const isRevealed = showAllAnswers || revealedItems[`q5_a_${b.id}`];
                return (
                  <div
                    key={b.id}
                    onClick={() => toggleItem(`q5_a_${b.id}`)}
                    style={{
                      padding: "8px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      backgroundColor: isRevealed ? "#f0fdf4" : "#f8fafc",
                      border: isRevealed ? "1px solid #86efac" : "1px solid #e2e8f0",
                    }}
                  >
                    {b.id}- {b.before}{" "}
                    <span style={{ fontWeight: "bold", color: isRevealed ? "#dc2626" : "#94a3b8" }}>
                      {isRevealed ? b.answer : "...................."}
                    </span>{" "}
                    {b.middle && (
                      <>
                        {b.middle}{" "}
                        <span style={{ fontWeight: "bold", color: isRevealed ? "#dc2626" : "#94a3b8" }}>
                          {isRevealed ? b.answer2 : "...................."}
                        </span>{" "}
                      </>
                    )}
                    {b.after}
                  </div>
                );
              })}
            </div>
          </div>

          {/* فقرة ب : أكمل الجدول (6C12 بالأرقام الإنجليزية) */}
          <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
            ( ب ) أكمل الجدول التالي:
          </div>
          {(() => {
            const isRevealed = showAllAnswers || revealedItems["q5_b"];
            return (
              <div style={{ overflowX: "auto", marginBottom: "16px" }}>
                <table
                  onClick={() => toggleItem("q5_b")}
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    backgroundColor: "#ffffff",
                    border: "1.5px solid #000000",
                    textAlign: "center",
                    cursor: "pointer",
                  }}
                >
                  <thead>
                    <tr style={{ backgroundColor: "#f1f5f9" }}>
                      <th style={{ border: "1px solid #000", padding: "8px", width: "18%" }}>النظير</th>
                      <th style={{ border: "1px solid #000", padding: "8px", width: "18%" }}>
                        العدد الذري
                      </th>
                      <th style={{ border: "1px solid #000", padding: "8px", width: "20%" }}>
                        عدد النيوترونات
                      </th>
                      <th style={{ border: "1px solid #000", padding: "8px", width: "18%" }}>
                        عدد الكتلة
                      </th>
                      <th style={{ border: "1px solid #000", padding: "8px", width: "26%" }}>
                        اسم النظير
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td
                        dir="ltr"
                        style={{
                          border: "1px solid #000",
                          padding: "10px",
                          fontWeight: "bold",
                          fontSize: "18px",
                        }}
                      >
                        <sup>6</sup>C<sub>12</sub>
                      </td>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "10px",
                          fontWeight: "bold",
                          color: isRevealed ? "#dc2626" : "#94a3b8",
                        }}
                      >
                        {isRevealed ? "٦" : "......"}
                      </td>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "10px",
                          fontWeight: "bold",
                          color: isRevealed ? "#dc2626" : "#94a3b8",
                        }}
                      >
                        {isRevealed ? "٦" : "......"}
                      </td>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "10px",
                          fontWeight: "bold",
                          color: isRevealed ? "#dc2626" : "#94a3b8",
                        }}
                      >
                        {isRevealed ? "١٢" : "......"}
                      </td>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "10px",
                          fontWeight: "bold",
                          color: isRevealed ? "#dc2626" : "#94a3b8",
                        }}
                      >
                        {isRevealed ? "الكربون-١٢" : "............"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            );
          })()}

          {/* فقرة جـ : مسألة عمر النصف (باستخدام خط الكسر الأفقي) */}
          {(() => {
            const isRevealed = showAllAnswers || revealedItems["q5_c"];
            return (
              <div
                onClick={() => toggleItem("q5_c")}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "16px 20px",
                  background: isRevealed ? "#f0fdf4" : "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: "15.5px", marginBottom: "10px" }}>
                  ( جـ ) إذا كان عمر النصف لنظير الكربون-١٤ هو ٥٧٣٠ سنة، فإذا بدأ ١٠٠ جم منه في التحلل فكم يتبقى منه بعد ١٧١٩٠ سنة؟
                </div>
                {isRevealed ? (
                  <div
                    style={{
                      fontWeight: "bold",
                      color: "#dc2626",
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                      lineHeight: 2,
                    }}
                  >
                    <div>
                      عدد فترات عمر النصف ={" "}
                      <SciFraction num="المدة الزمنية" den="فترة عمر النصف" /> ={" "}
                      <SciFraction num="١٧١٩٠" den="٥٧٣٠" /> = ٣ فترات
                    </div>
                    <div>
                      الكتلة المتبقية ={" "}
                      <SciFraction
                        num="الكتلة في البداية"
                        den={
                          <span>
                            ٢<sup>عدد فترات عمر النصف</sup>
                          </span>
                        }
                      />{" "}
                      = <SciFraction num="١٠٠" den={<span>٢<sup>٣</sup></span>} /> ={" "}
                      <SciFraction num="١٠٠" den="٨" /> ={" "}
                      <span
                        style={{
                          background: "#dcfce7",
                          color: "#15803d",
                          padding: "2px 10px",
                          borderRadius: "4px",
                          border: "1px solid #16a34a",
                        }}
                      >
                        ١٢.٥ جم
                      </span>
                    </div>
                  </div>
                ) : (
                  <div style={{ color: "#94a3b8" }}>
                    <div style={{ height: "28px", borderBottom: "1px dashed #cbd5e1" }} />
                    <div style={{ height: "28px", borderBottom: "1px dashed #cbd5e1" }} />
                  </div>
                )}
              </div>
            );
          })()}
        </div>

        {/* Footer Note (AGENTS.md Rule 11 Mandatory Standard) */}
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

