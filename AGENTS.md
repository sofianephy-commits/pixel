<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

<!-- RULE:BEGIN -->
> [!IMPORTANT]
> Always use 'Calibri' font with size 15.5 as the default for text and Arabic content in this project, unless specified otherwise.
>
> Always format mathematical fractions with a horizontal fraction line (خط كسر أفقي), never with a slanted slash (/) in mathematics.
>
> Always maintain the unified floating action buttons stack across all exams and quizzes in the project:
> 1. Top button (`bottom: 288px`, `right: 16px`): Green button (green square `#16a34a` with 2px black border, white arrow `↓` inside white circular button 46x46px) for downloading the official Answer Key PDF (تحميل نموذج الإجابة).
> 2. Second button (`bottom: 228px`, `right: 16px`): Blue button (blue square `#0284c7` with 2px black border, white arrow `↓` inside white circular button 46x46px) for downloading the blank Questions PDF (تحميل نموذج الأسئلة فقط).
> 3. Third button (`bottom: 168px`, `right: 16px`): Yellow bulb button (💡) to toggle all explanations and answers on screen.
> 4. Fourth button (`bottom: 104px`, `right: 16px`): Audio Player toggle button (🎵). Must always be minimized/hidden by default on initial load across all exams and quizzes (`isMinimized = true`), and only expand when the user clicks on it ("إظهار المشغل").
>
> **PDF Export & Layout Mandatory Standards:**
> 1. **1 cm (10mm) Margins on All 4 Sides**:
>    - Always use `@page { size: A4 portrait; margin: 0; }`.
>    - Wrap every page in its own `<div class="page-container">` with `padding: 10mm; box-sizing: border-box; width: 100%;` (adding `.page-break` on page 2+). This guarantees exact 1 cm margins on the top, bottom, right, and left of EVERY single page, regardless of browser print dialog settings.
> 2. **Elimination of Random Empty Gaps & Pagination Balance**:
>    - NEVER place `break-inside: avoid !important` on outer section containers (`.question-block`), as this causes Chromium to shove the entire section to the next page, leaving massive voids. Only place `break-inside: avoid !important` on individual question items (`.mcq-box`, `.step-box`, `.app-box`, table rows).
>    - Balance questions across pages (typically exactly 2 pages for standard exams):
>      - Page 1: Official Header + Subtitle + Question 1 (MCQ) + Question 2 (True/False).
>      - Page 2: Question 3 (Equations/Grammar) + Question 4 (Applied) + Footer.
> 3. **Subheaders & Answer Key Titles**:
>    - NEVER include recurring subheaders like `تابع : ...` at the top of pages to save valuable vertical space.
>    - In the PDF header of the Answer Key, always label it `[ نموذج الإجابة ]` (never `[ نموذج الإجابة فقط ]` or `[ نموذج الإجابة الرسمي ]`).
>    - In the Answer Key footer, use `تم بحمد الله • نموذج الإجابة`.
>    - In the Question Paper footer, use `انتهت الأسئلة • موادي تتمنى لكم التوفيق والنجاح`.
> 4. **Answer Key Conciseness**:
>    - Answer Key PDFs must strictly contain concise approved answers and steps only without long theoretical dissertation or lecture explanations ("دون الشرح"), ensuring the document fits perfectly without spilling into extra pages.
> 5. **MCQ Options Border Separation in RTL**:
>    - In RTL MCQ option grids, separate options using `border-right: 1px solid #cbd5e1;` on items where `index !== 0` to ensure the separator line appears correctly between option (أ) and (ب).
>    - MCQ option letters must be styled inside circular badges showing (أ، ب، ج، د).
> 6. **Explanations Scope (حصر الشرح في الرياضيات فقط)**:
>    - Explanations (الشرح والتوضيح) must ONLY be included in Mathematics exams (مادة الرياضيات فقط).
>    - For all other subjects (اللغة العربية / لغتي، الدراسات الاجتماعية، العلوم، اللغة الإنجليزية، إلخ), strictly provide the approved correct answer only without theoretical dissertations or explanatory paragraphs (الاكتفاء بالإجابة الصحيحة المعتمدة فقط دون أي شرح نظري إضافي).
> 7. **Grammatical Phrasing - Strictly Masculine Voice (صيغة المذكر فقط دائماً في كل الاختبارات)**:
>    - Always use the masculine imperative and phrasing exclusively across all questions, prompts, and exams:
>      - Use `صِل` (never `صِل/ي` or `صلي`).
>      - Use `قارن` (never `قارني`).
>      - Use `اختر` (never `اختار/ي` or `اختاري`).
>      - Use `ضع` (never `ضع/ي` or `ضعي`).
>      - Use `أكمل` (never `أكمل/ي` or `أكملي`).
>      - Use `اكتب` (never `اكتبي` or `اكتب/ي`).
>      - Use `حدد` (never `حددي`).
>      - Use `احسب` (never `احسبي`).
> 8. **MCQ Correct Answer Presentation (حظر شارة أو نص 'الإجابة الصحيحة' في شريط السؤال)**:
>    - NEVER add an answer badge, box, or text like `الإجابة الصحيحة : ...` in the MCQ question bar or header, whether on screen or in PDF export.
>    - The correct answer in MCQ is EXCLUSIVELY revealed by highlighting the correct option itself (green badge + light green background `#dcfce7` + dark green text `#15803d`) in the options row.
> 9. **Official Exam Header Standards (ترويسة الاختبار الرسمية وتطابق اسم المادة بدقة مطلقة)**:
>    - Always use the official 3-column table header across all exams, both on screen via `<ExamHeader />` and in the PDF export.
>    - **STRICT HARMONIZATION OF SUBJECT & TITLE (تطابق اسم المادة وعنوان الاختبار بنسبة 100% دائماً)**:
>      - `المادة`: The exact subject name must be explicitly set (e.g., `الدراسات الاجتماعية` for Social Studies, `علوم` for Science, `الرياضيات` for Math, `لغتي` for Arabic, `اللغة الإنجليزية` for English) - NEVER leave it empty or defaulted.
>      - `الصف`: The exact grade must be explicitly set (e.g., `الرابع الابتدائي`, `الخامس الابتدائي`, `السادس الابتدائي`, `الأول المتوسط`, `الثاني المتوسط`, `الثالث المتوسط`).
>      - `الزمن`: (e.g., `......` or `٤٥ دقيقة` or `ساعة ونصف`).
>      - `pageId`: Must ALWAYS be passed explicitly (e.g., `pageId="social-g9-m1"`) to prevent any localStorage cross-exam cache contamination.
>      - Middle Title (`defaultTitle` / `middleTitle`): MUST strictly match the exact subject name:
>        - For Social Studies: `اختبار مادة الدراسات الاجتماعية: الفترة الأولى العام الدراسي 1448 هـ` (NEVER copy "العلوم" or any other subject).
>        - For Science: `اختبار مادة العلوم: الفترة الأولى العام الدراسي 1448 هـ`.
>        - For Arabic: `اختبار مادة لغتي: الفترة الأولى العام الدراسي 1448 هـ`.
>        - For Math: `اختبار مادة الرياضيات: الفترة الأولى العام الدراسي 1448 هـ`.
>        - For English: `اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ`.
>        - Always include `coloredTitlePart="الفترة الأولى"` (rendered in red with underline).
>      - Center Cell: Vision 2030 & Ministry Logo (`/loog.png`) centered above the exam title.
>      - Right Cell: المملكة العربية السعودية / وزارة التعليم / إدارة تعليم ......... / مدرسة ....................
> 10. **True/False Questions Presentation (حظر كتابة كلمتي 'صح' أو 'خطأ' بجانب الرمز - الاكتفاء بالرمز فقط)**:
>    - In all True/False questions (صح أو خطأ) across all exams (both on screen and in PDF export), NEVER display the word `صح` or `خطأ` next to the symbol.
>    - Strictly and exclusively display the symbol inside parentheses: `( ✓ )` for true, and `( ✗ )` for false (never `صح ( ✓ )` or `خطأ ( ✗ )`).
> 11. **Exam Ending Footer Note (إلزامية عبارة 'انتهت الأسئلة • موادي تتمنى لكم التوفيق والنجاح' في نهاية جميع الاختبارات)**:
>    - Always include the official closing footer note at the very end of every exam and quiz, both on screen inside the main container and in the PDF export:
>      ```tsx
>      {/* Footer Note */}
>      <div
>        style={{
>          marginTop: "32px",
>          paddingTop: "12px",
>          borderTop: "1px dashed #cbd5e1",
>          textAlign: "center",
>          fontSize: "14px",
>          fontWeight: "bold",
>          color: "#64748b",
>        }}
>      >
>        انتهت الأسئلة • موادي تتمنى لكم التوفيق والنجاح
>      </div>
>      ```
> 12. **Preserving Existing Exams & Incrementing Model Numbers (`1`, `2`, `3`...) (حظر استبدال المواضيع السابقة دائماً):**
>    - NEVER overwrite, replace, or remove an existing exam file or its button (`1`) in `src/routes/index.tsx` when adding a new exam for the same grade, subject, and period.
>    - Always check `src/routes/index.tsx` first: if model `1` already exists in that cell (e.g., `اختبار الفترة 2` with `badgeLabel: "1"`), keep the existing model and file 100% untouched, create a new distinct route file (e.g., `math-g9-p2.tsx`), and add a new entry immediately after it with `badgeLabel: "2"` (or `"3"`, ...) so buttons appear side-by-side (`1` `2` `3`).
<!-- RULE:END -->

