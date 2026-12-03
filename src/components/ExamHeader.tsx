import React from "react";

const KNOWN_SUBJECTS = [
  "الدراسات الإسلامية",
  "الدراسات الاجتماعية",
  "العلوم",
  "لغتي",
  "الرياضيات",
  "اللغة الإنجليزية",
  "اللغة الانجليزية",
];

const INSTITUTIONAL_FIELDS = ["r1", "r2", "r3", "r4"];

const isGenericPlaceholder = (fieldId: string, val: string) => {
  if (!val) return true;
  const clean = val.replace(/<[^>]*>/g, "").trim();
  if (fieldId === "r3") {
    return (
      clean === "" ||
      clean === "إدارة تعليم ........." ||
      clean === "إدارة تعليم : ...................." ||
      clean === "الإدارة العامة للتعليم بمحافظة ............."
    );
  }
  if (fieldId === "r4") {
    return (
      clean === "" ||
      clean === "مدرسة ...................." ||
      clean === "مدرسة : .........................." ||
      clean === "مدرسة: ......................................."
    );
  }
  return false;
};

const EditableField = ({
  id,
  defaultHtml,
  style,
  pageId,
  expectedSubject,
  expectedGrade,
}: {
  id: string;
  defaultHtml: string;
  style?: React.CSSProperties;
  pageId: string;
  expectedSubject?: string;
  expectedGrade?: string;
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const storageKey = `editable-header-v2-${pageId}-${id}`;

  const getSavedOrInitial = () => {
    if (typeof window !== "undefined") {
      try {
        // Clear corrupted undefined keys from legacy saves
        if (localStorage.getItem("editable-header-v2-undefined-m1")) {
          localStorage.removeItem("editable-header-v2-undefined-m1");
        }
        if (localStorage.getItem("editable-header-v2-undefined-l1")) {
          localStorage.removeItem("editable-header-v2-undefined-l1");
        }
        if (localStorage.getItem("editable-header-v2-undefined-l2")) {
          localStorage.removeItem("editable-header-v2-undefined-l2");
        }
        if (localStorage.getItem("editable-header-v2-undefined-l3")) {
          localStorage.removeItem("editable-header-v2-undefined-l3");
        }

        // 1. Institutional fields (r1, r2, r3, r4): shared project-wide
        if (INSTITUTIONAL_FIELDS.includes(id)) {
          const pageSaved = localStorage.getItem(storageKey);
          if (pageSaved && pageSaved.trim() !== "" && !isGenericPlaceholder(id, pageSaved)) {
            return pageSaved;
          }
          const globalSaved = localStorage.getItem(`editable-header-global-${id}`);
          if (globalSaved && globalSaved.trim() !== "" && !isGenericPlaceholder(id, globalSaved)) {
            return globalSaved;
          }
          if (pageSaved && pageSaved.trim() !== "") {
            return pageSaved;
          }
          return defaultHtml;
        }

        // 2. Exam-specific fields: m1 (title), l1 (subject), l2 (grade), l3 (time)
        // Strictly page-specific so every page preserves its own header
        const saved = localStorage.getItem(storageKey);
        if (saved !== null && saved !== undefined && saved.trim() !== "") {
          return saved;
        }
      } catch (e) {
        console.error(e);
      }
    }
    return defaultHtml;
  };

  const contentRef = React.useRef<string | null>(null);
  if (contentRef.current === null) {
    contentRef.current = getSavedOrInitial();
  }

  React.useEffect(() => {
    const syncFromStorage = () => {
      if (typeof window !== "undefined" && ref.current) {
        try {
          const fresh = getSavedOrInitial();
          contentRef.current = fresh;
          if (ref.current.innerHTML !== fresh) {
            ref.current.innerHTML = fresh;
          }
        } catch (e) {
          console.error(e);
        }
      }
    };

    // Initial mount sync (hydrates DOM with saved data)
    syncFromStorage();

    window.addEventListener("header-saved", syncFromStorage);
    window.addEventListener("storage", syncFromStorage);
    return () => {
      window.removeEventListener("header-saved", syncFromStorage);
      window.removeEventListener("storage", syncFromStorage);
    };
  }, [storageKey, defaultHtml, id]);

  const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
    const html = e.currentTarget.innerHTML;
    contentRef.current = html;
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(storageKey, html);
        if (INSTITUTIONAL_FIELDS.includes(id)) {
          localStorage.setItem(`editable-header-global-${id}`, html);
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    const html = e.currentTarget.innerHTML;
    contentRef.current = html;
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(storageKey, html);
        if (INSTITUTIONAL_FIELDS.includes(id)) {
          localStorage.setItem(`editable-header-global-${id}`, html);
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div
      ref={ref}
      id={storageKey}
      className="editable-header-field"
      contentEditable
      suppressContentEditableWarning
      style={{ outline: "none", ...style }}
      onInput={handleInput}
      onBlur={handleBlur}
      dangerouslySetInnerHTML={{ __html: contentRef.current || defaultHtml }}
    />
  );
};

export function ExamHeader({
  pageId,
  subject = "الدراسات الاجتماعية",
  grade = "الثالث المتوسط",
  time = "٤٥ دقيقة",
  defaultTitle,
  middleTitle,
  coloredTitlePart = "الفترة الأولى",
}: {
  pageId?: string;
  subject?: string;
  grade?: string;
  time?: string;
  defaultTitle?: string;
  middleTitle?: string;
  coloredTitlePart?: string;
}) {
  const effectivePageId =
    pageId && pageId !== "undefined"
      ? pageId
      : `header-${subject}-${grade}`.replace(/\s+/g, "_");

  // Determine title and strictly ensure it matches the actual subject
  let rawTitle = middleTitle || defaultTitle;
  if (rawTitle && subject) {
    const wrongSubj = KNOWN_SUBJECTS.find(
      (s) => s !== subject && rawTitle!.includes(s)
    );
    if (wrongSubj) {
      rawTitle = `اختبار مادة ${subject}: الفترة الأولى العام الدراسي 1448 هـ`;
    }
  }
  if (!rawTitle) {
    rawTitle = `اختبار مادة ${subject}: الفترة الأولى العام الدراسي 1448 هـ`;
  }

  const formattedTitle =
    coloredTitlePart && rawTitle.includes(coloredTitlePart)
      ? rawTitle.replace(
          coloredTitlePart,
          `<span style="color: red; text-decoration: underline;">${coloredTitlePart}</span>`
        )
      : rawTitle;

  return (
    <table
      dir="rtl"
      style={{
        width: "100%",
        borderCollapse: "collapse",
        border: "1.5px solid #000000",
        fontFamily: "'Calibri', 'Segoe UI', Tahoma, sans-serif",
        fontSize: "15.5px",
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: "20px",
      }}
    >
      <tbody>
        <tr>
          {/* Right column: Ministry & School Info */}
          <td
            rowSpan={3}
            style={{
              border: "1.5px solid #000000",
              padding: "8px 12px",
              width: "28%",
              verticalAlign: "middle",
              textAlign: "right",
              lineHeight: "1.5",
            }}
          >
            <EditableField
              key={`${effectivePageId}-r1`}
              pageId={effectivePageId}
              id="r1"
              defaultHtml="المملكة العربية السعودية"
            />
            <EditableField
              key={`${effectivePageId}-r2`}
              pageId={effectivePageId}
              id="r2"
              defaultHtml="وزارة التعليم"
            />
            <EditableField
              key={`${effectivePageId}-r3`}
              pageId={effectivePageId}
              id="r3"
              defaultHtml="إدارة تعليم ........."
            />
            <EditableField
              key={`${effectivePageId}-r4`}
              pageId={effectivePageId}
              id="r4"
              defaultHtml="مدرسة ...................."
            />
          </td>

          {/* Center column: Vision Logo + Exam Title */}
          <td
            rowSpan={3}
            style={{
              border: "1.5px solid #000000",
              padding: "8px 12px",
              width: "46%",
              verticalAlign: "middle",
              textAlign: "center",
            }}
          >
            <img
              src="/loog.png"
              alt="وزارة التعليم ورؤية 2030"
              style={{
                display: "block",
                margin: "0 auto 6px auto",
                maxWidth: "140px",
                height: "auto",
              }}
            />
            <EditableField
              key={`${effectivePageId}-m1`}
              pageId={effectivePageId}
              id="m1"
              defaultHtml={formattedTitle}
              expectedSubject={subject}
              style={{
                textDecoration: "underline",
                fontSize: "16px",
                marginTop: "4px",
              }}
            />
          </td>

          {/* Left column: Subject, Grade, Time */}
          <td
            style={{
              border: "1.5px solid #000000",
              padding: "6px 10px",
              textAlign: "right",
              verticalAlign: "middle",
              width: "26%",
            }}
          >
            <EditableField
              key={`${effectivePageId}-l1`}
              pageId={effectivePageId}
              id="l1"
              defaultHtml={`المادة: ${subject}`}
              expectedSubject={subject}
            />
          </td>
        </tr>
        <tr>
          <td
            style={{
              border: "1.5px solid #000000",
              padding: "6px 10px",
              textAlign: "right",
              verticalAlign: "middle",
            }}
          >
            <EditableField
              key={`${effectivePageId}-l2`}
              pageId={effectivePageId}
              id="l2"
              defaultHtml={`الصف: ${grade}`}
              expectedGrade={grade}
            />
          </td>
        </tr>
        <tr>
          <td
            style={{
              border: "1.5px solid #000000",
              padding: "6px 10px",
              textAlign: "right",
              verticalAlign: "middle",
            }}
          >
            <EditableField
              key={`${effectivePageId}-l3`}
              pageId={effectivePageId}
              id="l3"
              defaultHtml={`الزمن: ${time}`}
            />
          </td>
        </tr>
      </tbody>
    </table>
  );
}
