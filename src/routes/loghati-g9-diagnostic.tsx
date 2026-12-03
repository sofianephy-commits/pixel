import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/loghati-g9-diagnostic")({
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
      title: "السؤال الأول : فهم المقروء :",
      text: (
        <div style={{ marginBottom: 16, fontSize: 18, lineHeight: 1.8 }}>
          <p>هناك ما يسمى بالتفكير السلبي، وهو التشاؤم الذي يؤدي إلى توقع النتائج السلبية ومنع الإنسان من الإقدام على البدء بالعمل، ولهذا النوع من التفكير أسباب متعددة، منها: ضعف الثقة بالنفس، والمقارنة بين الشخص وأقرانه في العمر أو التخصص، والبعد عن المشاركة الاجتماعية، والتفكير الزائد في الأحداث والمواقف الماضية، ولنعالج هذا النوع من التفكير علينا أن نحدد ما نريد تغييره في حياتنا، ونتقرب من الأشخاص الإيجابيين، ونقيم أنفسنا بشكل دائم، ونخصص وقتًا يوميًا للتأمل.</p>
        </div>
      ),
      questions: [
        {
          id: "q1_1",
          type: "MCQ",
          questionText: "١- مضاد كلمة التشاؤم:",
          options: [
            { letter: "أ", text: "التفاؤل" },
            { letter: "ب", text: "الإصرار" },
            { letter: "جـ", text: "الأمل" }
          ],
          correctLetter: "أ",
          correctText: "التفاؤل",
          explanation: "مضاد التشاؤم هو التفاؤل."
        },
        {
          id: "q1_2",
          type: "MCQ",
          questionText: "٢- من نتائج التفكير السلبي:",
          options: [
            { letter: "أ", text: "تعطيل العمل" },
            { letter: "ب", text: "إنجاز العمل" },
            { letter: "جـ", text: "الثقة بالنفس" }
          ],
          correctLetter: "أ",
          correctText: "تعطيل العمل",
          explanation: "كما جاء في النص، يؤدي التفكير السلبي إلى منع الإنسان من الإقدام على البدء بالعمل."
        },
        {
          id: "q1_3",
          type: "MCQ",
          questionText: "٣- ما رأيك في الأب الذي يقول لابنه: درجتك أقل من درجتك زملائك في الفصل؟",
          options: [
            { letter: "أ", text: "يشجعه على تحسين درجته" },
            { letter: "ب", text: "قد يصيب الابن بالتشاؤم" },
            { letter: "جـ", text: "أب حريص على مصلحة ابنه" }
          ],
          correctLetter: "ب",
          correctText: "قد يصيب الابن بالتشاؤم",
          explanation: "لأن المقارنة مع الأقران من أسباب التفكير السلبي وضعف الثقة بالنفس كما ذكر النص."
        },
        {
          id: "q1_4",
          type: "WordProblem",
          questionText: "٤- اذكر اثنين من أسباب التفكير السلبي.",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>ضعف الثقة بالنفس، والمقارنة بين الشخص وأقرانه.</div>
        },
        {
          id: "q1_5",
          type: "WordProblem",
          questionText: "٥ – كيف نتغلب على التفكير السلبي؟",
          answer: <div style={{ color: "#0078d7", fontWeight: "bold" }}>نحدد ما نريد تغييره في حياتنا، ونتقرب من الأشخاص الإيجابيين، ونقيم أنفسنا بشكل دائم، ونخصص وقتًا يوميًا للتأمل.</div>
        }
      ]
    },
    {
      title: "السؤال الثاني :اختر الإجابة الصحيحة:",
      questions: [
        {
          id: "q2_1",
          type: "MCQ",
          questionText: (
            <span>
              ١ – قدر الكبير <span style={{ textDecoration: "underline" }}>احتراما</span> له. إعراب ما تحته خط:
            </span>
          ),
          options: [
            { letter: "أ", text: "مفعول به" },
            { letter: "ب", text: "مفعول لأجله" },
            { letter: "جـ", text: "مفعول مطلق" }
          ],
          correctLetter: "ب",
          correctText: "مفعول لأجله",
          explanation: "لأنه يبين سبب وقوع الفعل (لماذا أقدر الكبير؟ احتراما له)."
        },
        {
          id: "q2_2",
          type: "MCQ",
          questionText: "٢- الجملة التي كتبت بشكل صحيح:",
          options: [
            { letter: "أ", text: "إن الخطاطون مبدعون" },
            { letter: "ب", text: "إن الخطاطين مبدعين" },
            { letter: "جـ", text: "إن الخطاطين مبدعون" }
          ],
          correctLetter: "جـ",
          correctText: "إن الخطاطين مبدعون",
          explanation: "لأن (إن) تنصب المبتدأ (الخطاطين) وترفع الخبر (مبدعون)."
        },
        {
          id: "q2_3",
          type: "MCQ",
          questionText: "٣- فاز أخوك بالسباق. (أخوك) موقعها الإعرابي:",
          options: [
            { letter: "أ", text: "خبر مرفوع وعلامة رفعه الضمة" },
            { letter: "ب", text: "فاعل مرفوع وعلامة رفعه الضمة" },
            { letter: "جـ", text: "فاعل مرفوع وعلامة رفعه الواو" }
          ],
          correctLetter: "جـ",
          correctText: "فاعل مرفوع وعلامة رفعه الواو",
          explanation: "لأنه فاعل، وهو من الأسماء الخمسة، فعلامة رفعه الواو."
        },
        {
          id: "q2_4",
          type: "MCQ",
          questionText: (
            <span>
              ٤- كتب الأديب <span style={{ textDecoration: "underline" }}>مقالات</span> رائعة . علامة إعراب ما تحته خط:
            </span>
          ),
          options: [
            { letter: "أ", text: "الفتحة" },
            { letter: "ب", text: "الكسرة" },
            { letter: "جـ", text: "الضمة" }
          ],
          correctLetter: "ب",
          correctText: "الكسرة",
          explanation: "لأنه مفعول به منصوب، وجمع المؤنث السالم ينصب بالكسرة نيابة عن الفتحة."
        },
        {
          id: "q2_5",
          type: "MCQ",
          questionText: "٥- صار ........أصحاب خبرة .",
          options: [
            { letter: "أ", text: "السعوديون" },
            { letter: "ب", text: "السعوديين" },
            { letter: "جـ", text: "السعودي" }
          ],
          correctLetter: "أ",
          correctText: "السعوديون",
          explanation: "لأن (صار) من أخوات كان، ترفع المبتدأ، وجمع المذكر السالم يرفع بالواو."
        },
        {
          id: "q2_6",
          type: "MCQ",
          questionText: "٦- التقوى خير زاد . ( التقوى )نوع الاسم من حيث الآخر:",
          options: [
            { letter: "أ", text: "منقوص" },
            { letter: "ب", text: "مقصور" },
            { letter: "جـ", text: "ممدود" }
          ],
          correctLetter: "ب",
          correctText: "مقصور",
          explanation: "لأنه اسم معرب آخره ألف لازمة."
        },
        {
          id: "q2_7",
          type: "MCQ",
          questionText: "٧- أبوك ذو خلق فاضل . أدخل كان على الجملة السابقة وغير ما يلزم .",
          options: [
            { letter: "أ", text: "كان أبوك ذا خلق فاضل" },
            { letter: "ب", text: "كان أباك ذو خلق فاضل" },
            { letter: "جـ", text: "كان أبيك ذو خلق فاضل" }
          ],
          correctLetter: "أ",
          correctText: "كان أبوك ذا خلق فاضل",
          explanation: "لأن (كان) ترفع المبتدأ (أبوك - مرفوع بالواو) وتنصب الخبر (ذا - منصوب بالألف) لأنهما من الأسماء الخمسة."
        },
        {
          id: "q2_8",
          type: "MCQ",
          questionText: "٨- انتصر الجيش ........) أكمل بمفعول مطلق مؤكد للفعل (",
          options: [
            { letter: "أ", text: "انتصارا" },
            { letter: "ب", text: "انتصارا عظيما" },
            { letter: "جـ", text: "مرتين" }
          ],
          correctLetter: "أ",
          correctText: "انتصارا",
          explanation: "المفعول المطلق المؤكد للفعل لا يأتي بعده صفة أو مضاف إليه. (انتصاراً عظيماً) مبين للنوع."
        },
        {
          id: "q2_9",
          type: "MCQ",
          questionText: "٩- كن من ...... في المسابقة أكمل",
          options: [
            { letter: "أ", text: "المشاركين" },
            { letter: "ب", text: "المشاركون" },
            { letter: "جـ", text: "المشاركان" }
          ],
          correctLetter: "أ",
          correctText: "المشاركين",
          explanation: "لأنه اسم مجرور بـ (من)، وجمع المذكر السالم يجر بالياء."
        },
        {
          id: "q2_10",
          type: "MCQ",
          questionText: "١٠- كن صاحب ....... .",
          options: [
            { letter: "أ", text: "مروؤة" },
            { letter: "ب", text: "مروءة" },
            { letter: "جـ", text: "مروأة" }
          ],
          correctLetter: "ب",
          correctText: "مروءة",
          explanation: "لأن الهمزة المتوسطة إذا جاءت مفتوحة بعد واو ساكنة تكتب على السطر."
        },
        {
          id: "q2_11",
          type: "MCQ",
          questionText: "١١- كتبت الهمزة في كلمة \" مئذنة\" على الياء لأنها ......",
          options: [
            { letter: "أ", text: "مكسورة وما قبلها مكسور" },
            { letter: "ب", text: "ساكنة وما قبلها مكسور" },
            { letter: "جـ", text: "مفتوحة وما قبلها مكسور" }
          ],
          correctLetter: "ب",
          correctText: "ساكنة وما قبلها مكسور",
          explanation: "لأن الهمزة ساكنة وقبلها حرف مكسور، والكسرة أقوى الحركات فتناسبها الياء (النبرة)."
        },
        {
          id: "q2_12",
          type: "MCQ",
          questionText: "١٢- \" يقرأ\" كتبت الهمزة على الألف لأن ....",
          options: [
            { letter: "أ", text: "ما قبلها مفتوح" },
            { letter: "ب", text: "ما قبلها مضموم" },
            { letter: "جـ", text: "ما قبلها مكسور" }
          ],
          correctLetter: "أ",
          correctText: "ما قبلها مفتوح",
          explanation: "لأن الهمزة متطرفة وتكتب حسب حركة الحرف الذي قبلها، والراء هنا مفتوحة."
        },
        {
          id: "q2_13",
          type: "MCQ",
          questionText: "١٣- عسى الكرب يكون وراءه فرج قريب. نوع الأسلوب :",
          options: [
            { letter: "أ", text: "ترج" },
            { letter: "ب", text: "تمن" },
            { letter: "جـ", text: "دعاء" }
          ],
          correctLetter: "أ",
          correctText: "ترج",
          explanation: "لأن (عسى) أداة من أدوات الترجي، والترجي انتظار أمر محبوب وممكن الحدوث."
        },
        {
          id: "q2_14",
          type: "MCQ",
          questionText: "١٤- - قال الحكيم ( )ما أجمل الصبر( )",
          options: [
            { letter: "أ", text: "(؟ ) ( !)" },
            { letter: "ب", text: "(، ) ( ؟)" },
            { letter: "جـ", text: "(:) ( !)" }
          ],
          correctLetter: "جـ",
          correctText: "(:) ( !)",
          explanation: "بعد القول نضع نقطتين رأسيتين (:)، وفي نهاية أسلوب التعجب نضع علامة التعجب (!)."
        },
        {
          id: "q2_15",
          type: "MCQ",
          questionText: "١٥- ........العمر يطول. ( أكمل بأداة تمن )",
          options: [
            { letter: "أ", text: "لعل" },
            { letter: "ب", text: "عسى" },
            { letter: "جـ", text: "ليت" }
          ],
          correctLetter: "جـ",
          correctText: "ليت",
          explanation: "لأن (ليت) هي الأداة التي تفيد التمني (طلب شيء محبوب مستحيل أو بعيد التحقق)."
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

// Explanation Component (Beige Box)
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

// Word Problem Component
function ExamWordProblem({ data }: { data: WordProblemData }) {
  const { open, setOpen } = useInteractive();
  return (
    <div style={{ border: "1px solid #000", padding: "16px", position: "relative", marginBottom: 24 }}>
      <ShowAnswerButton open={open} setOpen={setOpen} />
      <div style={{ fontWeight: "bold", marginBottom: 16, paddingLeft: "110px" }}>{data.questionText}</div>
      <div style={{ minHeight: 40, display: "flex", alignItems: "center", borderTop: "1px dashed #ccc", paddingTop: 16 }}>
        {open && data.answer}
      </div>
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
        <ExamHeader pageId="loghati-g9-diagnostic" subject="لغتي" grade="الثالث المتوسط" time="ساعة" defaultTitle="اختبار تشخيصي لغتي" coloredTitlePart="لغتي" />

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
              if (q.type === "WordProblem") return <ExamWordProblem key={qIdx} data={q as WordProblemData} />;
              return null;
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
