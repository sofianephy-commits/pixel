import { createFileRoute } from "@tanstack/react-router";
import React from "react";
import { ExamHeader } from "../components/ExamHeader";
import { AutoScrollRecorder } from "../components/AutoScrollRecorder";

export const Route = createFileRoute("/english-g7-models")({
  head: () => ({
    meta: [
      { title: "نماذج اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ" },
      {
        name: "description",
        content:
          "نماذج اختبار مادة اللغة الإنجليزية للصف الأول المتوسط - الفترة الأولى العام الدراسي 1448 هـ مع نماذج الإجابة المعتمدة (الطريقة الثانية)",
      },
    ],
  }),
  component: EnglishG7AllModelsPage,
});

// Reusable Section Header with Marks Badge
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
        <span style={{ background: "#f1f5f9", padding: "2px 8px", borderRight: "1px solid #000" }}>
          Mark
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
      fontSize: "15px",
    }}
  >
    <div
      style={{
        background: "#f8fafc",
        padding: "8px 12px",
        fontWeight: "bold",
        borderBottom: "1px solid #cbd5e1",
        color: "#0f172a",
      }}
    >
      {number}- {question}
    </div>
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${options.length}, 1fr)`,
        background: "#ffffff",
      }}
    >
      {options.map((opt, idx) => {
        const isCorrect = isAnswerKey && selectedAnswer === opt.label;
        return (
          <div
            key={opt.label}
            style={{
              padding: "8px 10px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              borderRight: idx < options.length - 1 ? "1px solid #cbd5e1" : "none",
              backgroundColor: isCorrect ? "#dcfce7" : "#ffffff",
              color: isCorrect ? "#15803d" : "#000000",
              fontWeight: isCorrect ? "bold" : "normal",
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

// Reusable Passage Box
const PassageBox = ({ text }: { text: string }) => (
  <div
    style={{
      border: "1.5px solid #000000",
      borderRadius: "8px",
      padding: "14px 16px",
      backgroundColor: "#fdfdfd",
      lineHeight: "1.65",
      fontSize: "15px",
      marginBottom: "14px",
      color: "#1e293b",
    }}
  >
    {text}
  </div>
);

// Reusable Picture Match Card
const PictureCard = ({
  src,
  alt,
  label,
  isAnswerKey = false,
}: {
  src: string;
  alt: string;
  label: string;
  isAnswerKey?: boolean;
}) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      border: "1.5px solid #000000",
      borderRadius: "6px",
      padding: "10px",
      backgroundColor: "#ffffff",
    }}
  >
    <div
      style={{
        height: "100px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: "8px",
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          maxHeight: "90px",
          maxWidth: "100%",
          objectFit: "contain",
        }}
      />
    </div>
    <div
      style={{
        width: "100%",
        textAlign: "center",
        paddingTop: "6px",
        borderTop: "1px dashed #cbd5e1",
        fontWeight: isAnswerKey ? "bold" : "normal",
        color: isAnswerKey ? "#15803d" : "#000000",
        backgroundColor: isAnswerKey ? "#dcfce7" : "transparent",
        borderRadius: "4px",
        minHeight: "28px",
        fontSize: "14.5px",
      }}
    >
      {isAnswerKey ? label : "...................."}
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
    }}
  >
    {/* Model Badge */}
    <div
      style={{
        position: "absolute",
        top: "-14px",
        left: "30px",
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

export function EnglishG7AllModelsPage() {
  return (
    <div
      dir="ltr"
      style={{
        minHeight: "100vh",
        backgroundColor: "#f1f5f9",
        padding: "40px 16px 80px 16px",
        fontFamily: "'Calibri', 'Segoe UI', Tahoma, sans-serif",
      }}
    >
      {/* Floating Auto-Scroll Button for Screen Recording (Placed above the audio player toggle) */}
      <AutoScrollRecorder bottom="164px" />

      {/* Top Banner & Quick Navigation */}
      <div
        dir="rtl"
        style={{
          maxWidth: "860px",
          margin: "0 auto 30px auto",
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          padding: "20px 24px",
          border: "1.5px solid #cbd5e1",
          boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "22px",
            fontWeight: "900",
            color: "#0f172a",
            margin: "0 0 10px 0",
          }}
        >
          نماذج اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ
        </h1>
        <p style={{ margin: "0 0 16px 0", color: "#64748b", fontSize: "15px" }}>
          الصف الأول المتوسط • الطريقة الثانية (عرض الاختبار يليه نموذج الحل مباشرة وبدون شريط بيانات الطالب)
        </p>

        {/* Quick Jump Buttons */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            justifyContent: "center",
          }}
        >
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <a
              key={num}
              href={`#model-${num}`}
              style={{
                padding: "6px 14px",
                backgroundColor: "#f8fafc",
                border: "1px solid #cbd5e1",
                borderRadius: "6px",
                fontSize: "13.5px",
                fontWeight: "bold",
                color: "#1e293b",
                textDecoration: "none",
                transition: "all 0.15s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#16a34a";
                e.currentTarget.style.color = "#ffffff";
                e.currentTarget.style.borderColor = "#16a34a";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#f8fafc";
                e.currentTarget.style.color = "#1e293b";
                e.currentTarget.style.borderColor = "#cbd5e1";
              }}
            >
              النموذج {num}
            </a>
          ))}
        </div>
      </div>

      {/* =========================================================================
          MODEL 1 : Grammar, Vocabulary & Orthography (Ms. Tahani Al-Ghamdi)
          ========================================================================= */}
      <div id="model-1" style={{ scrollMarginTop: "20px" }}>
        {/* Model 1 - Test Paper (بدون حل) */}
        <CardWrapper id="model-1-q" badgeText="النموذج 1 : ورقة الأسئلة">
          <ExamHeader
            pageId="eng-g7-m1-q"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="I. Grammar" marks="6" />
          <p style={{ fontWeight: "bold", margin: "6px 0 10px 0" }}>A- Choose the correct answer:</p>
          <McqItem
            number="1"
            question="Huda ............... a smart student."
            options={[
              { label: "a", text: "am" },
              { label: "b", text: "is" },
              { label: "c", text: "are" },
            ]}
          />
          <McqItem
            number="2"
            question="I am Nora. This is ............... little sister."
            options={[
              { label: "a", text: "my" },
              { label: "b", text: "her" },
              { label: "c", text: "his" },
            ]}
          />
          <McqItem
            number="3"
            question="The Saudi National Day is ............... September."
            options={[
              { label: "a", text: "in" },
              { label: "b", text: "on" },
              { label: "c", text: "at" },
            ]}
          />
          <McqItem
            number="4"
            question="............... is your name?"
            options={[
              { label: "a", text: "How old" },
              { label: "b", text: "When" },
              { label: "c", text: "What" },
            ]}
          />

          <p style={{ fontWeight: "bold", margin: "14px 0 8px 0" }}>B- Do as shown between brackets:</p>
          <div style={{ marginBottom: "10px", fontSize: "15px" }}>
            <div>1- doctors / We / . / are <strong>(Rearrange)</strong></div>
            <div style={{ borderBottom: "1px dotted #000", height: "26px", margin: "4px 0" }} />
          </div>
          <div style={{ marginBottom: "14px", fontSize: "15px" }}>
            <div>2- This is a car. <strong>(Change to the plural)</strong></div>
            <div style={{ borderBottom: "1px dotted #000", height: "26px", margin: "4px 0" }} />
          </div>

          <SectionHeader title="II. Vocabulary" marks="8" />
          <p style={{ fontWeight: "bold", margin: "6px 0 10px 0" }}>
            A- Write the words under the pictures: ( crayons – coffee – horse – rabbit – sculpture )
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "16px" }}>
            <PictureCard src="/english_models_assets/rabbit.png" alt="rabbit" label="rabbit" />
            <PictureCard src="/english_models_assets/sculpture.png" alt="sculpture" label="sculpture" />
            <PictureCard src="/english_models_assets/horse.png" alt="horse" label="horse" />
            <PictureCard src="/english_models_assets/crayons.png" alt="crayons" label="crayons" />
          </div>

          <p style={{ fontWeight: "bold", margin: "14px 0 8px 0" }}>
            B- Classify the words: ( meteor – November – dolphin – pen )
          </p>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              border: "1.5px solid #000",
              textAlign: "center",
              fontSize: "14.5px",
            }}
          >
            <thead>
              <tr style={{ background: "#f8fafc" }}>
                <th style={{ border: "1px solid #000", padding: "8px" }}>Animal</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>Museums items</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>School Supply</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>Month of the year</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ border: "1px solid #000", height: "36px" }}></td>
                <td style={{ border: "1px solid #000", height: "36px" }}></td>
                <td style={{ border: "1px solid #000", height: "36px" }}></td>
                <td style={{ border: "1px solid #000", height: "36px" }}></td>
              </tr>
            </tbody>
          </table>

          <SectionHeader title="III. Orthography" marks="4" />
          <p style={{ fontWeight: "bold", margin: "6px 0 10px 0" }}>A- Fill in the missing letters:</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", fontSize: "15px" }}>
            <div>1- The child lost his t<strong>__</strong>y.</div>
            <div>2- Rawan didn’t sleep early last n<strong>__</strong>ght.</div>
            <div>3- A<strong>__</strong>ril is the fourth month of the year.</div>
            <div>4- My final test is on Th<strong>__</strong>rsday.</div>
          </div>

          <EndingFooter />
        </CardWrapper>

        {/* Model 1 - Answer Key (نموذج الحل) */}
        <CardWrapper id="model-1-ans" isAnswerKey badgeText="النموذج 1 : نموذج الإجابة المعتمد">
          <ExamHeader
            pageId="eng-g7-m1-ans"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="I. Grammar" marks="6" />
          <p style={{ fontWeight: "bold", margin: "6px 0 10px 0" }}>A- Choose the correct answer:</p>
          <McqItem
            number="1"
            question="Huda ............... a smart student."
            options={[
              { label: "a", text: "am" },
              { label: "b", text: "is" },
              { label: "c", text: "are" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="I am Nora. This is ............... little sister."
            options={[
              { label: "a", text: "my" },
              { label: "b", text: "her" },
              { label: "c", text: "his" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="The Saudi National Day is ............... September."
            options={[
              { label: "a", text: "in" },
              { label: "b", text: "on" },
              { label: "c", text: "at" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="............... is your name?"
            options={[
              { label: "a", text: "How old" },
              { label: "b", text: "When" },
              { label: "c", text: "What" },
            ]}
            selectedAnswer="c"
            isAnswerKey
          />

          <p style={{ fontWeight: "bold", margin: "14px 0 8px 0" }}>B- Do as shown between brackets:</p>
          <div style={{ marginBottom: "10px", fontSize: "15px" }}>
            <div>1- doctors / We / . / are <strong>(Rearrange)</strong></div>
            <div style={{ color: "#15803d", fontWeight: "bold", padding: "4px 0" }}>
              Answer: We are doctors.
            </div>
          </div>
          <div style={{ marginBottom: "14px", fontSize: "15px" }}>
            <div>2- This is a car. <strong>(Change to the plural)</strong></div>
            <div style={{ color: "#15803d", fontWeight: "bold", padding: "4px 0" }}>
              Answer: These are cars.
            </div>
          </div>

          <SectionHeader title="II. Vocabulary" marks="8" />
          <p style={{ fontWeight: "bold", margin: "6px 0 10px 0" }}>
            A- Write the words under the pictures: ( crayons – coffee – horse – rabbit – sculpture )
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "16px" }}>
            <PictureCard src="/english_models_assets/rabbit.png" alt="rabbit" label="rabbit" isAnswerKey />
            <PictureCard src="/english_models_assets/sculpture.png" alt="sculpture" label="sculpture" isAnswerKey />
            <PictureCard src="/english_models_assets/horse.png" alt="horse" label="horse" isAnswerKey />
            <PictureCard src="/english_models_assets/crayons.png" alt="crayons" label="crayons" isAnswerKey />
          </div>

          <p style={{ fontWeight: "bold", margin: "14px 0 8px 0" }}>
            B- Classify the words: ( meteor – November – dolphin – pen )
          </p>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              border: "1.5px solid #000",
              textAlign: "center",
              fontSize: "14.5px",
            }}
          >
            <thead>
              <tr style={{ background: "#f8fafc" }}>
                <th style={{ border: "1px solid #000", padding: "8px" }}>Animal</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>Museums items</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>School Supply</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>Month of the year</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ color: "#15803d", fontWeight: "bold", background: "#f0fdf4" }}>
                <td style={{ border: "1px solid #000", padding: "8px" }}>dolphin</td>
                <td style={{ border: "1px solid #000", padding: "8px" }}>meteor</td>
                <td style={{ border: "1px solid #000", padding: "8px" }}>pen</td>
                <td style={{ border: "1px solid #000", padding: "8px" }}>November</td>
              </tr>
            </tbody>
          </table>

          <SectionHeader title="III. Orthography" marks="4" />
          <p style={{ fontWeight: "bold", margin: "6px 0 10px 0" }}>A- Fill in the missing letters:</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", fontSize: "15px" }}>
            <div>
              1- The child lost his t
              <span style={{ color: "#15803d", fontWeight: "bold", textDecoration: "underline" }}>o</span>y.
            </div>
            <div>
              2- Rawan didn’t sleep early last n
              <span style={{ color: "#15803d", fontWeight: "bold", textDecoration: "underline" }}>i</span>ght.
            </div>
            <div>
              3- A
              <span style={{ color: "#15803d", fontWeight: "bold", textDecoration: "underline" }}>p</span>ril is
              the fourth month of the year.
            </div>
            <div>
              4- My final test is on Th
              <span style={{ color: "#15803d", fontWeight: "bold", textDecoration: "underline" }}>u</span>rsday.
            </div>
          </div>

          <EndingFooter />
        </CardWrapper>
      </div>

      {/* =========================================================================
          MODEL 2 : Reading (Ahmad & Ali), Grammar, Vocabulary, Orthography
          ========================================================================= */}
      <div id="model-2" style={{ scrollMarginTop: "20px" }}>
        {/* Model 2 - Questions */}
        <CardWrapper id="model-2-q" badgeText="النموذج 2 : ورقة الأسئلة">
          <ExamHeader
            pageId="eng-g7-m2-q"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="1- Reading Comprehension" marks="5" />
          <PassageBox text="Ahmad and his friend Ali love spending time together. On Tuesday, they went to the zoo. On Thursday, they played football in the park. On Saturday, they visited the library and read stories. They had a lot of fun every day they were together." />
          <McqItem
            number="1"
            question="Ahmad and Ali are ..............."
            options={[
              { label: "a", text: "friends" },
              { label: "b", text: "brothers" },
              { label: "c", text: "cousins" },
            ]}
          />
          <McqItem
            number="2"
            question="What day did Ahmad and Ali go to the zoo?"
            options={[
              { label: "a", text: "Tuesday" },
              { label: "b", text: "Friday" },
              { label: "c", text: "Wednesday" },
            ]}
          />
          <McqItem
            number="3"
            question="What did they do on Thursday?"
            options={[
              { label: "a", text: "studied" },
              { label: "b", text: "played football" },
              { label: "c", text: "went shopping" },
            ]}
          />
          <McqItem
            number="4"
            question="Where did Ahmad and Ali go on Saturday?"
            options={[
              { label: "a", text: "restaurant" },
              { label: "b", text: "gym" },
              { label: "c", text: "library" },
            ]}
          />
          <McqItem
            number="5"
            question="Who did Ahmad spend time with?"
            options={[
              { label: "a", text: "Sami" },
              { label: "b", text: "Ali" },
              { label: "c", text: "Mohammad" },
            ]}
          />

          <SectionHeader title="2- Grammar" marks="5" />
          <McqItem
            number="1"
            question="Omar ............... a student."
            options={[
              { label: "a", text: "is" },
              { label: "b", text: "am" },
              { label: "c", text: "are" },
            ]}
          />
          <McqItem
            number="2"
            question="............... day is today?"
            options={[
              { label: "a", text: "What" },
              { label: "b", text: "Where" },
              { label: "c", text: "Why" },
            ]}
          />
          <McqItem
            number="3"
            question="Please ............... your book."
            options={[
              { label: "a", text: "open" },
              { label: "b", text: "opens" },
              { label: "c", text: "opening" },
            ]}
          />
          <McqItem
            number="4"
            question="You ............... a doctor."
            options={[
              { label: "a", text: "are" },
              { label: "b", text: "is" },
              { label: "c", text: "am" },
            ]}
          />
          <McqItem
            number="5"
            question="............... names are Yahya and Adel."
            options={[
              { label: "a", text: "My" },
              { label: "b", text: "Her" },
              { label: "c", text: "Our" },
            ]}
          />
          <McqItem
            number="6"
            question="............... are you?"
            options={[
              { label: "a", text: "When" },
              { label: "b", text: "What" },
              { label: "c", text: "How" },
            ]}
          />
          <McqItem
            number="7"
            question="They are excited about ............... graduation day."
            options={[
              { label: "a", text: "she" },
              { label: "b", text: "we" },
              { label: "c", text: "their" },
            ]}
          />
          <McqItem
            number="8"
            question="The exam is ............... Monday."
            options={[
              { label: "a", text: "in" },
              { label: "b", text: "on" },
              { label: "c", text: "at" },
            ]}
          />
          <McqItem
            number="9"
            question="I’m a student. ............... name is Alan."
            options={[
              { label: "a", text: "Her" },
              { label: "b", text: "My" },
              { label: "c", text: "His" },
            ]}
          />
          <McqItem
            number="10"
            question="This is my friend. She ............... a teacher."
            options={[
              { label: "a", text: "am" },
              { label: "b", text: "are" },
              { label: "c", text: "is" },
            ]}
          />

          <SectionHeader title="3- Do as shown between brackets" marks="2" />
          <div style={{ marginBottom: "10px", fontSize: "15px" }}>
            <div>1- This is the teacher. <u>My</u> name is Mr. Ahmed. <strong>(correct)</strong></div>
            <div style={{ borderBottom: "1px dotted #000", height: "26px", margin: "4px 0" }} />
          </div>
          <div style={{ marginBottom: "14px", fontSize: "15px" }}>
            <div>2- close the door. <strong>(write the negative)</strong></div>
            <div style={{ borderBottom: "1px dotted #000", height: "26px", margin: "4px 0" }} />
          </div>

          <SectionHeader title="4- Vocabulary" marks="6" />
          <p style={{ fontWeight: "bold", margin: "6px 0 10px 0" }}>
            Write the correct word under each picture: ( eraser – horse – dolphin – paints )
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "16px" }}>
            <PictureCard src="/english_models_assets/dolphin.png" alt="dolphin" label="dolphin" />
            <PictureCard src="/english_models_assets/paints.png" alt="paints" label="paints" />
            <PictureCard src="/english_models_assets/horse2.png" alt="horse" label="horse" />
            <PictureCard src="/english_models_assets/eraser.png" alt="eraser" label="eraser" />
          </div>

          <McqItem
            number="5"
            question="We (cut – color – read) with scissors."
            options={[
              { label: "a", text: "cut" },
              { label: "b", text: "color" },
              { label: "c", text: "read" },
            ]}
          />
          <McqItem
            number="6"
            question="(Life span – Turtle – Baby) is the number of years an animal can live."
            options={[
              { label: "a", text: "Life span" },
              { label: "b", text: "Turtle" },
              { label: "c", text: "Baby" },
            ]}
          />

          <SectionHeader title="5- Orthography" marks="4" />
          <McqItem
            number="1"
            question="I'm star....ing. I haven't eaten anything all day."
            options={[
              { label: "a", text: "v" },
              { label: "b", text: "d" },
              { label: "c", text: "w" },
            ]}
          />
          <McqItem
            number="2"
            question="My dad has a ....eeting today."
            options={[
              { label: "a", text: "c" },
              { label: "b", text: "m" },
              { label: "c", text: "g" },
            ]}
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginTop: "12px" }}>
            <div style={{ textAlign: "center", border: "1.5px solid #000", padding: "10px", borderRadius: "6px" }}>
              <img src="/english_models_assets/book_open.png" alt="book" style={{ height: "60px", marginBottom: "6px" }} />
              <div>Boo<strong>....</strong></div>
            </div>
            <div style={{ textAlign: "center", border: "1.5px solid #000", padding: "10px", borderRadius: "6px" }}>
              <img src="/english_models_assets/mouse.png" alt="mouse" style={{ height: "60px", marginBottom: "6px" }} />
              <div><strong>....</strong>ouse</div>
            </div>
          </div>

          <EndingFooter />
        </CardWrapper>

        {/* Model 2 - Solution */}
        <CardWrapper id="model-2-ans" isAnswerKey badgeText="النموذج 2 : نموذج الإجابة المعتمد">
          <ExamHeader
            pageId="eng-g7-m2-ans"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="1- Reading Comprehension" marks="5" />
          <PassageBox text="Ahmad and his friend Ali love spending time together. On Tuesday, they went to the zoo. On Thursday, they played football in the park. On Saturday, they visited the library and read stories. They had a lot of fun every day they were together." />
          <McqItem
            number="1"
            question="Ahmad and Ali are ..............."
            options={[
              { label: "a", text: "friends" },
              { label: "b", text: "brothers" },
              { label: "c", text: "cousins" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="What day did Ahmad and Ali go to the zoo?"
            options={[
              { label: "a", text: "Tuesday" },
              { label: "b", text: "Friday" },
              { label: "c", text: "Wednesday" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="What did they do on Thursday?"
            options={[
              { label: "a", text: "studied" },
              { label: "b", text: "played football" },
              { label: "c", text: "went shopping" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="Where did Ahmad and Ali go on Saturday?"
            options={[
              { label: "a", text: "restaurant" },
              { label: "b", text: "gym" },
              { label: "c", text: "library" },
            ]}
            selectedAnswer="c"
            isAnswerKey
          />
          <McqItem
            number="5"
            question="Who did Ahmad spend time with?"
            options={[
              { label: "a", text: "Sami" },
              { label: "b", text: "Ali" },
              { label: "c", text: "Mohammad" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />

          <SectionHeader title="2- Grammar" marks="5" />
          <McqItem
            number="1"
            question="Omar ............... a student."
            options={[
              { label: "a", text: "is" },
              { label: "b", text: "am" },
              { label: "c", text: "are" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="............... day is today?"
            options={[
              { label: "a", text: "What" },
              { label: "b", text: "Where" },
              { label: "c", text: "Why" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="Please ............... your book."
            options={[
              { label: "a", text: "open" },
              { label: "b", text: "opens" },
              { label: "c", text: "opening" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="You ............... a doctor."
            options={[
              { label: "a", text: "are" },
              { label: "b", text: "is" },
              { label: "c", text: "am" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="5"
            question="............... names are Yahya and Adel."
            options={[
              { label: "a", text: "My" },
              { label: "b", text: "Her" },
              { label: "c", text: "Our" },
            ]}
            selectedAnswer="c"
            isAnswerKey
          />
          <McqItem
            number="6"
            question="............... are you?"
            options={[
              { label: "a", text: "When" },
              { label: "b", text: "What" },
              { label: "c", text: "How" },
            ]}
            selectedAnswer="c"
            isAnswerKey
          />
          <McqItem
            number="7"
            question="They are excited about ............... graduation day."
            options={[
              { label: "a", text: "she" },
              { label: "b", text: "we" },
              { label: "c", text: "their" },
            ]}
            selectedAnswer="c"
            isAnswerKey
          />
          <McqItem
            number="8"
            question="The exam is ............... Monday."
            options={[
              { label: "a", text: "in" },
              { label: "b", text: "on" },
              { label: "c", text: "at" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="9"
            question="I’m a student. ............... name is Alan."
            options={[
              { label: "a", text: "Her" },
              { label: "b", text: "My" },
              { label: "c", text: "His" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="10"
            question="This is my friend. She ............... a teacher."
            options={[
              { label: "a", text: "am" },
              { label: "b", text: "are" },
              { label: "c", text: "is" },
            ]}
            selectedAnswer="c"
            isAnswerKey
          />

          <SectionHeader title="3- Do as shown between brackets" marks="2" />
          <div style={{ marginBottom: "10px", fontSize: "15px" }}>
            <div>1- This is the teacher. <u>My</u> name is Mr. Ahmed. <strong>(correct)</strong></div>
            <div style={{ color: "#15803d", fontWeight: "bold", padding: "4px 0" }}>
              Answer: His
            </div>
          </div>
          <div style={{ marginBottom: "14px", fontSize: "15px" }}>
            <div>2- close the door. <strong>(write the negative)</strong></div>
            <div style={{ color: "#15803d", fontWeight: "bold", padding: "4px 0" }}>
              Answer: Don't close the door.
            </div>
          </div>

          <SectionHeader title="4- Vocabulary" marks="6" />
          <p style={{ fontWeight: "bold", margin: "6px 0 10px 0" }}>
            Write the correct word under each picture: ( eraser – horse – dolphin – paints )
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "16px" }}>
            <PictureCard src="/english_models_assets/dolphin.png" alt="dolphin" label="dolphin" isAnswerKey />
            <PictureCard src="/english_models_assets/paints.png" alt="paints" label="paints" isAnswerKey />
            <PictureCard src="/english_models_assets/horse2.png" alt="horse" label="horse" isAnswerKey />
            <PictureCard src="/english_models_assets/eraser.png" alt="eraser" label="eraser" isAnswerKey />
          </div>

          <McqItem
            number="5"
            question="We (cut – color – read) with scissors."
            options={[
              { label: "a", text: "cut" },
              { label: "b", text: "color" },
              { label: "c", text: "read" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="6"
            question="(Life span – Turtle – Baby) is the number of years an animal can live."
            options={[
              { label: "a", text: "Life span" },
              { label: "b", text: "Turtle" },
              { label: "c", text: "Baby" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />

          <SectionHeader title="5- Orthography" marks="4" />
          <McqItem
            number="1"
            question="I'm star....ing. I haven't eaten anything all day."
            options={[
              { label: "a", text: "v" },
              { label: "b", text: "d" },
              { label: "c", text: "w" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="My dad has a ....eeting today."
            options={[
              { label: "a", text: "c" },
              { label: "b", text: "m" },
              { label: "c", text: "g" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginTop: "12px" }}>
            <div style={{ textAlign: "center", border: "1.5px solid #000", padding: "10px", borderRadius: "6px", background: "#f0fdf4" }}>
              <img src="/english_models_assets/book_open.png" alt="book" style={{ height: "60px", marginBottom: "6px" }} />
              <div style={{ color: "#15803d", fontWeight: "bold" }}>Boo<strong>k</strong></div>
            </div>
            <div style={{ textAlign: "center", border: "1.5px solid #000", padding: "10px", borderRadius: "6px", background: "#f0fdf4" }}>
              <img src="/english_models_assets/mouse.png" alt="mouse" style={{ height: "60px", marginBottom: "6px" }} />
              <div style={{ color: "#15803d", fontWeight: "bold" }}><strong>m</strong>ouse</div>
            </div>
          </div>

          <EndingFooter />
        </CardWrapper>
      </div>

      {/* =========================================================================
          MODEL 3 : Ali's Routine, Grammar, Vocabulary & Orthography
          ========================================================================= */}
      <div id="model-3" style={{ scrollMarginTop: "20px" }}>
        {/* Model 3 - Questions */}
        <CardWrapper id="model-3-q" badgeText="النموذج 3 : ورقة الأسئلة">
          <ExamHeader
            pageId="eng-g7-m3-q"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="Comprehension" marks="2" />
          <PassageBox text="Ali gets up at five o'clock every morning. He performs morning prayer. For breakfast, he likes to eat eggs and bread. He drinks milk. Ali always goes to school by bus. He reaches school at seven o’clock. Later, he has lunch at half past two with his family. In the afternoon, he starts doing his homework at four o’clock. He goes to bed at ten o’clock." />
          
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>A- Put ( ✓ ) for true or ( ✗ ) for false:</p>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px", marginBottom: "8px" }}>
            <span>1. Ali drinks coffee in the morning.</span>
            <span>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px", marginBottom: "14px" }}>
            <span>2. He always goes to school by bus.</span>
            <span>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
          </div>

          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>B- Choose the right answer:</p>
          <McqItem
            number="1"
            question="He gets up at ............... every morning."
            options={[
              { label: "a", text: "3 o'clock" },
              { label: "b", text: "4 o'clock" },
              { label: "c", text: "5 o'clock" },
              { label: "d", text: "6 o'clock" },
            ]}
          />
          <McqItem
            number="2"
            question="He likes to eat ............... for breakfast."
            options={[
              { label: "a", text: "meat" },
              { label: "b", text: "eggs" },
              { label: "c", text: "chicken" },
              { label: "d", text: "burger" },
            ]}
          />

          <SectionHeader title="Grammar" marks="2.5" />
          <McqItem
            number="1"
            question="You ............... my best friend."
            options={[
              { label: "A", text: "is" },
              { label: "B", text: "am" },
              { label: "C", text: "are" },
              { label: "D", text: "do" },
            ]}
          />
          <McqItem
            number="2"
            question="............... is the date tomorrow?"
            options={[
              { label: "A", text: "When" },
              { label: "B", text: "What" },
              { label: "C", text: "Where" },
              { label: "D", text: "Why" },
            ]}
          />
          <McqItem
            number="3"
            question="Our vacation is ............... May."
            options={[
              { label: "A", text: "on" },
              { label: "B", text: "in" },
              { label: "C", text: "at" },
              { label: "D", text: "under" },
            ]}
          />
          <McqItem
            number="4"
            question="............... old are you? I’m fifteen."
            options={[
              { label: "A", text: "Where" },
              { label: "B", text: "How" },
              { label: "C", text: "When" },
              { label: "D", text: "which" },
            ]}
          />
          <McqItem
            number="5"
            question="Look at ............... bird in the sky!"
            options={[
              { label: "A", text: "those" },
              { label: "B", text: "these" },
              { label: "C", text: "this" },
              { label: "D", text: "that" },
            ]}
          />

          <SectionHeader title="Vocabulary" marks="4.5" />
          <McqItem
            number="1"
            question="I need a pair of ............... to cut this paper."
            options={[
              { label: "A", text: "book" },
              { label: "B", text: "scissors" },
              { label: "C", text: "pencil" },
              { label: "D", text: "pen" },
            ]}
          />
          <McqItem
            number="2"
            question="Good night, Fatima. ............... , Mona."
            options={[
              { label: "A", text: "Good morning" },
              { label: "B", text: "Good bye" },
              { label: "C", text: "Good night" },
              { label: "D", text: "Good afternoon" },
            ]}
          />
          <McqItem
            number="3"
            question="January is the first ............... of the year."
            options={[
              { label: "A", text: "month" },
              { label: "B", text: "week" },
              { label: "C", text: "day" },
              { label: "D", text: "hour" },
            ]}
          />
          <McqItem
            number="4"
            question="............... your books. Look at page 12."
            options={[
              { label: "A", text: "help" },
              { label: "B", text: "write" },
              { label: "C", text: "open" },
              { label: "D", text: "cut" },
            ]}
          />

          <p style={{ fontWeight: "bold", margin: "14px 0 10px 0" }}>
            Put the right word under its picture: ( Parrot – telephone – crayon – notebook – airplane )
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "10px", marginBottom: "16px" }}>
            <PictureCard src="/english_models_assets/airplane.png" alt="airplane" label="airplane" />
            <PictureCard src="/english_models_assets/crayons_box.png" alt="crayon" label="crayon" />
            <PictureCard src="/english_models_assets/notebook.png" alt="notebook" label="notebook" />
            <PictureCard src="/english_models_assets/telephone.png" alt="telephone" label="telephone" />
            <PictureCard src="/english_models_assets/parrot.png" alt="parrot" label="parrot" />
          </div>

          <SectionHeader title="Orthography" marks="1" />
          <McqItem
            number="1"
            question="The food on planes is terrib_e."
            options={[
              { label: "A", text: "l" },
              { label: "B", text: "h" },
              { label: "C", text: "k" },
            ]}
          />
          <McqItem
            number="2"
            question="Put your bags a_ay."
            options={[
              { label: "A", text: "t" },
              { label: "B", text: "w" },
              { label: "C", text: "b" },
            ]}
          />

          <EndingFooter />
        </CardWrapper>

        {/* Model 3 - Solution */}
        <CardWrapper id="model-3-ans" isAnswerKey badgeText="النموذج 3 : نموذج الإجابة المعتمد">
          <ExamHeader
            pageId="eng-g7-m3-ans"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="Comprehension" marks="2" />
          <PassageBox text="Ali gets up at five o'clock every morning. He performs morning prayer. For breakfast, he likes to eat eggs and bread. He drinks milk. Ali always goes to school by bus. He reaches school at seven o’clock. Later, he has lunch at half past two with his family. In the afternoon, he starts doing his homework at four o’clock. He goes to bed at ten o’clock." />
          
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>A- Put ( ✓ ) for true or ( ✗ ) for false:</p>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px", marginBottom: "8px", background: "#fef2f2" }}>
            <span>1. Ali drinks coffee in the morning.</span>
            <span style={{ color: "#dc2626", fontWeight: "bold" }}>( ✗ )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", border: "1px solid #cbd5e1", borderRadius: "6px", marginBottom: "14px", background: "#f0fdf4" }}>
            <span>2. He always goes to school by bus.</span>
            <span style={{ color: "#15803d", fontWeight: "bold" }}>( ✓ )</span>
          </div>

          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>B- Choose the right answer:</p>
          <McqItem
            number="1"
            question="He gets up at ............... every morning."
            options={[
              { label: "a", text: "3 o'clock" },
              { label: "b", text: "4 o'clock" },
              { label: "c", text: "5 o'clock" },
              { label: "d", text: "6 o'clock" },
            ]}
            selectedAnswer="c"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="He likes to eat ............... for breakfast."
            options={[
              { label: "a", text: "meat" },
              { label: "b", text: "eggs" },
              { label: "c", text: "chicken" },
              { label: "d", text: "burger" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />

          <SectionHeader title="Grammar" marks="2.5" />
          <McqItem
            number="1"
            question="You ............... my best friend."
            options={[
              { label: "A", text: "is" },
              { label: "B", text: "am" },
              { label: "C", text: "are" },
              { label: "D", text: "do" },
            ]}
            selectedAnswer="C"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="............... is the date tomorrow?"
            options={[
              { label: "A", text: "When" },
              { label: "B", text: "What" },
              { label: "C", text: "Where" },
              { label: "D", text: "Why" },
            ]}
            selectedAnswer="B"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="Our vacation is ............... May."
            options={[
              { label: "A", text: "on" },
              { label: "B", text: "in" },
              { label: "C", text: "at" },
              { label: "D", text: "under" },
            ]}
            selectedAnswer="B"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="............... old are you? I’m fifteen."
            options={[
              { label: "A", text: "Where" },
              { label: "B", text: "How" },
              { label: "C", text: "When" },
              { label: "D", text: "which" },
            ]}
            selectedAnswer="B"
            isAnswerKey
          />
          <McqItem
            number="5"
            question="Look at ............... bird in the sky!"
            options={[
              { label: "A", text: "those" },
              { label: "B", text: "these" },
              { label: "C", text: "this" },
              { label: "D", text: "that" },
            ]}
            selectedAnswer="D"
            isAnswerKey
          />

          <SectionHeader title="Vocabulary" marks="4.5" />
          <McqItem
            number="1"
            question="I need a pair of ............... to cut this paper."
            options={[
              { label: "A", text: "book" },
              { label: "B", text: "scissors" },
              { label: "C", text: "pencil" },
              { label: "D", text: "pen" },
            ]}
            selectedAnswer="B"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="Good night, Fatima. ............... , Mona."
            options={[
              { label: "A", text: "Good morning" },
              { label: "B", text: "Good bye" },
              { label: "C", text: "Good night" },
              { label: "D", text: "Good afternoon" },
            ]}
            selectedAnswer="C"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="January is the first ............... of the year."
            options={[
              { label: "A", text: "month" },
              { label: "B", text: "week" },
              { label: "C", text: "day" },
              { label: "D", text: "hour" },
            ]}
            selectedAnswer="A"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="............... your books. Look at page 12."
            options={[
              { label: "A", text: "help" },
              { label: "B", text: "write" },
              { label: "C", text: "open" },
              { label: "D", text: "cut" },
            ]}
            selectedAnswer="C"
            isAnswerKey
          />

          <p style={{ fontWeight: "bold", margin: "14px 0 10px 0" }}>
            Put the right word under its picture: ( Parrot – telephone – crayon – notebook – airplane )
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "10px", marginBottom: "16px" }}>
            <PictureCard src="/english_models_assets/airplane.png" alt="airplane" label="airplane" isAnswerKey />
            <PictureCard src="/english_models_assets/crayons_box.png" alt="crayon" label="crayon" isAnswerKey />
            <PictureCard src="/english_models_assets/notebook.png" alt="notebook" label="notebook" isAnswerKey />
            <PictureCard src="/english_models_assets/telephone.png" alt="telephone" label="telephone" isAnswerKey />
            <PictureCard src="/english_models_assets/parrot.png" alt="parrot" label="parrot" isAnswerKey />
          </div>

          <SectionHeader title="Orthography" marks="1" />
          <McqItem
            number="1"
            question="The food on planes is terrib_e."
            options={[
              { label: "A", text: "l" },
              { label: "B", text: "h" },
              { label: "C", text: "k" },
            ]}
            selectedAnswer="A"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="Put your bags a_ay."
            options={[
              { label: "A", text: "t" },
              { label: "B", text: "w" },
              { label: "C", text: "b" },
            ]}
            selectedAnswer="B"
            isAnswerKey
          />

          <EndingFooter />
        </CardWrapper>
      </div>

      {/* =========================================================================
          MODEL 4 : Reading (Ali), Grammar, Vocabulary, Orthography
          ========================================================================= */}
      <div id="model-4" style={{ scrollMarginTop: "20px" }}>
        {/* Model 4 - Questions */}
        <CardWrapper id="model-4-q" badgeText="النموذج 4 : ورقة الأسئلة">
          <ExamHeader
            pageId="eng-g7-m4-q"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="✦ Reading comprehension" marks="5" />
          <PassageBox text="Ali gets up at five o'clock every morning. He performs morning prayer. For breakfast, he likes to eat eggs and bread. He drinks milk. Ali always goes to school by bus. He reaches school at seven o’clock. Later, he has lunch at half past two with his family. In the afternoon, he starts doing his homework at four o’clock. He goes to bed at ten o’clock." />
          <McqItem
            number="1"
            question="Ali gets up at ............... o'clock every morning."
            options={[
              { label: "a", text: "five" },
              { label: "b", text: "three" },
              { label: "c", text: "ten" },
            ]}
          />
          <McqItem
            number="2"
            question="For breakfast, he likes to eat ............... and bread."
            options={[
              { label: "a", text: "eggs" },
              { label: "b", text: "cereal" },
              { label: "c", text: "cheese" },
            ]}
          />
          <McqItem
            number="3"
            question="Ali drinks ..............."
            options={[
              { label: "a", text: "coffee" },
              { label: "b", text: "milk" },
              { label: "c", text: "juice" },
            ]}
          />
          <McqItem
            number="4"
            question="Ali always goes to school by ..............."
            options={[
              { label: "a", text: "car" },
              { label: "b", text: "bus" },
              { label: "c", text: "train" },
            ]}
          />
          <McqItem
            number="5"
            question="He goes to bed at ............... o’clock."
            options={[
              { label: "a", text: "one" },
              { label: "b", text: "nine" },
              { label: "c", text: "ten" },
            ]}
          />

          <SectionHeader title="✦ Grammar" marks="8" />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>A. Choose the correct answer:</p>
          <McqItem
            number="1"
            question="You ( is – are – am ) a doctor."
            options={[
              { label: "a", text: "is" },
              { label: "b", text: "are" },
              { label: "c", text: "am" },
            ]}
          />
          <McqItem
            number="2"
            question="( Where – What – Why ) day is today?"
            options={[
              { label: "a", text: "Where" },
              { label: "b", text: "What" },
              { label: "c", text: "Why" },
            ]}
          />
          <McqItem
            number="3"
            question="( What – How – When ) are you?"
            options={[
              { label: "a", text: "What" },
              { label: "b", text: "How" },
              { label: "c", text: "When" },
            ]}
          />
          <McqItem
            number="4"
            question="Omar ( is – are – am ) a student."
            options={[
              { label: "a", text: "is" },
              { label: "b", text: "are" },
              { label: "c", text: "am" },
            ]}
          />
          <McqItem
            number="5"
            question="Please ( open – opening – opens ) your book."
            options={[
              { label: "a", text: "open" },
              { label: "b", text: "opening" },
              { label: "c", text: "opens" },
            ]}
          />
          <McqItem
            number="6"
            question="I’m a student. ( Her – My – His ) name is Alan."
            options={[
              { label: "a", text: "Her" },
              { label: "b", text: "My" },
              { label: "c", text: "His" },
            ]}
          />
          <McqItem
            number="7"
            question="This is my friend. She ( is – are – am ) a teacher."
            options={[
              { label: "a", text: "is" },
              { label: "b", text: "are" },
              { label: "c", text: "am" },
            ]}
          />
          <McqItem
            number="8"
            question="The exam is ( in – on – at ) Monday."
            options={[
              { label: "a", text: "in" },
              { label: "b", text: "on" },
              { label: "c", text: "at" },
            ]}
          />

          <p style={{ fontWeight: "bold", margin: "14px 0 8px 0" }}>B. Do as shown between brackets:</p>
          <div style={{ marginBottom: "8px" }}>1- What is <u>you</u> name? <strong>(Correct)</strong>: ........................................</div>
          <div style={{ marginBottom: "8px" }}>2- Our vacation is <u>on</u> the winter. <strong>(Correct)</strong>: ........................................</div>
          <div style={{ marginBottom: "8px" }}>3- Close the door. <strong>(Write the negative)</strong>: ........................................</div>
          <div style={{ marginBottom: "14px" }}>4- 2/15 <strong>(Write the following dates)</strong>: ........................................</div>

          <SectionHeader title="✦ Vocabulary" marks="5" />
          <McqItem
            number="1"
            question="We ( read – cut – swim ) books."
            options={[
              { label: "a", text: "read" },
              { label: "b", text: "cut" },
              { label: "c", text: "swim" },
            ]}
          />
          <McqItem
            number="2"
            question="Open your books. Look at ( page – pencil – read ) twelve."
            options={[
              { label: "a", text: "page" },
              { label: "b", text: "pencil" },
              { label: "c", text: "read" },
            ]}
          />

          <p style={{ fontWeight: "bold", margin: "12px 0 8px 0" }}>
            Write the correct word under each picture: ( cat – pencil – scissors – dolphin )
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginBottom: "16px" }}>
            <PictureCard src="/english_models_assets/dolphin2.png" alt="dolphin" label="dolphin" />
            <PictureCard src="/english_models_assets/scissors.png" alt="scissors" label="scissors" />
            <PictureCard src="/english_models_assets/pencil.png" alt="pencil" label="pencil" />
            <PictureCard src="/english_models_assets/cat.png" alt="cat" label="cat" />
          </div>

          <SectionHeader title="✦ Orthography" marks="2" />
          <McqItem
            number="1"
            question="We’re going sailing on Mo....day."
            options={[
              { label: "a", text: "n" },
              { label: "b", text: "u" },
              { label: "c", text: "q" },
            ]}
          />
          <McqItem
            number="2"
            question="Ni....e to meet you. I'm Fahad."
            options={[
              { label: "a", text: "p" },
              { label: "b", text: "c" },
              { label: "c", text: "z" },
            ]}
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "10px" }}>
            <div style={{ border: "1.5px solid #000", padding: "10px", textAlign: "center", borderRadius: "6px" }}>
              <img src="/english_models_assets/book2.png" alt="book" style={{ height: "55px", marginBottom: "6px" }} />
              <div>Boo...... ( k – j – a )</div>
            </div>
            <div style={{ border: "1.5px solid #000", padding: "10px", textAlign: "center", borderRadius: "6px" }}>
              <img src="/english_models_assets/mouse2.png" alt="mouse" style={{ height: "55px", marginBottom: "6px" }} />
              <div>....ouse ( h – m – p )</div>
            </div>
          </div>

          <EndingFooter />
        </CardWrapper>

        {/* Model 4 - Solution */}
        <CardWrapper id="model-4-ans" isAnswerKey badgeText="النموذج 4 : نموذج الإجابة المعتمد">
          <ExamHeader
            pageId="eng-g7-m4-ans"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="✦ Reading comprehension" marks="5" />
          <PassageBox text="Ali gets up at five o'clock every morning. He performs morning prayer. For breakfast, he likes to eat eggs and bread. He drinks milk. Ali always goes to school by bus. He reaches school at seven o’clock. Later, he has lunch at half past two with his family. In the afternoon, he starts doing his homework at four o’clock. He goes to bed at ten o’clock." />
          <McqItem
            number="1"
            question="Ali gets up at ............... o'clock every morning."
            options={[
              { label: "a", text: "five" },
              { label: "b", text: "three" },
              { label: "c", text: "ten" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="For breakfast, he likes to eat ............... and bread."
            options={[
              { label: "a", text: "eggs" },
              { label: "b", text: "cereal" },
              { label: "c", text: "cheese" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="Ali drinks ..............."
            options={[
              { label: "a", text: "coffee" },
              { label: "b", text: "milk" },
              { label: "c", text: "juice" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="Ali always goes to school by ..............."
            options={[
              { label: "a", text: "car" },
              { label: "b", text: "bus" },
              { label: "c", text: "train" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="5"
            question="He goes to bed at ............... o’clock."
            options={[
              { label: "a", text: "one" },
              { label: "b", text: "nine" },
              { label: "c", text: "ten" },
            ]}
            selectedAnswer="c"
            isAnswerKey
          />

          <SectionHeader title="✦ Grammar" marks="8" />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>A. Choose the correct answer:</p>
          <McqItem
            number="1"
            question="You ( is – are – am ) a doctor."
            options={[
              { label: "a", text: "is" },
              { label: "b", text: "are" },
              { label: "c", text: "am" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="( Where – What – Why ) day is today?"
            options={[
              { label: "a", text: "Where" },
              { label: "b", text: "What" },
              { label: "c", text: "Why" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="( What – How – When ) are you?"
            options={[
              { label: "a", text: "What" },
              { label: "b", text: "How" },
              { label: "c", text: "When" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="Omar ( is – are – am ) a student."
            options={[
              { label: "a", text: "is" },
              { label: "b", text: "are" },
              { label: "c", text: "am" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="5"
            question="Please ( open – opening – opens ) your book."
            options={[
              { label: "a", text: "open" },
              { label: "b", text: "opening" },
              { label: "c", text: "opens" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="6"
            question="I’m a student. ( Her – My – His ) name is Alan."
            options={[
              { label: "a", text: "Her" },
              { label: "b", text: "My" },
              { label: "c", text: "His" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="7"
            question="This is my friend. She ( is – are – am ) a teacher."
            options={[
              { label: "a", text: "is" },
              { label: "b", text: "are" },
              { label: "c", text: "am" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="8"
            question="The exam is ( in – on – at ) Monday."
            options={[
              { label: "a", text: "in" },
              { label: "b", text: "on" },
              { label: "c", text: "at" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />

          <p style={{ fontWeight: "bold", margin: "14px 0 8px 0" }}>B. Do as shown between brackets:</p>
          <div style={{ marginBottom: "8px", color: "#15803d", fontWeight: "bold" }}>
            1- What is <u>you</u> name? <strong>(Correct)</strong>: <span style={{ textDecoration: "underline" }}>your</span>
          </div>
          <div style={{ marginBottom: "8px", color: "#15803d", fontWeight: "bold" }}>
            2- Our vacation is <u>on</u> the winter. <strong>(Correct)</strong>: <span style={{ textDecoration: "underline" }}>in</span>
          </div>
          <div style={{ marginBottom: "8px", color: "#15803d", fontWeight: "bold" }}>
            3- Close the door. <strong>(Write the negative)</strong>: <span style={{ textDecoration: "underline" }}>Don't close the door.</span>
          </div>
          <div style={{ marginBottom: "14px", color: "#15803d", fontWeight: "bold" }}>
            4- 2/15 <strong>(Write the following dates)</strong>: <span style={{ textDecoration: "underline" }}>February fifteenth</span>
          </div>

          <SectionHeader title="✦ Vocabulary" marks="5" />
          <McqItem
            number="1"
            question="We ( read – cut – swim ) books."
            options={[
              { label: "a", text: "read" },
              { label: "b", text: "cut" },
              { label: "c", text: "swim" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="Open your books. Look at ( page – pencil – read ) twelve."
            options={[
              { label: "a", text: "page" },
              { label: "b", text: "pencil" },
              { label: "c", text: "read" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />

          <p style={{ fontWeight: "bold", margin: "12px 0 8px 0" }}>
            Write the correct word under each picture: ( cat – pencil – scissors – dolphin )
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginBottom: "16px" }}>
            <PictureCard src="/english_models_assets/dolphin2.png" alt="dolphin" label="dolphin" isAnswerKey />
            <PictureCard src="/english_models_assets/scissors.png" alt="scissors" label="scissors" isAnswerKey />
            <PictureCard src="/english_models_assets/pencil.png" alt="pencil" label="pencil" isAnswerKey />
            <PictureCard src="/english_models_assets/cat.png" alt="cat" label="cat" isAnswerKey />
          </div>

          <SectionHeader title="✦ Orthography" marks="2" />
          <McqItem
            number="1"
            question="We’re going sailing on Mo....day."
            options={[
              { label: "a", text: "n" },
              { label: "b", text: "u" },
              { label: "c", text: "q" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="Ni....e to meet you. I'm Fahad."
            options={[
              { label: "a", text: "p" },
              { label: "b", text: "c" },
              { label: "c", text: "z" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "10px" }}>
            <div style={{ border: "1.5px solid #000", padding: "10px", textAlign: "center", borderRadius: "6px", background: "#f0fdf4", color: "#15803d", fontWeight: "bold" }}>
              <img src="/english_models_assets/book2.png" alt="book" style={{ height: "55px", marginBottom: "6px" }} />
              <div>Boo<strong>k</strong> ( k )</div>
            </div>
            <div style={{ border: "1.5px solid #000", padding: "10px", textAlign: "center", borderRadius: "6px", background: "#f0fdf4", color: "#15803d", fontWeight: "bold" }}>
              <img src="/english_models_assets/mouse2.png" alt="mouse" style={{ height: "55px", marginBottom: "6px" }} />
              <div><strong>m</strong>ouse ( m )</div>
            </div>
          </div>

          <EndingFooter />
        </CardWrapper>
      </div>

      {/* =========================================================================
          MODEL 5 : Super Goal 1 (Mariam, Carla & Jane)
          ========================================================================= */}
      <div id="model-5" style={{ scrollMarginTop: "20px" }}>
        {/* Model 5 - Questions */}
        <CardWrapper id="model-5-q" badgeText="النموذج 5 : ورقة الأسئلة (Super Goal 1)">
          <ExamHeader
            pageId="eng-g7-m5-q"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="Comprehension" marks="2" />
          <PassageBox text="My name is Mariam. I am 13 years old. My birth date is in the ninth month of the year. It is on September 4th. My best friends’ names are Carla and Jane. They are 14 years old. Carla’s birth date is on June 3rd. Jane’s birth date is on March 31st. We are students in Mrs. Jenkin’s English class. Our class is on Mondays, Tuesdays, and Wednesdays." />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>Write (T) or (F) at the end of each question/statement:</p>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "6px" }}>
            <span>1- Mariam, Carla, and Jane are teenagers.</span>
            <span>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "6px" }}>
            <span>2- Mariam is a student, but Carla and Jane are not students.</span>
            <span>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "6px" }}>
            <span>3- Jane’s birth date is in the 11th month of the year.</span>
            <span>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "14px" }}>
            <span>4- Mariam’s birth date is in the 9th month of the year.</span>
            <span>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
          </div>

          <SectionHeader title="Grammar" marks="7" />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>Do as shown between brackets:</p>
          <div style={{ marginBottom: "6px" }}>1- He ............... a student. <strong>( Use Verb: be )</strong></div>
          <div style={{ marginBottom: "6px" }}>2- I am a teacher, ............... name is Mr. Rashed. <strong>( Use possessive adjectives )</strong></div>
          <div style={{ marginBottom: "14px" }}>3- ............... are you? - I'm fifteen. <strong>( Use : What - Were - How old )</strong></div>

          <p style={{ fontWeight: "bold", margin: "10px 0 8px 0" }}>Choose the best answer to fill in the blank in each question:</p>
          <McqItem
            number="1"
            question="What’s ............... name?"
            options={[
              { label: "A", text: "you" },
              { label: "B", text: "you're" },
              { label: "C", text: "your" },
              { label: "D", text: "is" },
            ]}
          />
          <McqItem
            number="2"
            question="............... name is Ali."
            options={[
              { label: "A", text: "Are" },
              { label: "B", text: "His" },
              { label: "C", text: "Is" },
              { label: "D", text: "You" },
            ]}
          />
          <McqItem
            number="3"
            question="Sabah: ............... is their wedding? Aisha: It’s in September."
            options={[
              { label: "A", text: "What" },
              { label: "B", text: "When" },
              { label: "C", text: "How old" },
              { label: "D", text: "How" },
            ]}
          />
          <McqItem
            number="4"
            question="His driving test is ............... November."
            options={[
              { label: "A", text: "is" },
              { label: "B", text: "in" },
              { label: "C", text: "on" },
              { label: "D", text: "are" },
            ]}
          />

          <SectionHeader title="Vocabulary" marks="9" />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>Write the correct word to complete each sentence: ( Friday – later – notebook )</p>
          <div style={{ marginBottom: "6px" }}>1- We write in our ........................................ .</div>
          <div style={{ marginBottom: "6px" }}>2- See you ........................................ , Rashed.</div>
          <div style={{ marginBottom: "12px" }}>3- Today is ........................................ . Tomorrow is Saturday.</div>

          <McqItem
            number="1"
            question="Nice to ............... you, Mona."
            options={[
              { label: "A", text: "meet" },
              { label: "B", text: "name" },
              { label: "C", text: "friend" },
              { label: "D", text: "call" },
            ]}
          />
          <McqItem
            number="2"
            question="I’m Robert. But my friends ............... me Bob."
            options={[
              { label: "A", text: "are" },
              { label: "B", text: "call" },
              { label: "C", text: "I'm" },
              { label: "D", text: "name" },
            ]}
          />
          <McqItem
            number="3"
            question="............... is the third month of the year."
            options={[
              { label: "A", text: "March" },
              { label: "B", text: "February" },
              { label: "C", text: "May" },
              { label: "D", text: "November" },
            ]}
          />
          <McqItem
            number="4"
            question="June is the ............... month of the year."
            options={[
              { label: "A", text: "second" },
              { label: "B", text: "first" },
              { label: "C", text: "twelfth" },
              { label: "D", text: "sixth" },
            ]}
          />

          <p style={{ fontWeight: "bold", margin: "12px 0 8px 0" }}>Write the correct word under the picture: ( Cat – Open your book – Eraser )</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "14px" }}>
            <PictureCard src="/english_models_assets/eraser2.png" alt="eraser" label="Eraser" />
            <PictureCard src="/english_models_assets/open_book_boy.png" alt="open book" label="Open your book" />
          </div>

          <SectionHeader title="Orthography" marks="2" />
          <McqItem
            number="1"
            question="I'm fine than.......s"
            options={[
              { label: "a", text: "n" },
              { label: "b", text: "k" },
              { label: "c", text: "v" },
            ]}
          />
          <McqItem
            number="2"
            question="Rashed! What .....ay is today?"
            options={[
              { label: "a", text: "q" },
              { label: "b", text: "d" },
              { label: "c", text: "n" },
            ]}
          />

          <EndingFooter />
        </CardWrapper>

        {/* Model 5 - Solution */}
        <CardWrapper id="model-5-ans" isAnswerKey badgeText="النموذج 5 : نموذج الإجابة المعتمد (Super Goal 1)">
          <ExamHeader
            pageId="eng-g7-m5-ans"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="Comprehension" marks="2" />
          <PassageBox text="My name is Mariam. I am 13 years old. My birth date is in the ninth month of the year. It is on September 4th. My best friends’ names are Carla and Jane. They are 14 years old. Carla’s birth date is on June 3rd. Jane’s birth date is on March 31st. We are students in Mrs. Jenkin’s English class. Our class is on Mondays, Tuesdays, and Wednesdays." />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>Write (T) or (F) at the end of each question/statement:</p>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "6px", background: "#f0fdf4" }}>
            <span>1- Mariam, Carla, and Jane are teenagers.</span>
            <span style={{ color: "#15803d", fontWeight: "bold" }}>( T )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "6px", background: "#fef2f2" }}>
            <span>2- Mariam is a student, but Carla and Jane are not students.</span>
            <span style={{ color: "#dc2626", fontWeight: "bold" }}>( F )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "6px", background: "#fef2f2" }}>
            <span>3- Jane’s birth date is in the 11th month of the year.</span>
            <span style={{ color: "#dc2626", fontWeight: "bold" }}>( F )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "14px", background: "#f0fdf4" }}>
            <span>4- Mariam’s birth date is in the 9th month of the year.</span>
            <span style={{ color: "#15803d", fontWeight: "bold" }}>( T )</span>
          </div>

          <SectionHeader title="Grammar" marks="7" />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>Do as shown between brackets:</p>
          <div style={{ marginBottom: "6px", color: "#15803d", fontWeight: "bold" }}>
            1- He <span style={{ textDecoration: "underline" }}>is</span> a student.
          </div>
          <div style={{ marginBottom: "6px", color: "#15803d", fontWeight: "bold" }}>
            2- I am a teacher, <span style={{ textDecoration: "underline" }}>My</span> name is Mr. Rashed.
          </div>
          <div style={{ marginBottom: "14px", color: "#15803d", fontWeight: "bold" }}>
            3- <span style={{ textDecoration: "underline" }}>How old</span> are you? - I'm fifteen.
          </div>

          <p style={{ fontWeight: "bold", margin: "10px 0 8px 0" }}>Choose the best answer to fill in the blank in each question:</p>
          <McqItem
            number="1"
            question="What’s ............... name?"
            options={[
              { label: "A", text: "you" },
              { label: "B", text: "you're" },
              { label: "C", text: "your" },
              { label: "D", text: "is" },
            ]}
            selectedAnswer="C"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="............... name is Ali."
            options={[
              { label: "A", text: "Are" },
              { label: "B", text: "His" },
              { label: "C", text: "Is" },
              { label: "D", text: "You" },
            ]}
            selectedAnswer="B"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="Sabah: ............... is their wedding? Aisha: It’s in September."
            options={[
              { label: "A", text: "What" },
              { label: "B", text: "When" },
              { label: "C", text: "How old" },
              { label: "D", text: "How" },
            ]}
            selectedAnswer="B"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="His driving test is ............... November."
            options={[
              { label: "A", text: "is" },
              { label: "B", text: "in" },
              { label: "C", text: "on" },
              { label: "D", text: "are" },
            ]}
            selectedAnswer="B"
            isAnswerKey
          />

          <SectionHeader title="Vocabulary" marks="9" />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>Write the correct word to complete each sentence: ( Friday – later – notebook )</p>
          <div style={{ marginBottom: "6px", color: "#15803d", fontWeight: "bold" }}>
            1- We write in our <span style={{ textDecoration: "underline" }}>notebook</span>.
          </div>
          <div style={{ marginBottom: "6px", color: "#15803d", fontWeight: "bold" }}>
            2- See you <span style={{ textDecoration: "underline" }}>later</span>, Rashed.
          </div>
          <div style={{ marginBottom: "12px", color: "#15803d", fontWeight: "bold" }}>
            3- Today is <span style={{ textDecoration: "underline" }}>Friday</span>. Tomorrow is Saturday.
          </div>

          <McqItem
            number="1"
            question="Nice to ............... you, Mona."
            options={[
              { label: "A", text: "meet" },
              { label: "B", text: "name" },
              { label: "C", text: "friend" },
              { label: "D", text: "call" },
            ]}
            selectedAnswer="A"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="I’m Robert. But my friends ............... me Bob."
            options={[
              { label: "A", text: "are" },
              { label: "B", text: "call" },
              { label: "C", text: "I'm" },
              { label: "D", text: "name" },
            ]}
            selectedAnswer="B"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="............... is the third month of the year."
            options={[
              { label: "A", text: "March" },
              { label: "B", text: "February" },
              { label: "C", text: "May" },
              { label: "D", text: "November" },
            ]}
            selectedAnswer="A"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="June is the ............... month of the year."
            options={[
              { label: "A", text: "second" },
              { label: "B", text: "first" },
              { label: "C", text: "twelfth" },
              { label: "D", text: "sixth" },
            ]}
            selectedAnswer="D"
            isAnswerKey
          />

          <p style={{ fontWeight: "bold", margin: "12px 0 8px 0" }}>Write the correct word under the picture: ( Cat – Open your book – Eraser )</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "14px" }}>
            <PictureCard src="/english_models_assets/eraser2.png" alt="eraser" label="Eraser" isAnswerKey />
            <PictureCard src="/english_models_assets/open_book_boy.png" alt="open book" label="Open your book" isAnswerKey />
          </div>

          <SectionHeader title="Orthography" marks="2" />
          <McqItem
            number="1"
            question="I'm fine than.......s"
            options={[
              { label: "a", text: "n" },
              { label: "b", text: "k" },
              { label: "c", text: "v" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="Rashed! What .....ay is today?"
            options={[
              { label: "a", text: "q" },
              { label: "b", text: "d" },
              { label: "c", text: "n" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />

          <EndingFooter />
        </CardWrapper>
      </div>

      {/* =========================================================================
          MODEL 6 : Midterm Test Units 1 & 2 (Abdullah from Jeddah)
          ========================================================================= */}
      <div id="model-6" style={{ scrollMarginTop: "20px" }}>
        {/* Model 6 - Questions */}
        <CardWrapper id="model-6-q" badgeText="النموذج 6 : ورقة الأسئلة (Units 1 & 2)">
          <ExamHeader
            pageId="eng-g7-m6-q"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="Comprehension" marks="4" />
          <PassageBox text="My name is Abdullah, I was born in Jeddah. I am from Saudi Arabia and I am 22 years old. I am a student at the Business Administration College. I have got one brother and one sister. In my free time, I watch TV and play computer games. And I also play basketball every weekend. I like to have a good time with my friends, but I hate shopping for clothes." />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>A- Put ( ✓ ) for true or ( ✗ ) for false:</p>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "6px" }}>
            <span>1. He has got two sisters.</span>
            <span>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "12px" }}>
            <span>2. In his free time, he watches TV.</span>
            <span>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
          </div>

          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>B- Choose the right answer:</p>
          <McqItem
            number="1"
            question="He was born in ..............."
            options={[
              { label: "A", text: "Riyadh" },
              { label: "B", text: "Jeddah" },
              { label: "C", text: "Abha" },
              { label: "D", text: "Tabuk" },
            ]}
          />
          <McqItem
            number="2"
            question="Abdullah is a ..............."
            options={[
              { label: "A", text: "doctor" },
              { label: "B", text: "teacher" },
              { label: "C", text: "student" },
              { label: "D", text: "driver" },
            ]}
          />

          <SectionHeader title="Grammar" marks="5" />
          <McqItem
            number="1"
            question="You ............... my best friend."
            options={[
              { label: "A", text: "is" },
              { label: "B", text: "am" },
              { label: "C", text: "are" },
              { label: "D", text: "do" },
            ]}
          />
          <McqItem
            number="2"
            question="I’m a student. ............... name is Aisha."
            options={[
              { label: "A", text: "his" },
              { label: "B", text: "my" },
              { label: "C", text: "your" },
              { label: "D", text: "she" },
            ]}
          />
          <McqItem
            number="3"
            question="Our vacation is ............... May."
            options={[
              { label: "A", text: "on" },
              { label: "B", text: "in" },
              { label: "C", text: "at" },
              { label: "D", text: "under" },
            ]}
          />
          <McqItem
            number="4"
            question="............... old are you? I’m fifteen."
            options={[
              { label: "A", text: "Where" },
              { label: "B", text: "How" },
              { label: "C", text: "When" },
              { label: "D", text: "which" },
            ]}
          />
          <McqItem
            number="5"
            question="Sara ............... a nurse."
            options={[
              { label: "A", text: "am" },
              { label: "B", text: "are" },
              { label: "C", text: "is" },
              { label: "D", text: "she" },
            ]}
          />

          <SectionHeader title="Vocabulary" marks="9" />
          <McqItem
            number="1"
            question="I need a pair of ............... to cut this paper."
            options={[
              { label: "A", text: "book" },
              { label: "B", text: "scissors" },
              { label: "C", text: "pencil" },
              { label: "D", text: "pen" },
            ]}
          />
          <McqItem
            number="2"
            question="Good night, Fatima. ............... , Mona."
            options={[
              { label: "A", text: "Good morning" },
              { label: "B", text: "Good bye" },
              { label: "C", text: "Good night" },
              { label: "D", text: "Good afternoon" },
            ]}
          />
          <McqItem
            number="3"
            question="January is the first ............... of the year."
            options={[
              { label: "A", text: "month" },
              { label: "B", text: "week" },
              { label: "C", text: "day" },
              { label: "D", text: "hour" },
            ]}
          />
          <McqItem
            number="4"
            question="............... your books. Look at page 12."
            options={[
              { label: "A", text: "help" },
              { label: "B", text: "write" },
              { label: "C", text: "open" },
              { label: "D", text: "cut" },
            ]}
          />

          <p style={{ fontWeight: "bold", margin: "14px 0 10px 0" }}>
            Put the right word under its picture: ( Parrot , dolphin , pencil , notebook , listen )
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "10px", marginBottom: "16px" }}>
            <PictureCard src="/english_models_assets/listen_boy.png" alt="listen" label="listen" />
            <PictureCard src="/english_models_assets/pencil2.png" alt="pencil" label="pencil" />
            <PictureCard src="/english_models_assets/notebook2.png" alt="notebook" label="notebook" />
            <PictureCard src="/english_models_assets/dolphin_circle.png" alt="dolphin" label="dolphin" />
            <PictureCard src="/english_models_assets/parrot2.png" alt="parrot" label="parrot" />
          </div>

          <SectionHeader title="Orthography" marks="2" />
          <McqItem
            number="1"
            question="The food on planes is terrib_e."
            options={[
              { label: "A", text: "l" },
              { label: "B", text: "h" },
              { label: "C", text: "k" },
            ]}
          />
          <McqItem
            number="2"
            question="Our visit is on Thurs_ay."
            options={[
              { label: "A", text: "t" },
              { label: "B", text: "d" },
              { label: "C", text: "b" },
            ]}
          />

          <EndingFooter />
        </CardWrapper>

        {/* Model 6 - Solution */}
        <CardWrapper id="model-6-ans" isAnswerKey badgeText="النموذج 6 : نموذج الإجابة المعتمد (Units 1 & 2)">
          <ExamHeader
            pageId="eng-g7-m6-ans"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="Comprehension" marks="4" />
          <PassageBox text="My name is Abdullah, I was born in Jeddah. I am from Saudi Arabia and I am 22 years old. I am a student at the Business Administration College. I have got one brother and one sister. In my free time, I watch TV and play computer games. And I also play basketball every weekend. I like to have a good time with my friends, but I hate shopping for clothes." />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>A- Put ( ✓ ) for true or ( ✗ ) for false:</p>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "6px", background: "#fef2f2" }}>
            <span>1. He has got two sisters.</span>
            <span style={{ color: "#dc2626", fontWeight: "bold" }}>( ✗ )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "12px", background: "#f0fdf4" }}>
            <span>2. In his free time, he watches TV.</span>
            <span style={{ color: "#15803d", fontWeight: "bold" }}>( ✓ )</span>
          </div>

          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>B- Choose the right answer:</p>
          <McqItem
            number="1"
            question="He was born in ..............."
            options={[
              { label: "A", text: "Riyadh" },
              { label: "B", text: "Jeddah" },
              { label: "C", text: "Abha" },
              { label: "D", text: "Tabuk" },
            ]}
            selectedAnswer="B"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="Abdullah is a ..............."
            options={[
              { label: "A", text: "doctor" },
              { label: "B", text: "teacher" },
              { label: "C", text: "student" },
              { label: "D", text: "driver" },
            ]}
            selectedAnswer="C"
            isAnswerKey
          />

          <SectionHeader title="Grammar" marks="5" />
          <McqItem
            number="1"
            question="You ............... my best friend."
            options={[
              { label: "A", text: "is" },
              { label: "B", text: "am" },
              { label: "C", text: "are" },
              { label: "D", text: "do" },
            ]}
            selectedAnswer="C"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="I’m a student. ............... name is Aisha."
            options={[
              { label: "A", text: "his" },
              { label: "B", text: "my" },
              { label: "C", text: "your" },
              { label: "D", text: "she" },
            ]}
            selectedAnswer="B"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="Our vacation is ............... May."
            options={[
              { label: "A", text: "on" },
              { label: "B", text: "in" },
              { label: "C", text: "at" },
              { label: "D", text: "under" },
            ]}
            selectedAnswer="B"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="............... old are you? I’m fifteen."
            options={[
              { label: "A", text: "Where" },
              { label: "B", text: "How" },
              { label: "C", text: "When" },
              { label: "D", text: "which" },
            ]}
            selectedAnswer="B"
            isAnswerKey
          />
          <McqItem
            number="5"
            question="Sara ............... a nurse."
            options={[
              { label: "A", text: "am" },
              { label: "B", text: "are" },
              { label: "C", text: "is" },
              { label: "D", text: "she" },
            ]}
            selectedAnswer="C"
            isAnswerKey
          />

          <SectionHeader title="Vocabulary" marks="9" />
          <McqItem
            number="1"
            question="I need a pair of ............... to cut this paper."
            options={[
              { label: "A", text: "book" },
              { label: "B", text: "scissors" },
              { label: "C", text: "pencil" },
              { label: "D", text: "pen" },
            ]}
            selectedAnswer="B"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="Good night, Fatima. ............... , Mona."
            options={[
              { label: "A", text: "Good morning" },
              { label: "B", text: "Good bye" },
              { label: "C", text: "Good night" },
              { label: "D", text: "Good afternoon" },
            ]}
            selectedAnswer="C"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="January is the first ............... of the year."
            options={[
              { label: "A", text: "month" },
              { label: "B", text: "week" },
              { label: "C", text: "day" },
              { label: "D", text: "hour" },
            ]}
            selectedAnswer="A"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="............... your books. Look at page 12."
            options={[
              { label: "A", text: "help" },
              { label: "B", text: "write" },
              { label: "C", text: "open" },
              { label: "D", text: "cut" },
            ]}
            selectedAnswer="C"
            isAnswerKey
          />

          <p style={{ fontWeight: "bold", margin: "14px 0 10px 0" }}>
            Put the right word under its picture: ( Parrot , dolphin , pencil , notebook , listen )
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "10px", marginBottom: "16px" }}>
            <PictureCard src="/english_models_assets/listen_boy.png" alt="listen" label="listen" isAnswerKey />
            <PictureCard src="/english_models_assets/pencil2.png" alt="pencil" label="pencil" isAnswerKey />
            <PictureCard src="/english_models_assets/notebook2.png" alt="notebook" label="notebook" isAnswerKey />
            <PictureCard src="/english_models_assets/dolphin_circle.png" alt="dolphin" label="dolphin" isAnswerKey />
            <PictureCard src="/english_models_assets/parrot2.png" alt="parrot" label="parrot" isAnswerKey />
          </div>

          <SectionHeader title="Orthography" marks="2" />
          <McqItem
            number="1"
            question="The food on planes is terrib_e."
            options={[
              { label: "A", text: "l" },
              { label: "B", text: "h" },
              { label: "C", text: "k" },
            ]}
            selectedAnswer="A"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="Our visit is on Thurs_ay."
            options={[
              { label: "A", text: "t" },
              { label: "B", text: "d" },
              { label: "C", text: "b" },
            ]}
            selectedAnswer="B"
            isAnswerKey
          />

          <EndingFooter />
        </CardWrapper>
      </div>

      {/* =========================================================================
          MODEL 7 : Super Goal 1 Test (Unit 1 & 2)
          ========================================================================= */}
      <div id="model-7" style={{ scrollMarginTop: "20px" }}>
        {/* Model 7 - Questions */}
        <CardWrapper id="model-7-q" badgeText="النموذج 7 : ورقة الأسئلة (Super Goal 1 - Test)">
          <ExamHeader
            pageId="eng-g7-m7-q"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="Reading" marks="2" />
          <PassageBox text="My name is Mariam. I am 13 years old. My birth date is in the ninth month of the year. It is on September 4th. My best friends’ names are Carla and Jane. They are 14 years old. Carla’s birth date is on June 3rd. Jane’s birth date is on March 31st. We are students in Mrs. Jenkin’s English class. Our class is on Mondays, Tuesdays, and Wednesdays." />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>Write T or F at the end of each question/statement:</p>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "6px" }}>
            <span>1. Mariam, Carla, and Jane are teenagers.</span>
            <span>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "6px" }}>
            <span>2. Mariam is a student, but Carla and Jane are not students.</span>
            <span>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "6px" }}>
            <span>3. Jane’s birth date is in the 11th month of the year.</span>
            <span>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "14px" }}>
            <span>4. Mariam’s birth date is in the 9th month of the year.</span>
            <span>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
          </div>

          <SectionHeader title="Grammar" marks="8" />
          <McqItem
            number="1"
            question="Mr. Smith ............... a teacher."
            options={[
              { label: "a", text: "am" },
              { label: "b", text: "is" },
              { label: "c", text: "his" },
              { label: "d", text: "are" },
            ]}
          />
          <McqItem
            number="2"
            question="............... students."
            options={[
              { label: "a", text: "I'm" },
              { label: "b", text: "He's" },
              { label: "c", text: "Are" },
              { label: "d", text: "They're" },
            ]}
          />
          <McqItem
            number="3"
            question="Asma and Nura are ..............."
            options={[
              { label: "a", text: "friend" },
              { label: "b", text: "friends" },
              { label: "c", text: "is friend" },
              { label: "d", text: "are friend" },
            ]}
          />
          <McqItem
            number="4"
            question="Their final test is ............... April 14th."
            options={[
              { label: "a", text: "in" },
              { label: "b", text: "on" },
              { label: "c", text: "am" },
              { label: "d", text: "are" },
            ]}
          />
          <McqItem
            number="5"
            question="His driving test is ............... November."
            options={[
              { label: "a", text: "on" },
              { label: "b", text: "are" },
              { label: "c", text: "in" },
              { label: "d", text: "am" },
            ]}
          />

          <p style={{ fontWeight: "bold", margin: "12px 0 8px 0" }}>Complete the sentences with possessive adjectives:</p>
          <div style={{ marginBottom: "6px" }}>1. He is a student. .................... name is Ahmad Saleh.</div>
          <div style={{ marginBottom: "6px" }}>2. I am a teacher, .................... name is Rashed Alsulami.</div>
          <div style={{ marginBottom: "12px" }}>3. He's the director. .................... name is Mr. Abdulaziz Alshehri.</div>

          <p style={{ fontWeight: "bold", margin: "12px 0 8px 0" }}>Complete the question, use ( What – When – How old ):</p>
          <div style={{ marginBottom: "6px" }}>1. .................... is your vacation? - our vacation is in May.</div>
          <div style={{ marginBottom: "6px" }}>2. .................... are you? - I'm fifteen.</div>
          <div style={{ marginBottom: "14px" }}>3. .................... is the date tomorrow? - It's 20th September.</div>

          <SectionHeader title="Vocabulary" marks="10" />
          <McqItem
            number="1"
            question="See you ..............., Faisal."
            options={[
              { label: "a", text: "bye" },
              { label: "b", text: "later" },
              { label: "c", text: "night" },
              { label: "d", text: "goodbye" },
            ]}
          />
          <McqItem
            number="2"
            question="Good ..............., Mr. Ali."
            options={[
              { label: "a", text: "days" },
              { label: "b", text: "meet" },
              { label: "c", text: "hello" },
              { label: "d", text: "evening" },
            ]}
          />
          <McqItem
            number="3"
            question="Nice to ............... you, Mona."
            options={[
              { label: "a", text: "meet" },
              { label: "b", text: "name" },
              { label: "c", text: "friend" },
              { label: "d", text: "call" },
            ]}
          />
          <McqItem
            number="4"
            question="June is the ............... month of the year."
            options={[
              { label: "a", text: "Second" },
              { label: "b", text: "first" },
              { label: "c", text: "twelfth" },
              { label: "d", text: "sixth" },
            ]}
          />
          <McqItem
            number="5"
            question="Today is Tuesday. ............... is Wednesday."
            options={[
              { label: "a", text: "Tomorrow" },
              { label: "b", text: "Today" },
              { label: "c", text: "Yesterday" },
              { label: "d", text: "Month" },
            ]}
          />

          <p style={{ fontWeight: "bold", margin: "12px 0 8px 0" }}>Write the correct word under the picture: ( Pencil – Turtle – Calendar )</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "16px" }}>
            <PictureCard src="/english_models_assets/calendar.png" alt="calendar" label="Calendar" />
            <PictureCard src="/english_models_assets/pencil3.png" alt="pencil" label="Pencil" />
            <PictureCard src="/english_models_assets/turtle.png" alt="turtle" label="Turtle" />
          </div>

          <SectionHeader title="Orthography" marks="2" />
          <McqItem
            number="1"
            question="Nice to meet …ou"
            options={[
              { label: "a", text: "v" },
              { label: "b", text: "y" },
              { label: "c", text: "r" },
            ]}
          />
          <McqItem
            number="2"
            question="He is so c….te !"
            options={[
              { label: "a", text: "y" },
              { label: "b", text: "u" },
              { label: "c", text: "c" },
            ]}
          />

          <EndingFooter />
        </CardWrapper>

        {/* Model 7 - Solution */}
        <CardWrapper id="model-7-ans" isAnswerKey badgeText="النموذج 7 : نموذج الإجابة المعتمد (Super Goal 1 - Test)">
          <ExamHeader
            pageId="eng-g7-m7-ans"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="Reading" marks="2" />
          <PassageBox text="My name is Mariam. I am 13 years old. My birth date is in the ninth month of the year. It is on September 4th. My best friends’ names are Carla and Jane. They are 14 years old. Carla’s birth date is on June 3rd. Jane’s birth date is on March 31st. We are students in Mrs. Jenkin’s English class. Our class is on Mondays, Tuesdays, and Wednesdays." />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>Write T or F at the end of each question/statement:</p>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "6px", background: "#f0fdf4" }}>
            <span>1. Mariam, Carla, and Jane are teenagers.</span>
            <span style={{ color: "#15803d", fontWeight: "bold" }}>( T )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "6px", background: "#fef2f2" }}>
            <span>2. Mariam is a student, but Carla and Jane are not students.</span>
            <span style={{ color: "#dc2626", fontWeight: "bold" }}>( F )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "6px", background: "#fef2f2" }}>
            <span>3. Jane’s birth date is in the 11th month of the year.</span>
            <span style={{ color: "#dc2626", fontWeight: "bold" }}>( F )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "14px", background: "#f0fdf4" }}>
            <span>4. Mariam’s birth date is in the 9th month of the year.</span>
            <span style={{ color: "#15803d", fontWeight: "bold" }}>( T )</span>
          </div>

          <SectionHeader title="Grammar" marks="8" />
          <McqItem
            number="1"
            question="Mr. Smith ............... a teacher."
            options={[
              { label: "a", text: "am" },
              { label: "b", text: "is" },
              { label: "c", text: "his" },
              { label: "d", text: "are" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="............... students."
            options={[
              { label: "a", text: "I'm" },
              { label: "b", text: "He's" },
              { label: "c", text: "Are" },
              { label: "d", text: "They're" },
            ]}
            selectedAnswer="d"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="Asma and Nura are ..............."
            options={[
              { label: "a", text: "friend" },
              { label: "b", text: "friends" },
              { label: "c", text: "is friend" },
              { label: "d", text: "are friend" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="Their final test is ............... April 14th."
            options={[
              { label: "a", text: "in" },
              { label: "b", text: "on" },
              { label: "c", text: "am" },
              { label: "d", text: "are" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="5"
            question="His driving test is ............... November."
            options={[
              { label: "a", text: "on" },
              { label: "b", text: "are" },
              { label: "c", text: "in" },
              { label: "d", text: "am" },
            ]}
            selectedAnswer="c"
            isAnswerKey
          />

          <p style={{ fontWeight: "bold", margin: "12px 0 8px 0" }}>Complete the sentences with possessive adjectives:</p>
          <div style={{ marginBottom: "6px", color: "#15803d", fontWeight: "bold" }}>
            1. He is a student. <span style={{ textDecoration: "underline" }}>His</span> name is Ahmad Saleh.
          </div>
          <div style={{ marginBottom: "6px", color: "#15803d", fontWeight: "bold" }}>
            2. I am a teacher, <span style={{ textDecoration: "underline" }}>My</span> name is Rashed Alsulami.
          </div>
          <div style={{ marginBottom: "12px", color: "#15803d", fontWeight: "bold" }}>
            3. He's the director. <span style={{ textDecoration: "underline" }}>His</span> name is Mr. Abdulaziz Alshehri.
          </div>

          <p style={{ fontWeight: "bold", margin: "12px 0 8px 0" }}>Complete the question, use ( What – When – How old ):</p>
          <div style={{ marginBottom: "6px", color: "#15803d", fontWeight: "bold" }}>
            1. <span style={{ textDecoration: "underline" }}>When</span> is your vacation? - our vacation is in May.
          </div>
          <div style={{ marginBottom: "6px", color: "#15803d", fontWeight: "bold" }}>
            2. <span style={{ textDecoration: "underline" }}>How old</span> are you? - I'm fifteen.
          </div>
          <div style={{ marginBottom: "14px", color: "#15803d", fontWeight: "bold" }}>
            3. <span style={{ textDecoration: "underline" }}>What</span> is the date tomorrow? - It's 20th September.
          </div>

          <SectionHeader title="Vocabulary" marks="10" />
          <McqItem
            number="1"
            question="See you ..............., Faisal."
            options={[
              { label: "a", text: "bye" },
              { label: "b", text: "later" },
              { label: "c", text: "night" },
              { label: "d", text: "goodbye" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="Good ..............., Mr. Ali."
            options={[
              { label: "a", text: "days" },
              { label: "b", text: "meet" },
              { label: "c", text: "hello" },
              { label: "d", text: "evening" },
            ]}
            selectedAnswer="d"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="Nice to ............... you, Mona."
            options={[
              { label: "a", text: "meet" },
              { label: "b", text: "name" },
              { label: "c", text: "friend" },
              { label: "d", text: "call" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="June is the ............... month of the year."
            options={[
              { label: "a", text: "Second" },
              { label: "b", text: "first" },
              { label: "c", text: "twelfth" },
              { label: "d", text: "sixth" },
            ]}
            selectedAnswer="d"
            isAnswerKey
          />
          <McqItem
            number="5"
            question="Today is Tuesday. ............... is Wednesday."
            options={[
              { label: "a", text: "Tomorrow" },
              { label: "b", text: "Today" },
              { label: "c", text: "Yesterday" },
              { label: "d", text: "Month" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />

          <p style={{ fontWeight: "bold", margin: "12px 0 8px 0" }}>Write the correct word under the picture: ( Pencil – Turtle – Calendar )</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "16px" }}>
            <PictureCard src="/english_models_assets/calendar.png" alt="calendar" label="Calendar" isAnswerKey />
            <PictureCard src="/english_models_assets/pencil3.png" alt="pencil" label="Pencil" isAnswerKey />
            <PictureCard src="/english_models_assets/turtle.png" alt="turtle" label="Turtle" isAnswerKey />
          </div>

          <SectionHeader title="Orthography" marks="2" />
          <McqItem
            number="1"
            question="Nice to meet …ou"
            options={[
              { label: "a", text: "v" },
              { label: "b", text: "y" },
              { label: "c", text: "r" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="He is so c….te !"
            options={[
              { label: "a", text: "y" },
              { label: "b", text: "u" },
              { label: "c", text: "c" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />

          <EndingFooter />
        </CardWrapper>
      </div>

      {/* =========================================================================
          MODEL 8 : Hassan (13 years old), Grammar, Vocabulary, Orthography
          ========================================================================= */}
      <div id="model-8" style={{ scrollMarginTop: "20px" }}>
        {/* Model 8 - Questions */}
        <CardWrapper id="model-8-q" badgeText="النموذج 8 : ورقة الأسئلة">
          <ExamHeader
            pageId="eng-g7-m8-q"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="1- Reading Comprehension" marks="5" />
          <PassageBox text="My name is Hassan and I'm 13 years old. I'm from Jeddah. Our school fete is usually at the end of May. I always go with my cousins and we usually have fun. There are a lot of competitions, but I'm never very lucky." />
          <McqItem
            number="1"
            question="My name is ..............."
            options={[
              { label: "a", text: "Hassan" },
              { label: "b", text: "Ali" },
              { label: "c", text: "Khalid" },
            ]}
          />
          <McqItem
            number="2"
            question="I'm ............... years old."
            options={[
              { label: "a", text: "15" },
              { label: "b", text: "13" },
              { label: "c", text: "11" },
            ]}
          />
          <McqItem
            number="3"
            question="I'm from ..............."
            options={[
              { label: "a", text: "Abha" },
              { label: "b", text: "Riyadh" },
              { label: "c", text: "Jeddah" },
            ]}
          />
          <McqItem
            number="4"
            question="Our school fete is usually at the end of ..............."
            options={[
              { label: "a", text: "May" },
              { label: "b", text: "August" },
              { label: "c", text: "April" },
            ]}
          />
          <McqItem
            number="5"
            question="I always go with my ..............."
            options={[
              { label: "a", text: "cousins" },
              { label: "b", text: "friends" },
              { label: "c", text: "brother" },
            ]}
          />

          <SectionHeader title="2- Grammar" marks="5" />
          <McqItem
            number="1"
            question="The exam is ( in – on – at ) Monday."
            options={[
              { label: "a", text: "in" },
              { label: "b", text: "on" },
              { label: "c", text: "at" },
            ]}
          />
          <McqItem
            number="2"
            question="You ( is – are – am ) a doctor."
            options={[
              { label: "a", text: "is" },
              { label: "b", text: "are" },
              { label: "c", text: "am" },
            ]}
          />
          <McqItem
            number="3"
            question="( where – what – why ) day is today?"
            options={[
              { label: "a", text: "where" },
              { label: "b", text: "what" },
              { label: "c", text: "why" },
            ]}
          />
          <McqItem
            number="4"
            question="This is my friend. She ( is – are – am ) a teacher."
            options={[
              { label: "a", text: "is" },
              { label: "b", text: "are" },
              { label: "c", text: "am" },
            ]}
          />
          <McqItem
            number="5"
            question="Please ( open – opening – opens ) your book."
            options={[
              { label: "a", text: "open" },
              { label: "b", text: "opening" },
              { label: "c", text: "opens" },
            ]}
          />
          <McqItem
            number="6"
            question="Omar ( is – are – am ) a student."
            options={[
              { label: "a", text: "is" },
              { label: "b", text: "are" },
              { label: "c", text: "am" },
            ]}
          />
          <McqItem
            number="7"
            question="I’m a student. ( Her – My – His ) name is Alan."
            options={[
              { label: "a", text: "Her" },
              { label: "b", text: "My" },
              { label: "c", text: "His" },
            ]}
          />
          <McqItem
            number="8"
            question="( What – How – when ) are you?"
            options={[
              { label: "a", text: "What" },
              { label: "b", text: "How" },
              { label: "c", text: "when" },
            ]}
          />
          <McqItem
            number="9"
            question="This is my mother. ( Her – My – His ) name is Kate."
            options={[
              { label: "a", text: "Her" },
              { label: "b", text: "My" },
              { label: "c", text: "His" },
            ]}
          />
          <McqItem
            number="10"
            question="They are 18 years old. ( Your – Their – our ) graduation ceremony is today."
            options={[
              { label: "a", text: "Your" },
              { label: "b", text: "Their" },
              { label: "c", text: "our" },
            ]}
          />

          <SectionHeader title="3- Do as shown between brackets" marks="5" />
          <div style={{ marginBottom: "6px" }}>1- What is <u>you</u> name? <strong>(Correct)</strong>: ........................................</div>
          <div style={{ marginBottom: "6px" }}>2- <u>How</u> are you from? <strong>(Correct)</strong>: ........................................</div>
          <div style={{ marginBottom: "6px" }}>3- Our vacation is <u>on</u> the winter. <strong>(Correct)</strong>: ........................................</div>
          <div style={{ marginBottom: "6px" }}>4- close the door. <strong>(Write the negative)</strong>: ........................................</div>
          <div style={{ marginBottom: "14px" }}>5- 2/15 <strong>(Write the following date)</strong>: ........................................</div>

          <SectionHeader title="4- Vocabulary & Spelling" marks="5" />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>Write the correct word for each picture: ( Pencil – calendar – paints – scissors )</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginBottom: "16px" }}>
            <PictureCard src="/english_models_assets/paints2.png" alt="paints" label="paints" />
            <PictureCard src="/english_models_assets/calendar2.png" alt="calendar" label="calendar" />
            <PictureCard src="/english_models_assets/scissors2.png" alt="scissors" label="scissors" />
            <PictureCard src="/english_models_assets/pencil4.png" alt="pencil" label="pencil" />
          </div>

          <p style={{ fontWeight: "bold", margin: "10px 0 6px 0" }}>Reorder the days of the week: Tuesday – Thursday – Wednesday</p>
          <div style={{ borderBottom: "1px dotted #000", height: "26px", marginBottom: "14px" }} />

          <McqItem
            number="1"
            question="We ( cut – color ) with scissors."
            options={[
              { label: "a", text: "cut" },
              { label: "b", text: "color" },
            ]}
          />
          <McqItem
            number="2"
            question="We ( read – cut ) books."
            options={[
              { label: "a", text: "read" },
              { label: "b", text: "cut" },
            ]}
          />

          <EndingFooter />
        </CardWrapper>

        {/* Model 8 - Solution */}
        <CardWrapper id="model-8-ans" isAnswerKey badgeText="النموذج 8 : نموذج الإجابة المعتمد">
          <ExamHeader
            pageId="eng-g7-m8-ans"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="1- Reading Comprehension" marks="5" />
          <PassageBox text="My name is Hassan and I'm 13 years old. I'm from Jeddah. Our school fete is usually at the end of May. I always go with my cousins and we usually have fun. There are a lot of competitions, but I'm never very lucky." />
          <McqItem
            number="1"
            question="My name is ..............."
            options={[
              { label: "a", text: "Hassan" },
              { label: "b", text: "Ali" },
              { label: "c", text: "Khalid" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="I'm ............... years old."
            options={[
              { label: "a", text: "15" },
              { label: "b", text: "13" },
              { label: "c", text: "11" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="I'm from ..............."
            options={[
              { label: "a", text: "Abha" },
              { label: "b", text: "Riyadh" },
              { label: "c", text: "Jeddah" },
            ]}
            selectedAnswer="c"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="Our school fete is usually at the end of ..............."
            options={[
              { label: "a", text: "May" },
              { label: "b", text: "August" },
              { label: "c", text: "April" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="5"
            question="I always go with my ..............."
            options={[
              { label: "a", text: "cousins" },
              { label: "b", text: "friends" },
              { label: "c", text: "brother" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />

          <SectionHeader title="2- Grammar" marks="5" />
          <McqItem
            number="1"
            question="The exam is ( in – on – at ) Monday."
            options={[
              { label: "a", text: "in" },
              { label: "b", text: "on" },
              { label: "c", text: "at" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="You ( is – are – am ) a doctor."
            options={[
              { label: "a", text: "is" },
              { label: "b", text: "are" },
              { label: "c", text: "am" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="( where – what – why ) day is today?"
            options={[
              { label: "a", text: "where" },
              { label: "b", text: "what" },
              { label: "c", text: "why" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="This is my friend. She ( is – are – am ) a teacher."
            options={[
              { label: "a", text: "is" },
              { label: "b", text: "are" },
              { label: "c", text: "am" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="5"
            question="Please ( open – opening – opens ) your book."
            options={[
              { label: "a", text: "open" },
              { label: "b", text: "opening" },
              { label: "c", text: "opens" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="6"
            question="Omar ( is – are – am ) a student."
            options={[
              { label: "a", text: "is" },
              { label: "b", text: "are" },
              { label: "c", text: "am" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="7"
            question="I’m a student. ( Her – My – His ) name is Alan."
            options={[
              { label: "a", text: "Her" },
              { label: "b", text: "My" },
              { label: "c", text: "His" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="8"
            question="( What – How – when ) are you?"
            options={[
              { label: "a", text: "What" },
              { label: "b", text: "How" },
              { label: "c", text: "when" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="9"
            question="This is my mother. ( Her – My – His ) name is Kate."
            options={[
              { label: "a", text: "Her" },
              { label: "b", text: "My" },
              { label: "c", text: "His" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="10"
            question="They are 18 years old. ( Your – Their – our ) graduation ceremony is today."
            options={[
              { label: "a", text: "Your" },
              { label: "b", text: "Their" },
              { label: "c", text: "our" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />

          <SectionHeader title="3- Do as shown between brackets" marks="5" />
          <div style={{ marginBottom: "6px", color: "#15803d", fontWeight: "bold" }}>
            1- What is <u>you</u> name? <strong>(Correct)</strong>: <span style={{ textDecoration: "underline" }}>your</span>
          </div>
          <div style={{ marginBottom: "6px", color: "#15803d", fontWeight: "bold" }}>
            2- <u>How</u> are you from? <strong>(Correct)</strong>: <span style={{ textDecoration: "underline" }}>where</span>
          </div>
          <div style={{ marginBottom: "6px", color: "#15803d", fontWeight: "bold" }}>
            3- Our vacation is <u>on</u> the winter. <strong>(Correct)</strong>: <span style={{ textDecoration: "underline" }}>in</span>
          </div>
          <div style={{ marginBottom: "6px", color: "#15803d", fontWeight: "bold" }}>
            4- close the door. <strong>(Write the negative)</strong>: <span style={{ textDecoration: "underline" }}>Don't close the door.</span>
          </div>
          <div style={{ marginBottom: "14px", color: "#15803d", fontWeight: "bold" }}>
            5- 2/15 <strong>(Write the following date)</strong>: <span style={{ textDecoration: "underline" }}>February fifteenth</span>
          </div>

          <SectionHeader title="4- Vocabulary & Spelling" marks="5" />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>Write the correct word for each picture: ( Pencil – calendar – paints – scissors )</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginBottom: "16px" }}>
            <PictureCard src="/english_models_assets/paints2.png" alt="paints" label="paints" isAnswerKey />
            <PictureCard src="/english_models_assets/calendar2.png" alt="calendar" label="calendar" isAnswerKey />
            <PictureCard src="/english_models_assets/scissors2.png" alt="scissors" label="scissors" isAnswerKey />
            <PictureCard src="/english_models_assets/pencil4.png" alt="pencil" label="pencil" isAnswerKey />
          </div>

          <p style={{ fontWeight: "bold", margin: "10px 0 6px 0" }}>Reorder the days of the week: Tuesday – Thursday – Wednesday</p>
          <div style={{ color: "#15803d", fontWeight: "bold", marginBottom: "14px" }}>
            Answer: Tuesday – Wednesday – Thursday
          </div>

          <McqItem
            number="1"
            question="We ( cut – color ) with scissors."
            options={[
              { label: "a", text: "cut" },
              { label: "b", text: "color" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="We ( read – cut ) books."
            options={[
              { label: "a", text: "read" },
              { label: "b", text: "cut" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />

          <EndingFooter />
        </CardWrapper>
      </div>

      {/* =========================================================================
          MODEL 9 : Max the Cat, Grammar, Vocabulary & Orthography
          ========================================================================= */}
      <div id="model-9" style={{ scrollMarginTop: "20px" }}>
        {/* Model 9 - Questions */}
        <CardWrapper id="model-9-q" badgeText="النموذج 9 : ورقة الأسئلة">
          <ExamHeader
            pageId="eng-g7-m9-q"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="I. Comprehension" marks="5" />
          <PassageBox text="Max is my little cat. He is one year old. He is brown. He is very cute. He likes to play around the house. He loves to play with me. He is very smart. His favorite place to sleep is under my desk, but sometimes he sleeps in the kitchen. He loves to eat hot dogs a lot. He is a very good and funny cat. I love him." />
          <McqItem
            number="1"
            question="This text is about ..............."
            options={[
              { label: "a", text: "The writer’s family" },
              { label: "b", text: "The writer’s cat" },
              { label: "c", text: "The writer’s house" },
            ]}
          />
          <p style={{ fontWeight: "bold", margin: "8px 0 6px 0" }}>B- Check ( T ) or ( F ):</p>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "6px" }}>
            <span>1- Max’s favorite food is hot dogs.</span>
            <span>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "10px" }}>
            <span>2- Max likes to sleep under the bed.</span>
            <span>( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
          </div>
          <div style={{ marginBottom: "14px", fontSize: "15px" }}>
            C- Find from the passage a color: ........................................
          </div>

          <SectionHeader title="II. Grammar" marks="6" />
          <McqItem
            number="1"
            question="Huda ( am – is – are ) a smart student."
            options={[
              { label: "a", text: "am" },
              { label: "b", text: "is" },
              { label: "c", text: "are" },
            ]}
          />
          <McqItem
            number="2"
            question="I am Nora. This is ( my – her – his ) little sister."
            options={[
              { label: "a", text: "my" },
              { label: "b", text: "her" },
              { label: "c", text: "his" },
            ]}
          />
          <McqItem
            number="3"
            question="The Saudi National Day is ( in – on – at ) September."
            options={[
              { label: "a", text: "in" },
              { label: "b", text: "on" },
              { label: "c", text: "at" },
            ]}
          />
          <McqItem
            number="4"
            question="( How old – When – What ) is your name?"
            options={[
              { label: "a", text: "How old" },
              { label: "b", text: "When" },
              { label: "c", text: "What" },
            ]}
          />

          <p style={{ fontWeight: "bold", margin: "12px 0 6px 0" }}>Do as shown between brackets:</p>
          <div style={{ marginBottom: "6px" }}>1- doctors / We / . / are <strong>(Rearrange)</strong>: ........................................</div>
          <div style={{ marginBottom: "14px" }}>2- (Opens) the door. <strong>(Correct the verb)</strong>: ........................................</div>

          <SectionHeader title="III. Vocabulary" marks="6" />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>
            A- Write the words under the pictures: ( crayons – coffee – horse – rabbit – notebook )
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginBottom: "16px" }}>
            <PictureCard src="/english_models_assets/rabbit2.png" alt="rabbit" label="rabbit" />
            <PictureCard src="/english_models_assets/notebook_red.png" alt="notebook" label="notebook" />
            <PictureCard src="/english_models_assets/horse3.png" alt="horse" label="horse" />
            <PictureCard src="/english_models_assets/crayons2.png" alt="crayons" label="crayons" />
          </div>

          <p style={{ fontWeight: "bold", margin: "10px 0 8px 0" }}>
            B- Classify the words: ( Saturday – November – dolphin – pen )
          </p>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              border: "1.5px solid #000",
              textAlign: "center",
              fontSize: "14.5px",
            }}
          >
            <thead>
              <tr style={{ background: "#f8fafc" }}>
                <th style={{ border: "1px solid #000", padding: "8px" }}>Animal</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>Day of the week</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>School Supply</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>Month of the year</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ border: "1px solid #000", height: "36px" }}></td>
                <td style={{ border: "1px solid #000", height: "36px" }}></td>
                <td style={{ border: "1px solid #000", height: "36px" }}></td>
                <td style={{ border: "1px solid #000", height: "36px" }}></td>
              </tr>
            </tbody>
          </table>

          <SectionHeader title="IV. Orthography" marks="3" />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>Fill in the missing letters:</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", fontSize: "15px" }}>
            <div>1- Reem is my best f<strong>__</strong>iend.</div>
            <div>2- Rawan didn’t sleep early last n<strong>__</strong>ght.</div>
            <div>3- A<strong>__</strong>ril is the fourth month of the year.</div>
            <div>4- My final test is on Th<strong>__</strong>rsday.</div>
          </div>

          <EndingFooter />
        </CardWrapper>

        {/* Model 9 - Solution */}
        <CardWrapper id="model-9-ans" isAnswerKey badgeText="النموذج 9 : نموذج الإجابة المعتمد">
          <ExamHeader
            pageId="eng-g7-m9-ans"
            subject="اللغة الإنجليزية"
            grade="الأول المتوسط"
            time="......"
            defaultTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            middleTitle="حل اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ"
            coloredTitlePart="الفترة الأولى"
          />

          <SectionHeader title="I. Comprehension" marks="5" />
          <PassageBox text="Max is my little cat. He is one year old. He is brown. He is very cute. He likes to play around the house. He loves to play with me. He is very smart. His favorite place to sleep is under my desk, but sometimes he sleeps in the kitchen. He loves to eat hot dogs a lot. He is a very good and funny cat. I love him." />
          <McqItem
            number="1"
            question="This text is about ..............."
            options={[
              { label: "a", text: "The writer’s family" },
              { label: "b", text: "The writer’s cat" },
              { label: "c", text: "The writer’s house" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <p style={{ fontWeight: "bold", margin: "8px 0 6px 0" }}>B- Check ( T ) or ( F ):</p>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "6px", background: "#f0fdf4" }}>
            <span>1- Max’s favorite food is hot dogs.</span>
            <span style={{ color: "#15803d", fontWeight: "bold" }}>( T )</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", border: "1px solid #cbd5e1", borderRadius: "4px", marginBottom: "10px", background: "#fef2f2" }}>
            <span>2- Max likes to sleep under the bed.</span>
            <span style={{ color: "#dc2626", fontWeight: "bold" }}>( F )</span>
          </div>
          <div style={{ marginBottom: "14px", fontSize: "15px", color: "#15803d", fontWeight: "bold" }}>
            C- Find from the passage a color: <span style={{ textDecoration: "underline" }}>brown</span>
          </div>

          <SectionHeader title="II. Grammar" marks="6" />
          <McqItem
            number="1"
            question="Huda ( am – is – are ) a smart student."
            options={[
              { label: "a", text: "am" },
              { label: "b", text: "is" },
              { label: "c", text: "are" },
            ]}
            selectedAnswer="b"
            isAnswerKey
          />
          <McqItem
            number="2"
            question="I am Nora. This is ( my – her – his ) little sister."
            options={[
              { label: "a", text: "my" },
              { label: "b", text: "her" },
              { label: "c", text: "his" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="3"
            question="The Saudi National Day is ( in – on – at ) September."
            options={[
              { label: "a", text: "in" },
              { label: "b", text: "on" },
              { label: "c", text: "at" },
            ]}
            selectedAnswer="a"
            isAnswerKey
          />
          <McqItem
            number="4"
            question="( How old – When – What ) is your name?"
            options={[
              { label: "a", text: "How old" },
              { label: "b", text: "When" },
              { label: "c", text: "What" },
            ]}
            selectedAnswer="c"
            isAnswerKey
          />

          <p style={{ fontWeight: "bold", margin: "12px 0 6px 0" }}>Do as shown between brackets:</p>
          <div style={{ marginBottom: "6px", color: "#15803d", fontWeight: "bold" }}>
            1- doctors / We / . / are <strong>(Rearrange)</strong>: <span style={{ textDecoration: "underline" }}>We are doctors.</span>
          </div>
          <div style={{ marginBottom: "14px", color: "#15803d", fontWeight: "bold" }}>
            2- (Opens) the door. <strong>(Correct the verb)</strong>: <span style={{ textDecoration: "underline" }}>Open the door.</span>
          </div>

          <SectionHeader title="III. Vocabulary" marks="6" />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>
            A- Write the words under the pictures: ( crayons – coffee – horse – rabbit – notebook )
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginBottom: "16px" }}>
            <PictureCard src="/english_models_assets/rabbit2.png" alt="rabbit" label="rabbit" isAnswerKey />
            <PictureCard src="/english_models_assets/notebook_red.png" alt="notebook" label="notebook" isAnswerKey />
            <PictureCard src="/english_models_assets/horse3.png" alt="horse" label="horse" isAnswerKey />
            <PictureCard src="/english_models_assets/crayons2.png" alt="crayons" label="crayons" isAnswerKey />
          </div>

          <p style={{ fontWeight: "bold", margin: "10px 0 8px 0" }}>
            B- Classify the words: ( Saturday – November – dolphin – pen )
          </p>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              border: "1.5px solid #000",
              textAlign: "center",
              fontSize: "14.5px",
            }}
          >
            <thead>
              <tr style={{ background: "#f8fafc" }}>
                <th style={{ border: "1px solid #000", padding: "8px" }}>Animal</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>Day of the week</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>School Supply</th>
                <th style={{ border: "1px solid #000", padding: "8px" }}>Month of the year</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ color: "#15803d", fontWeight: "bold", background: "#f0fdf4" }}>
                <td style={{ border: "1px solid #000", padding: "8px" }}>dolphin</td>
                <td style={{ border: "1px solid #000", padding: "8px" }}>Saturday</td>
                <td style={{ border: "1px solid #000", padding: "8px" }}>pen</td>
                <td style={{ border: "1px solid #000", padding: "8px" }}>November</td>
              </tr>
            </tbody>
          </table>

          <SectionHeader title="IV. Orthography" marks="3" />
          <p style={{ fontWeight: "bold", margin: "6px 0 8px 0" }}>Fill in the missing letters:</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", fontSize: "15px" }}>
            <div>
              1- Reem is my best f
              <span style={{ color: "#15803d", fontWeight: "bold", textDecoration: "underline" }}>r</span>iend.
            </div>
            <div>
              2- Rawan didn’t sleep early last n
              <span style={{ color: "#15803d", fontWeight: "bold", textDecoration: "underline" }}>i</span>ght.
            </div>
            <div>
              3- A
              <span style={{ color: "#15803d", fontWeight: "bold", textDecoration: "underline" }}>p</span>ril is
              the fourth month of the year.
            </div>
            <div>
              4- My final test is on Th
              <span style={{ color: "#15803d", fontWeight: "bold", textDecoration: "underline" }}>u</span>rsday.
            </div>
          </div>

          <EndingFooter />
        </CardWrapper>
      </div>
    </div>
  );
}
