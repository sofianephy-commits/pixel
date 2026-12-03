import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/math-g5-diagnostic")({
  head: () => ({
    meta: [
      { title: "Math Diagnostic Exam – Grade 5" },
      { name: "description", content: "Interactive Arabic Math diagnostic exam worksheet for grade 5." },
    ],
  }),
  component: MathG5ExamPage,
});

function useInteractive() {
  const [open, setOpen] = useState(false);
  return { open, setOpen };
}

function ShowAnswerButton({ open, setOpen }: { open: boolean; setOpen: (o: boolean) => void }) {
  return (
    <button
      onClick={() => setOpen(!open)}
      style={{
        fontSize: 12,
        padding: "4px 10px",
        border: "1px solid #cbd5e1",
        background: "#f8fafc",
        borderRadius: 4,
        cursor: "pointer",
        position: "absolute",
        left: 8,
        top: 8,
        fontFamily: "Calibri, sans-serif",
      }}
    >
      {open ? "إخفاء الإجابة ▲" : "عرض الإجابة ▼"}
    </button>
  );
}

const QuestionBlock = ({ children, isLast }: { children: (open: boolean) => React.ReactNode; isLast?: boolean }) => {
  const { open, setOpen } = useInteractive();
  return (
    <div
      style={{
        position: "relative",
        padding: "32px 16px",
        borderBottom: isLast ? "none" : "2px solid #000",
        background: "#fff",
      }}
    >
      <ShowAnswerButton open={open} setOpen={setOpen} />
      <div style={{ marginTop: "16px" }}>{children(open)}</div>
    </div>
  );
};

const NumberLine = () => (
  <div style={{ position: "relative", width: "100%", height: "80px", margin: "20px 0" }} dir="ltr">
    <svg viewBox="0 0 800 100" style={{ width: "100%", height: "100%" }}>
      {/* Draw arrow line */}
      <line x1="40" y1="50" x2="760" y2="50" stroke="#000" strokeWidth="2.5" />
      <polygon points="40,50 55,42 55,58" fill="#000" />
      <polygon points="760,50 745,42 745,58" fill="#000" />

      {/* Draw ticks and numbers */}
      {Array.from({ length: 17 }).map((_, i) => {
        const x = 80 + i * 40;
        return (
          <g key={i}>
            <line x1={x} y1="42" x2={x} y2="58" stroke="#000" strokeWidth="2.5" />
            <text x={x} y="80" textAnchor="middle" fontSize="18" fontFamily="Calibri, sans-serif" fontWeight="bold">
              {["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩", "١٠", "١١", "١٢", "١٣", "١٤", "١٥", "١٦"][i]}
            </text>
          </g>
        );
      })}

      {/* Draw letters */}
      {[
        { letter: "أ", pos: 1 },
        { letter: "ب", pos: 3 },
        { letter: "ج", pos: 5 },
        { letter: "د", pos: 8 },
        { letter: "هـ", pos: 12 },
        { letter: "ف", pos: 13 },
      ].map((item) => (
        <text
          key={item.letter}
          x={80 + item.pos * 40}
          y="30"
          textAnchor="middle"
          fontSize="22"
          fontFamily="Calibri, sans-serif"
          fontWeight="bold"
        >
          {item.letter}
        </text>
      ))}
    </svg>
  </div>
);

function MathG5ExamPage() {
  return (
    <div style={{ background: "#e2e8f0", minHeight: "100vh", padding: "24px 12px" }} dir="rtl">
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          background: "#fff",
          padding: "40px",
          border: "2px solid #000",
          fontFamily: "Calibri, sans-serif",
          color: "#000",
          fontSize: 15.5,
          lineHeight: 1.6,
        }}
      >
        <ExamHeader
          pageId="math-g5-diagnostic"
          subject="الرياضيات"
          grade="الخامس الابتدائي"
          time="ساعة ونصف"
          defaultTitle="اختبار تشخيصي رياضيات خامس ابتدائي"
        />

        <div style={{ borderTop: "2px solid #000", marginTop: "24px" }}>
          {/* Question 1 */}
          <QuestionBlock>
            {(open) => (
              <div>
                <div style={{ fontWeight: "bold", marginBottom: "16px", fontSize: "18px" }}>
                  س١/ اكتب العدد الذي يمثل كل نقطة على خط الأعداد فيما يأتي:
                </div>
                <NumberLine />
                <div style={{ display: "flex", justifyContent: "space-around", marginTop: "30px", fontSize: "20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ fontWeight: "bold" }}>ج</span>
                    <div
                      style={{
                        width: "80px",
                        borderBottom: "2px solid #000",
                        textAlign: "center",
                        color: "#dc2626",
                        fontWeight: "bold",
                        minHeight: "30px",
                      }}
                    >
                      {open ? "٥" : ""}
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ fontWeight: "bold" }}>ب</span>
                    <div
                      style={{
                        width: "80px",
                        borderBottom: "2px solid #000",
                        textAlign: "center",
                        color: "#dc2626",
                        fontWeight: "bold",
                        minHeight: "30px",
                      }}
                    >
                      {open ? "٣" : ""}
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ fontWeight: "bold" }}>ف</span>
                    <div
                      style={{
                        width: "80px",
                        borderBottom: "2px solid #000",
                        textAlign: "center",
                        color: "#dc2626",
                        fontWeight: "bold",
                        minHeight: "30px",
                      }}
                    >
                      {open ? "١٣" : ""}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </QuestionBlock>

          {/* Question 2 */}
          <QuestionBlock>
            {(open) => (
              <div>
                <div style={{ fontWeight: "bold", marginBottom: "32px", fontSize: "18px" }}>
                  س٢/ سم منزلة الرقم الذي تحته خط في الأعداد التالية :
                </div>
                <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center" }}>
                  <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
                    <span style={{ fontSize: "24px", letterSpacing: "3px" }}>
                      ١٥٦<span style={{ textDecoration: "underline" }}>٧</span>٩٤٤
                    </span>
                    <div
                      style={{
                        width: "160px",
                        borderBottom: "2px solid #000",
                        textAlign: "center",
                        color: "#dc2626",
                        fontWeight: "bold",
                        fontSize: "18px",
                        minHeight: "30px",
                      }}
                    >
                      {open ? "أحاد الألوف" : ""}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
                    <span style={{ fontSize: "24px", letterSpacing: "3px" }}>
                      ١٣٤<span style={{ textDecoration: "underline" }}>٨</span>٩٠١٢
                    </span>
                    <div
                      style={{
                        width: "160px",
                        borderBottom: "2px solid #000",
                        textAlign: "center",
                        color: "#dc2626",
                        fontWeight: "bold",
                        fontSize: "18px",
                        minHeight: "30px",
                      }}
                    >
                      {open ? "عشرات الألوف" : ""}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </QuestionBlock>

          {/* Question 3 */}
          <QuestionBlock>
            {(open) => (
              <div>
                <div style={{ fontWeight: "bold", marginBottom: "32px", fontSize: "18px" }}>
                  س٣/ قارن بين العددين في كل مما يأتي مستعملاً ( &gt; ، &lt; ، = ) :
                </div>
                <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "24px", fontSize: "24px", letterSpacing: "2px" }}>
                    <span>٢٣٥٢٨</span>
                    <div
                      style={{
                        width: "50px",
                        height: "50px",
                        borderRadius: "50%",
                        border: "2px solid #000",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#dc2626",
                        fontWeight: "bold",
                        letterSpacing: "0",
                      }}
                    >
                      {open ? "<" : ""}
                    </div>
                    <span>٢٣٥٢٩</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "24px", fontSize: "24px", letterSpacing: "2px" }}>
                    <span>٦٫٢٩</span>
                    <div
                      style={{
                        width: "50px",
                        height: "50px",
                        borderRadius: "50%",
                        border: "2px solid #000",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#dc2626",
                        fontWeight: "bold",
                        letterSpacing: "0",
                      }}
                    >
                      {open ? "<" : ""}
                    </div>
                    <span>٦٫٣٣</span>
                  </div>
                </div>
              </div>
            )}
          </QuestionBlock>

          {/* Question 4 */}
          <QuestionBlock>
            {(open) => (
              <div>
                <div style={{ fontWeight: "bold", marginBottom: "32px", fontSize: "18px" }}>
                  س٤/ اكتب كل كسر مما يأتي في صورة كسر عشري:
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "0 40px", alignItems: "center", fontSize: "22px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <span style={{ borderBottom: "2px solid #000", padding: "0 8px", marginBottom: "4px" }}>٦٨٣</span>
                      <span>١٠٠٠</span>
                    </div>
                    <span>=</span>
                    <div style={{ width: "80px", color: "#dc2626", fontWeight: "bold", textAlign: "center" }}>{open ? "٠٫٦٨٣" : ""}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <span style={{ borderBottom: "2px solid #000", padding: "0 8px", marginBottom: "4px" }}>٩١</span>
                      <span>١٠٠</span>
                    </div>
                    <span>=</span>
                    <div style={{ width: "80px", color: "#dc2626", fontWeight: "bold", textAlign: "center" }}>{open ? "٠٫٩١" : ""}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <span style={{ borderBottom: "2px solid #000", padding: "0 8px", marginBottom: "4px" }}>٧</span>
                      <span>١٠</span>
                    </div>
                    <span>=</span>
                    <div style={{ width: "80px", color: "#dc2626", fontWeight: "bold", textAlign: "center" }}>{open ? "٠٫٧" : ""}</div>
                  </div>
                </div>
              </div>
            )}
          </QuestionBlock>

          {/* Question 5 */}
          <QuestionBlock isLast>
            {(open) => (
              <div>
                <div style={{ fontWeight: "bold", marginBottom: "16px", fontSize: "18px" }}>
                  س٥/ أكتب العدد بالصيغة القياسية :
                </div>
                <div style={{ marginBottom: "32px", fontSize: "20px" }}>
                  ثمانية مليون و تسع مئة وثلاثة وثلاثون ألفا وست مئة وأربعون .
                </div>
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <div
                    style={{
                      width: "80%",
                      borderBottom: "3px dotted #000",
                      minHeight: "40px",
                      textAlign: "center",
                      color: "#dc2626",
                      fontWeight: "bold",
                      fontSize: "24px",
                      letterSpacing: "4px",
                    }}
                  >
                    {open ? "٨٩٣٣٦٤٠" : ""}
                  </div>
                </div>
              </div>
            )}
          </QuestionBlock>
        </div>
      </div>
    </div>
  );
}
