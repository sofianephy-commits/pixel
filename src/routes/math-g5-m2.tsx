import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AudioPlayer } from "../components/AudioPlayer";

export const Route = createFileRoute("/math-g5-m2")({
  head: () => ({
    meta: [
      {
        title:
          "اختبار مادة الرياضيات - الصف الخامس الابتدائي - الفترة الثانية 1448 | منصة مناهل العلم",
      },
      {
        name: "description",
        content:
          "اختبار مادة الرياضيات للصف الخامس الابتدائي - الفترة الثانية - الفصل الدراسي الأول 1448 هـ - مهارات الضرب والقسمة، خواص العمليات، والمسائل اللفظية مع نموذج الإجابة الرسمي والتحميل المباشر PDF.",
      },
    ],
  }),
  component: MathG5M2Page,
});

/* =========================================================================
   1. DATA & HELPER FUNCTIONS
   ========================================================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// Component for horizontal fractions in Math (AGENTS.md standard)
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

/* =========================================================================
   COMPONENTS: VERTICAL ARITHMETIC & ARABIC LONG DIVISION
   Aligned columns (units under units, tens under tens, hundreds under hundreds)
   Professional carry circle representation + Arabic division chair
   ========================================================================= */

// 1. Vertical Multiplication 1: 32 × 6 = 192 (with carry (1) above tens)
const VerticalMult1 = ({ isAnswerKey = false }: { isAnswerKey?: boolean }) => (
  <div style={{ display: "inline-block", fontFamily: "Calibri, sans-serif" }} dir="ltr">
    <table style={{ borderCollapse: "collapse", textAlign: "center", fontSize: "20px", margin: "0 auto" }}>
      <tbody>
        {/* Carry Row: (1) above tens column */}
        <tr style={{ height: "26px" }}>
          <td style={{ width: "30px" }}></td>
          <td style={{ width: "30px" }}></td>
          <td style={{ width: "30px" }}>
            {isAnswerKey ? (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "22px",
                  height: "22px",
                  borderRadius: "50%",
                  border: "1.5px solid #dc2626",
                  color: "#dc2626",
                  backgroundColor: "#fef2f2",
                  fontSize: "13px",
                  fontWeight: "bold",
                }}
                title="الاحتفاظ بـ (١) فوق العشرات"
              >
                ١
              </span>
            ) : null}
          </td>
          <td style={{ width: "30px" }}></td>
        </tr>

        {/* Top: 32 */}
        <tr style={{ height: "30px", fontWeight: "bold" }}>
          <td></td>
          <td></td>
          <td>٣</td>
          <td>٢</td>
        </tr>

        {/* Bottom: 6 × */}
        <tr style={{ height: "30px", fontWeight: "bold" }}>
          <td style={{ fontSize: "18px" }}>×</td>
          <td></td>
          <td></td>
          <td>٦</td>
        </tr>

        {/* Divider */}
        <tr>
          <td colSpan={4} style={{ borderBottom: "2px solid #000000", padding: 0 }}></td>
        </tr>

        {/* Answer: 192 */}
        <tr style={{ height: "34px", fontWeight: "bold", color: "#15803d" }}>
          <td></td>
          <td>{isAnswerKey ? "١" : ""}</td>
          <td>{isAnswerKey ? "٩" : ""}</td>
          <td>{isAnswerKey ? "٢" : ""}</td>
        </tr>
      </tbody>
    </table>
  </div>
);

// 2. Vertical Multiplication 2: 13 × 54 = 702 (with carry and partial products)
const VerticalMult2 = ({ isAnswerKey = false }: { isAnswerKey?: boolean }) => (
  <div style={{ display: "inline-block", fontFamily: "Calibri, sans-serif" }} dir="ltr">
    <table style={{ borderCollapse: "collapse", textAlign: "center", fontSize: "20px", margin: "0 auto" }}>
      <tbody>
        {/* Carry Row */}
        <tr style={{ height: "26px" }}>
          <td style={{ width: "30px" }}></td>
          <td style={{ width: "30px" }}></td>
          <td style={{ width: "30px" }}>
            {isAnswerKey ? (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "22px",
                  height: "22px",
                  borderRadius: "50%",
                  border: "1.5px solid #dc2626",
                  color: "#dc2626",
                  backgroundColor: "#fef2f2",
                  fontSize: "13px",
                  fontWeight: "bold",
                }}
                title="الاحتفاظ بـ (١) فوق العشرات"
              >
                ١
              </span>
            ) : null}
          </td>
          <td style={{ width: "30px" }}></td>
        </tr>

        {/* Top: 13 */}
        <tr style={{ height: "30px", fontWeight: "bold" }}>
          <td></td>
          <td></td>
          <td>١</td>
          <td>٣</td>
        </tr>

        {/* Bottom: 54 × */}
        <tr style={{ height: "30px", fontWeight: "bold" }}>
          <td style={{ fontSize: "18px" }}>×</td>
          <td></td>
          <td>٥</td>
          <td>٤</td>
        </tr>

        {/* Divider 1 */}
        <tr>
          <td colSpan={4} style={{ borderBottom: "2px solid #000000", padding: 0 }}></td>
        </tr>

        {isAnswerKey ? (
          <>
            {/* Partial Product 1: 52 (4 × 13) */}
            <tr style={{ height: "28px", color: "#475569", fontSize: "17px", fontWeight: "bold" }}>
              <td></td>
              <td></td>
              <td>٥</td>
              <td>٢</td>
            </tr>

            {/* Partial Product 2: + 650 (50 × 13) */}
            <tr style={{ height: "28px", color: "#475569", fontSize: "17px", fontWeight: "bold" }}>
              <td style={{ fontSize: "16px" }}>+</td>
              <td>٦</td>
              <td>٥</td>
              <td>٠</td>
            </tr>

            {/* Divider 2 */}
            <tr>
              <td colSpan={4} style={{ borderBottom: "1.5px solid #64748b", padding: 0 }}></td>
            </tr>

            {/* Final Sum: 702 */}
            <tr style={{ height: "34px", fontWeight: "bold", color: "#15803d" }}>
              <td></td>
              <td>٧</td>
              <td>٠</td>
              <td>٢</td>
            </tr>
          </>
        ) : (
          <tr style={{ height: "65px" }}>
            <td colSpan={4}></td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

// 3. Arabic Long Division 1: 68 ÷ 2 = 34 (rem 0)
const LongDivisionSVG1 = ({ isAnswerKey = false }: { isAnswerKey?: boolean }) => (
  <svg
    width="190"
    height="170"
    viewBox="0 0 190 170"
    style={{ display: "block", margin: "0 auto", fontFamily: "Calibri, sans-serif" }}
  >
    {/* كرسي القسمة المطولة العربي: رف تحت المقسوم عليه، فاصل رأسي، وسقف فوق المقسوم */}
    <path d="M 28 48 H 70 V 22 H 152" stroke="#000000" strokeWidth="2" fill="none" />

    {/* المقسوم عليه: ٢ على الرف الأيسر */}
    <text x="48" y="42" fontSize="20" fontWeight="bold" textAnchor="middle" fill="#000000">
      ٢
    </text>

    {/* المقسوم: ٦٨ تحت السقف (العشرات ٦، الآحاد ٨) */}
    <text x="96" y="42" fontSize="20" fontWeight="bold" textAnchor="middle" fill="#000000">
      ٦
    </text>
    <text x="126" y="42" fontSize="20" fontWeight="bold" textAnchor="middle" fill="#000000">
      ٨
    </text>

    {isAnswerKey ? (
      <>
        {/* الناتج: ٣٤ فوق السقف مباشرة */}
        <text x="96" y="16" fontSize="19" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          ٣
        </text>
        <text x="126" y="16" fontSize="19" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          ٤
        </text>

        {/* خطوة 1: ضرب ٣ × ٢ = ٦ مع إشارة الطرح على اليمين */}
        <text x="96" y="68" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          ٦
        </text>
        <text x="140" y="68" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          -
        </text>
        <line x1="86" y1="74" x2="146" y2="74" stroke="#16a34a" strokeWidth="1.5" />

        {/* الفرق: ٠، وإنزال الآحاد: ٨ */}
        <text x="96" y="96" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          ٠
        </text>
        <text x="126" y="96" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          ٨
        </text>

        {/* خطوة 2: ضرب ٤ × ٢ = ٨ مع إشارة الطرح */}
        <text x="126" y="120" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          ٨
        </text>
        <text x="140" y="120" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          -
        </text>
        <line x1="86" y1="126" x2="146" y2="126" stroke="#16a34a" strokeWidth="1.5" />

        {/* الباقي النهائي: ٠ ٠ */}
        <text x="96" y="148" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#16a34a">
          ٠
        </text>
        <text x="126" y="148" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#16a34a">
          ٠
        </text>
      </>
    ) : null}
  </svg>
);

// 4. Arabic Long Division 2: 176 ÷ 16 = 11 (rem 0)
const LongDivisionSVG2 = ({ isAnswerKey = false }: { isAnswerKey?: boolean }) => (
  <svg
    width="215"
    height="170"
    viewBox="0 0 215 170"
    style={{ display: "block", margin: "0 auto", fontFamily: "Calibri, sans-serif" }}
  >
    {/* كرسي القسمة المطولة العربي */}
    <path d="M 22 48 H 75 V 22 H 180" stroke="#000000" strokeWidth="2" fill="none" />

    {/* المقسوم عليه: ١٦ على الرف الأيسر */}
    <text x="48" y="42" fontSize="20" fontWeight="bold" textAnchor="middle" fill="#000000">
      ١٦
    </text>

    {/* المقسوم: ١ ٧ ٦ تحت السقف */}
    <text x="100" y="42" fontSize="20" fontWeight="bold" textAnchor="middle" fill="#000000">
      ١
    </text>
    <text x="130" y="42" fontSize="20" fontWeight="bold" textAnchor="middle" fill="#000000">
      ٧
    </text>
    <text x="160" y="42" fontSize="20" fontWeight="bold" textAnchor="middle" fill="#000000">
      ٦
    </text>

    {isAnswerKey ? (
      <>
        {/* الناتج: ١ ١ فوق الـ ٧ والـ ٦ */}
        <text x="130" y="16" fontSize="19" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          ١
        </text>
        <text x="160" y="16" fontSize="19" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          ١
        </text>

        {/* خطوة 1: ١ ٦ - */}
        <text x="100" y="68" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          ١
        </text>
        <text x="130" y="68" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          ٦
        </text>
        <text x="175" y="68" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          -
        </text>
        <line x1="90" y1="74" x2="180" y2="74" stroke="#16a34a" strokeWidth="1.5" />

        {/* الفرق مع إنزال الآحاد: ١ ٦ */}
        <text x="130" y="96" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          ١
        </text>
        <text x="160" y="96" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          ٦
        </text>

        {/* خطوة 2: ١ ٦ - */}
        <text x="130" y="120" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          ١
        </text>
        <text x="160" y="120" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          ٦
        </text>
        <text x="175" y="120" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#dc2626">
          -
        </text>
        <line x1="120" y1="126" x2="180" y2="126" stroke="#16a34a" strokeWidth="1.5" />

        {/* الباقي النهائي: ٠ ٠ */}
        <text x="130" y="148" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#16a34a">
          ٠
        </text>
        <text x="160" y="148" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#16a34a">
          ٠
        </text>
      </>
    ) : null}
  </svg>
);

// HTML Generators for PDF Export
const getVerticalMult1HTML = (isAnswerKey: boolean) => `
  <div style="display: inline-block; font-family: 'Calibri', sans-serif;" dir="ltr">
    <table style="border-collapse: collapse; text-align: center; font-size: 14pt; margin: 0 auto;">
      <tbody>
        <tr style="height: 18px;">
          <td style="width: 22px;"></td>
          <td style="width: 22px;"></td>
          <td style="width: 22px;">
            ${
              isAnswerKey
                ? '<span style="display: inline-block; width: 16px; height: 16px; line-height: 14px; border-radius: 50%; border: 1.5px solid #dc2626; color: #dc2626; background: #fef2f2; font-size: 9pt; font-weight: bold;">١</span>'
                : ""
            }
          </td>
          <td style="width: 22px;"></td>
        </tr>
        <tr style="height: 22px; font-weight: bold;">
          <td></td><td></td><td>٣</td><td>٢</td>
        </tr>
        <tr style="height: 22px; font-weight: bold;">
          <td style="font-size: 12pt;">×</td><td></td><td></td><td>٦</td>
        </tr>
        <tr>
          <td colspan="4" style="border-bottom: 2px solid #000; padding: 0;"></td>
        </tr>
        <tr style="height: 24px; font-weight: bold; color: #15803d;">
          <td></td>
          <td>${isAnswerKey ? "١" : ""}</td>
          <td>${isAnswerKey ? "٩" : ""}</td>
          <td>${isAnswerKey ? "٢" : ""}</td>
        </tr>
      </tbody>
    </table>
  </div>
`;

const getVerticalMult2HTML = (isAnswerKey: boolean) => `
  <div style="display: inline-block; font-family: 'Calibri', sans-serif;" dir="ltr">
    <table style="border-collapse: collapse; text-align: center; font-size: 14pt; margin: 0 auto;">
      <tbody>
        <tr style="height: 18px;">
          <td style="width: 22px;"></td>
          <td style="width: 22px;"></td>
          <td style="width: 22px;">
            ${
              isAnswerKey
                ? '<span style="display: inline-block; width: 16px; height: 16px; line-height: 14px; border-radius: 50%; border: 1.5px solid #dc2626; color: #dc2626; background: #fef2f2; font-size: 9pt; font-weight: bold;">١</span>'
                : ""
            }
          </td>
          <td style="width: 22px;"></td>
        </tr>
        <tr style="height: 22px; font-weight: bold;">
          <td></td><td></td><td>١</td><td>٣</td>
        </tr>
        <tr style="height: 22px; font-weight: bold;">
          <td style="font-size: 12pt;">×</td><td></td><td>٥</td><td>٤</td>
        </tr>
        <tr>
          <td colspan="4" style="border-bottom: 2px solid #000; padding: 0;"></td>
        </tr>
        ${
          isAnswerKey
            ? `
          <tr style="height: 20px; color: #475569; font-size: 11.5pt; font-weight: bold;">
            <td></td><td></td><td>٥</td><td>٢</td>
          </tr>
          <tr style="height: 20px; color: #475569; font-size: 11.5pt; font-weight: bold;">
            <td style="font-size: 10pt;">+</td><td>٦</td><td>٥</td><td>٠</td>
          </tr>
          <tr>
            <td colspan="4" style="border-bottom: 1.5px solid #64748b; padding: 0;"></td>
          </tr>
          <tr style="height: 24px; font-weight: bold; color: #15803d;">
            <td></td><td>٧</td><td>٠</td><td>٢</td>
          </tr>
        `
            : `
          <tr style="height: 48px;">
            <td colspan="4"></td>
          </tr>
        `
        }
      </tbody>
    </table>
  </div>
`;

const getLongDivision1HTML = (isAnswerKey: boolean) => `
  <div style="display: inline-block; font-family: 'Calibri', sans-serif;">
    <svg width="170" height="140" viewBox="0 0 180 150" style="display: block; margin: 0 auto; font-family: 'Calibri', sans-serif;">
      <path d="M 28 44 H 70 V 19 H 144" stroke="#000000" stroke-width="1.8" fill="none" />
      <text x="45" y="38" font-size="18" font-weight="bold" text-anchor="middle" fill="#000000">٢</text>
      <text x="92" y="38" font-size="18" font-weight="bold" text-anchor="middle" fill="#000000">٦</text>
      <text x="120" y="38" font-size="18" font-weight="bold" text-anchor="middle" fill="#000000">٨</text>
      ${
        isAnswerKey
          ? `
        <text x="92" y="14" font-size="17" font-weight="bold" text-anchor="middle" fill="#dc2626">٣</text>
        <text x="120" y="14" font-size="17" font-weight="bold" text-anchor="middle" fill="#dc2626">٤</text>
        <text x="92" y="62" font-size="16" font-weight="bold" text-anchor="middle" fill="#dc2626">٦</text>
        <text x="134" y="62" font-size="16" font-weight="bold" text-anchor="middle" fill="#dc2626">-</text>
        <line x1="82" y1="67" x2="138" y2="67" stroke="#16a34a" stroke-width="1.3" />
        <text x="92" y="87" font-size="16" font-weight="bold" text-anchor="middle" fill="#dc2626">٠</text>
        <text x="120" y="87" font-size="16" font-weight="bold" text-anchor="middle" fill="#dc2626">٨</text>
        <text x="120" y="109" font-size="16" font-weight="bold" text-anchor="middle" fill="#dc2626">٨</text>
        <text x="134" y="109" font-size="16" font-weight="bold" text-anchor="middle" fill="#dc2626">-</text>
        <line x1="82" y1="114" x2="138" y2="114" stroke="#16a34a" stroke-width="1.3" />
        <text x="92" y="134" font-size="16" font-weight="bold" text-anchor="middle" fill="#16a34a">٠</text>
        <text x="120" y="134" font-size="16" font-weight="bold" text-anchor="middle" fill="#16a34a">٠</text>
      `
          : `
        <line x1="82" y1="65" x2="138" y2="65" stroke="#cbd5e1" stroke-dasharray="3 3" stroke-width="1" />
        <line x1="82" y1="110" x2="138" y2="110" stroke="#cbd5e1" stroke-dasharray="3 3" stroke-width="1" />
      `
      }
    </svg>
    ${
      isAnswerKey
        ? '<div style="font-size: 8.5pt; color: #166534; font-weight: bold; margin-top: 3px;">الناتج: <span class="ans-tag">٣٤</span> &nbsp;|&nbsp; الباقي: <span class="ans-tag">٠</span></div>'
        : ""
    }
  </div>
`;

const getLongDivision2HTML = (isAnswerKey: boolean) => `
  <div style="display: inline-block; font-family: 'Calibri', sans-serif;">
    <svg width="185" height="140" viewBox="0 0 200 150" style="display: block; margin: 0 auto; font-family: 'Calibri', sans-serif;">
      <path d="M 20 44 H 70 V 19 H 168" stroke="#000000" stroke-width="1.8" fill="none" />
      <text x="45" y="38" font-size="18" font-weight="bold" text-anchor="middle" fill="#000000">١٦</text>
      <text x="94" y="38" font-size="18" font-weight="bold" text-anchor="middle" fill="#000000">١</text>
      <text x="122" y="38" font-size="18" font-weight="bold" text-anchor="middle" fill="#000000">٧</text>
      <text x="150" y="38" font-size="18" font-weight="bold" text-anchor="middle" fill="#000000">٦</text>
      ${
        isAnswerKey
          ? `
        <text x="122" y="14" font-size="17" font-weight="bold" text-anchor="middle" fill="#dc2626">١</text>
        <text x="150" y="14" font-size="17" font-weight="bold" text-anchor="middle" fill="#dc2626">١</text>
        <text x="94" y="62" font-size="16" font-weight="bold" text-anchor="middle" fill="#dc2626">١</text>
        <text x="122" y="62" font-size="16" font-weight="bold" text-anchor="middle" fill="#dc2626">٦</text>
        <text x="164" y="62" font-size="16" font-weight="bold" text-anchor="middle" fill="#dc2626">-</text>
        <line x1="84" y1="67" x2="168" y2="67" stroke="#16a34a" stroke-width="1.3" />
        <text x="122" y="87" font-size="16" font-weight="bold" text-anchor="middle" fill="#dc2626">١</text>
        <text x="150" y="87" font-size="16" font-weight="bold" text-anchor="middle" fill="#dc2626">٦</text>
        <text x="122" y="109" font-size="16" font-weight="bold" text-anchor="middle" fill="#dc2626">١</text>
        <text x="150" y="109" font-size="16" font-weight="bold" text-anchor="middle" fill="#dc2626">٦</text>
        <text x="164" y="109" font-size="16" font-weight="bold" text-anchor="middle" fill="#dc2626">-</text>
        <line x1="112" y1="114" x2="168" y2="114" stroke="#16a34a" stroke-width="1.3" />
        <text x="122" y="134" font-size="16" font-weight="bold" text-anchor="middle" fill="#16a34a">٠</text>
        <text x="150" y="134" font-size="16" font-weight="bold" text-anchor="middle" fill="#16a34a">٠</text>
      `
          : `
        <line x1="84" y1="65" x2="168" y2="65" stroke="#cbd5e1" stroke-dasharray="3 3" stroke-width="1" />
        <line x1="112" y1="110" x2="168" y2="110" stroke="#cbd5e1" stroke-dasharray="3 3" stroke-width="1" />
      `
      }
    </svg>
    ${
      isAnswerKey
        ? '<div style="font-size: 8.5pt; color: #166534; font-weight: bold; margin-top: 3px;">الناتج: <span class="ans-tag">١١</span> &nbsp;|&nbsp; الباقي: <span class="ans-tag">٠</span></div>'
        : ""
    }
  </div>
`;

// Question 1 - Part A: 5 MCQs (5 marks)
const q1MCQs = [
  {
    id: 1,
    questionText: "١) أوجد ناتج الضرب ذهنياً: ٨ × ٤٠ =",
    options: ["٣٦٠", "٢٤٠", "٣٢٠", "٤٠٠"],
    correctAnswerIndex: 2, // جـ) ٣٢٠
    explanation:
      "نستعمل حقيقة الضرب الأساسية: ٨ × ٤ = ٣٢، ثم نضع الصفر عن اليمين: ٨ × ٤٠ = ٣٢٠.",
  },
  {
    id: 2,
    questionText:
      "٢) قام أحمد بزراعة أشجار مثمرة في مزرعته. إذا زرع ٢٠ صفاً، وفي كل صف ٨ أشجار، فكم شجرة زرع؟",
    options: ["١٦٠", "٢٤٠", "١٨٠", "٢٠٠"],
    correctAnswerIndex: 0, // أ) ١٦٠
    explanation:
      "لإيجاد العدد الكلي للأشجار، نضرب عدد الصفوف في عدد الأشجار في كل صف: ٢٠ × ٨ = ١٦٠ شجرة.",
  },
  {
    id: 3,
    questionText:
      "٣) استعمل خاصية التوزيع لإيجاد حاصل الضرب ذهنياً: ٥ × ٢٦ =",
    options: ["١٠٥", "١٨٠", "١٣٠", "١٥٠"],
    correctAnswerIndex: 2, // جـ) ١٣٠
    explanation:
      "نحلل العدد ٢٦ إلى (٢٠ + ٦): ٥ × (٢٠ + ٦) = (٥ × ٢٠) + (٥ × ٦) = ١٠٠ + ٣٠ = ١٣٠.",
  },
  {
    id: 4,
    questionText:
      "٤) قدّر ناتج الضرب بالتقريب أو باستعمال الأعداد المتناغمة: ١٨ × ٣٢ =",
    options: ["٨٠٠", "٦٠٠", "٤٠٠", "٥٠٠"],
    correctAnswerIndex: 1, // ب) ٦٠٠
    explanation:
      "نقرب ١٨ إلى أقرب عشرة فتصبح ٢٠، ونقرب ٣٢ إلى أقرب عشرة فتصبح ٣٠. التقدير: ٢٠ × ٣٠ = ٦٠٠.",
  },
  {
    id: 5,
    questionText:
      "٥) حدد خاصية الضرب المستعملة: ٣ × ( ٩ × ١٠ ) = ( ٣ × ٩ ) × ١٠",
    options: [
      "خاصية التجميع",
      "خاصية الإبدال",
      "خاصية العنصر المحايد",
      "خاصية التوزيع",
    ],
    correctAnswerIndex: 0, // أ) خاصية التجميع
    explanation:
      "خاصية التجميع لعملية الضرب تنص على أن تجميع العوامل المضروبة بأقواس مختلفة لا يغير ناتج الضرب النهائي.",
  },
];

// Question 2 - Part A: Fill in the blanks (3 items - 3 marks)
const fillInTheBlanks = [
  {
    id: 1,
    prompt:
      "عند قسمة عدد على عدد آخر ، فإن نتيجة القسمة تسمى .............................",
    correctAnswer: "ناتج القسمة",
    explanation:
      "نتيجة عملية القسمة والجواب النهائي يسمى رياضياً ناتج القسمة.",
  },
  {
    id: 2,
    prompt:
      "............................. هو العدد الذي نقسمه على عدد آخر.",
    correctAnswer: "المقسوم",
    explanation: "العدد الكلي المراد توزيعه أو تقسيمه يسمى المقسوم.",
  },
  {
    id: 3,
    prompt:
      "العدد الآخر الذي نقسم عليه يسمى .............................",
    correctAnswer: "المقسوم عليه",
    explanation:
      "العدد الذي نقسم بواسطته (عدد المجموعات أو الحصص) يسمى المقسوم عليه.",
  },
];

// Question 2 - Part B: 3 MCQs (3 marks)
const q2MCQs = [
  {
    id: 1,
    questionText: "١) أوجد ناتج القسمة ذهنياً: ٤٥٠ ÷ ٩ =",
    options: ["٥", "٤٥", "٥٠", "٩٠"],
    correctAnswerIndex: 2, // جـ) ٥٠
    explanation:
      "حقيقة القسمة الأساسية هي: ٤٥ ÷ ٩ = ٥، وبما أن المقسوم ٤٥٠، نضع الصفر في منزلة الآحاد فيصبح الناتج ٥٠.",
  },
  {
    id: 2,
    questionText: "٢) تقدير ناتج قسمة ٣٩٧ ÷ ٤ = هو:",
    options: ["٩٧", "١٠٠", "٣٠٠", "٤٠"],
    correctAnswerIndex: 1, // ب) ١٠٠
    explanation:
      "باستعمال الأعداد المتناغمة التي يسهل قسمتها ذهنياً، نستبدل ٣٩٧ بالعدد ٤٠٠ القريب منه: ٤٠٠ ÷ ٤ = ١٠٠.",
  },
  {
    id: 3,
    questionText:
      "٣) وزع خالد ٧٥ ريالاً على أبنائه الثلاثة بالتساوي. ما نصيب كل منهم؟",
    options: ["٢٠", "٢٥", "٣٠", "١٥"],
    correctAnswerIndex: 1, // ب) ٢٥
    explanation:
      "نقسم المبلغ الإجمالي بالتساوي على ٣: ٧٥ ÷ ٣ = ٢٥ ريالاً نصيب كل ابن.",
  },
];

/* =========================================================================
   2. HIGH-PRECISION PDF EXPORT (2 BALANCED A4 PAGES)
   ========================================================================= */

function generateMathG5M2PDF(isAnswerKey: boolean) {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الاختبار");
    return;
  }

  // Dynamic header lookup
  const getHeaderVal = (id: string, fallback: string) => {
    if (typeof window !== "undefined") {
      const pageKey = `editable-header-v2-math-g5-m2-${id}`;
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
  const l2 = getHeaderVal("l2", "الصف: الخامس الابتدائي");
  const l3 = getHeaderVal("l3", "الزمن: ......");

  const htmlContent = `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <title>${isAnswerKey ? "نموذج إجابة" : "اختبار"} مادة الرياضيات - الفترة الثانية - خامس ابتدائي 1448</title>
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

    /* Subsection heading */
    .sub-heading {
      font-weight: bold;
      font-size: 10pt;
      margin: 4px 0 3px 0;
      color: #000;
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

    /* Step Card */
    .step-box {
      border: 1px solid #94a3b8;
      border-radius: 4px;
      padding: 5px 8px;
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
       PAGE 1: Header + Student Bar + Question 1 (Part A: 5 MCQs + Part B: 2 Multiplications)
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

    <!-- السؤال الأول: (١٠ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الأول : أجب عن الأسئلة التالية:</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">١٠</span>
      </div>
    </div>

    <!-- فقرة أ: اختر الإجابة الصحيحة -->
    <div class="sub-heading">أ ) اختر الإجابة الصحيحة فيما يأتي بتظليل الحرف المناسب:</div>

    ${q1MCQs
      .map((q) => {
        const letters = ["أ", "ب", "جـ", "د"];
        return `
        <div class="mcq-box">
          <div class="mcq-q">
            <span>${q.questionText}</span>
          </div>
          <div class="mcq-opts">
            ${q.options
              .map((opt, i) => {
                const isCorrect = isAnswerKey && i === q.correctAnswerIndex;
                return `
                <div class="mcq-opt ${isCorrect ? "correct" : ""}">
                  <span class="opt-badge">${letters[i]}</span>
                  <span>${opt}</span>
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
              <strong>الشرح والتوضيح:</strong> ${q.explanation}
            </div>
          `
              : ""
          }
        </div>
      `;
      })
      .join("")}

    <!-- فقرة ب: أوجد ناتج الضرب -->
    <div class="sub-heading" style="margin-top: 6px;">ب ) أوجد ناتج الضرب موضحاً خطوات الحل:</div>

    <div style="display: flex; gap: 10px; margin-top: 2px;">
      <!-- المسألة الأولى: 32 × 6 -->
      <div class="step-box" style="flex: 1; text-align: center;">
        <div style="font-weight: bold; border-bottom: 1px dashed #cbd5e1; padding-bottom: 2px; margin-bottom: 4px;">
          ( ١ ) &nbsp;&nbsp; ٣٢ × ٦
        </div>
        ${getVerticalMult1HTML(isAnswerKey)}
        ${
          isAnswerKey
            ? `
          <div style="font-size: 8.5pt; color: #166534; margin-top: 3px; text-align: right; line-height: 1.25;">
            • ضرب الآحاد: ٦ × ٢ = ١٢ (نكتب ٢ ونعيد تجميع ١ للعشرات).<br>
            • ضرب العشرات: ٦ × ٣ = ١٨ + ١ = ١٩ ⇐ الناتج = <span class="ans-tag">١٩٢</span>
          </div>
        `
            : ""
        }
      </div>

      <!-- المسألة الثانية: 13 × 54 -->
      <div class="step-box" style="flex: 1; text-align: center;">
        <div style="font-weight: bold; border-bottom: 1px dashed #cbd5e1; padding-bottom: 2px; margin-bottom: 4px;">
          ( ٢ ) &nbsp;&nbsp; ١٣ × ٥٤
        </div>
        ${getVerticalMult2HTML(isAnswerKey)}
        ${
          isAnswerKey
            ? `
          <div style="font-size: 8.5pt; color: #166534; margin-top: 3px; text-align: right; line-height: 1.25;">
            • ٤ × ١٣ = ٥٢ &nbsp;|&nbsp; ٥٠ × ١٣ = ٦٥٠ &nbsp;⇐&nbsp; ٥٢ + ٦٥٠ = <span class="ans-tag">٧٠٢</span>
          </div>
        `
            : ""
        }
      </div>
    </div>
  </div>

  <!-- =====================================================================
       PAGE 2: Question 2 (Fill in blanks + 3 MCQs + Long Division) + Footer
       ===================================================================== -->
  <div class="page-container page-break">
    <!-- السؤال الثاني: (١٠ درجات) -->
    <div class="section-title">
      <div class="section-heading">السؤال الثاني : أجب عن الأسئلة التالية:</div>
      <div class="section-grade-box">
        <span class="section-grade-label">الدرجة</span>
        <span class="section-grade-val">١٠</span>
      </div>
    </div>

    <!-- فقرة أ: ضع الكلمات المناسبة -->
    <div class="sub-heading">أ ) ضع الكلمات التالية في مكانها المناسب : &nbsp;&nbsp; ( المقسوم عليه &nbsp;،&nbsp; ناتج القسمة &nbsp;،&nbsp; المقسوم )</div>

    ${fillInTheBlanks
      .map(
        (item) => `
      <div class="step-box" style="margin-bottom: 4px;">
        <div>${item.prompt}</div>
        ${
          isAnswerKey
            ? `
          <div style="margin-top: 2px; font-weight: bold; color: #15803d;">
            الإجابة الصحيحة: <span class="ans-tag">${item.correctAnswer}</span>
            <span style="font-size: 8.5pt; color: #166534; font-weight: normal; margin-right: 6px;">(${item.explanation})</span>
          </div>
        `
            : ""
        }
      </div>
    `
      )
      .join("")}

    <!-- فقرة ب: اختر الإجابة الصحيحة -->
    <div class="sub-heading" style="margin-top: 6px;">ب ) اختر الإجابة الصحيحة فيما يأتي بتظليل الحرف المناسب:</div>

    ${q2MCQs
      .map((q) => {
        const letters = ["أ", "ب", "جـ", "د"];
        return `
        <div class="mcq-box">
          <div class="mcq-q">
            <span>${q.questionText}</span>
          </div>
          <div class="mcq-opts">
            ${q.options
              .map((opt, i) => {
                const isCorrect = isAnswerKey && i === q.correctAnswerIndex;
                return `
                <div class="mcq-opt ${isCorrect ? "correct" : ""}">
                  <span class="opt-badge">${letters[i]}</span>
                  <span>${opt}</span>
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
              <strong>الشرح والتوضيح:</strong> ${q.explanation}
            </div>
          `
              : ""
          }
        </div>
      `;
      })
      .join("")}

    <!-- فقرة جـ: القسمة المطولة -->
    <div class="sub-heading" style="margin-top: 6px;">جـ ) أوجد ناتج وباقي القسمة مستعملاً خوارزمية القسمة المطولة:</div>

    <div style="display: flex; gap: 10px; margin-top: 2px;">
      <!-- المسألة الأولى: 68 ÷ 2 -->
      <div class="step-box" style="flex: 1; text-align: center;">
        <div style="font-weight: bold; border-bottom: 1px dashed #cbd5e1; padding-bottom: 2px; margin-bottom: 4px;">
          ( ١ ) &nbsp;&nbsp; ٦٨ ÷ ٢
        </div>
        ${getLongDivision1HTML(isAnswerKey)}
      </div>

      <!-- المسألة الثانية: 176 ÷ 16 -->
      <div class="step-box" style="flex: 1; text-align: center;">
        <div style="font-weight: bold; border-bottom: 1px dashed #cbd5e1; padding-bottom: 2px; margin-bottom: 4px;">
          ( ٢ ) &nbsp;&nbsp; ١٧٦ ÷ ١٦
        </div>
        ${getLongDivision2HTML(isAnswerKey)}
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

function MathG5M2Page() {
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
          onClick={() => generateMathG5M2PDF(true)}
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
          onClick={() => generateMathG5M2PDF(false)}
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
          pageId="math-g5-m2"
          grade="الصف الخامس الابتدائي"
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
            QUESTION 1: (10 MARKS)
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
              السؤال الأول : أجب عن الأسئلة التالية:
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

          {/* فقرة أ: اختر الإجابة الصحيحة (5 فقرات) */}
          <div
            style={{
              fontWeight: "bold",
              fontSize: "15.5px",
              color: "#000000",
              marginBottom: "10px",
            }}
          >
            ( أ ) اختر الإجابة الصحيحة فيما يأتي بتظليل الحرف المناسب:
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

          {/* فقرة ب: أوجد ناتج الضرب */}
          <div
            style={{
              fontWeight: "bold",
              fontSize: "15.5px",
              color: "#000000",
              margin: "18px 0 10px 0",
            }}
          >
            ( ب ) أوجد ناتج الضرب موضحاً خطوات الحل:
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            {/* المسألة 1: 32 × 6 */}
            {(() => {
              const isRevealed =
                showAllAnswers || revealedItems["q1-mult1"];

              return (
                <div
                  onClick={() => toggleItem("q1-mult1")}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "6px",
                    padding: "16px",
                    backgroundColor: "#ffffff",
                    cursor: "pointer",
                    textAlign: "center",
                    transition: "all 0.15s",
                  }}
                >
                  <div
                    style={{
                      fontWeight: "bold",
                      fontSize: "15px",
                      color: "#0f172a",
                      marginBottom: "8px",
                      borderBottom: "1px dashed #cbd5e1",
                      paddingBottom: "4px",
                    }}
                  >
                    ( ١ ) &nbsp;&nbsp; ٣٢ × ٦
                  </div>

                  <VerticalMult1 isAnswerKey={isRevealed} />

                  {isRevealed && (
                    <div
                      style={{
                        backgroundColor: "#f0fdf4",
                        border: "1px dashed #86efac",
                        padding: "8px 12px",
                        borderRadius: "4px",
                        fontSize: "13px",
                        color: "#166534",
                        marginTop: "10px",
                        textAlign: "right",
                      }}
                    >
                      • ضرب الآحاد: ٦ × ٢ = ١٢ (نكتب ٢ ونحتفظ بـ ١ فوق العشرات).<br />
                      • ضرب العشرات: ٦ × ٣ = ١٨ + ١ = ١٩ ⇐ الناتج ={" "}
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          padding: "1px 6px",
                          borderRadius: "3px",
                          fontWeight: "bold",
                        }}
                      >
                        ١٩٢
                      </span>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* المسألة 2: 13 × 54 */}
            {(() => {
              const isRevealed =
                showAllAnswers || revealedItems["q1-mult2"];

              return (
                <div
                  onClick={() => toggleItem("q1-mult2")}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "6px",
                    padding: "16px",
                    backgroundColor: "#ffffff",
                    cursor: "pointer",
                    textAlign: "center",
                    transition: "all 0.15s",
                  }}
                >
                  <div
                    style={{
                      fontWeight: "bold",
                      fontSize: "15px",
                      color: "#0f172a",
                      marginBottom: "8px",
                      borderBottom: "1px dashed #cbd5e1",
                      paddingBottom: "4px",
                    }}
                  >
                    ( ٢ ) &nbsp;&nbsp; ١٣ × ٥٤
                  </div>

                  <VerticalMult2 isAnswerKey={isRevealed} />

                  {isRevealed && (
                    <div
                      style={{
                        backgroundColor: "#f0fdf4",
                        border: "1px dashed #86efac",
                        padding: "8px 12px",
                        borderRadius: "4px",
                        fontSize: "13px",
                        color: "#166534",
                        marginTop: "10px",
                        textAlign: "right",
                      }}
                    >
                      • ٤ × ١٣ = ٥٢ (٤ × ٣ = ١٢ نكتب ٢ ونحتفظ بـ ١ فوق العشرات).<br />
                      • ٥٠ × ١٣ = ٦٥٠.<br />
                      • جمع نواتج الضرب الجزئية: ٥٢ + ٦٥٠ ={" "}
                      <span
                        style={{
                          backgroundColor: "#dcfce7",
                          padding: "1px 6px",
                          borderRadius: "3px",
                          fontWeight: "bold",
                        }}
                      >
                        ٧٠٢
                      </span>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>

        {/* Separator Line */}
        <div
          style={{ borderBottom: "1.5px dotted #94a3b8", margin: "24px 0" }}
        />

        {/* =================================================================
            QUESTION 2: (10 MARKS)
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
              السؤال الثاني : أجب عن الأسئلة التالية:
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

          {/* فقرة أ: ضع الكلمات في مكانها المناسب */}
          <div
            style={{
              fontWeight: "bold",
              fontSize: "15.5px",
              color: "#000000",
              marginBottom: "10px",
            }}
          >
            ( أ ) ضع الكلمات التالية في مكانها المناسب : &nbsp;&nbsp; ( المقسوم عليه
            &nbsp;،&nbsp; ناتج القسمة &nbsp;،&nbsp; المقسوم )
          </div>

          {fillInTheBlanks.map((item) => {
            const isRevealed =
              showAllAnswers || revealedItems[`fill-${item.id}`];

            return (
              <div
                key={item.id}
                onClick={() => toggleItem(`fill-${item.id}`)}
                style={{
                  border: "1.5px solid #000000",
                  borderRadius: "6px",
                  padding: "12px 16px",
                  marginBottom: "10px",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ fontSize: "15.5px", fontWeight: "bold" }}>
                  {toArabicDigits(item.id)}- {item.prompt}
                </div>

                {isRevealed && (
                  <div
                    style={{
                      marginTop: "6px",
                      backgroundColor: "#f0fdf4",
                      padding: "6px 12px",
                      borderRadius: "4px",
                      color: "#166534",
                      fontSize: "14px",
                    }}
                  >
                    الإجابة الصحيحة:{" "}
                    <span
                      style={{
                        backgroundColor: "#dcfce7",
                        padding: "2px 8px",
                        borderRadius: "4px",
                        fontWeight: "bold",
                        border: "1px solid #86efac",
                      }}
                    >
                      {item.correctAnswer}
                    </span>{" "}
                    <span style={{ color: "#64748b", marginRight: "8px" }}>
                      ({item.explanation})
                    </span>
                  </div>
                )}
              </div>
            );
          })}

          {/* فقرة ب: اختر الإجابة الصحيحة (3 فقرات) */}
          <div
            style={{
              fontWeight: "bold",
              fontSize: "15.5px",
              color: "#000000",
              margin: "18px 0 10px 0",
            }}
          >
            ( ب ) اختر الإجابة الصحيحة فيما يأتي بتظليل الحرف المناسب:
          </div>

          {q2MCQs.map((q) => {
            const isRevealed =
              showAllAnswers || revealedItems[`q2-mcq-${q.id}`];

            return (
              <div
                key={q.id}
                onClick={() => toggleItem(`q2-mcq-${q.id}`)}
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

          {/* فقرة جـ: أوجد ناتج وباقي القسمة (القسمة المطولة) */}
          <div
            style={{
              fontWeight: "bold",
              fontSize: "15.5px",
              color: "#000000",
              margin: "18px 0 10px 0",
            }}
          >
            ( جـ ) أوجد ناتج وباقي القسمة مستعملاً خوارزمية القسمة المطولة:
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            {/* القسمة الأولى: 68 ÷ 2 */}
            {(() => {
              const isRevealed =
                showAllAnswers || revealedItems["q2-div1"];

              return (
                <div
                  onClick={() => toggleItem("q2-div1")}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "6px",
                    padding: "16px",
                    backgroundColor: "#ffffff",
                    cursor: "pointer",
                    textAlign: "center",
                    transition: "all 0.15s",
                  }}
                >
                  <div
                    style={{
                      fontWeight: "bold",
                      fontSize: "15px",
                      color: "#0f172a",
                      marginBottom: "8px",
                      borderBottom: "1px dashed #cbd5e1",
                      paddingBottom: "4px",
                    }}
                  >
                    ( ١ ) &nbsp;&nbsp; ٦٨ ÷ ٢
                  </div>

                  <LongDivisionSVG1 isAnswerKey={isRevealed} />

                  {isRevealed && (
                    <div
                      style={{
                        fontSize: "14px",
                        color: "#166534",
                        fontWeight: "bold",
                        marginTop: "8px",
                        backgroundColor: "#f0fdf4",
                        padding: "6px",
                        borderRadius: "4px",
                        border: "1px dashed #86efac",
                      }}
                    >
                      الناتج: ٣٤ &nbsp;|&nbsp; الباقي: ٠
                    </div>
                  )}
                </div>
              );
            })()}

            {/* القسمة الثانية: 176 ÷ 16 */}
            {(() => {
              const isRevealed =
                showAllAnswers || revealedItems["q2-div2"];

              return (
                <div
                  onClick={() => toggleItem("q2-div2")}
                  style={{
                    border: "1.5px solid #000000",
                    borderRadius: "6px",
                    padding: "16px",
                    backgroundColor: "#ffffff",
                    cursor: "pointer",
                    textAlign: "center",
                    transition: "all 0.15s",
                  }}
                >
                  <div
                    style={{
                      fontWeight: "bold",
                      fontSize: "15px",
                      color: "#0f172a",
                      marginBottom: "8px",
                      borderBottom: "1px dashed #cbd5e1",
                      paddingBottom: "4px",
                    }}
                  >
                    ( ٢ ) &nbsp;&nbsp; ١٧٦ ÷ ١٦
                  </div>

                  <LongDivisionSVG2 isAnswerKey={isRevealed} />

                  {isRevealed && (
                    <div
                      style={{
                        fontSize: "14px",
                        color: "#166534",
                        fontWeight: "bold",
                        marginTop: "8px",
                        backgroundColor: "#f0fdf4",
                        padding: "6px",
                        borderRadius: "4px",
                        border: "1px dashed #86efac",
                      }}
                    >
                      الناتج: ١١ &nbsp;|&nbsp; الباقي: ٠
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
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
