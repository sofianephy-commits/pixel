import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/loghati-g7-diagnostic")({
  component: ExamPage,
});

/* =========================================
   1. TYPES
   ========================================= */

type MCQData = {
  id: string;
  type: "MCQ";
  questionText?: string | React.ReactNode;
  options: { letter: string; text: string }[];
  correctLetter: string;
  correctText: string;
  explanation: string;
};

type WordProblemData = {
  id: string;
  type: "WordProblem";
  questionText: string | React.ReactNode;
  answer: React.ReactNode;
};

type ExamQuestion = MCQData | WordProblemData;

type ExamSection = {
  title: string;
  text?: React.ReactNode;
  questions: ExamQuestion[];
};

type ExamData = {
  sections: ExamSection[];
};

/* =========================================
   2. EXAM DATA
   ========================================= */

const examData: ExamData = {
  sections: [
    {
      title: "السؤال الأول: اختاري الإجابة الصحيحة فيما يلي:",
      questions: [
        {
          id: "q1",
          type: "MCQ",
          questionText: "١/ أسلوب الشرط بأركانه الثلاثة في جملة:",
          options: [
            { letter: "أ", text: "إن تخدم وطنك تسعد" },
            { letter: "ب", text: "اكتب سيرتك الذاتية" },
            { letter: "جـ", text: "كتب محمد الدرس" },
            { letter: "د", text: "لا تنظر خلفك" }
          ],
          correctLetter: "أ",
          correctText: "إن تخدم وطنك تسعد",
          explanation: "تحتوي الجملة على أداة الشرط (إن) وفعل الشرط (تخدم) وجواب الشرط (تسعد)."
        },
        {
          id: "q2",
          type: "MCQ",
          questionText: "٢/ الاسم المختوم بألف لينة :",
          options: [
            { letter: "أ", text: "الطالب" },
            { letter: "ب", text: "سما" },
            { letter: "جـ", text: "جبال" },
            { letter: "د", text: "يرقى" }
          ],
          correctLetter: "ب",
          correctText: "سما",
          explanation: "كلمة (سما) اسم ختم بألف لينة، أما (يرقى) فهو فعل."
        },
        {
          id: "q3",
          type: "MCQ",
          questionText: "٣/ ( يسعى المسلم لعمل الخير ) نوع الفعل الذي تحته خط (يسعى):",
          options: [
            { letter: "أ", text: "صحيح الآخر" },
            { letter: "ب", text: "معتل الآخر" },
            { letter: "جـ", text: "من الأفعال الخمسة" },
            { letter: "د", text: "أمر" }
          ],
          correctLetter: "ب",
          correctText: "معتل الآخر",
          explanation: "الفعل (يسعى) انتهى بألف لينة (حرف علة) ولذلك فهو فعل مضارع معتل الآخر."
        },
        {
          id: "q4",
          type: "MCQ",
          questionText: "٤/ (الطالب يحبون المدرسة) إعراب الفعل يحبون هو فعل مضارع مرفوع بـ........... :",
          options: [
            { letter: "أ", text: "بحذف النون" },
            { letter: "ب", text: "بالضمة" },
            { letter: "جـ", text: "بالواو" },
            { letter: "د", text: "بثبوت النون" }
          ],
          correctLetter: "د",
          correctText: "بثبوت النون",
          explanation: "لأنه فعل مضارع اتصلت به واو الجماعة فصار من الأفعال الخمسة، ويرفع بثبوت النون."
        },
        {
          id: "q5",
          type: "MCQ",
          questionText: "٥/ ( في بلدنا مهبط الوحي ) ماتحته خط (مهبط):",
          options: [
            { letter: "أ", text: "اسم زمان" },
            { letter: "ب", text: "اسم مجرور" },
            { letter: "جـ", text: "اسم مكان" },
            { letter: "د", text: "فاعل" }
          ],
          correctLetter: "جـ",
          correctText: "اسم مكان",
          explanation: "كلمة (مهبط) تدل على مكان هبوط الوحي، ولذلك فهي اسم مكان."
        },
        {
          id: "q6",
          type: "MCQ",
          questionText: "٦/ (لم تتأخر السعودية عن خدمة المسلمين ) الحالة الإعرابية للفعل المضارع (تتأخر):",
          options: [
            { letter: "أ", text: "الرفع" },
            { letter: "ب", text: "الجر" },
            { letter: "جـ", text: "النصب" },
            { letter: "د", text: "الجزم" }
          ],
          correctLetter: "د",
          correctText: "الجزم",
          explanation: "لأن الفعل المضارع سبق بأداة الجزم (لم)، فيكون مجزومًا."
        },
        {
          id: "q7",
          type: "MCQ",
          questionText: "٧/ المصدر من الفعل ( كتب ):",
          options: [
            { letter: "أ", text: "كتابة" },
            { letter: "ب", text: "كاتب" },
            { letter: "جـ", text: "مكتوب" },
            { letter: "د", text: "مكتب" }
          ],
          correctLetter: "أ",
          correctText: "كتابة",
          explanation: "المصدر هو ما دل على حدث مجرد من الزمن، والمصدر من كتب هو (كتابة)."
        },
        {
          id: "q8",
          type: "MCQ",
          questionText: "٨/ (احرصي على صلة الرحم كي تنالي الأجر) نوع الفعل المضارع في الجملة (تنالي):",
          options: [
            { letter: "أ", text: "صحيح الآخر" },
            { letter: "ب", text: "معتل الآخر" },
            { letter: "جـ", text: "من الأفعال الخمسة" },
            { letter: "د", text: "جامد" }
          ],
          correctLetter: "جـ",
          correctText: "من الأفعال الخمسة",
          explanation: "لأنه فعل مضارع اتصلت به ياء المخاطبة، فهو من الأفعال الخمسة."
        },
        {
          id: "q9",
          type: "MCQ",
          questionText: "٩/ (لا تخرج من غير استئذان) العلامة الإعرابية لما تحته خط (تخرج):",
          options: [
            { letter: "أ", text: "مجزوم بالسكون" },
            { letter: "ب", text: "منصوب بالفتحة" },
            { letter: "جـ", text: "مرفوع بالضمة" },
            { letter: "د", text: "مجزوم بحذف حرف العلة" }
          ],
          correctLetter: "أ",
          correctText: "مجزوم بالسكون",
          explanation: "لأنه فعل مضارع صحيح الآخر وسبق بأداة الجزم (لا) الناهية، فيجزم بالسكون."
        },
        {
          id: "q10",
          type: "MCQ",
          questionText: "١٠/ ( ابتسم كي تزيد محبتك عند الناس) الفعل المضارع المنصوب في الجملة :",
          options: [
            { letter: "أ", text: "ابتسم" },
            { letter: "ب", text: "محبتك" },
            { letter: "جـ", text: "تزيد" },
            { letter: "د", text: "الناس" }
          ],
          correctLetter: "جـ",
          correctText: "تزيد",
          explanation: "الفعل المضارع (تزيد) سبق بأداة النصب (كي) فهو منصوب."
        },
        {
          id: "q11",
          type: "MCQ",
          questionText: "١١/ ( استلمت رسالة من ............ ) :",
          options: [
            { letter: "أ", text: "راضيًا" },
            { letter: "ب", text: "راضٍ" },
            { letter: "جـ", text: "راض" },
            { letter: "د", text: "راضًا" }
          ],
          correctLetter: "ب",
          correctText: "راضٍ",
          explanation: "لأنه اسم منقوص نكرة في موضع جر، فتحذف ياؤه ويعوض عنها بكسرتين (تنوين عوض)."
        },
        {
          id: "q12",
          type: "MCQ",
          questionText: "١٢/ (هذه ............. ) :",
          options: [
            { letter: "أ", text: "سماءٌ" },
            { letter: "ب", text: "سماءِ" },
            { letter: "جـ", text: "سماءَ" },
            { letter: "د", text: "سماءًا" }
          ],
          correctLetter: "أ",
          correctText: "سماءٌ",
          explanation: "الكلمة هنا في موضع خبر للمبتدأ (هذه)، والخبر يكون مرفوعًا بالضمة."
        },
        {
          id: "q13",
          type: "MCQ",
          questionText: "١٣/ (الاستغفار من خلق التائبين ) وزن المصدر في الجملة (الاستغفار):",
          options: [
            { letter: "أ", text: "استفعال" },
            { letter: "ب", text: "فعالة" },
            { letter: "جـ", text: "افعال" },
            { letter: "د", text: "تفعيل" }
          ],
          correctLetter: "أ",
          correctText: "استفعال",
          explanation: "المصدر (استغفار) فعله الماضي (استغفر)، فيكون وزنه على (استفعال)."
        },
        {
          id: "q14",
          type: "MCQ",
          questionText: "١٤/ اسم الفاعل من الفعل رسم:",
          options: [
            { letter: "أ", text: "مرسوم" },
            { letter: "ب", text: "مرسم" },
            { letter: "جـ", text: "رسما" },
            { letter: "د", text: "راسم" }
          ],
          correctLetter: "د",
          correctText: "راسم",
          explanation: "يصاغ اسم الفاعل من الفعل الثلاثي (رسم) على وزن فاعل ليصبح (راسم)."
        },
        {
          id: "q15",
          type: "MCQ",
          questionText: "١٥/ (سلمت على الفتى ) علامة جر ماتحته خط (الفتى):",
          options: [
            { letter: "أ", text: "الكسرة الظاهرة" },
            { letter: "ب", text: "السكون" },
            { letter: "جـ", text: "الألف" },
            { letter: "د", text: "الكسرة المقدرة" }
          ],
          correctLetter: "د",
          correctText: "الكسرة المقدرة",
          explanation: "الفتى اسم مقصور معرب ينتهي بألف لازمة، فتقدر عليه الحركات ومنها الكسرة للتعذر."
        },
        {
          id: "q16",
          type: "MCQ",
          questionText: "١٦/ ( امتنع الطالب عن الحضور ) الفعل المضارع من الفعل امتنع:",
          options: [
            { letter: "أ", text: "يمتنع" },
            { letter: "ب", text: "امتناع" },
            { letter: "جـ", text: "امتنعوا" },
            { letter: "د", text: "اِمتنع" }
          ],
          correctLetter: "أ",
          correctText: "يمتنع",
          explanation: "الفعل المضارع الذي يدل على الحدث في الزمن الحاضر أو المستقبل من امتنع هو (يمتنع)."
        },
        {
          id: "q17",
          type: "MCQ",
          questionText: "١٧/ (عصا – قفا ) كتبت الألف اللينة قائمة لأن:",
          options: [
            { letter: "أ", text: "أصلها ياء" },
            { letter: "ب", text: "جمع" },
            { letter: "جـ", text: "أصلها واو" },
            { letter: "د", text: "مؤنث" }
          ],
          correctLetter: "جـ",
          correctText: "أصلها واو",
          explanation: "لأنها أسماء ثلاثية أصل ألفها واو، فتكتب قائمة."
        },
        {
          id: "q18",
          type: "MCQ",
          questionText: "١٨/ (استحيا ) كتبت الألف اللينة قائمة في الفعل لأن:",
          options: [
            { letter: "أ", text: "الفعل أكثر من ثلاثي ولم يسبق بياء" },
            { letter: "ب", text: "الفعل ثلاثي لم يسبق بياء" },
            { letter: "جـ", text: "الفعل ثلاثي وسبق بياء" },
            { letter: "د", text: "الفعل أكثر من ثلاثي وسبق بياء" }
          ],
          correctLetter: "د",
          correctText: "الفعل أكثر من ثلاثي وسبق بياء",
          explanation: "القاعدة تقول إذا زاد الفعل عن ثلاثة أحرف وسبقت ألفه بياء، فإنها تكتب قائمة."
        },
        {
          id: "q19",
          type: "MCQ",
          questionText: "١٩/ ( الهدى ) كتبت الألف اللينة على صورة ياء لأن :",
          options: [
            { letter: "أ", text: "ثلاثي أصل ألفه واو" },
            { letter: "ب", text: "ثلاثي أصل ألفه ياء" },
            { letter: "جـ", text: "غير ثلاثي أصل ألفه ياء" },
            { letter: "د", text: "غير ثلاثي أصل ألفه واو" }
          ],
          correctLetter: "ب",
          correctText: "ثلاثي أصل ألفه ياء",
          explanation: "لأنه اسم ثلاثي (هدى) وأصل ألفه ياء، ولذلك تكتب على صورة ياء غير منقوطة."
        },
        {
          id: "q20",
          type: "MCQ",
          questionText: "٢٠/ (من يربط حزام الأمان يحد من أثر الحوادث) نوع الأسلوب في الجملة السابقة :",
          options: [
            { letter: "أ", text: "نفي" },
            { letter: "ب", text: "توكيد" },
            { letter: "جـ", text: "نهي" },
            { letter: "د", text: "شرط" }
          ],
          correctLetter: "د",
          correctText: "شرط",
          explanation: "الجملة بدأت بأداة الشرط (من) وتربط بين فعل الشرط وجوابه، ولذلك فهو أسلوب شرط."
        }
      ]
    }
  ]
};

/* =========================================
   3. COMPONENTS
   ========================================= */

// Interactive Hook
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
        fontFamily: "Calibri, sans-serif"
      }}
    >
      {open ? "إخفاء الإجابة ▲" : "عرض الإجابة ▼"}
    </button>
  );
}

// Explanation Component
function ExamExplanation({
  open,
  correctLetter,
  correctText,
  explanationText,
}: {
  open: boolean;
  correctLetter: string;
  correctText: string;
  explanationText: string;
}) {
  if (!open) return null;
  return (
    <div
      style={{
        padding: "12px 16px",
        border: "1px solid #e2e8f0",
        background: "#fffdf5",
        fontSize: 15.5,
        lineHeight: 1.8,
        color: "#1e293b",
        marginTop: -1,
        borderBottom: "1px solid #000",
        borderLeft: "1px solid #000",
        borderRight: "1px solid #000",
      }}
    >
      <p style={{ margin: 0, fontWeight: "bold" }}>
        الإجابة الصحيحة: {correctLetter} - {correctText}
      </p>
      <p style={{ margin: "6px 0 0 0" }}>
        <strong>الشرح:</strong> {explanationText}
      </p>
    </div>
  );
}

// MCQ Component
function ExamMCQCell({
  letter,
  text,
  isCorrect,
  open,
  totalOptions,
}: {
  letter: string;
  text: string;
  isCorrect: boolean;
  open: boolean;
  totalOptions: number;
}) {
  const isHighlighted = open && isCorrect;
  return (
    <td style={{ border: "1px solid #000", padding: "8px 16px", width: `${100 / totalOptions}%`, verticalAlign: "middle" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ fontWeight: "bold" }}>{letter}</span>
        <div
          style={{
            flex: 1,
            textAlign: "center",
            padding: "4px 8px",
            border: isHighlighted ? "2px solid #dc2626" : "2px solid transparent",
            color: isHighlighted ? "#dc2626" : "inherit",
            fontWeight: isHighlighted ? "bold" : "normal",
          }}
        >
          {text}
        </div>
      </div>
    </td>
  );
}

function ExamMCQ({ data }: { data: MCQData }) {
  const { open, setOpen } = useInteractive();
  
  return (
    <div style={{ marginBottom: 24, position: "relative" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #000", textAlign: "right" }} dir="rtl">
        <tbody>
          <tr>
            <td
              colSpan={data.options.length}
              style={{ border: "1px solid #000", padding: "16px", background: "#f8fafc", position: "relative" }}
            >
              <div style={{ paddingLeft: "100px", fontWeight: "bold" }}>{data.questionText}</div>
              <ShowAnswerButton open={open} setOpen={setOpen} />
            </td>
          </tr>
          <tr>
            {data.options.map((opt, i) => (
              <ExamMCQCell
                key={i}
                letter={opt.letter}
                text={opt.text}
                isCorrect={opt.letter === data.correctLetter}
                open={open}
                totalOptions={data.options.length}
              />
            ))}
          </tr>
        </tbody>
      </table>
      <ExamExplanation
        open={open}
        correctLetter={data.correctLetter}
        correctText={data.correctText}
        explanationText={data.explanation}
      />
    </div>
  );
}

/* =========================================
   4. MAIN EXAM PAGE COMPONENT
   ========================================= */

function ExamPage() {
  return (
    <div style={{ background: "#e2e8f0", minHeight: "100vh", padding: "20px 0", fontFamily: "Calibri, sans-serif", fontSize: 15.5 }} dir="rtl">
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          background: "#fff",
          padding: "40px",
          border: "2px solid #000",
          color: "#000",
        }}
      >
        <ExamHeader pageId="loghati-g7-diagnostic" subject="لغتي" grade="الأول المتوسط" time="ساعة" defaultTitle="اختبار تشخيصي" coloredTitlePart="لغتي" />

        {examData.sections.map((section, sIdx) => (
          <div key={sIdx} style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: 18, fontWeight: "bold", background: "#f1f5f9", padding: "8px 16px", border: "1px solid #000", marginBottom: 16 }}>
              {section.title}
            </h2>
            
            {section.text && (
              <div style={{ padding: "0 16px 16px 16px" }}>
                {section.text}
              </div>
            )}

            {section.questions.map((q, qIdx) => {
              if (q.type === "MCQ") return <ExamMCQ key={qIdx} data={q as MCQData} />;
              return null;
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
