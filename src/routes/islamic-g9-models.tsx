import { createFileRoute } from "@tanstack/react-router";
import React from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AutoScrollRecorder } from "../components/AutoScrollRecorder";

export const Route = createFileRoute("/islamic-g9-models")({
  head: () => ({
    meta: [
      { title: "نماذج اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ" },
      {
        name: "description",
        content:
          "نماذج اختبار مادة الدراسات الإسلامية للصف الثالث المتوسط - الفترة الأولى العام الدراسي 1448 هـ مع نماذج الإجابة المعتمدة (الطريقة الثانية)",
      },
    ],
  }),
  component: IslamicG9AllModelsPage,
});

// Reusable Section Header
const SectionHeader = ({ title, marks }: { title: string; marks?: string | number }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: "20px",
      marginBottom: "12px",
      borderBottom: "1.5px solid #000000",
      paddingBottom: "4px",
    }}
  >
    <h3
      style={{
        margin: 0,
        fontSize: "16px",
        fontWeight: "bold",
        color: "#000000",
        textDecoration: "underline",
      }}
    >
      {title}
    </h3>
    {marks && (
      <div
        style={{
          display: "flex",
          border: "1.5px solid #000000",
          borderRadius: "4px",
          overflow: "hidden",
          fontSize: "13px",
          fontWeight: "bold",
        }}
      >
        <span style={{ background: "#f1f5f9", padding: "2px 8px", borderLeft: "1px solid #000" }}>
          الدرجة
        </span>
        <span style={{ padding: "2px 10px", background: "#ffffff" }}>{marks}</span>
      </div>
    )}
  </div>
);

// Reusable MCQ Box
const McqItem = ({
  number,
  question,
  options,
  selectedAnswer,
  isAnswerKey = false,
}: {
  number: number | string;
  question: string;
  options: { label: string; text: string }[];
  selectedAnswer?: string;
  isAnswerKey?: boolean;
}) => (
  <div
    style={{
      border: "1.5px solid #000000",
      borderRadius: "6px",
      marginBottom: "10px",
      overflow: "hidden",
      fontSize: "15.5px",
    }}
  >
    <div
      style={{
        background: "#f8fafc",
        padding: "8px 12px",
        fontWeight: "bold",
        borderBottom: "1px solid #cbd5e1",
        color: "#0f172a",
        textAlign: "right",
      }}
    >
      {number} - {question}
    </div>
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${options.length}, 1fr)`,
        background: "#ffffff",
      }}
    >
      {options.map((opt, idx) => {
        const isCorrect = isAnswerKey && (selectedAnswer === opt.label || selectedAnswer === opt.text);
        return (
          <div
            key={opt.label}
            style={{
              padding: "8px 10px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              borderRight: idx !== 0 ? "1px solid #cbd5e1" : "none",
              backgroundColor: isCorrect ? "#dcfce7" : "#ffffff",
              color: isCorrect ? "#15803d" : "#000000",
              fontWeight: isCorrect ? "bold" : "normal",
              justifyContent: "flex-start",
            }}
          >
            <span
              style={{
                width: "22px",
                height: "22px",
                borderRadius: "50%",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
                fontWeight: "bold",
                backgroundColor: isCorrect ? "#16a34a" : "#f1f5f9",
                color: isCorrect ? "#ffffff" : "#475569",
                border: isCorrect ? "1px solid #16a34a" : "1px solid #cbd5e1",
              }}
            >
              {opt.label}
            </span>
            <span>{opt.text}</span>
          </div>
        );
      })}
    </div>
  </div>
);

// Ending Footer Note
const EndingFooter = () => (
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
);

// Wrapper for an Exam or Solution Card
const CardWrapper = ({
  id,
  children,
  isAnswerKey,
  badgeText,
}: {
  id: string;
  children: React.ReactNode;
  isAnswerKey?: boolean;
  badgeText: string;
}) => (
  <div
    id={id}
    dir="rtl"
    style={{
      maxWidth: "860px",
      margin: "0 auto 40px auto",
      backgroundColor: "#ffffff",
      padding: "32px 36px",
      borderRadius: "8px",
      border: isAnswerKey ? "2px solid #16a34a" : "1.5px solid #000000",
      boxShadow: isAnswerKey
        ? "0 8px 30px rgba(22, 163, 74, 0.12)"
        : "0 8px 30px rgba(0,0,0,0.08)",
      position: "relative",
      fontFamily: "'Calibri', 'Segoe UI', Tahoma, sans-serif",
    }}
  >
    {/* Model Badge */}
    <div
      style={{
        position: "absolute",
        top: "-14px",
        right: "30px",
        backgroundColor: isAnswerKey ? "#16a34a" : "#0f172a",
        color: "#ffffff",
        padding: "4px 16px",
        borderRadius: "20px",
        fontSize: "13px",
        fontWeight: "bold",
        letterSpacing: "0.5px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
      }}
    >
      {badgeText}
    </div>
    {children}
  </div>
);

export function IslamicG9AllModelsPage() {
  return (
    <div
      dir="rtl"
      style={{
        minHeight: "100vh",
        backgroundColor: "#f1f5f9",
        padding: "40px 16px 80px 16px",
        fontFamily: "'Calibri', 'Segoe UI', Tahoma, sans-serif",
      }}
    >
      {/* Floating Auto-Scroll Button for Screen Recording (Placed above the audio player toggle) */}
      <AutoScrollRecorder bottom="164px" />

      {/* =========================================================================
          MODEL 1 : ورقة الأسئلة ثم نموذج الإجابة (20 درجة)
          ========================================================================= */}
      <div id="model-1">
        {/* Model 1 - Questions */}
        <CardWrapper id="model-1-q" badgeText="النموذج 1 : ورقة الأسئلة">
          <ExamHeader
            pageId="isl-g9-m1-q"
            subject="الدراسات الإسلامية"
            grade="الثالث المتوسط"
            time="......"
            defaultTitle="اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="السؤال الأول : (أ) ضع المصطلح المناسب أمام المعنى المناسب مما يلي :" marks="5" />
          <div
            style={{
              padding: "8px 14px",
              background: "#f8fafc",
              border: "1px dashed #64748b",
              borderRadius: "6px",
              textAlign: "center",
              fontWeight: "bold",
              marginBottom: "14px",
            }}
          >
            ( الصبر – الذكاة – الرعية – نسبة النعم إلى النفس – المسكر )
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", borderBottom: "1px solid #e2e8f0", paddingBottom: "6px" }}>
              <span>1- ( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; )</span>
              <span>قطع حلقوم الحيوان ومريئه وأحد ودجيه.</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", borderBottom: "1px solid #e2e8f0", paddingBottom: "6px" }}>
              <span>2- ( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; )</span>
              <span>حبس النفس على أشياء وعن أشياء.</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", borderBottom: "1px solid #e2e8f0", paddingBottom: "6px" }}>
              <span>3- ( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; )</span>
              <span>عامة الناس الذين عليهم والٍ يرعى مصالحهم وأمورهم.</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", borderBottom: "1px solid #e2e8f0", paddingBottom: "6px" }}>
              <span>4- ( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; )</span>
              <span>هو كل ما يزيل العقل أو يغطيه بحيث لا يميز شاربه بين الحسن والقبيح.</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", borderBottom: "1px solid #e2e8f0", paddingBottom: "6px" }}>
              <span>5- ( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; )</span>
              <span>أن يضيف الإنسان ما آتاه الله من النعم إلى نفسه مع نسيان المنعم الحقيقي وهو الله تعالى.</span>
            </div>
          </div>

          <SectionHeader title="(ب) أكمل الفراغات التالية بما يناسبها :" marks="5" />
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
            <div>1- من حقوق ولي الأمر علينا: ....................................................</div>
            <div>2- ما يستثنى من الميتة: .................................... و ....................................</div>
            <div>3- الجلالة هي: ............................................................................................</div>
            <div>4- مثال على استعمال اللسان فيما يرضي الله: ....................................</div>
            <div>5- قول الطالب "نجحت بجدي واجتهادي" هو مثال على: ....................................</div>
          </div>

          <SectionHeader title="السؤال الثاني : اختر الإجابة الصحيحة فيما يلي :" marks="10" />
          <McqItem
            number="1"
            question="من النعم المعنوية :"
            options={[
              { label: "أ", text: "نعمة العقل" },
              { label: "ب", text: "نعمة الرزق" },
              { label: "ج", text: "الصحة" },
            ]}
          />
          <McqItem
            number="2"
            question='دعا له النبي ﷺ فقال "اللهم أكثر ماله وولده وأدخله الجنة" :'
            options={[
              { label: "أ", text: "عبد الله بن مسعود رضي الله عنه" },
              { label: "ب", text: "عبد الله بن عمر رضي الله عنه" },
              { label: "ج", text: "أنس بن مالك رضي الله عنه" },
            ]}
          />
          <McqItem
            number="3"
            question='معنى الحجرات في قوله تعالى "إِنَّ الَّذِينَ يُنَادُونَكَ مِن وَرَاءِ الْحُجُرَاتِ" :'
            options={[
              { label: "أ", text: "غرفة نساء النبي" },
              { label: "ب", text: "غرفة أبي هريرة" },
              { label: "ج", text: "غرفة أبي بكر" },
            ]}
          />
          <McqItem
            number="4"
            question='معنى قول النبي ﷺ "كن في الدنيا كأنك غريب أو عابر سبيل" كلمة (عابر سبيل) أي :'
            options={[
              { label: "أ", text: "مسافر" },
              { label: "ب", text: "مقيم" },
              { label: "ج", text: "الساكن" },
            ]}
          />
          <McqItem
            number="5"
            question='قال تعالى: ﴿الَّذِينَ يَعْمَلُونَ الصَّالِحَاتِ أَنَّ لَهُمْ أَجْرًا حَسَنًا﴾، ما الأجر الحسن الذي بشر الله به المؤمنين؟'
            options={[
              { label: "أ", text: "أي مثوبة من عند الله، وهي الجنة" },
              { label: "ب", text: "أي مثوبة من عند الله وهي الأجر" },
              { label: "ج", text: "لا شيء مما سبق" },
            ]}
          />
          <McqItem
            number="6"
            question="كفر أصغر هو :"
            options={[
              { label: "أ", text: "كفر النعمة" },
              { label: "ب", text: "كفر مخرج من الملة" },
              { label: "ج", text: "كفر أكبر" },
            ]}
          />
          <McqItem
            number="7"
            question="الأصل في الأطعمة هو :"
            options={[
              { label: "أ", text: "الإباحة" },
              { label: "ب", text: "الكراهية" },
              { label: "ج", text: "التحريم" },
            ]}
          />
          <McqItem
            number="8"
            question='الصحابي الذي دعا له النبي ﷺ "اللهم أكثر ماله وولده وأدخله الجنة" :'
            options={[
              { label: "أ", text: "أنس بن مالك رضي الله عنه" },
              { label: "ب", text: "أبو هريرة رضي الله عنه" },
              { label: "ج", text: "عبد الله بن مسعود رضي الله عنه" },
            ]}
          />
          <McqItem
            number="9"
            question="علم الله تعالى بالأشياء قبل حدوثها وكتابته لذلك في اللوح المحفوظ ومشيئته وخلقه هو :"
            options={[
              { label: "أ", text: "القدر" },
              { label: "ب", text: "الكتاب" },
              { label: "ج", text: "الخلق" },
            ]}
          />
          <McqItem
            number="10"
            question="هو خُلُق حسن يبعث على لين الجانب والخضوع للحق وعدم الاغترار بالنفس :"
            options={[
              { label: "أ", text: "الكرم" },
              { label: "ب", text: "التواضع" },
              { label: "ج", text: "اللين" },
            ]}
          />

          <EndingFooter />
        </CardWrapper>

        {/* Model 1 - Solution */}
        <CardWrapper id="model-1-ans" isAnswerKey badgeText="النموذج 1 : نموذج الإجابة المعتمد">
          <ExamHeader
            pageId="isl-g9-m1-ans"
            subject="الدراسات الإسلامية"
            grade="الثالث المتوسط"
            time="......"
            defaultTitle="حل اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="حل اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="السؤال الأول : (أ) ضع المصطلح المناسب أمام المعنى المناسب مما يلي :" marks="5" />
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", borderBottom: "1px solid #e2e8f0", paddingBottom: "6px" }}>
              <span style={{ color: "#15803d", fontWeight: "bold" }}>( الذكاة )</span>
              <span>قطع حلقوم الحيوان ومريئه وأحد ودجيه.</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", borderBottom: "1px solid #e2e8f0", paddingBottom: "6px" }}>
              <span style={{ color: "#15803d", fontWeight: "bold" }}>( الصبر )</span>
              <span>حبس النفس على أشياء وعن أشياء.</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", borderBottom: "1px solid #e2e8f0", paddingBottom: "6px" }}>
              <span style={{ color: "#15803d", fontWeight: "bold" }}>( الرعية )</span>
              <span>عامة الناس الذين عليهم والٍ يرعى مصالحهم وأمورهم.</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", borderBottom: "1px solid #e2e8f0", paddingBottom: "6px" }}>
              <span style={{ color: "#15803d", fontWeight: "bold" }}>( المسكر )</span>
              <span>هو كل ما يزيل العقل أو يغطيه بحيث لا يميز شاربه بين الحسن والقبيح.</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", borderBottom: "1px solid #e2e8f0", paddingBottom: "6px" }}>
              <span style={{ color: "#15803d", fontWeight: "bold" }}>( نسبة النعم إلى النفس )</span>
              <span>أن يضيف الإنسان ما آتاه الله من النعم إلى نفسه مع نسيان المنعم الحقيقي وهو الله تعالى.</span>
            </div>
          </div>

          <SectionHeader title="(ب) أكمل الفراغات التالية بما يناسبها :" marks="5" />
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
            <div>
              1- من حقوق ولي الأمر علينا: <span style={{ color: "#15803d", fontWeight: "bold" }}>السمع والطاعة.</span>
            </div>
            <div>
              2- ما يستثنى من الميتة: <span style={{ color: "#15803d", fontWeight: "bold" }}>السمك والجراد.</span>
            </div>
            <div>
              3- الجلالة هي: <span style={{ color: "#15803d", fontWeight: "bold" }}>كل حيوان يكون أكثر أكله النجس.</span>
            </div>
            <div>
              4- مثال على استعمال اللسان فيما يرضي الله: <span style={{ color: "#15803d", fontWeight: "bold" }}>الذكر والتسبيح وقراءة القرآن.</span>
            </div>
            <div>
              5- قول الطالب "نجحت بجدي واجتهادي" هو مثال على: <span style={{ color: "#15803d", fontWeight: "bold" }}>نسبة النعمة للنفس / لغير الله.</span>
            </div>
          </div>

          <SectionHeader title="السؤال الثاني : اختر الإجابة الصحيحة فيما يلي :" marks="10" />
          <McqItem
            number="1"
            question="من النعم المعنوية :"
            options={[
              { label: "أ", text: "نعمة العقل" },
              { label: "ب", text: "نعمة الرزق" },
              { label: "ج", text: "الصحة" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="2"
            question='دعا له النبي ﷺ فقال "اللهم أكثر ماله وولده وأدخله الجنة" :'
            options={[
              { label: "أ", text: "عبد الله بن مسعود رضي الله عنه" },
              { label: "ب", text: "عبد الله بن عمر رضي الله عنه" },
              { label: "ج", text: "أنس بن مالك رضي الله عنه" },
            ]}
            selectedAnswer="ج"
            isAnswerKey
          />
          <McqItem
            number="3"
            question='معنى الحجرات في قوله تعالى "إِنَّ الَّذِينَ يُنَادُونَكَ مِن وَرَاءِ الْحُجُرَاتِ" :'
            options={[
              { label: "أ", text: "غرفة نساء النبي" },
              { label: "ب", text: "غرفة أبي هريرة" },
              { label: "ج", text: "غرفة أبي بكر" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="4"
            question='معنى قول النبي ﷺ "كن في الدنيا كأنك غريب أو عابر سبيل" كلمة (عابر سبيل) أي :'
            options={[
              { label: "أ", text: "مسافر" },
              { label: "ب", text: "مقيم" },
              { label: "ج", text: "الساكن" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="5"
            question='قال تعالى: ﴿الَّذِينَ يَعْمَلُونَ الصَّالِحَاتِ أَنَّ لَهُمْ أَجْرًا حَسَنًا﴾، ما الأجر الحسن الذي بشر الله به المؤمنين؟'
            options={[
              { label: "أ", text: "أي مثوبة من عند الله، وهي الجنة" },
              { label: "ب", text: "أي مثوبة من عند الله وهي الأجر" },
              { label: "ج", text: "لا شيء مما سبق" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="6"
            question="كفر أصغر هو :"
            options={[
              { label: "أ", text: "كفر النعمة" },
              { label: "ب", text: "كفر مخرج من الملة" },
              { label: "ج", text: "كفر أكبر" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="7"
            question="الأصل في الأطعمة هو :"
            options={[
              { label: "أ", text: "الإباحة" },
              { label: "ب", text: "الكراهية" },
              { label: "ج", text: "التحريم" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="8"
            question='الصحابي الذي دعا له النبي ﷺ "اللهم أكثر ماله وولده وأدخله الجنة" :'
            options={[
              { label: "أ", text: "أنس بن مالك رضي الله عنه" },
              { label: "ب", text: "أبو هريرة رضي الله عنه" },
              { label: "ج", text: "عبد الله بن مسعود رضي الله عنه" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="9"
            question="علم الله تعالى بالأشياء قبل حدوثها وكتابته لذلك في اللوح المحفوظ ومشيئته وخلقه هو :"
            options={[
              { label: "أ", text: "القدر" },
              { label: "ب", text: "الكتاب" },
              { label: "ج", text: "الخلق" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="10"
            question="هو خُلُق حسن يبعث على لين الجانب والخضوع للحق وعدم الاغترار بالنفس :"
            options={[
              { label: "أ", text: "الكرم" },
              { label: "ب", text: "التواضع" },
              { label: "ج", text: "اللين" },
            ]}
            selectedAnswer="ب"
            isAnswerKey
          />

          <EndingFooter />
        </CardWrapper>
      </div>

      {/* =========================================================================
          MODEL 2 : ورقة الأسئلة ثم نموذج الإجابة (15 درجة)
          ========================================================================= */}
      <div id="model-2">
        {/* Model 2 - Questions */}
        <CardWrapper id="model-2-q" badgeText="النموذج 2 : ورقة الأسئلة">
          <ExamHeader
            pageId="isl-g9-m2-q"
            subject="الدراسات الإسلامية"
            grade="الثالث المتوسط"
            time="......"
            defaultTitle="اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="السؤال الأول : (أ) ضع المصطلح المناسب أمام المعنى المناسب :" marks="4" />
          <div
            style={{
              padding: "8px 14px",
              background: "#f8fafc",
              border: "1px dashed #64748b",
              borderRadius: "6px",
              textAlign: "center",
              fontWeight: "bold",
              marginBottom: "14px",
            }}
          >
            ( التواضع – الصبر – القدر – المسكر )
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
            <div>1- ( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ) علم الله تعالى بالأشياء قبل حدوثها وكتابته لذلك في اللوح المحفوظ ومشيئته وخلقه.</div>
            <div>2- ( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ) حبس النفس على أشياء وعن أشياء.</div>
            <div>3- ( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ) هو خُلُق حسن يبعث على لين الجانب والخضوع للحق وعدم الاغترار بالنفس.</div>
            <div>4- ( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ) هو كل ما يزيل العقل أو يغطيه بحيث لا يميز شاربه بين الحسن والقبيح.</div>
          </div>

          <SectionHeader title="(ب) أكمل الفراغات التالية بما يناسبها :" marks="3" />
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
            <div>1- الأصل في الأطعمة: ....................................................</div>
            <div>2- ما يستثنى من الميتة: .................................... و ....................................</div>
            <div>3- الجلالة هي: ............................................................................................</div>
          </div>

          <SectionHeader title="السؤال الثاني : اختر الإجابة الصحيحة فيما يلي :" marks="8" />
          <McqItem
            number="1"
            question="مثال على استعمال اللسان فيما يرضي الله :"
            options={[
              { label: "أ", text: "الذكر" },
              { label: "ب", text: "اللعن" },
              { label: "ج", text: "الشتم" },
            ]}
          />
          <McqItem
            number="2"
            question="من حقوق ولي الأمر علينا :"
            options={[
              { label: "أ", text: "السمع والطاعة" },
              { label: "ب", text: "الفرقة والنفرة" },
              { label: "ج", text: "لا حق فيه" },
            ]}
          />
          <McqItem
            number="3"
            question='معنى الحجرات في قوله تعالى "إِنَّ الَّذِينَ يُنَادُونَكَ مِن وَرَاءِ الْحُجُرَاتِ" :'
            options={[
              { label: "أ", text: "غرفة نساء النبي" },
              { label: "ب", text: "غرفة أبي هريرة" },
              { label: "ج", text: "غرفة أبي بكر" },
            ]}
          />
          <McqItem
            number="4"
            question='معنى قول النبي ﷺ "كن في الدنيا كأنك غريب أو عابر سبيل" كلمة (عابر سبيل) أي :'
            options={[
              { label: "أ", text: "مسافر" },
              { label: "ب", text: "مقيم" },
              { label: "ج", text: "الساكن" },
            ]}
          />
          <McqItem
            number="5"
            question='قال تعالى: ﴿الَّذِينَ يَعْمَلُونَ الصَّالِحَاتِ أَنَّ لَهُمْ أَجْرًا حَسَنًا﴾، ما الأجر الحسن الذي بشر الله به المؤمنين؟'
            options={[
              { label: "أ", text: "أي مثوبة من عند الله، وهي الجنة" },
              { label: "ب", text: "أي مثوبة من عند الله وهي الأجر" },
              { label: "ج", text: "لا شيء مما سبق" },
            ]}
          />
          <McqItem
            number="6"
            question="كفر أصغر هو :"
            options={[
              { label: "أ", text: "كفر النعمة" },
              { label: "ب", text: "كفر مخرج من الملة" },
              { label: "ج", text: "كفر أكبر" },
            ]}
          />
          <McqItem
            number="7"
            question='قول الطالب "نجحت بجدي واجتهادي" هو مثال على :'
            options={[
              { label: "أ", text: "نسبة النعمة للغير" },
              { label: "ب", text: "نسبة النعمة للنفس" },
              { label: "ج", text: "نسبة النعمة لله" },
            ]}
          />
          <McqItem
            number="8"
            question='الصحابي الذي دعا له النبي ﷺ "اللهم أكثر ماله وولده وأدخله الجنة" :'
            options={[
              { label: "أ", text: "أنس بن مالك رضي الله عنه" },
              { label: "ب", text: "أبو هريرة رضي الله عنه" },
              { label: "ج", text: "عبد الله بن مسعود رضي الله عنه" },
            ]}
          />

          <EndingFooter />
        </CardWrapper>

        {/* Model 2 - Solution */}
        <CardWrapper id="model-2-ans" isAnswerKey badgeText="النموذج 2 : نموذج الإجابة المعتمد">
          <ExamHeader
            pageId="isl-g9-m2-ans"
            subject="الدراسات الإسلامية"
            grade="الثالث المتوسط"
            time="......"
            defaultTitle="حل اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="حل اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="السؤال الأول : (أ) ضع المصطلح المناسب أمام المعنى المناسب :" marks="4" />
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
            <div>1- <span style={{ color: "#15803d", fontWeight: "bold" }}>( القدر )</span> علم الله تعالى بالأشياء قبل حدوثها وكتابته لذلك في اللوح المحفوظ ومشيئته وخلقه.</div>
            <div>2- <span style={{ color: "#15803d", fontWeight: "bold" }}>( الصبر )</span> حبس النفس على أشياء وعن أشياء.</div>
            <div>3- <span style={{ color: "#15803d", fontWeight: "bold" }}>( التواضع )</span> هو خُلُق حسن يبعث على لين الجانب والخضوع للحق وعدم الاغترار بالنفس.</div>
            <div>4- <span style={{ color: "#15803d", fontWeight: "bold" }}>( المسكر )</span> هو كل ما يزيل العقل أو يغطيه بحيث لا يميز شاربه بين الحسن والقبيح.</div>
          </div>

          <SectionHeader title="(ب) أكمل الفراغات التالية بما يناسبها :" marks="3" />
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
            <div>
              1- الأصل في الأطعمة: <span style={{ color: "#15803d", fontWeight: "bold" }}>الإباحة.</span>
            </div>
            <div>
              2- ما يستثنى من الميتة: <span style={{ color: "#15803d", fontWeight: "bold" }}>السمك والجراد.</span>
            </div>
            <div>
              3- الجلالة هي: <span style={{ color: "#15803d", fontWeight: "bold" }}>كل حيوان يكون أكثر أكله النجس.</span>
            </div>
          </div>

          <SectionHeader title="السؤال الثاني : اختر الإجابة الصحيحة فيما يلي :" marks="8" />
          <McqItem
            number="1"
            question="مثال على استعمال اللسان فيما يرضي الله :"
            options={[
              { label: "أ", text: "الذكر" },
              { label: "ب", text: "اللعن" },
              { label: "ج", text: "الشتم" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="من حقوق ولي الأمر علينا :"
            options={[
              { label: "أ", text: "السمع والطاعة" },
              { label: "ب", text: "الفرقة والنفرة" },
              { label: "ج", text: "لا حق فيه" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="3"
            question='معنى الحجرات في قوله تعالى "إِنَّ الَّذِينَ يُنَادُونَكَ مِن وَرَاءِ الْحُجُرَاتِ" :'
            options={[
              { label: "أ", text: "غرفة نساء النبي" },
              { label: "ب", text: "غرفة أبي هريرة" },
              { label: "ج", text: "غرفة أبي بكر" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="4"
            question='معنى قول النبي ﷺ "كن في الدنيا كأنك غريب أو عابر سبيل" كلمة (عابر سبيل) أي :'
            options={[
              { label: "أ", text: "مسافر" },
              { label: "ب", text: "مقيم" },
              { label: "ج", text: "الساكن" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="5"
            question='قال تعالى: ﴿الَّذِينَ يَعْمَلُونَ الصَّالِحَاتِ أَنَّ لَهُمْ أَجْرًا حَسَنًا﴾، ما الأجر الحسن الذي بشر الله به المؤمنين؟'
            options={[
              { label: "أ", text: "أي مثوبة من عند الله، وهي الجنة" },
              { label: "ب", text: "أي مثوبة من عند الله وهي الأجر" },
              { label: "ج", text: "لا شيء مما سبق" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="6"
            question="كفر أصغر هو :"
            options={[
              { label: "أ", text: "كفر النعمة" },
              { label: "ب", text: "كفر مخرج من الملة" },
              { label: "ج", text: "كفر أكبر" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="7"
            question='قول الطالب "نجحت بجدي واجتهادي" هو مثال على :'
            options={[
              { label: "أ", text: "نسبة النعمة للغير" },
              { label: "ب", text: "نسبة النعمة للنفس" },
              { label: "ج", text: "نسبة النعمة لله" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="8"
            question='الصحابي الذي دعا له النبي ﷺ "اللهم أكثر ماله وولده وأدخله الجنة" :'
            options={[
              { label: "أ", text: "أنس بن مالك رضي الله عنه" },
              { label: "ب", text: "أبو هريرة رضي الله عنه" },
              { label: "ج", text: "عبد الله بن مسعود رضي الله عنه" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />

          <EndingFooter />
        </CardWrapper>
      </div>

      {/* =========================================================================
          MODEL 3 : ورقة الأسئلة ثم نموذج الإجابة (15 درجة)
          ========================================================================= */}
      <div id="model-3">
        {/* Model 3 - Questions */}
        <CardWrapper id="model-3-q" badgeText="النموذج 3 : ورقة الأسئلة">
          <ExamHeader
            pageId="isl-g9-m3-q"
            subject="الدراسات الإسلامية"
            grade="الثالث المتوسط"
            time="......"
            defaultTitle="اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="1- اختر الإجابة الصحيحة فيما يلي :" marks="6" />
          <McqItem
            number="1"
            question="أعلى مراتب الصبر هو :"
            options={[
              { label: "أ", text: "الحمد" },
              { label: "ب", text: "ترك السخط" },
              { label: "ج", text: "الرضا" },
            ]}
          />
          <McqItem
            number="2"
            question="الطريقة الشرعية للتعامل مع نقل الأخبار :"
            options={[
              { label: "أ", text: "التصديق" },
              { label: "ب", text: "التثبت" },
              { label: "ج", text: "نقل الخبر" },
            ]}
          />
          <McqItem
            number="3"
            question="ينبغي أن يكون حال المؤمن في الدنيا كحال :"
            options={[
              { label: "أ", text: "الحزين" },
              { label: "ب", text: "الغريب" },
              { label: "ج", text: "المقيم" },
            ]}
          />
          <McqItem
            number="4"
            question="من السباع التي يجوز أكلها :"
            options={[
              { label: "أ", text: "الفهد" },
              { label: "ب", text: "النمر" },
              { label: "ج", text: "الضبع" },
            ]}
          />
          <McqItem
            number="5"
            question="أفسد عمل النفر الثلاثة الذين هم أول ما يقضى فيهم يوم القيامة :"
            options={[
              { label: "أ", text: "الكذب" },
              { label: "ب", text: "الرياء" },
              { label: "ج", text: "الغش" },
            ]}
          />
          <McqItem
            number="6"
            question='يحرم استعمال كلمة (لو) في قول :'
            options={[
              { label: "أ", text: "لو لم يذهب لما مات" },
              { label: "ب", text: "لو حضرت الدرس لنجحت" },
              { label: "ج", text: "لو كان لي مال لتصدقت" },
            ]}
          />

          <SectionHeader title="2- مثل لما يلي بمثال واحد فقط :" marks="4" />
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15.5px" }}>
            <div>1- الصبر عن المعاصي: ................................................................................</div>
            <div>2- الإطعام المستحب: ................................................................................</div>
            <div>3- الصفات السيئة التي نهت عنها سورة الحجرات: ....................................................</div>
            <div>4- البديل الشرعي لاستعمال (لو): ....................................................................</div>
          </div>

          <SectionHeader title="3- زاوج بين الكلمات التالية والمعنى المناسب لها :" marks="3" />
          <div
            style={{
              padding: "6px 14px",
              background: "#f8fafc",
              border: "1px dashed #64748b",
              borderRadius: "6px",
              textAlign: "center",
              fontWeight: "bold",
              marginBottom: "12px",
            }}
          >
            ( الصبر – التجسس – الذكاة – استن – لعنتم – الجلالة )
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", border: "1.5px solid #000", textAlign: "center", fontSize: "15px" }}>
            <thead>
              <tr style={{ background: "#f1f5f9" }}>
                <th style={{ border: "1px solid #000", padding: "8px" }}>المعنى</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>قطع الحلقوم والودج</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>حبس النفس</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>تتبع العورات</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>آكلة النجاسات</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>السواك</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>المشقة</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ border: "1px solid #000", padding: "8px", fontWeight: "bold" }}>الكلمة</td>
                <td style={{ border: "1px solid #000", height: "34px" }}></td>
                <td style={{ border: "1px solid #000", height: "34px" }}></td>
                <td style={{ border: "1px solid #000", height: "34px" }}></td>
                <td style={{ border: "1px solid #000", height: "34px" }}></td>
                <td style={{ border: "1px solid #000", height: "34px" }}></td>
                <td style={{ border: "1px solid #000", height: "34px" }}></td>
              </tr>
            </tbody>
          </table>

          <SectionHeader title="4- أكمل الفراغات التالية :" marks="2" />
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15.5px" }}>
            <div>- كُتبت المقادير قبل أن تُخلق السموات والأرض بـ ....................................</div>
            <div>- مقياس التفاضل بين الناس يوم القيامة هو ....................................</div>
            <div>- كان الغرض من بقاء عبد الله بن عباس رضي الله عنه عند خالته ميمونة هو ....................................</div>
            <div>- أول من يُقضى فيهم رجل استشهد ليقال ....................................</div>
          </div>

          <SectionHeader title="5- رتب مراتب (القدر) بوضع الرقم المناسب (1 إلى 4) :" marks="2" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", textAlign: "center", fontSize: "15.5px", marginTop: "10px" }}>
            <div style={{ border: "1.5px solid #000", padding: "10px", borderRadius: "6px" }}>
              <div style={{ fontWeight: "bold", marginBottom: "6px" }}>الخلق</div>
              <div style={{ border: "1px solid #94a3b8", borderRadius: "50%", width: "32px", height: "32px", margin: "0 auto" }}></div>
            </div>
            <div style={{ border: "1.5px solid #000", padding: "10px", borderRadius: "6px" }}>
              <div style={{ fontWeight: "bold", marginBottom: "6px" }}>العلم</div>
              <div style={{ border: "1px solid #94a3b8", borderRadius: "50%", width: "32px", height: "32px", margin: "0 auto" }}></div>
            </div>
            <div style={{ border: "1.5px solid #000", padding: "10px", borderRadius: "6px" }}>
              <div style={{ fontWeight: "bold", marginBottom: "6px" }}>المشيئة</div>
              <div style={{ border: "1px solid #94a3b8", borderRadius: "50%", width: "32px", height: "32px", margin: "0 auto" }}></div>
            </div>
            <div style={{ border: "1.5px solid #000", padding: "10px", borderRadius: "6px" }}>
              <div style={{ fontWeight: "bold", marginBottom: "6px" }}>الكتابة</div>
              <div style={{ border: "1px solid #94a3b8", borderRadius: "50%", width: "32px", height: "32px", margin: "0 auto" }}></div>
            </div>
          </div>

          <EndingFooter />
        </CardWrapper>

        {/* Model 3 - Solution */}
        <CardWrapper id="model-3-ans" isAnswerKey badgeText="النموذج 3 : نموذج الإجابة المعتمد">
          <ExamHeader
            pageId="isl-g9-m3-ans"
            subject="الدراسات الإسلامية"
            grade="الثالث المتوسط"
            time="......"
            defaultTitle="حل اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="حل اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="1- اختر الإجابة الصحيحة فيما يلي :" marks="6" />
          <McqItem
            number="1"
            question="أعلى مراتب الصبر هو :"
            options={[
              { label: "أ", text: "الحمد" },
              { label: "ب", text: "ترك السخط" },
              { label: "ج", text: "الرضا" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="الطريقة الشرعية للتعامل مع نقل الأخبار :"
            options={[
              { label: "أ", text: "التصديق" },
              { label: "ب", text: "التثبت" },
              { label: "ج", text: "نقل الخبر" },
            ]}
            selectedAnswer="ب"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="ينبغي أن يكون حال المؤمن في الدنيا كحال :"
            options={[
              { label: "أ", text: "الحزين" },
              { label: "ب", text: "الغريب" },
              { label: "ج", text: "المقيم" },
            ]}
            selectedAnswer="ب"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="من السباع التي يجوز أكلها :"
            options={[
              { label: "أ", text: "الفهد" },
              { label: "ب", text: "النمر" },
              { label: "ج", text: "الضبع" },
            ]}
            selectedAnswer="ج"
            isAnswerKey
          />
          <McqItem
            number="5"
            question="أفسد عمل النفر الثلاثة الذين هم أول ما يقضى فيهم يوم القيامة :"
            options={[
              { label: "أ", text: "الكذب" },
              { label: "ب", text: "الرياء" },
              { label: "ج", text: "الغش" },
            ]}
            selectedAnswer="ب"
            isAnswerKey
          />
          <McqItem
            number="6"
            question='يحرم استعمال كلمة (لو) في قول :'
            options={[
              { label: "أ", text: "لو لم يذهب لما مات" },
              { label: "ب", text: "لو حضرت الدرس لنجحت" },
              { label: "ج", text: "لو كان لي مال لتصدقت" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />

          <SectionHeader title="2- مثل لما يلي بمثال واحد فقط :" marks="4" />
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15.5px" }}>
            <div>
              1- الصبر عن المعاصي: <span style={{ color: "#15803d", fontWeight: "bold" }}>الصبر عن كل معصية تشتهيها النفس (كالغيبة والنظر المحرم).</span>
            </div>
            <div>
              2- الإطعام المستحب: <span style={{ color: "#15803d", fontWeight: "bold" }}>إطعام الفقراء والمساكين والضيوف.</span>
            </div>
            <div>
              3- الصفات السيئة التي نهت عنها سورة الحجرات: <span style={{ color: "#15803d", fontWeight: "bold" }}>الغيبة، النميمة، التجسس، السخرية والتنابز بالألقاب.</span>
            </div>
            <div>
              4- البديل الشرعي لاستعمال (لو): <span style={{ color: "#15803d", fontWeight: "bold" }}>قول: "قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ".</span>
            </div>
          </div>

          <SectionHeader title="3- زاوج بين الكلمات التالية والمعنى المناسب لها :" marks="3" />
          <table style={{ width: "100%", borderCollapse: "collapse", border: "1.5px solid #000", textAlign: "center", fontSize: "15px" }}>
            <thead>
              <tr style={{ background: "#f1f5f9" }}>
                <th style={{ border: "1px solid #000", padding: "8px" }}>المعنى</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>قطع الحلقوم والودج</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>حبس النفس</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>تتبع العورات</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>آكلة النجاسات</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>السواك</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>المشقة</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ color: "#15803d", fontWeight: "bold", background: "#f0fdf4" }}>
                <td style={{ border: "1px solid #000", padding: "8px" }}>الكلمة</td>
                <td style={{ border: "1px solid #000", padding: "8px" }}>الذكاة</td>
                <td style={{ border: "1px solid #000", padding: "8px" }}>الصبر</td>
                <td style={{ border: "1px solid #000", padding: "8px" }}>التجسس</td>
                <td style={{ border: "1px solid #000", padding: "8px" }}>الجلالة</td>
                <td style={{ border: "1px solid #000", padding: "8px" }}>استن</td>
                <td style={{ border: "1px solid #000", padding: "8px" }}>لعنتم</td>
              </tr>
            </tbody>
          </table>

          <SectionHeader title="4- أكمل الفراغات التالية :" marks="2" />
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15.5px" }}>
            <div>
              - كُتبت المقادير قبل أن تُخلق السموات والأرض بـ <span style={{ color: "#15803d", fontWeight: "bold" }}>خمسين ألف سنة.</span>
            </div>
            <div>
              - مقياس التفاضل بين الناس يوم القيامة هو <span style={{ color: "#15803d", fontWeight: "bold" }}>التقوى.</span>
            </div>
            <div>
              - كان الغرض من بقاء عبد الله بن عباس رضي الله عنه عند خالته ميمونة هو <span style={{ color: "#15803d", fontWeight: "bold" }}>ليرى عبادة النبي ﷺ ويتعلم منه.</span>
            </div>
            <div>
              - أول من يُقضى فيهم رجل استشهد ليقال <span style={{ color: "#15803d", fontWeight: "bold" }}>له جريء (شجاع).</span>
            </div>
          </div>

          <SectionHeader title="5- رتب مراتب (القدر) بوضع الرقم المناسب (1 إلى 4) :" marks="2" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", textAlign: "center", fontSize: "15.5px", marginTop: "10px" }}>
            <div style={{ border: "1.5px solid #16a34a", padding: "10px", borderRadius: "6px", background: "#f0fdf4" }}>
              <div style={{ fontWeight: "bold", marginBottom: "6px" }}>الخلق</div>
              <div style={{ border: "1.5px solid #16a34a", background: "#16a34a", color: "#fff", fontWeight: "bold", borderRadius: "50%", width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
                4
              </div>
            </div>
            <div style={{ border: "1.5px solid #16a34a", padding: "10px", borderRadius: "6px", background: "#f0fdf4" }}>
              <div style={{ fontWeight: "bold", marginBottom: "6px" }}>العلم</div>
              <div style={{ border: "1.5px solid #16a34a", background: "#16a34a", color: "#fff", fontWeight: "bold", borderRadius: "50%", width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
                1
              </div>
            </div>
            <div style={{ border: "1.5px solid #16a34a", padding: "10px", borderRadius: "6px", background: "#f0fdf4" }}>
              <div style={{ fontWeight: "bold", marginBottom: "6px" }}>المشيئة</div>
              <div style={{ border: "1.5px solid #16a34a", background: "#16a34a", color: "#fff", fontWeight: "bold", borderRadius: "50%", width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
                3
              </div>
            </div>
            <div style={{ border: "1.5px solid #16a34a", padding: "10px", borderRadius: "6px", background: "#f0fdf4" }}>
              <div style={{ fontWeight: "bold", marginBottom: "6px" }}>الكتابة</div>
              <div style={{ border: "1.5px solid #16a34a", background: "#16a34a", color: "#fff", fontWeight: "bold", borderRadius: "50%", width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
                2
              </div>
            </div>
          </div>

          <EndingFooter />
        </CardWrapper>
      </div>

      {/* =========================================================================
          MODEL 4 : ورقة الأسئلة ثم نموذج الإجابة (15 فقرة شاملة)
          ========================================================================= */}
      <div id="model-4">
        {/* Model 4 - Questions */}
        <CardWrapper id="model-4-q" badgeText="النموذج 4 : ورقة الأسئلة الشاملة">
          <ExamHeader
            pageId="isl-g9-m4-q"
            subject="الدراسات الإسلامية"
            grade="الثالث المتوسط"
            time="......"
            defaultTitle="اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="اختر الإجابة الصحيحة فيما يلي بوضع دائرة حول رمز الإجابة الصحيحة :" marks="15" />
          <McqItem
            number="1"
            question="أعلى مراتب الصبر :"
            options={[
              { label: "أ", text: "الحمد" },
              { label: "ب", text: "ترك السخط" },
              { label: "ج", text: "الرضا" },
            ]}
          />
          <McqItem
            number="2"
            question="الطريقة الشرعية للتعامل مع نقل الأخبار :"
            options={[
              { label: "أ", text: "التصديق" },
              { label: "ب", text: "التثبت" },
              { label: "ج", text: "نقل الخبر" },
            ]}
          />
          <McqItem
            number="3"
            question="ينبغي أن يكون حال المؤمن في الدنيا كحال :"
            options={[
              { label: "أ", text: "الحزين" },
              { label: "ب", text: "الغريب" },
              { label: "ج", text: "المقيم" },
            ]}
          />
          <McqItem
            number="4"
            question="من السباع التي يجوز أكلها :"
            options={[
              { label: "أ", text: "الفهد" },
              { label: "ب", text: "النمر" },
              { label: "ج", text: "الضبع" },
            ]}
          />
          <McqItem
            number="5"
            question="أفسد عمل النفر الثلاثة الذين هم أول ما يقضى فيهم :"
            options={[
              { label: "أ", text: "الكذب" },
              { label: "ب", text: "الرياء" },
              { label: "ج", text: "الغش" },
            ]}
          />
          <McqItem
            number="6"
            question='يحرم استعمال (لو) في قول :'
            options={[
              { label: "أ", text: "لو لم يذهب لما مات" },
              { label: "ب", text: "لو حضرت الدرس لنجحت" },
              { label: "ج", text: "لو كان لي مال لتصدقت" },
            ]}
          />
          <McqItem
            number="7"
            question="من الإطعام الواجب :"
            options={[
              { label: "أ", text: "إطعام الرجل أهل بيته" },
              { label: "ب", text: "إطعام الجار" },
              { label: "ج", text: "إطعام الفقير من الصدقة" },
            ]}
          />
          <McqItem
            number="8"
            question='العبادة التي دل عليها حديث: (بت في بيت خالتي ميمونة)، وهي عبادة قلبية :'
            options={[
              { label: "أ", text: "الإخلاص" },
              { label: "ب", text: "الرجاء" },
              { label: "ج", text: "التفكر" },
            ]}
          />
          <McqItem
            number="9"
            question="من الموضوعات التي تحدثت عنها سورة الحجرات :"
            options={[
              { label: "أ", text: "الآداب في مخاطبة النبي ﷺ" },
              { label: "ب", text: "خلق السموات والأرض" },
              { label: "ج", text: "صفات المكذبين" },
            ]}
          />
          <McqItem
            number="10"
            question="من مراتب القدر وهي حدوث الفعل والأمر، هي مرتبة :"
            options={[
              { label: "أ", text: "العلم" },
              { label: "ب", text: "الخلق" },
              { label: "ج", text: "الكتابة" },
            ]}
          />
          <McqItem
            number="11"
            question="قطع حلقوم الحيوان ومريئه وأحد ودجيه يسمى :"
            options={[
              { label: "أ", text: "الأضحية" },
              { label: "ب", text: "العقيقة" },
              { label: "ج", text: "الذكاة" },
            ]}
          />
          <McqItem
            number="12"
            question="الطريقة الشرعية لمعاملة الطائفة الباغية عند الامتناع عن الصلح :"
            options={[
              { label: "أ", text: "فأصلحوا" },
              { label: "ب", text: "فقاتلوا" },
              { label: "ج", text: "فاعفوا" },
            ]}
          />
          <McqItem
            number="13"
            question="حبس النفس على أداء الواجبات يُقصد به :"
            options={[
              { label: "أ", text: "الصبر على الطاعة" },
              { label: "ب", text: "الصبر عن المعصية" },
              { label: "ج", text: "الصبر على أقدار الله المؤلمة" },
            ]}
          />
          <McqItem
            number="14"
            question="أول من يقضى فيهم يوم القيامة رجل قاتل :"
            options={[
              { label: "أ", text: "إلعلاء كلمة الله" },
              { label: "ب", text: "ليقال جريء" },
              { label: "ج", text: "ليدافع عن عرضه" },
            ]}
          />
          <McqItem
            number="15"
            question="صحابي جليل دعا له النبي ﷺ بالحكمة مرتين رضي الله عنه :"
            options={[
              { label: "أ", text: "عبد الله بن مسعود" },
              { label: "ب", text: "عبد الله بن عباس" },
              { label: "ج", text: "أبو هريرة" },
            ]}
          />

          <EndingFooter />
        </CardWrapper>

        {/* Model 4 - Solution */}
        <CardWrapper id="model-4-ans" isAnswerKey badgeText="النموذج 4 : نموذج الإجابة المعتمد">
          <ExamHeader
            pageId="isl-g9-m4-ans"
            subject="الدراسات الإسلامية"
            grade="الثالث المتوسط"
            time="......"
            defaultTitle="حل اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="حل اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="اختر الإجابة الصحيحة فيما يلي بوضع دائرة حول رمز الإجابة الصحيحة :" marks="15" />
          <McqItem
            number="1"
            question="أعلى مراتب الصبر :"
            options={[
              { label: "أ", text: "الحمد" },
              { label: "ب", text: "ترك السخط" },
              { label: "ج", text: "الرضا" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="الطريقة الشرعية للتعامل مع نقل الأخبار :"
            options={[
              { label: "أ", text: "التصديق" },
              { label: "ب", text: "التثبت" },
              { label: "ج", text: "نقل الخبر" },
            ]}
            selectedAnswer="ب"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="ينبغي أن يكون حال المؤمن في الدنيا كحال :"
            options={[
              { label: "أ", text: "الحزين" },
              { label: "ب", text: "الغريب" },
              { label: "ج", text: "المقيم" },
            ]}
            selectedAnswer="ب"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="من السباع التي يجوز أكلها :"
            options={[
              { label: "أ", text: "الفهد" },
              { label: "ب", text: "النمر" },
              { label: "ج", text: "الضبع" },
            ]}
            selectedAnswer="ج"
            isAnswerKey
          />
          <McqItem
            number="5"
            question="أفسد عمل النفر الثلاثة الذين هم أول ما يقضى فيهم :"
            options={[
              { label: "أ", text: "الكذب" },
              { label: "ب", text: "الرياء" },
              { label: "ج", text: "الغش" },
            ]}
            selectedAnswer="ب"
            isAnswerKey
          />
          <McqItem
            number="6"
            question='يحرم استعمال (لو) في قول :'
            options={[
              { label: "أ", text: "لو لم يذهب لما مات" },
              { label: "ب", text: "لو حضرت الدرس لنجحت" },
              { label: "ج", text: "لو كان لي مال لتصدقت" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="7"
            question="من الإطعام الواجب :"
            options={[
              { label: "أ", text: "إطعام الرجل أهل بيته" },
              { label: "ب", text: "إطعام الجار" },
              { label: "ج", text: "إطعام الفقير من الصدقة" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="8"
            question='العبادة التي دل عليها حديث: (بت في بيت خالتي ميمونة)، وهي عبادة قلبية :'
            options={[
              { label: "أ", text: "الإخلاص" },
              { label: "ب", text: "الرجاء" },
              { label: "ج", text: "التفكر" },
            ]}
            selectedAnswer="ج"
            isAnswerKey
          />
          <McqItem
            number="9"
            question="من الموضوعات التي تحدثت عنها سورة الحجرات :"
            options={[
              { label: "أ", text: "الآداب في مخاطبة النبي ﷺ" },
              { label: "ب", text: "خلق السموات والأرض" },
              { label: "ج", text: "صفات المكذبين" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="10"
            question="من مراتب القدر وهي حدوث الفعل والأمر، هي مرتبة :"
            options={[
              { label: "أ", text: "العلم" },
              { label: "ب", text: "الخلق" },
              { label: "ج", text: "الكتابة" },
            ]}
            selectedAnswer="ب"
            isAnswerKey
          />
          <McqItem
            number="11"
            question="قطع حلقوم الحيوان ومريئه وأحد ودجيه يسمى :"
            options={[
              { label: "أ", text: "الأضحية" },
              { label: "ب", text: "العقيقة" },
              { label: "ج", text: "الذكاة" },
            ]}
            selectedAnswer="ج"
            isAnswerKey
          />
          <McqItem
            number="12"
            question="الطريقة الشرعية لمعاملة الطائفة الباغية عند الامتناع عن الصلح :"
            options={[
              { label: "أ", text: "فأصلحوا" },
              { label: "ب", text: "فقاتلوا" },
              { label: "ج", text: "فاعفوا" },
            ]}
            selectedAnswer="ب"
            isAnswerKey
          />
          <McqItem
            number="13"
            question="حبس النفس على أداء الواجبات يُقصد به :"
            options={[
              { label: "أ", text: "الصبر على الطاعة" },
              { label: "ب", text: "الصبر عن المعصية" },
              { label: "ج", text: "الصبر على أقدار الله المؤلمة" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="14"
            question="أول من يقضى فيهم يوم القيامة رجل قاتل :"
            options={[
              { label: "أ", text: "إلعلاء كلمة الله" },
              { label: "ب", text: "ليقال جريء" },
              { label: "ج", text: "ليدافع عن عرضه" },
            ]}
            selectedAnswer="ب"
            isAnswerKey
          />
          <McqItem
            number="15"
            question="صحابي جليل دعا له النبي ﷺ بالحكمة مرتين رضي الله عنه :"
            options={[
              { label: "أ", text: "عبد الله بن مسعود" },
              { label: "ب", text: "عبد الله بن عباس" },
              { label: "ج", text: "أبو هريرة" },
            ]}
            selectedAnswer="ب"
            isAnswerKey
          />

          <EndingFooter />
        </CardWrapper>
      </div>

      {/* =========================================================================
          MODEL 5 : ورقة الأسئلة الشاملة (20 اختيار + مزاوجة + مصطلحات وأمثلة)
          ========================================================================= */}
      <div id="model-5">
        {/* Model 5 - Questions */}
        <CardWrapper id="model-5-q" badgeText="النموذج 5 : ورقة الاختبار الموسع">
          <ExamHeader
            pageId="isl-g9-m5-q"
            subject="الدراسات الإسلامية"
            grade="الثالث المتوسط"
            time="......"
            defaultTitle="اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="السؤال الأول : اختر الإجابة الصحيحة فيما يلي :" marks="20" />
          <McqItem number="1" question="أعلى مراتب الناس في المصيبة :" options={[{ label: "أ", text: "الحمد" }, { label: "ب", text: "الصبر" }, { label: "ج", text: "الجزع" }]} />
          <McqItem number="2" question="أي مما يلي يجوز فيه استعمال (لو) في الكلام :" options={[{ label: "أ", text: "لو لم يسافر لما مات" }, { label: "ب", text: "لو كان لي سلطة لضربت فلاناً" }, { label: "ج", text: "لو حضرت الدرس لاستفدت" }]} />
          <McqItem number="3" question="كف اللسان عن السخط حال المصيبة يعد صبراً على :" options={[{ label: "أ", text: "الطاعة" }, { label: "ب", text: "الأقدار المؤلمة" }, { label: "ج", text: "عن المعصية" }]} />
          <McqItem number="4" question="ما ليس من سب الريح :" options={[{ label: "أ", text: "ريح خبيثة" }, { label: "ب", text: "لعن الله هذه الريح" }, { label: "ج", text: "عاصفة شديدة" }]} />
          <McqItem number="5" question="(حدوث الفعل ووقوعه) من مراتب القدر وتسمى :" options={[{ label: "أ", text: "الكتابة" }, { label: "ب", text: "العلم" }, { label: "ج", text: "الخلق" }]} />
          <McqItem number="6" question="الطريقة الشرعية للتعامل مع نقل الأخبار :" options={[{ label: "أ", text: "نقل الخبر" }, { label: "ب", text: "التثبت" }, { label: "ج", text: "التصديق" }]} />
          <McqItem number="7" question="من الموضوعات التي تحدثت عنها سورة الحجرات :" options={[{ label: "أ", text: "الآداب والأخلاق" }, { label: "ب", text: "خلق السموات والأرض" }, { label: "ج", text: "استحقاق الله للعبادة" }]} />
          <McqItem number="8" question="﴿وَكَلْبُهُم بَاسِطٌ ذِرَاعَيْهِ بِالْوَصِيدِ﴾ الدرس المستفاد :" options={[{ label: "أ", text: "إثبات البعث بعد الموت" }, { label: "ب", text: "التحذير من صحبة أهل الغفلة" }, { label: "ج", text: "ثمرة صحبة الأخيار" }]} />
          <McqItem number="9" question="(الشك في البعث بعد الموت) دلت عليه قصة :" options={[{ label: "أ", text: "فتية الكهف" }, { label: "ب", text: "صاحب الجنتين" }, { label: "ج", text: "النفر الثلاثة" }]} />
          <McqItem number="10" question="أرشد القرآن إلى كيفية التعامل عند امتناع الطائفة الباغية عن الصلح فقال :" options={[{ label: "أ", text: "فأصلحوا" }, { label: "ب", text: "فقاتلوا" }, { label: "ج", text: "فاعفوا" }]} />
          <McqItem number="11" question="صحابي جليل رضي الله عنه قيل فيه: (سيدخل عليكم من خير ذي يمن) :" options={[{ label: "أ", text: "جرير البجلي" }, { label: "ب", text: "أبو هريرة" }, { label: "ج", text: "سلمان الفارسي" }]} />
          <McqItem number="12" question="أفسد أعمال أول من يقضى فيهم يوم القيامة :" options={[{ label: "أ", text: "الغش" }, { label: "ب", text: "الخيانة" }, { label: "ج", text: "الرياء" }]} />
          <McqItem number="13" question="العبادة القلبية التي أشار إليها حديث: (بت عند خالتي ميمونة) عبادة :" options={[{ label: "أ", text: "التفكر" }, { label: "ب", text: "الإخلاص" }, { label: "ج", text: "الرجاء" }]} />
          <McqItem number="14" question="وصية النبي ﷺ للمؤمن حتى لا يغتر بالدنيا أن يكون مثل :" options={[{ label: "أ", text: "الأترجة" }, { label: "ب", text: "عابر السبيل" }, { label: "ج", text: "الجسد الواحد" }]} />
          <McqItem number="15" question="من أمثلة الأخذ بالأيسر في شؤون الحياة :" options={[{ label: "أ", text: "تحمل أذى الناس" }, { label: "ب", text: "الانتصار للنفس" }, { label: "ج", text: "التشديد على النفس" }]} />
          <McqItem number="16" question="الحكمة من تحريم أكل (الهدهد) :" options={[{ label: "أ", text: "لخبث لحمه" }, { label: "ب", text: "نهينا عن قتله" }, { label: "ج", text: "لتحريم صيده" }]} />
          <McqItem number="17" question="شرط أكل المضطر للمحرم (الميتة) :" options={[{ label: "أ", text: "يأكل حد الشبع" }, { label: "ب", text: "يأكل ما يزيل عنه الضرر فقط" }, { label: "ج", text: "لا يأكل لأنها محرمة" }]} />
          <McqItem number="18" question="من آداب الطعام التي يُسن فعلها :" options={[{ label: "أ", text: "لعق الصحفة" }, { label: "ب", text: "النفخ في الإناء" }, { label: "ج", text: "الشرب واقفاً" }]} />
          <McqItem number="19" question="من الآلات التي يجوز الصيد بها :" options={[{ label: "أ", text: "العصا" }, { label: "ب", text: "الحجر" }, { label: "ج", text: "السهم" }]} />
          <McqItem number="20" question="ميتة يجوز أكلها ولا تجب ذكاتها :" options={[{ label: "أ", text: "الضبع" }, { label: "ب", text: "السمك" }, { label: "ج", text: "المنخنقة" }]} />

          <SectionHeader title="السؤال الثاني : (أ) زاوج بين الموضوع والنص الشرعي المناسب :" marks="4" />
          <div style={{ marginBottom: "12px", fontSize: "14.5px", background: "#f8fafc", padding: "8px", borderRadius: "6px" }}>
            الموضوعات: ( 1- الأصل في الأطعمة والإباحة | 2- الحكمة من خلق ما على الأرض | 3- الهدي عند الضجر من البلاء | 4- صفات القرآن الكريم | 5- التكافل الاجتماعي )
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", border: "1.5px solid #000", fontSize: "15px", marginBottom: "16px" }}>
            <thead>
              <tr style={{ background: "#f1f5f9" }}>
                <th style={{ border: "1px solid #000", padding: "8px", width: "70%" }}>النص الشرعي</th>
                <th style={{ border: "1px solid #000", padding: "8px", width: "30%" }}>رقم الموضوع المناسب</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>1- قال تعالى: ﴿قَيِّمًا لِّيُنذِرَ بَأْسًا شَدِيدًا مِّن لَّدُنْهُ﴾</td><td style={{ border: "1px solid #000", textAlign: "center" }}></td></tr>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>2- قال تعالى: ﴿هُوَ الَّذِي خَلَقَ لَكُم مَّا فِي الْأَرْضِ جَمِيعًا﴾</td><td style={{ border: "1px solid #000", textAlign: "center" }}></td></tr>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>3- قال ﷺ: (من سن في الإسلام سنة حسنة فله أجرها)</td><td style={{ border: "1px solid #000", textAlign: "center" }}></td></tr>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>4- قال تعالى: ﴿لِنَبْلُوَهُمْ أَيُّهُمْ أَحْسَنُ عَمَلًا﴾</td><td style={{ border: "1px solid #000", textAlign: "center" }}></td></tr>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>5- قال ﷺ: (فليقل: اللهم أحيني ما كانت الحياة خيراً لي)</td><td style={{ border: "1px solid #000", textAlign: "center" }}></td></tr>
            </tbody>
          </table>

          <SectionHeader title="(ب) اذكر (5) من الأسباب التي هيأها الله لفتية الكهف :" marks="5" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "8px", textAlign: "center", fontSize: "14px" }}>
            <div style={{ border: "1.5px solid #000", padding: "12px 6px", borderRadius: "6px", minHeight: "60px" }}>1</div>
            <div style={{ border: "1.5px solid #000", padding: "12px 6px", borderRadius: "6px", minHeight: "60px" }}>2</div>
            <div style={{ border: "1.5px solid #000", padding: "12px 6px", borderRadius: "6px", minHeight: "60px" }}>3</div>
            <div style={{ border: "1.5px solid #000", padding: "12px 6px", borderRadius: "6px", minHeight: "60px" }}>4</div>
            <div style={{ border: "1.5px solid #000", padding: "12px 6px", borderRadius: "6px", minHeight: "60px" }}>5</div>
          </div>

          <SectionHeader title="السؤال الثالث : (أ) ضع المصطلح المناسب أمام المعنى المناسب :" marks="5" />
          <div style={{ padding: "6px 14px", background: "#f8fafc", border: "1px dashed #64748b", borderRadius: "6px", textAlign: "center", fontWeight: "bold", marginBottom: "10px" }}>
            ( التجسس – استن – الذكاة – سرادقها – سن )
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", border: "1.5px solid #000", fontSize: "15px", marginBottom: "16px" }}>
            <thead>
              <tr style={{ background: "#f1f5f9" }}>
                <th style={{ border: "1px solid #000", padding: "8px", width: "70%" }}>المعنى</th>
                <th style={{ border: "1px solid #000", padding: "8px", width: "30%" }}>المصطلح</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>قطع حلقوم الحيوان ومريئه وبلعومه وأحد ودجيه</td><td style={{ border: "1px solid #000" }}></td></tr>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>ألا يتبع بعض عورة بعض</td><td style={{ border: "1px solid #000" }}></td></tr>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>أسوارها</td><td style={{ border: "1px solid #000" }}></td></tr>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>عمل عملاً تبعه غيره</td><td style={{ border: "1px solid #000" }}></td></tr>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>نظف أسنانه بالسواك</td><td style={{ border: "1px solid #000" }}></td></tr>
            </tbody>
          </table>

          <SectionHeader title="(ب) مثل للمسائل التالية (مثال واحد فقط) :" marks="5" />
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15.5px" }}>
            <div>1- كلمة من سخط الله: ................................................................................</div>
            <div>2- نسبة النعم إلى غير الله: ............................................................................</div>
            <div>3- الطب النبوي: ........................................................................................</div>
            <div>4- آداب الضيف: ........................................................................................</div>
            <div>5- المسؤوليات في المجتمع: ........................................................................</div>
          </div>

          <EndingFooter />
        </CardWrapper>

        {/* Model 5 - Solution */}
        <CardWrapper id="model-5-ans" isAnswerKey badgeText="النموذج 5 : نموذج الإجابة المعتمد">
          <ExamHeader
            pageId="isl-g9-m5-ans"
            subject="الدراسات الإسلامية"
            grade="الثالث المتوسط"
            time="......"
            defaultTitle="حل اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="حل اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="السؤال الأول : اختر الإجابة الصحيحة فيما يلي :" marks="20" />
          <McqItem number="1" question="أعلى مراتب الناس في المصيبة :" options={[{ label: "أ", text: "الحمد" }, { label: "ب", text: "الصبر" }, { label: "ج", text: "الجزع" }]} selectedAnswer="أ" isAnswerKey />
          <McqItem number="2" question="أي مما يلي يجوز فيه استعمال (لو) في الكلام :" options={[{ label: "أ", text: "لو لم يسافر لما مات" }, { label: "ب", text: "لو كان لي سلطة لضربت فلاناً" }, { label: "ج", text: "لو حضرت الدرس لاستفدت" }]} selectedAnswer="ج" isAnswerKey />
          <McqItem number="3" question="كف اللسان عن السخط حال المصيبة يعد صبراً على :" options={[{ label: "أ", text: "الطاعة" }, { label: "ب", text: "الأقدار المؤلمة" }, { label: "ج", text: "عن المعصية" }]} selectedAnswer="ب" isAnswerKey />
          <McqItem number="4" question="ما ليس من سب الريح :" options={[{ label: "أ", text: "ريح خبيثة" }, { label: "ب", text: "لعن الله هذه الريح" }, { label: "ج", text: "عاصفة شديدة" }]} selectedAnswer="ج" isAnswerKey />
          <McqItem number="5" question="(حدوث الفعل ووقوعه) من مراتب القدر وتسمى :" options={[{ label: "أ", text: "الكتابة" }, { label: "ب", text: "العلم" }, { label: "ج", text: "الخلق" }]} selectedAnswer="ج" isAnswerKey />
          <McqItem number="6" question="الطريقة الشرعية للتعامل مع نقل الأخبار :" options={[{ label: "أ", text: "نقل الخبر" }, { label: "ب", text: "التثبت" }, { label: "ج", text: "التصديق" }]} selectedAnswer="ب" isAnswerKey />
          <McqItem number="7" question="من الموضوعات التي تحدثت عنها سورة الحجرات :" options={[{ label: "أ", text: "الآداب والأخلاق" }, { label: "ب", text: "خلق السموات والأرض" }, { label: "ج", text: "استحقاق الله للعبادة" }]} selectedAnswer="أ" isAnswerKey />
          <McqItem number="8" question="﴿وَكَلْبُهُم بَاسِطٌ ذِرَاعَيْهِ بِالْوَصِيدِ﴾ الدرس المستفاد :" options={[{ label: "أ", text: "إثبات البعث بعد الموت" }, { label: "ب", text: "التحذير من صحبة أهل الغفلة" }, { label: "ج", text: "ثمرة صحبة الأخيار" }]} selectedAnswer="ج" isAnswerKey />
          <McqItem number="9" question="(الشك في البعث بعد الموت) دلت عليه قصة :" options={[{ label: "أ", text: "فتية الكهف" }, { label: "ب", text: "صاحب الجنتين" }, { label: "ج", text: "النفر الثلاثة" }]} selectedAnswer="ب" isAnswerKey />
          <McqItem number="10" question="أرشد القرآن إلى كيفية التعامل عند امتناع الطائفة الباغية عن الصلح فقال :" options={[{ label: "أ", text: "فأصلحوا" }, { label: "ب", text: "فقاتلوا" }, { label: "ج", text: "فاعفوا" }]} selectedAnswer="ب" isAnswerKey />
          <McqItem number="11" question="صحابي جليل رضي الله عنه قيل فيه: (سيدخل عليكم من خير ذي يمن) :" options={[{ label: "أ", text: "جرير البجلي" }, { label: "ب", text: "أبو هريرة" }, { label: "ج", text: "سلمان الفارسي" }]} selectedAnswer="أ" isAnswerKey />
          <McqItem number="12" question="أفسد أعمال أول من يقضى فيهم يوم القيامة :" options={[{ label: "أ", text: "الغش" }, { label: "ب", text: "الخيانة" }, { label: "ج", text: "الرياء" }]} selectedAnswer="ج" isAnswerKey />
          <McqItem number="13" question="العبادة القلبية التي أشار إليها حديث: (بت عند خالتي ميمونة) عبادة :" options={[{ label: "أ", text: "التفكر" }, { label: "ب", text: "الإخلاص" }, { label: "ج", text: "الرجاء" }]} selectedAnswer="أ" isAnswerKey />
          <McqItem number="14" question="وصية النبي ﷺ للمؤمن حتى لا يغتر بالدنيا أن يكون مثل :" options={[{ label: "أ", text: "الأترجة" }, { label: "ب", text: "عابر السبيل" }, { label: "ج", text: "الجسد الواحد" }]} selectedAnswer="ب" isAnswerKey />
          <McqItem number="15" question="من أمثلة الأخذ بالأيسر في شؤون الحياة :" options={[{ label: "أ", text: "تحمل أذى الناس" }, { label: "ب", text: "الانتصار للنفس" }, { label: "ج", text: "التشديد على النفس" }]} selectedAnswer="أ" isAnswerKey />
          <McqItem number="16" question="الحكمة من تحريم أكل (الهدهد) :" options={[{ label: "أ", text: "لخبث لحمه" }, { label: "ب", text: "نهينا عن قتله" }, { label: "ج", text: "لتحريم صيده" }]} selectedAnswer="ب" isAnswerKey />
          <McqItem number="17" question="شرط أكل المضطر للمحرم (الميتة) :" options={[{ label: "أ", text: "يأكل حد الشبع" }, { label: "ب", text: "يأكل ما يزيل عنه الضرر فقط" }, { label: "ج", text: "لا يأكل لأنها محرمة" }]} selectedAnswer="ب" isAnswerKey />
          <McqItem number="18" question="من آداب الطعام التي يُسن فعلها :" options={[{ label: "أ", text: "لعق الصحفة" }, { label: "ب", text: "النفخ في الإناء" }, { label: "ج", text: "الشرب واقفاً" }]} selectedAnswer="أ" isAnswerKey />
          <McqItem number="19" question="من الآلات التي يجوز الصيد بها :" options={[{ label: "أ", text: "العصا" }, { label: "ب", text: "الحجر" }, { label: "ج", text: "السهم" }]} selectedAnswer="ج" isAnswerKey />
          <McqItem number="20" question="ميتة يجوز أكلها ولا تجب ذكاتها :" options={[{ label: "أ", text: "الضبع" }, { label: "ب", text: "السمك" }, { label: "ج", text: "المنخنقة" }]} selectedAnswer="ب" isAnswerKey />

          <SectionHeader title="السؤال الثاني : (أ) زاوج بين الموضوع والنص الشرعي المناسب :" marks="4" />
          <table style={{ width: "100%", borderCollapse: "collapse", border: "1.5px solid #000", fontSize: "15px", marginBottom: "16px" }}>
            <thead>
              <tr style={{ background: "#f1f5f9" }}>
                <th style={{ border: "1px solid #000", padding: "8px", width: "70%" }}>النص الشرعي</th>
                <th style={{ border: "1px solid #000", padding: "8px", width: "30%" }}>الموضوع المناسب</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>1- قال تعالى: ﴿قَيِّمًا لِّيُنذِرَ بَأْسًا شَدِيدًا مِّن لَّدُنْهُ﴾</td><td style={{ border: "1px solid #000", textAlign: "center", color: "#15803d", fontWeight: "bold" }}>4 (صفات القرآن الكريم)</td></tr>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>2- قال تعالى: ﴿هُوَ الَّذِي خَلَقَ لَكُم مَّا فِي الْأَرْضِ جَمِيعًا﴾</td><td style={{ border: "1px solid #000", textAlign: "center", color: "#15803d", fontWeight: "bold" }}>1 (الأصل في الأطعمة الإباحة)</td></tr>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>3- قال ﷺ: (من سن في الإسلام سنة حسنة فله أجرها)</td><td style={{ border: "1px solid #000", textAlign: "center", color: "#15803d", fontWeight: "bold" }}>5 (التكافل الاجتماعي)</td></tr>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>4- قال تعالى: ﴿لِنَبْلُوَهُمْ أَيُّهُمْ أَحْسَنُ عَمَلًا﴾</td><td style={{ border: "1px solid #000", textAlign: "center", color: "#15803d", fontWeight: "bold" }}>2 (الحكمة من خلق ما على الأرض)</td></tr>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>5- قال ﷺ: (فليقل: اللهم أحيني ما كانت الحياة خيراً لي)</td><td style={{ border: "1px solid #000", textAlign: "center", color: "#15803d", fontWeight: "bold" }}>3 (الهدي عند الضجر من البلاء)</td></tr>
            </tbody>
          </table>

          <SectionHeader title="(ب) اذكر (5) من الأسباب التي هيأها الله لفتية الكهف :" marks="5" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "8px", textAlign: "center", fontSize: "14px", color: "#15803d", fontWeight: "bold" }}>
            <div style={{ border: "1.5px solid #16a34a", padding: "10px 6px", borderRadius: "6px", background: "#f0fdf4" }}>النوم 309 سنين</div>
            <div style={{ border: "1.5px solid #16a34a", padding: "10px 6px", borderRadius: "6px", background: "#f0fdf4" }}>تزاور الشمس عنهم</div>
            <div style={{ border: "1.5px solid #16a34a", padding: "10px 6px", borderRadius: "6px", background: "#f0fdf4" }}>فجوة الكهف لنسيم الهواء</div>
            <div style={{ border: "1.5px solid #16a34a", padding: "10px 6px", borderRadius: "6px", background: "#f0fdf4" }}>نومهم وأعينهم مفتوحة</div>
            <div style={{ border: "1.5px solid #16a34a", padding: "10px 6px", borderRadius: "6px", background: "#f0fdf4" }}>تقليب أجسادهم يميناً وشمالاً</div>
          </div>

          <SectionHeader title="السؤال الثالث : (أ) ضع المصطلح المناسب أمام المعنى المناسب :" marks="5" />
          <table style={{ width: "100%", borderCollapse: "collapse", border: "1.5px solid #000", fontSize: "15px", marginBottom: "16px" }}>
            <thead>
              <tr style={{ background: "#f1f5f9" }}>
                <th style={{ border: "1px solid #000", padding: "8px", width: "70%" }}>المعنى</th>
                <th style={{ border: "1px solid #000", padding: "8px", width: "30%" }}>المصطلح المعتمد</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>قطع حلقوم الحيوان ومريئه وبلعومه وأحد ودجيه</td><td style={{ border: "1px solid #000", textAlign: "center", color: "#15803d", fontWeight: "bold" }}>الذكاة</td></tr>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>ألا يتبع بعض عورة بعض</td><td style={{ border: "1px solid #000", textAlign: "center", color: "#15803d", fontWeight: "bold" }}>التجسس</td></tr>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>أسوارها</td><td style={{ border: "1px solid #000", textAlign: "center", color: "#15803d", fontWeight: "bold" }}>سرادقها</td></tr>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>عمل عملاً تبعه غيره</td><td style={{ border: "1px solid #000", textAlign: "center", color: "#15803d", fontWeight: "bold" }}>سن</td></tr>
              <tr><td style={{ border: "1px solid #000", padding: "8px" }}>نظف أسنانه بالسواك</td><td style={{ border: "1px solid #000", textAlign: "center", color: "#15803d", fontWeight: "bold" }}>استن</td></tr>
            </tbody>
          </table>

          <SectionHeader title="(ب) مثل للمسائل التالية (مثال واحد فقط) :" marks="5" />
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15.5px" }}>
            <div>1- كلمة من سخط الله: <span style={{ color: "#15803d", fontWeight: "bold" }}>قول: "لو أني فعلت كذا لكان كذا" اعتراضا على القدر، أو سب الدهر والريح.</span></div>
            <div>2- نسبة النعم إلى غير الله: <span style={{ color: "#15803d", fontWeight: "bold" }}>قول: "لولا الطبيب لهلكت" أو "بذكائي وكدي جمعت هذا المال".</span></div>
            <div>3- الطب النبوي: <span style={{ color: "#15803d", fontWeight: "bold" }}>التداوي بالعسل، الحبة السوداء، الحجامة، والرقية الشرعية.</span></div>
            <div>4- آداب الضيف: <span style={{ color: "#15803d", fontWeight: "bold" }}>عدم الإطالة في الزيارة، غض البصر، والدعاء للمضيف.</span></div>
            <div>5- المسؤوليات في المجتمع: <span style={{ color: "#15803d", fontWeight: "bold" }}>مسؤولية ولي الأمر، مسؤولية الرجل في أهله، مسؤولية المرأة في بيت زوجها.</span></div>
          </div>

          <EndingFooter />
        </CardWrapper>
      </div>

      {/* =========================================================================
          MODEL 6 : اختبار الفروع الأربعة (توحيد - تفسير - حديث - فقه)
          ========================================================================= */}
      <div id="model-6">
        {/* Model 6 - Questions */}
        <CardWrapper id="model-6-q" badgeText="النموذج 6 : ورقة الأسئلة (فروع المادة)">
          <ExamHeader
            pageId="isl-g9-m6-q"
            subject="الدراسات الإسلامية"
            grade="الثالث المتوسط"
            time="......"
            defaultTitle="اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="أولاً : فرع التوحيد" marks="5" />
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
            <div>1- اذكر أنواع الصبر الثلاثة :</div>
            <div style={{ borderBottom: "1px dotted #000", height: "26px", margin: "4px 0" }} />
            <div>2- اذكر مراتب الإيمان بالقدر الأربعة :</div>
            <div style={{ borderBottom: "1px dotted #000", height: "26px", margin: "4px 0" }} />
            <div>3- أكمل الفراغ: أعلى مراتب الناس عند المصيبة هي ....................................</div>
            <McqItem
              number="4"
              question="أي من الحالات التالية يجوز فيها استعمال (لو) في الكلام :"
              options={[
                { label: "أ", text: "لو لم يسافر فلان لما مات" },
                { label: "ب", text: "لو لم أتغيب عن الدرس لفهمت" },
                { label: "ج", text: "لو كان عندي مال لتصدقت" },
              ]}
            />
          </div>

          <SectionHeader title="ثانياً : فرع التفسير" marks="5" />
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
            <div>1- اذكر (3) من الصفات المنهي عنها في سورة الحجرات مع ذكر معنى كل صفة :</div>
            <div style={{ borderBottom: "1px dotted #000", height: "40px", margin: "4px 0" }} />
            <div>2- أكمل الفراغ: الطريقة الصحيحة في التعامل عند نقل الأخبار هي ....................................</div>
            <div>3- أكمل الفراغ: مقياس التفاضل بين الناس عند الله هو ....................................</div>
          </div>

          <SectionHeader title="ثالثاً : فرع الحديث" marks="5" />
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
            <div>1- من هم أول ثلاثة نفر يُقضى فيهم يوم القيامة؟</div>
            <div style={{ borderBottom: "1px dotted #000", height: "30px", margin: "4px 0" }} />
            <div>2- ما الغرض من بقاء عبد الله بن عباس في بيت خالته ميمونة رضي الله عنهما؟</div>
            <div style={{ borderBottom: "1px dotted #000", height: "26px", margin: "4px 0" }} />
            <div>3- كيف ينبغي أن يكون حال المؤمن في الدنيا؟</div>
            <div style={{ borderBottom: "1px dotted #000", height: "26px", margin: "4px 0" }} />
          </div>

          <SectionHeader title="رابعاً : فرع الفقه" marks="5" />
          <McqItem
            number="1"
            question="يمثل الإطعام الواجب :"
            options={[
              { label: "أ", text: "الصدقة" },
              { label: "ب", text: "إطعام الرجل لأهل بيته" },
              { label: "ج", text: "الوليمة" },
            ]}
          />
          <McqItem
            number="2"
            question="من الحيوانات التي يجوز أكلها :"
            options={[
              { label: "أ", text: "الضبع" },
              { label: "ب", text: "الكلب" },
              { label: "ج", text: "الذئب" },
            ]}
          />
          <McqItem
            number="3"
            question="يحرم أكل الدجاج المتغذي على النجاسات ويسمى :"
            options={[
              { label: "أ", text: "المختلط" },
              { label: "ب", text: "الجلالة" },
              { label: "ج", text: "المستورد" },
            ]}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15.5px", marginTop: "10px" }}>
            <div>4- عرّف الذكاة الشرعية : ............................................................................................</div>
            <div>5- اذكر اثنين من شروط حيوان الصيد : ....................................................................</div>
          </div>

          <EndingFooter />
        </CardWrapper>

        {/* Model 6 - Solution */}
        <CardWrapper id="model-6-ans" isAnswerKey badgeText="النموذج 6 : نموذج الإجابة المعتمد (فروع المادة)">
          <ExamHeader
            pageId="isl-g9-m6-ans"
            subject="الدراسات الإسلامية"
            grade="الثالث المتوسط"
            time="......"
            defaultTitle="حل اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="حل اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="أولاً : فرع التوحيد" marks="5" />
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
            <div>
              1- أنواع الصبر الثلاثة: <span style={{ color: "#15803d", fontWeight: "bold" }}>الصبر على طاعة الله، الصبر عن معصية الله، الصبر على أقدار الله المؤلمة.</span>
            </div>
            <div>
              2- مراتب الإيمان بالقدر الأربعة: <span style={{ color: "#15803d", fontWeight: "bold" }}>العلم، الكتابة، المشيئة، الخلق.</span>
            </div>
            <div>
              3- أعلى مراتب الناس عند المصيبة هي: <span style={{ color: "#15803d", fontWeight: "bold" }}>الحمد والشكر.</span>
            </div>
            <McqItem
              number="4"
              question="أي من الحالات التالية يجوز فيها استعمال (لو) في الكلام :"
              options={[
                { label: "أ", text: "لو لم يسافر فلان لما مات" },
                { label: "ب", text: "لو لم أتغيب عن الدرس لفهمت" },
                { label: "ج", text: "لو كان عندي مال لتصدقت" },
              ]}
              selectedAnswer="ب"
              isAnswerKey
            />
          </div>

          <SectionHeader title="ثانياً : فرع التفسير" marks="5" />
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
            <div>
              1- صفات منهي عنها في سورة الحجرات:
              <ul style={{ margin: "4px 20px 0 0", color: "#15803d", fontWeight: "bold" }}>
                <li>السخرية: احتقار الآخرين والازدراء بهم.</li>
                <li>التجسس: تتبع عورات المسلمين وعيوبهم.</li>
                <li>الغيبة: ذكر المسلم بما يكره في غيبته.</li>
              </ul>
            </div>
            <div>
              2- الطريقة الصحيحة في التعامل عند نقل الأخبار هي: <span style={{ color: "#15803d", fontWeight: "bold" }}>التثبت والتبين قبل الحكم ونقل الخبر.</span>
            </div>
            <div>
              3- مقياس التفاضل بين الناس عند الله هو: <span style={{ color: "#15803d", fontWeight: "bold" }}>التقوى والعمل الصالح.</span>
            </div>
          </div>

          <SectionHeader title="ثالثاً : فرع الحديث" marks="5" />
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
            <div>
              1- أول من يُقضى فيهم يوم القيامة: <span style={{ color: "#15803d", fontWeight: "bold" }}>المجاهد الذي قاتل رياءً، والعالم قارئ القرآن رياءً، والمتصدق المنفق رياءً.</span>
            </div>
            <div>
              2- الغرض من بقاء عبد الله بن عباس في بيت خالته ميمونة: <span style={{ color: "#15803d", fontWeight: "bold" }}>ليقتدي بعبادة النبي ﷺ في قيام الليل ويتعلم منه سنته.</span>
            </div>
            <div>
              3- كيف ينبغي أن يكون حال المؤمن في الدنيا: <span style={{ color: "#15803d", fontWeight: "bold" }}>كأنه غريب أو عابر سبيل لا يتعلق قلبه بزينتها الفانية.</span>
            </div>
          </div>

          <SectionHeader title="رابعاً : فرع الفقه" marks="5" />
          <McqItem
            number="1"
            question="يمثل الإطعام الواجب :"
            options={[
              { label: "أ", text: "الصدقة" },
              { label: "ب", text: "إطعام الرجل لأهل بيته" },
              { label: "ج", text: "الوليمة" },
            ]}
            selectedAnswer="ب"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="من الحيوانات التي يجوز أكلها :"
            options={[
              { label: "أ", text: "الضبع" },
              { label: "ب", text: "الكلب" },
              { label: "ج", text: "الذئب" },
            ]}
            selectedAnswer="أ"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="يحرم أكل الدجاج المتغذي على النجاسات ويسمى :"
            options={[
              { label: "أ", text: "المختلط" },
              { label: "ب", text: "الجلالة" },
              { label: "ج", text: "المستورد" },
            ]}
            selectedAnswer="ب"
            isAnswerKey
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "15.5px", marginTop: "10px" }}>
            <div>
              4- الذكاة الشرعية: <span style={{ color: "#15803d", fontWeight: "bold" }}>قطع حلقوم الحيوان ومريئه وأحد ودجيه بالآلة المحددة مع التسمية.</span>
            </div>
            <div>
              5- من شروط حيوان الصيد: <span style={{ color: "#15803d", fontWeight: "bold" }}>أن يكون معلماً (يأتمر إذا أُمر وينزجر إذا زُجر)، وأن يُرسله المسلم قاصداً الصيد مسمياً الله تعالى.</span>
            </div>
          </div>

          <EndingFooter />
        </CardWrapper>
      </div>
    </div>
  );
}
