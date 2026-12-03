import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/loghati-g5-diagnostic")({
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
          <p>وَقَفَتْ عُصْفُورَتَان عَلَى غُصْنِ شَجَرَةٍ، تَتَحَدَّثَان عَنِ الطَّعَامِ, وَعَنْ مُهَاجَمَةِ نَسْرٍ لَهُمَا بَيْنَ الحِينِ وَالآخَرِ.</p>
          <p>مَرَّ بِالشَّجَرَةِ هَوَاءٌ عَلِيلٌ، هَزَّ أَغْصَانَهَا، وَأَلْقَى التَّحِيَّةَ عَلَى العُصْفُورَتَيْنِ، وَقَالَ: عُصْفُورَتَانِ جَمِيلَتَانِ تَسْكُنَانِ فِي أَرْضٍ نَائِيَةٍ.</p>
          <p>قَالَتْ إِحْدَاهُمَا: هَذِهِ أَرْضُنَا.</p>
          <p>قَالَتِ الرِّيحُ: هَيَّا ارْكَبَا، أُسَافِرُ بِكُمَا.</p>
          <p>قَالَتِ الثَّانِيَةُ: إِلَى أَيْنَ؟</p>
          <p>قَالَتْ: إِلَى غَابَاتٍ كَثِيفَةِ الأَشْجَارِ، طَيِّبَةِ الثِّمَارِ.</p>
          <p>رَدَّتِ الأُولَى: أَتُرِيدِي أَنْ نَرْحَلَ؟</p>
          <p>صَاحَتِ الثَّانِيَةُ: يَا رِيحُ، أَنْتِ لا وَطَنَ لَكِ، أَمَّا نَحْنُ فَهَذَا وَطَنُنَا، وَلَنْ نُغَادِرَهُ،وَلَنْ نَرْحَلَ عَنْهُ.</p>
        </div>
      ),
      questions: [
        {
          id: "q1_1",
          type: "MCQ",
          questionText: "١- ما المشكلات التي واجهتها العصفورتان في أرضهما ؟",
          options: [
            { letter: "أ", text: "قلة الطعام" },
            { letter: "ب", text: "مهاجمة النسر" },
            { letter: "جـ", text: "كلاهما صواب" }
          ],
          correctLetter: "جـ",
          correctText: "كلاهما صواب",
          explanation: "لأنهما كانتا تتحدثان عن الطعام وعن مهاجمة نسر لهما."
        },
        {
          id: "q1_2",
          type: "MCQ",
          questionText: "٢- معنى كلمة \"نائية \":",
          options: [
            { letter: "أ", text: "قاحلة" },
            { letter: "ب", text: "بعيدة" },
            { letter: "جـ", text: "قريبة" }
          ],
          correctLetter: "ب",
          correctText: "بعيدة",
          explanation: "الأرض النائية هي الأرض البعيدة."
        },
        {
          id: "q1_3",
          type: "MCQ",
          questionText: "٣-إلى أين ستنقل الريح العصفورتين؟",
          options: [
            { letter: "أ", text: "إلى أرض نائية" },
            { letter: "ب", text: "إلى غابات كثيفة الأشجار" },
            { letter: "جـ", text: "إلى أرض النسر" }
          ],
          correctLetter: "ب",
          correctText: "إلى غابات كثيفة الأشجار",
          explanation: "كما جاء في النص: إلى غابات كثيفة الأشجار، طيبة الثمار."
        },
        {
          id: "q1_4",
          type: "MCQ",
          questionText: "٤- عليك أيها الطالب أن تكون مثل ......",
          options: [
            { letter: "أ", text: "العصفورتين" },
            { letter: "ب", text: "الريح" },
            { letter: "جـ", text: "النسر" }
          ],
          correctLetter: "أ",
          correctText: "العصفورتين",
          explanation: "لأنهما تمسكتا بوطنهما ورفضتا مغادرته."
        },
        {
          id: "q1_5",
          type: "MCQ",
          questionText: "٥ – نتعلم من القصة :",
          options: [
            { letter: "أ", text: "حب الأوطان" },
            { letter: "ب", text: "أدب الحوار" },
            { letter: "جـ", text: "مشكلات الحياة" }
          ],
          correctLetter: "أ",
          correctText: "حب الأوطان",
          explanation: "القصة تبرز وفاء العصفورتين لوطنهما ورفضهما الرحيل عنه."
        }
      ]
    },
    {
      title: "السؤال الثاني",
      questions: [
        {
          id: "q2_1",
          type: "MCQ",
          questionText: "١ – طلاب المدرسة حاضرون. الخبر في الجملة السابقة :",
          options: [
            { letter: "أ", text: "طلاب" },
            { letter: "ب", text: "المدرسة" },
            { letter: "جـ", text: "حاضرون" }
          ],
          correctLetter: "جـ",
          correctText: "حاضرون",
          explanation: "لأنها الكلمة التي أتمت معنى الجملة وأخبرت عن المبتدأ."
        },
        {
          id: "q2_2",
          type: "MCQ",
          questionText: "٢- الصدق ينجي صاحبه . إعراب \" الصدق \" مبتدأ مرفوع وعلامة رفعه ......",
          options: [
            { letter: "أ", text: "الضمة" },
            { letter: "ب", text: "الفتحة" },
            { letter: "جـ", text: "الكسرة" }
          ],
          correctLetter: "أ",
          correctText: "الضمة",
          explanation: "المبتدأ المفرد يرفع بالضمة الظاهرة."
        },
        {
          id: "q2_3",
          type: "MCQ",
          questionText: "٣- اجتمع الأصدقاء. نوع الجملة السابقة :",
          options: [
            { letter: "أ", text: "جملة اسمية" },
            { letter: "ب", text: "جملة فعلية" },
            { letter: "جـ", text: "شبه جملة" }
          ],
          correctLetter: "ب",
          correctText: "جملة فعلية",
          explanation: "لأنها تبدأ بفعل (اجتمع)."
        },
        {
          id: "q2_4",
          type: "MCQ",
          questionText: (
            <span>
              ٤- حضر <span style={{ textDecoration: "underline" }}>المدير</span> الحفل . ما تحته خط .........
            </span>
          ),
          options: [
            { letter: "أ", text: "مبتدأ" },
            { letter: "ب", text: "خبر" },
            { letter: "جـ", text: "فاعل" }
          ],
          correctLetter: "جـ",
          correctText: "فاعل",
          explanation: "لأنه هو من قام بالفعل (حضر)."
        },
        {
          id: "q2_5",
          type: "MCQ",
          questionText: "٥- كتب الطالب الدرس . الضبط الصحيح لكلمة \" الطالب \"",
          options: [
            { letter: "أ", text: "الطالبَ" },
            { letter: "ب", text: "الطالبُ" },
            { letter: "جـ", text: "الطالبِ" }
          ],
          correctLetter: "ب",
          correctText: "الطالبُ",
          explanation: "لأنه فاعل مرفوع، وعلامة رفعه الضمة."
        },
        {
          id: "q2_6",
          type: "MCQ",
          questionText: "٦ - قطفت الفتاة ......... أكمل بمفعول به مناسب.",
          options: [
            { letter: "أ", text: "الزهرةَ" },
            { letter: "ب", text: "الزهرةِ" },
            { letter: "جـ", text: "الزهرةُ" }
          ],
          correctLetter: "أ",
          correctText: "الزهرةَ",
          explanation: "لأنه مفعول به منصوب وعلامة نصبه الفتحة."
        },
        {
          id: "q2_7",
          type: "MCQ",
          questionText: (
            <span>
              ٧- احتفل الفريق بالفوز <span style={{ textDecoration: "underline" }}>احتفالا</span> كبيرا إعراب ما تحته خط :
            </span>
          ),
          options: [
            { letter: "أ", text: "خبر" },
            { letter: "ب", text: "مفعول به" },
            { letter: "جـ", text: "مفعول مطلق" }
          ],
          correctLetter: "جـ",
          correctText: "مفعول مطلق",
          explanation: "لأنه اسم مشتق من لفظ الفعل (احتفل)."
        },
        {
          id: "q2_8",
          type: "MCQ",
          questionText: "٨- صليت العصر في المسجد. الاسم المجرور في الجملة السابقة :",
          options: [
            { letter: "أ", text: "العصر" },
            { letter: "ب", text: "في" },
            { letter: "جـ", text: "المسجد" }
          ],
          correctLetter: "جـ",
          correctText: "المسجد",
          explanation: "لأنه جاء بعد حرف الجر (في)."
        },
        {
          id: "q2_9",
          type: "MCQ",
          questionText: "٩-المجموعة التي اشتملت على حروف جر:",
          options: [
            { letter: "أ", text: "و – ف – ثم" },
            { letter: "ب", text: "عن – في – إلى" },
            { letter: "جـ", text: "إن – أن - لكن" }
          ],
          correctLetter: "ب",
          correctText: "عن – في – إلى",
          explanation: "لأنها من حروف الجر، أما البقية فحروف عطف ونسخ."
        },
        {
          id: "q2_10",
          type: "MCQ",
          questionText: "١٠ – رأيت ......في الحقل . أكمل بنكرة",
          options: [
            { letter: "أ", text: "إبراهيم" },
            { letter: "ب", text: "الفلاح" },
            { letter: "جـ", text: "فلاحا" }
          ],
          correctLetter: "جـ",
          correctText: "فلاحا",
          explanation: "لأن كلمة (فلاحاً) اسم نكرة لا يدل على معين."
        },
        {
          id: "q2_11",
          type: "MCQ",
          questionText: "١١- لا تهمل واجباتك. نوع الأسلوب",
          options: [
            { letter: "أ", text: "أمر" },
            { letter: "ب", text: "نهي" },
            { letter: "جـ", text: "دعاء" }
          ],
          correctLetter: "ب",
          correctText: "نهي",
          explanation: "لأنه يبدأ بـ (لا) الناهية التي تفيد طلب الكف عن الفعل."
        },
        {
          id: "q2_12",
          type: "MCQ",
          questionText: "١٢- هند طالبة مجتهدة كلمة \" هند \" معرفة لأنها",
          options: [
            { letter: "أ", text: "علم" },
            { letter: "ب", text: "اسم إشارة" },
            { letter: "جـ", text: "ضمير" }
          ],
          correctLetter: "أ",
          correctText: "علم",
          explanation: "لأنها اسم يطلق على شخص بعينه."
        },
        {
          id: "q2_13",
          type: "MCQ",
          questionText: "١٣- جمع المذكر السالم من بين الكلمات ........",
          options: [
            { letter: "أ", text: "مسلمين" },
            { letter: "ب", text: "سلاطين" },
            { letter: "جـ", text: "فلسطين" }
          ],
          correctLetter: "أ",
          correctText: "مسلمين",
          explanation: "لأنه جمع يدل على أكثر من اثنين بزيادة ياء ونون على مفرده (مسلم)."
        },
        {
          id: "q2_14",
          type: "MCQ",
          questionText: "١٤ – الأشجار مورقة . كلمة \" الأشجار \" جمع",
          options: [
            { letter: "أ", text: "مذكر سالم" },
            { letter: "ب", text: "مؤنث سالم" },
            { letter: "جـ", text: "تكسير" }
          ],
          correctLetter: "جـ",
          correctText: "تكسير",
          explanation: "لأن صورة مفرده (شجرة) تغيرت عند الجمع."
        },
        {
          id: "q2_15",
          type: "MCQ",
          questionText: "١٥- استعان أحمد بأصدقائه. الكلمة التي بها همزة وصل .......",
          options: [
            { letter: "أ", text: "استعان" },
            { letter: "ب", text: "أحمد" },
            { letter: "جـ", text: "أصدقائه" }
          ],
          correctLetter: "أ",
          correctText: "استعان",
          explanation: "لأنه فعل ماضٍ سداسي، وهمزته همزة وصل."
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
        <ExamHeader pageId="loghati-g5-diagnostic" subject="لغتي" grade="الخامس الابتدائي" time="ساعة" defaultTitle="اختبار تشخيصي لغتي" coloredTitlePart="لغتي" />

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
