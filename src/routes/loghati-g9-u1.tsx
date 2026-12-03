import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { ExamHeader } from "../components/ExamHeader";

export const Route = createFileRoute("/loghati-g9-u1")({
  head: () => ({
    meta: [
      { title: "اختبار الوحدة الأولى: حقوق وواجبات - لغتي الخالدة ثالث متوسط" },
      { name: "description", content: "اختبار الوحدة الأولى حقوق وواجبات في مادة لغتي الخالدة للصف الثالث المتوسط - الفصل الدراسي الأول معتمد من حلول الكتاب المدرسي" },
    ],
  }),
  component: LoghatiG9U1Page,
});

/* =========================================
   1. DATA & HELPERS
   ========================================= */

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
};

// السؤال الأول: فهم المقروء والتحليل القرائي والأدبي (٧ فقرات)
const readingQuestions = [
  {
    id: 1,
    questionText: "١/ في قوله تعالى: {وَقَضَى رَبُّكَ أَلاَّ تَعْبُدُواْ إِلاَّ إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا}، اقترن الأمر بالإحسان إلى الوالدين بعبادة الله تعالى لـ :",
    options: [
      "التيسير والتخفيف على الأبناء",
      "بيان عظم حق الوالدين وفضلهما بعد حق الله عز وجل",
      "تخصيص البر بمرحلة الشيخوخة فقط",
      "وجوب طاعة الوالدين حتى لو أمرا بشرك",
    ],
    correctAnswer: "بيان عظم حق الوالدين وفضلهما بعد حق الله عز وجل",
    explanation: "اقترن بر الوالدين بإفراد الله تعالى بالعبادة لبيان عظم حقهما ومنزلتهما، فالوالدان هما سبب الوجود والرعاية والتربية في الصغر بعد فضل الله الخالق المنعم.",
  },
  {
    id: 2,
    questionText: "٢/ في قوله تعالى: {إِنَّ الْمُبَذِّرِينَ كَانُواْ إِخْوَانَ الشَّيَاطِينِ}، المقصود بـ «المبذرين» هم :",
    options: [
      "الذين ينفقون أموالهم في غير حق وفي معصية وإسراف",
      "الذين يبخلون بأموالهم ولا ينفقونها في وجوه الخير",
      "الذين يطلبون الرزق بالوسائل المشروعة والعمل الشريف",
      "الذين يتوسطون في الإنفاق بين البخل الشديد والإسراف",
    ],
    correctAnswer: "الذين ينفقون أموالهم في غير حق وفي معصية وإسراف",
    explanation: "التبذير هو تفريق المال وإنفاقه في غير وجه حق أو في المعاصي والإسراف المنهي عنه، ولذلك شبههم الله بإخوان الشياطين في الفساد وقبح الفعل وملازمتهم للشر.",
  },
  {
    id: 3,
    questionText: "٣/ المعنى البلاغي الحقيقي لقوله تعالى: {وَلا تَجْعَلْ يَدَكَ مَغْلُولَةً إِلَى عُنُقِكَ وَلا تَبْسُطْهَا كُلَّ الْبَسْطِ} هو :",
    options: [
      "الأمر بوضع اليدين على الصدر في الصلاة بخشوع",
      "الدعوة إلى التوسط والاعتدال في الإنفاق ونبذ الشح والإسراف",
      "النهي عن مساعدة الفقراء والمساكين والأقارب",
      "التحذير من ربط الأيدي بالسلاسل أثناء العمل الشاق",
    ],
    correctAnswer: "الدعوة إلى التوسط والاعتدال في الإنفاق ونبذ الشح والإسراف",
    explanation: "تصوير فني بديع ينهى عن البخل الشديد (اليد المغلولة إلى العنق كالمقيد) وعن الإسراف المفرط (بسط اليد كلها بلا حساب)، والأمر بالتزام منهج التوسط والاعتدال الإسلامي.",
  },
  {
    id: 4,
    questionText: "٤/ في نص «دين الكريم» للمقنع الكندي، الغرض الحقيقي الذي استدان من أجله الشاعر هو :",
    options: [
      "إشباع رغباته الشخصية والترف والعيش الرغيد",
      "أداء حقوق قومه وعشيرته وكسب الحمد والثناء لهم",
      "منافسة تجار قريش في جمع الأموال واحتكار السلع",
      "شراء الخيول والأسلحة لحرب القبائل المجاورة",
    ],
    correctAnswer: "أداء حقوق قومه وعشيرته وكسب الحمد والثناء لهم",
    explanation: "كما صرح الشاعر بنفسه: «يعاتبني في الدين قومي وإنما ... ديوني في أشياء تكسبهم حمدا»، فقد تحمّل الديون لنصرة عشيرته وإكرام ضيوفهم وحفظ حقوقهم ورفعة مكانتهم.",
  },
  {
    id: 5,
    questionText: "٥/ استخدم الشاعر المقنع الكندي التعبير الخيالي في قوله: «وإن أكلوا لحمي وفرت لحومهم» ليدل على :",
    options: [
      "الأكل الحقيقي للحوم في الولائم والضيافات",
      "الكناية عن الغيبة والوقيعة في العرض، ومقابلته ذلك بالحلم والستر",
      "الصراع الجسدي والقتال بالسلاح بين أفراد القبيلة",
      "الجوع الشديد والفقر الذي حل بأهل البادية",
    ],
    correctAnswer: "الكناية عن الغيبة والوقيعة في العرض، ومقابلته ذلك بالحلم والستر",
    explanation: "تعبير بلاغي خيالي كنى به عن اغتيابهم له والطعن في عرضه؛ فقابل إساءتهم بحفظ أعراضهم ومقابلة السيئة بالحسنة وعفة اللسان وعدم مجاراتهم في الباطل.",
  },
  {
    id: 6,
    questionText: "٦/ الحائل الذي منع الشاب «سامي» في نص (الهمة العالية) من إكمال تعليمه النظامي هو :",
    options: [
      "عدم رغبته في متابعة الدراسة وتفضيل الراحة",
      "ضعف إمكانيات والده المادية والحاجة لمساندته والعمل معه",
      "إغلاق المدارس والمعاهد المهنية في قريته",
      "الانتقال إلى التجارة والاستثمار في الخارج",
    ],
    correctAnswer: "ضعف إمكانيات والده المادية والحاجة لمساندته والعمل معه",
    explanation: "بيّن النص القرائي أن ضعف إمكانيات والده المادية حال دون إكماله التعليم، فانضم إلى منجرة والده ليتعلم حرفة النجارة ويعمل بجد وإخلاص لمساندة أسرته.",
  },
  {
    id: 7,
    questionText: "٧/ مبدأ سامي في استقطاب الأيدي العاملة من الشباب المبتدئين ودعمهم وتدريبهم يدل على :",
    options: [
      "رغبته في منافسة كبار التجار واحتكار السوق لحسابه",
      "إيمانه بقاعدة «المؤمن منتج» وإحساسه بواجبه الأخلاقي والاجتماعي",
      "تقليل تكاليف الأجور والعمالة والربح السريع",
      "استغلال طاقات الشباب المبتدئين دون تدريب كافٍ",
    ],
    correctAnswer: "إيمانه بقاعدة «المؤمن منتج» وإحساسه بواجبه الأخلاقي والاجتماعي",
    explanation: "حرصه على استقطاب الشباب وتطوير قدراتهم ينبع من مبدأ عظيم (المؤمن منتج)، حيث عدّ نجاحه مسؤولية لفتح الآفاق لغيره ومساعدة الضعيف حتى يقوى.",
  },
];

// السؤال الثاني: الدروس اللغوية (الصنف اللغوي، الأسلوب اللغوي، الوظيفة النحوية، الرسم الإملائي) (٨ فقرات)
const grammarQuestions = [
  {
    id: 8,
    questionText: "٨/ اسم الفاعل من الفعل الثلاثي الأجوف «قَالَ» هو :",
    options: ["مَقُول", "قَائِل", "مِقْوَال", "قَائِلُونَ"],
    correctAnswer: "قَائِل",
    explanation: "يصاغ اسم الفاعل من الفعل الثلاثي على وزن (فاعِل)، وإذا كان الفعل ثلاثياً أجوف (وسطه ألف) قُلبت ألفه همزة مكسورة: قال ⟵ قائِل، صام ⟵ صائِم، نام ⟵ نائِم.",
  },
  {
    id: 9,
    questionText: "٩/ يصاغ اسم الفاعل من الفعل غير الثلاثي «تَكَاتَفَ» بالطريقة الآتية :",
    options: [
      "على وزن فاعل مباشرة (تَاكِف)",
      "على وزن مضارعه بإبدال حرف المضارعة ميماً مضمومة وكسر ما قبل الآخر (مُتَكَاتِف)",
      "بإبدال حرف المضارعة ميماً مضمومة وفتح ما قبل الآخر (مُتَكَاتَف)",
      "بإضافة ألف ممدودة بعد الحرف الأول فقط دون تغيير",
    ],
    correctAnswer: "على وزن مضارعه بإبدال حرف المضارعة ميماً مضمومة وكسر ما قبل الآخر (مُتَكَاتِف)",
    explanation: "قاعدة صوغ اسم الفاعل من غير الثلاثي: نأتي بمضارعه (يتكاتف) ثم نبدل حرف المضارعة ميماً مضمومة ونكسر الحرف قبل الأخير: (مُتَكَاتِف).",
  },
  {
    id: 10,
    questionText: "١٠/ الجملة التي تشتمل على «أسلوب قَسَم» استُخدم فيه حرف القَسَم المخصص للفظ الجلالة فقط هي :",
    options: [
      "أُقْسِمُ لأساعدنَّ المحتاجين والفقراء",
      "تَاللهِ لأقومَنَّ ببرِّ والديَّ وإكرامهما",
      "يَمِينَ اللهِ إنَّ الصدقَ منجاةٌ لصاحبه",
      "والذي نفسي بيده سأوفي بعهدي دائماً",
    ],
    correctAnswer: "تَاللهِ لأقومَنَّ ببرِّ والديَّ وإكرامهما",
    explanation: "حروف القسم هي (الواو، الباء، التاء). وحرف (التاء) يختص حصراً بالدخول على لفظ الجلالة (تاللهِ)، أما الأفعال والصيغ الأخرى فليست حروفاً.",
  },
  {
    id: 11,
    questionText: "١١/ أركان أسلوب القسم في جملة: «واللهِ إنَّ الحقَّ لمنصورٌ» مرتبةً هي :",
    options: [
      "المقسم به (الحق)، أداة القسم (إنّ)، جواب القسم (والله)",
      "أداة القسم (الواو)، المُقْسَم به (الله)، جواب القسم (إن الحق لمنصور)",
      "أداة القسم (اللام)، المقسم به (المنصور)، جواب القسم (إن الحق)",
      "أداة القسم (والله)، المقسم به (الحق)، جواب القسم (إن)",
    ],
    correctAnswer: "أداة القسم (الواو)، المُقْسَم به (الله)، جواب القسم (إن الحق لمنصور)",
    explanation: "يتكون أسلوب القسم من ثلاثة أركان أساسية: أداة القسم (حرف الواو)، والمُقْسَم به (لفظ الجلالة الله)، وجملة جواب القسم (إن الحق لمنصور).",
  },
  {
    id: 12,
    questionText: "١٢/ في جملة: «أَقْبَلَ الطالبُ إلى مدرستِهِ مُبْتَسِمًا»، إعراب كلمة «مُبْتَسِمًا» هو :",
    options: [
      "نعت مرفوع وعلامة رفعه الضمة الظاهرة",
      "مفعول به منصوب وعلامة نصبه الفتحة",
      "حال منصوبة وعلامة نصبها الفتحة الظاهرة على آخرها",
      "تمييز منصوب وعلامة نصبه الفتحة الظاهرة",
    ],
    correctAnswer: "حال منصوبة وعلامة نصبها الفتحة الظاهرة على آخرها",
    explanation: "«مبتسماً» اسم نكرة منصوب يبين هيئة صاحبه (الطالب وهو فاعل معرفة) وقت حدوث الفعل، ويصح جواباً لسؤال يبدأ بأداة الاستفهام «كيف؟».",
  },
  {
    id: 13,
    questionText: "١٣/ في جملة: «شَاهَدْتُ المصلينَ خَاشِعِينَ في صلاتهم»، صاحب الحال هو :",
    options: [
      "تاء الفاعل في الفعل (شاهدتُ)",
      "المصلينَ (وهو مفعول به اسم معرفة)",
      "خاشعين في صلاتهم",
      "ضمير مستتر تقديره هم",
    ],
    correctAnswer: "المصلينَ (وهو مفعول به اسم معرفة)",
    explanation: "الحال (خاشعين) تبين هيئة (المصلين) وقت المشاهدة، وصاحب الحال هنا هو المفعول به وهو اسم معرفة، وتطابقت الحال معه في التذكير والجمع والنصب بالياء.",
  },
  {
    id: 14,
    questionText: "١٤/ نوع الحال في قولنا: «وقفَ الإمامُ وَقَلْبُهُ خَاشِعٌ» هو :",
    options: [
      "حال مفردة",
      "حال جملة اسمية",
      "حال جملة فعلية",
      "شبه جملة (جار ومجرور)",
    ],
    correctAnswer: "حال جملة اسمية",
    explanation: "تتكون جملة الحال من مبتدأ (قلبه) وخبر (خاشع)، واقترنت بواو الحال، واشتملت على رابطين: واو الحال والضمير (الهاء) الذي يعود على صاحب الحال (الإمام).",
  },
  {
    id: 15,
    questionText: "١٥/ رُسمت الألف اللينة في آخر الفعل الثلاثي «دَعَا» قائمة (ا) لأن :",
    options: [
      "الفعل زاد على ثلاثة أحرف في ماضيه",
      "أصل الألف واو، بدليل مضارعه (يَدْعُو)",
      "أصل الألف ياء، بدليل مضارعه (يَدْعِي)",
      "ما قبل الألف حرف ساكن دائماً",
    ],
    correctAnswer: "أصل الألف واو، بدليل مضارعه (يَدْعُو)",
    explanation: "القاعدة الإملائية: ترسم الألف اللينة المتطرفة في الأفعال الثلاثية قائمة (ا) إذا كان أصلها واواً، ونعرف ذلك بالرجوع إلى الفعل المضارع (دعا ⟵ يدعو) أو إسناد تاء الفاعل (دعوتُ).",
  },
];

// السؤال الثالث: صح أو خطأ (٥ عبارات مع التعليل)
const trueFalseQuestions = [
  {
    id: 1,
    statement: "صاحب الحال في الجملة العربية يجب أن يكون اسماً نكرة دائماً كالحال .",
    isCorrect: false,
    symbol: "×",
    explanation: "خطأ (×) - صاحب الحال يجب أن يكون اسماً معرفة دائماً (فاعلاً أو مفعولاً به أو نائب فاعل)، بينما الحال الأصل فيها أن تكون اسماً نكرة منصوباً.",
  },
  {
    id: 2,
    statement: "يصاغ اسم الفاعل من الفعل غير الثلاثي «بَذَّرَ» على وزن (مُبَذِّر) بكسر ما قبل الآخر .",
    isCorrect: true,
    symbol: "✓",
    explanation: "صحيح (✓) - الفعل (بَذَّرَ) رباعي مضعف، نأتي بمضارعه (يُبَذِّرُ) ونبدل حرف المضارعة ميماً مضمومة مع كسر ما قبل الآخر فينتج (مُبَذِّر).",
  },
  {
    id: 3,
    statement: "يجوز دخول حرف القَسَم «التاء» على أي اسم ظاهر فيقال: (تَالرَّجُلِ، تَالمُعَلِّمِ) .",
    isCorrect: false,
    symbol: "×",
    explanation: "خطأ (×) - حرف القسم (التاء) حرف خاص يختص بالدخول على لفظ الجلالة فقط (تاللهِ)، ولا يجوز جره لغيره من الأسماء الظاهرة.",
  },
  {
    id: 4,
    statement: "تكتب الألف اللينة في آخر الفعل الثلاثي «قَضَى» على صورة ياء غير منقوطة لأن أصلها ياء .",
    isCorrect: true,
    symbol: "✓",
    explanation: "صحيح (✓) - يرجع أصل الألف في (قضى) إلى الياء، بدليل الفعل المضارع (يقضي)، والمصدر (قضاءً)، وإسناد تاء الفاعل (قَضَيْتُ).",
  },
  {
    id: 5,
    statement: "في قوله تعالى: {فَلاَ تَقُل لَّهُمَا أُفٍّ} نهي صريح عن أدنى مراتب التضجر والإساءة للوالدين .",
    isCorrect: true,
    symbol: "✓",
    explanation: "صحيح (✓) - «أُفٍّ» اسم فعل مضارع بمعنى أتضجر، والنهي عنها نهي عن أقل درجات الأذى، وهو يقتضي من باب أولى تحريم ما هو أعظم من ذلك كالنهر والاعتداء.",
  },
];

// السؤال الرابع: التطبيق اللغوي والتحليل الإعرابي والإملائي (٥ مسائل تطبيقية)
const appliedQuestions = [
  {
    id: 1,
    title: "صَوْغُ اسم الفاعل من الأفعال وبيان وزنه وطريقة صوغه",
    instruction: "صُغ اسم الفاعل من الأفعال الآتية، مع الضبط التام وبيان طريقة الصياغة : (سَجَدَ ، قَضَى ، اسْتَغْفَرَ ، أَنْفَقَ)",
    steps: [
      "١) سَجَدَ (ثلاثي مجرد) ⟵ سَاجِد (على وزن فَاعِل مباشرة).",
      "٢) قَضَى (ثلاثي معتل الآخر / ناقص) ⟵ قَاضٍ في حالة الرفع والجر، أو القَاضِي بالمعرفة (على وزن فَاعٍ / الفَاعِل).",
      "٣) اسْتَغْفَرَ (سداسي غير ثلاثي) ⟵ مضارعه (يَسْتَغْفِرُ) ⟵ مُسْتَغْفِر (بإبدال ياء المضارعة ميماً مضمومة وكسر ما قبل الآخر).",
      "٤) أَنْفَقَ (رباعي غير ثلاثي) ⟵ مضارعه (يُنْفِقُ) ⟵ مُنْفِق (بميم مضمومة وكسر الفاء).",
    ],
    finalAnswer: "الأسماء المشتقة: (سَاجِد ، قَاضٍ / القَاضِي ، مُسْتَغْفِر ، مُنْفِق)",
    explanation: "يصاغ اسم الفاعل من الثلاثي على وزن (فاعِل)، ومن غير الثلاثي على صورة مضارعه بإبدال حرف المضارعة ميماً مضمومة وكسر ما قبل الآخر.",
  },
  {
    id: 2,
    title: "تحليل أركان أسلوب القسم في الآية الكريمة",
    instruction: "حدِّد أركان أسلوب القسم الثلاثة في قوله تعالى: {وَالْعَصْرِ (١) إِنَّ الإِنسَانَ لَفِي خُسْرٍ (٢)} موضحاً المؤكدات :",
    steps: [
      "الركن الأول (أداة القسم): حرف الواو (واو القسم، وهي حرف جر وقسم).",
      "الركن الثاني (المُقْسَم به): «العَصْرِ» (الدهر والزمان، وهو اسم مجرور بواو القسم).",
      "الركن الثالث (جواب القسم): الجملة الاسمية «إِنَّ الإِنسَانَ لَفِي خُسْرٍ».",
      "المؤكدات في جواب القسم: أُكِّدت الجملة بمؤكدين هما: الحرف الناسخ (إِنَّ)، واللام المزحلقة (لَفِي).",
    ],
    finalAnswer: "الأداة: الواو | المقسم به: العصر | جواب القسم: إن الإنسان لفي خسر (مؤكد بإنّ واللام)",
    explanation: "أقسم الله تعالى بالعصر لبيان أهمية الوقت في حياة الإنسان، وجاء جواب القسم جملة اسمية مؤكدة بإنّ واللام للدلالة على ثبوت المعنى وشموله.",
  },
  {
    id: 3,
    title: "استخراج الحال وصاحبها وتحديد نوعها وإعرابها",
    instruction: "عيّن الحال وصاحبها وبيّن نوعها وإعرابها في الجملة: «أَقْبَلَ المُعَلِّمُونَ يَشْرَحُونَ الدَّرْسَ بِهِمَّةٍ» :",
    steps: [
      "١) صاحب الحال: «المُعَلِّمُونَ» (وهو فاعل مرفوع بالواو لأنه جمع مذكر سالم، اسم معرفة).",
      "٢) الحال: الجملة الفعلية «يَشْرَحُونَ الدَّرْسَ».",
      "٣) نوع الحال: حال جملة فعلية.",
      "٤) إعراب جملة الحال: يشرحون: فعل مضارع مرفوع بثبوت النون، وواو الجماعة ضمير متصل فاعل، والدرس: مفعول به، والجملة الفعلية (يشرحون) في محل نصب حال.",
      "٥) الرابط في جملة الحال: ضمير واو الجماعة في (يشرحون) الذي يعود على صاحب الحال (المعلمون).",
    ],
    finalAnswer: "صاحب الحال: المعلمون (معرفة) | الحال: جملة (يشرحون) | نوعها: جملة فعلية في محل نصب",
    explanation: "الجمل بعد المعارف أحوال، وقد جاءت جملة (يشرحون) بعد اسم معرفة (المعلمون) واشتملت على ضمير يربطها بصاحب الحال وطابقته في الجمع والتذكير.",
  },
  {
    id: 4,
    title: "التفكير الناقد وتصويب الأخطاء النحوية في جملة الحال (من الكتاب المدرسي)",
    instruction: "حلل الجملتين الآتيتين واستدل على الخطأ النحوي فيهما مع التصويب والتعليل: ١) «شُوهِدَ مَرِيضٌ صَابِرًا» ، ٢) «سَمِعَ المُصَلِّي خُطْبَةَ الجُمُعَةِ مُنْتَبِهِينَ» :",
    steps: [
      "الجملة الأولى («شُوهِدَ مَرِيضٌ صَابِرًا»):",
      "⟵ الخطأ: مجيء صاحب الحال (مريض) اسماً نكرة غير مخصصة.",
      "⟵ التصويب: «شُوهِدَ المَرِيضُ صَابِرًا» (أو: شوهد مريضُ المستشفى صابراً).",
      "⟵ التعليل: الأصل والقاعدة أن يكون صاحب الحال اسماً معرفة وليس نكرة.",
      "الجملة الثانية («سَمِعَ المُصَلِّي خُطْبَةَ الجُمُعَةِ مُنْتَبِهِينَ»):",
      "⟵ الخطأ: عدم مطابقة الحال (منتبهين - جمع) لصاحبها (المصلي - مفرد).",
      "⟵ التصويب: «سَمِعَ المُصَلِّي خُطْبَةَ الجُمُعَةِ مُنْتَبِهًا» (أو: سَمِعَ المُصَلُّونَ خطبة الجمعة مُنْتَبِهِينَ).",
      "⟵ التعليل: يجب أن تطابق الحال صاحبها في العدد (الإفراد أو التثنية أو الجمع) والتذكير والتأنيث.",
    ],
    finalAnswer: "التصويب: ١) «شوهد المريضُ صابراً» (التعريف) | ٢) «سمع المصلي خطبة الجمعة منتبهاً» (المطابقة)",
    explanation: "من الثوابت النحوية المقررة: ١- صاحب الحال اسم معرفة دائماً، ٢- الحال تطابق صاحبها في الإفراد والتذكير وفروعهما.",
  },
  {
    id: 5,
    title: "تعليل رسم الألف اللينة في أواخر الأفعال الثلاثية",
    instruction: "علل سبب كتابة الألف اللينة بالصورة التي رُسمت عليها في الأفعال الثلاثية الآتية: (رَجَا ، بَنَى ، عَفَا ، رَمَى) :",
    steps: [
      "١) «رَجَا»: رُسمت ألفاً قائمة (ا)؛ لأنها ثلاثية أصلها واو، والدليل بالمضارع: (يَرْجُو)، أو بالمصدر: (رَجَاءً).",
      "٢) «بَنَى»: رُسمت على صورة ياء غير منقوطة (ى)؛ لأنها ثلاثية أصلها ياء، والدليل بالمضارع: (يَبْنِي)، أو بتاء الفاعل: (بَنَيْتُ).",
      "٣) «عَفَا»: رُسمت ألفاً قائمة (ا)؛ لأنها ثلاثية أصلها واو، والدليل بالمضارع: (يَعْفُو)، أو بالمصدر: (عَفْوًا).",
      "٤) «رَمَى»: رُسمت على صورة ياء غير منقوطة (ى)؛ لأنها ثلاثية أصلها ياء، والدليل بالمضارع: (يَرْمِي)، أو بتاء الفاعل: (رَمَيْتُ).",
    ],
    finalAnswer: "الألف القائمة (رجا، عفا): أصلها واو (يرجو، يعفو) | الألف على صورة ياء (بنى، رمى): أصلها ياء (يبني، يرمي)",
    explanation: "في الفعل الثلاثي: إذا كان أصل الألف واواً رُسمت قائمة (ا)، وإذا كان أصلها ياءً رُسمت على صورة ياء غير منقوطة (ى). وتُعرف الواو والياء من: الفعل المضارع، أو المصدر، أو إسناد تاء الفاعل المتحركة.",
  },
];

/* =========================================
   2. MAIN COMPONENT
   ========================================= */

function LoghatiG9U1Page() {
  const [readingState, setReadingState] = useState<Record<number, boolean>>({});
  const [grammarState, setGrammarState] = useState<Record<number, boolean>>({});
  const [tfState, setTfState] = useState<Record<number, boolean>>({});
  const [appliedState, setAppliedState] = useState<Record<number, boolean>>({});

  const [showExplanations, setShowExplanations] = useState(false);

  const toggleReading = (id: number) => {
    setReadingState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleGrammar = (id: number) => {
    setGrammarState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleTF = (id: number) => {
    setTfState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleApplied = (id: number) => {
    setAppliedState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Professional Questions-Only PDF Export Handler
  const handleDownloadPdf = () => {
    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "none";
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (!doc) return;

    // Read any custom edited header values from live DOM or localStorage if available
    const getHeaderVal = (id: string, fallback: string) => {
      if (typeof window !== "undefined") {
        const domEl = document.getElementById(`editable-header-v2-loghati-g9-u1-${id}`);
        if (domEl && domEl.innerHTML && domEl.innerHTML.trim()) {
          return domEl.innerHTML;
        }
        return localStorage.getItem(`editable-header-v2-loghati-g9-u1-${id}`) || fallback;
      }
      return fallback;
    };
    const r1 = getHeaderVal("r1", "المملكة العربية السعودية");
    const r2 = getHeaderVal("r2", "وزارة التعليم");
    const r3 = getHeaderVal("r3", "إدارة تعليم .........");
    const r4 = getHeaderVal("r4", "مدرسة ....................");
    const m1 = getHeaderVal("m1", 'اختبار الوحدة الأولى : <span style="color: red;">حقوق وواجبات</span> لغتي الخالدة - ثالث متوسط');
    const l1 = getHeaderVal("l1", "المادة: لغتي الخالدة");
    const l2 = getHeaderVal("l2", "الصف: الثالث المتوسط");
    const l3 = getHeaderVal("l3", "الزمن: ساعة ونصف");

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="utf-8" />
        <title>اختبار-الوحدة-الأولى-حقوق-وواجبات-لغتي-ثالث-متوسط</title>
        <style>
          @page {
            size: A4 portrait;
            margin: 0;
          }
          * {
            box-sizing: border-box;
          }
          html, body {
            margin: 0;
            padding: 0;
            font-family: Calibri, sans-serif;
            font-size: 13.5px;
            color: #000000;
            background: #ffffff;
            line-height: 1.25;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .page-container {
            box-sizing: border-box;
            width: 100%;
            max-width: 100%;
            margin: 0;
            border: none;
            padding: 10mm;
            background: #ffffff;
          }
          .page-break {
            page-break-before: always;
            break-before: page;
          }
          .question-block {
            margin-bottom: 4px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
          }
          .header-table td {
            border: 1px solid #000;
            padding: 2.5px 5px;
            text-align: center;
            font-weight: bold;
            font-size: 13px;
          }
          .section-title {
            background: #f1f5f9;
            border: 1.5px solid #000;
            padding: 3px 6px;
            font-weight: bold;
            font-size: 14px;
            color: #000000;
            margin: 3px 0 3px 0;
          }
          .mcq-box {
            border: 1.5px solid #000;
            margin-bottom: 2.5px;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          .mcq-header {
            background: #f8fafc;
            padding: 2.5px 6px;
            font-weight: bold;
            font-size: 13px;
            border-bottom: 1px solid #000;
            color: #000000;
          }
          .mcq-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            background: #ffffff;
          }
          .mcq-opt {
            padding: 2px 4px;
            text-align: center;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 4px;
            font-size: 13px;
            font-weight: normal;
            direction: rtl;
          }
          .mcq-circle {
            width: 16px;
            height: 16px;
            min-width: 16px;
            min-height: 16px;
            border-radius: 50%;
            border: 1.5px solid #000000;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-family: Calibri, sans-serif;
            font-size: 11px;
            font-weight: bold;
            color: #000000;
            line-height: 1;
            flex-shrink: 0;
            background: #ffffff;
            box-sizing: border-box;
          }
          .tf-table {
            border: 1.5px solid #000;
            margin-bottom: 3px;
          }
          .tf-table td {
            border-bottom: 1px solid #cbd5e1;
            padding: 3px 6px;
            font-size: 13px;
            font-weight: bold;
          }
          .app-box {
            border: 1.5px solid #000;
            border-radius: 4px;
            padding: 3px 6px;
            margin-bottom: 3px;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          .write-line {
            border-bottom: 1px dotted #94a3b8;
            height: 18px;
            margin-top: 2px;
          }
        </style>
      </head>
      <body>
        <!-- ==================== PAGE 1 ==================== -->
        <div class="page-container">
          <!-- Official Exam Header -->
          <table class="header-table" style="margin-bottom: 4px;">
            <tbody>
              <tr>
                <td style="width: 25%;" rowspan="3">
                  <div>${r1}</div>
                  <div>${r2}</div>
                  <div>${r3}</div>
                  <div>${r4}</div>
                </td>
                <td style="width: 50%;" rowspan="3">
                  <img src="/loog.png" alt="Vision 2030" style="display: block; margin: 0 auto 2px auto; max-width: 85px; height: auto;" />
                  <div style="text-decoration: underline; font-size: 13.5px;">
                    ${m1}
                  </div>
                </td>
                <td style="width: 25%; text-align: right;">${l1}</td>
              </tr>
              <tr>
                <td style="text-align: right;">${l2}</td>
              </tr>
              <tr>
                <td style="text-align: right;">${l3}</td>
              </tr>
            </tbody>
          </table>

          <!-- Subtitle -->
          <div style="text-align: center; margin-bottom: 4px;">
            <p style="font-size: 13.5px; font-weight: bold; color: #000000; margin: 0;">
              نستعن بالله ثم نبدأ بالإجابة على الأسئلة التالية
            </p>
          </div>

          <!-- Section 1: Reading Comprehension & Literature (7 items) -->
          <div class="question-block">
            <div class="section-title">السؤال الأول : فهم المقروء والتحليل القرائي والأدبي (اختر الإجابة الصحيحة) :</div>
            ${readingQuestions.map(q => `
              <div class="mcq-box">
                <div class="mcq-header">${q.questionText}</div>
                <div class="mcq-grid">
                  ${q.options.map((opt, i) => `
                    <div class="mcq-opt" style="${i !== 0 ? 'border-right: 1px solid #cbd5e1;' : ''}">
                      <span class="mcq-circle">${['أ', 'ب', 'ج', 'د'][i]}</span>
                      <span>${opt}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Section 2: True / False (5 items) -->
          <div class="question-block" style="margin-top: 4px;">
            <div class="section-title">السؤال الثاني : ضع علامة (✓) أو (×) أمام ما يناسبها من عبارات :</div>
            <table class="tf-table">
              <tbody>
                ${trueFalseQuestions.map(q => `
                  <tr>
                    <td style="width: 82%;">${toArabicDigits(q.id)}- ${q.statement}</td>
                    <td style="width: 18%; text-align: center; border-right: 1.5px solid #000;">( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; )</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- ==================== PAGE 2 ==================== -->
        <div class="page-container page-break">
          <!-- Section 3: Grammar & Linguistic Lessons (8 items) -->
          <div class="question-block">
            <div class="section-title">السؤال الثالث : الدروس اللغوية والنحوية والإملائية (اختر الإجابة الصحيحة) :</div>
            ${grammarQuestions.map(q => `
              <div class="mcq-box">
                <div class="mcq-header">${q.questionText}</div>
                <div class="mcq-grid">
                  ${q.options.map((opt, i) => `
                    <div class="mcq-opt" style="${i !== 0 ? 'border-right: 1px solid #cbd5e1;' : ''}">
                      <span class="mcq-circle">${['أ', 'ب', 'ج', 'د'][i]}</span>
                      <span>${opt}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Section 4: Applied Linguistic & Syntactic Problems (5 items) -->
          <div class="question-block" style="margin-top: 4px;">
            <div class="section-title">السؤال الرابع : التطبيق اللغوي والتحليل الإعرابي والإملائي :</div>
            ${appliedQuestions.map(q => `
              <div class="app-box">
                <div style="font-weight: bold; font-size: 13px; margin-bottom: 2px;">${toArabicDigits(q.id)}) ${q.instruction}</div>
                <div class="write-line"></div>
                <div class="write-line"></div>
              </div>
            `).join('')}
          </div>

          <!-- Footer -->
          <div style="margin-top: 6px; padding-top: 4px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 12.5px; font-weight: bold; color: #64748b;">
            انتهت الأسئلة • مع تمنياتنا لكم بالتوفيق والنجاح
          </div>
        </div>
      </body>
      </html>
    `);
    doc.close();

    setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => {
        document.body.removeChild(iframe);
      }, 2000);
    }, 500);
  };

  // Professional Answer Key PDF Export Handler (Answers marked, without explanations)
  const handleDownloadAnswerKeyPdf = () => {
    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "none";
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (!doc) return;

    const getHeaderVal = (id: string, fallback: string) => {
      if (typeof window !== "undefined") {
        const domEl = document.getElementById(`editable-header-v2-loghati-g9-u1-${id}`);
        if (domEl && domEl.innerHTML && domEl.innerHTML.trim()) {
          return domEl.innerHTML;
        }
        return localStorage.getItem(`editable-header-v2-loghati-g9-u1-${id}`) || fallback;
      }
      return fallback;
    };
    const r1 = getHeaderVal("r1", "المملكة العربية السعودية");
    const r2 = getHeaderVal("r2", "وزارة التعليم");
    const r3 = getHeaderVal("r3", "إدارة تعليم .........");
    const r4 = getHeaderVal("r4", "مدرسة ....................");
    const m1 = getHeaderVal("m1", 'اختبار الوحدة الأولى : <span style="color: red;">حقوق وواجبات</span> لغتي الخالدة - ثالث متوسط');
    const l1 = getHeaderVal("l1", "المادة: لغتي الخالدة");
    const l2 = getHeaderVal("l2", "الصف: الثالث المتوسط");
    const l3 = getHeaderVal("l3", "الزمن: ساعة ونصف");

    const conciseAppliedAnswers = [
      {
        id: 1,
        instruction: "صُغ اسم الفاعل من الأفعال الآتية، مع الضبط التام وبيان طريقة الصياغة : (سَجَدَ ، قَضَى ، اسْتَغْفَرَ ، أَنْفَقَ)",
        answers: [
          "• سَجَدَ ⟵ سَاجِد (ثلاثي مجرد على وزن فَاعِل).",
          "• قَضَى ⟵ قَاضٍ / القَاضِي (ثلاثي معتل الآخر على وزن فَاعٍ / الفَاعِل).",
          "• اسْتَغْفَرَ ⟵ مُسْتَغْفِر (سداسي: إبدال ياء المضارعة ميماً مضمومة وكسر ما قبل الآخر).",
          "• أَنْفَقَ ⟵ مُنْفِق (رباعي: إبدال ياء المضارعة ميماً مضمومة وكسر ما قبل الآخر)."
        ]
      },
      {
        id: 2,
        instruction: "حدّد أركان أسلوب القَسَم الثلاثة في قوله تعالى: {وَالْعَصْرِ (١) إِنَّ الْإِنسَانَ لَفِي خُسْرٍ (٢)} موضحاً المؤكدات :",
        answers: [
          "• أداة القَسَم: حرف الواو (واو القسم). | المُقْسَم به: {الْعَصْرِ}.",
          "• جواب القَسَم: {إِنَّ الْإِنسَانَ لَفِي خُسْرٍ}. | المؤكدات: الحرف الناسخ (إنّ) ، واللام المزحلقة (لَفِي)."
        ]
      },
      {
        id: 3,
        instruction: "عيّن الحال وصاحبها وبيّن نوعها وإعرابها في الجملة: «أَقْبَلَ المُعَلِّمُونَ يَشْرَحُونَ الدَّرْسَ بِهِمَّةٍ» :",
        answers: [
          "• صاحب الحال: «المُعَلِّمُونَ» (اسم معرفة فاعل مرفوع بالواو).",
          "• الحال: جملة «يَشْرَحُونَ الدَّرْسَ» | نوعها: جملة فعلية | إعرابها: في محل نصب حال."
        ]
      },
      {
        id: 4,
        instruction: "حلل الجملتين الآتيتين واستدل على الخطأ النحوي فيهما مع التصويب والتعليل: ١) «شُوهِدَ مَرِيضٌ صَابِرًا» ، ٢) «سَمِعَ المُصَلِّي خُطْبَةَ الجُمُعَةِ مُنْتَبِهِينَ» :",
        answers: [
          "• تصويب الجملة الأولى: «شُوهِدَ المَرِيضُ صَابِرًا» (لأن صاحب الحال يجب أن يكون اسماً معرفة).",
          "• تصويب الجملة الثانية: «سَمِعَ المُصَلِّي خُطْبَةَ الجُمُعَةِ مُنْتَبِهًا» (لأن الحال يجب أن يطابق صاحب الحال في الإفراد)."
        ]
      },
      {
        id: 5,
        instruction: "علل سبب كتابة الألف اللينة بالصورة التي رُسمت عليها في الأفعال الثلاثية الآتية: (رَجَا ، بَنَى ، عَفَا ، رَمَى) :",
        answers: [
          "• «رَجَا ، عَفَا»: رُسمت ألفاً قائمة (ا) لأنها ثلاثية أصلها واو بدليل المضارع: (يَرْجُو ، يَعْفُو).",
          "• «بَنَى ، رَمَى»: رُسمت على صورة ياء غير منقوطة (ى) لأنها ثلاثية أصلها ياء بدليل المضارع: (يَبْنِي ، يَرْمِي)."
        ]
      }
    ];

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="utf-8" />
        <title>نموذج-إجابة-اختبار-الوحدة-الأولى-حقوق-وواجبات-لغتي-ثالث-متوسط</title>
        <style>
          @page {
            size: A4 portrait;
            margin: 0;
          }
          * {
            box-sizing: border-box;
          }
          html, body {
            margin: 0;
            padding: 0;
            font-family: Calibri, sans-serif;
            font-size: 13.5px;
            color: #000000;
            background: #ffffff;
            line-height: 1.25;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .page-container {
            box-sizing: border-box;
            width: 100%;
            max-width: 100%;
            margin: 0;
            border: none;
            padding: 10mm;
            background: #ffffff;
          }
          .page-break {
            page-break-before: always;
            break-before: page;
          }
          .question-block {
            margin-bottom: 4px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
          }
          .header-table td {
            border: 1px solid #000;
            padding: 2.5px 5px;
            text-align: center;
            font-weight: bold;
            font-size: 13px;
          }
          .section-title {
            background: #f1f5f9;
            border: 1.5px solid #000;
            padding: 3px 6px;
            font-weight: bold;
            font-size: 14px;
            color: #000000;
            margin: 3px 0 3px 0;
          }
          .mcq-box {
            border: 1.5px solid #000;
            margin-bottom: 2.5px;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
          .mcq-header {
            background: #f8fafc;
            padding: 2.5px 6px;
            font-weight: bold;
            font-size: 13px;
            border-bottom: 1px solid #000;
            color: #000000;
          }
          .mcq-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            background: #ffffff;
          }
          .mcq-opt {
            padding: 2px 4px;
            text-align: center;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 4px;
            font-size: 13px;
            font-weight: normal;
            direction: rtl;
          }
          .mcq-circle {
            width: 16px;
            height: 16px;
            min-width: 16px;
            min-height: 16px;
            border-radius: 50%;
            border: 1.5px solid #000000;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-family: Calibri, sans-serif;
            font-size: 11px;
            font-weight: bold;
            color: #000000;
            line-height: 1;
            flex-shrink: 0;
            background: #ffffff;
            box-sizing: border-box;
          }
          .mcq-circle-correct {
            background: #16a34a !important;
            color: #ffffff !important;
            border-color: #16a34a !important;
          }
          .opt-correct {
            background: #dcfce7 !important;
            font-weight: bold !important;
            color: #15803d !important;
          }
          .tf-table {
            border: 1.5px solid #000;
            margin-bottom: 3px;
          }
          .tf-table td {
            border-bottom: 1px solid #cbd5e1;
            padding: 3px 6px;
            font-size: 13px;
            font-weight: bold;
          }
          .app-box {
            border: 1.5px solid #000;
            border-radius: 4px;
            padding: 3px 6px;
            margin-bottom: 3px;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
        </style>
      </head>
      <body>
        <!-- ==================== PAGE 1 ==================== -->
        <div class="page-container">
          <!-- Official Exam Header -->
          <table class="header-table" style="margin-bottom: 4px;">
            <tbody>
              <tr>
                <td style="width: 25%;" rowspan="3">
                  <div>${r1}</div>
                  <div>${r2}</div>
                  <div>${r3}</div>
                  <div>${r4}</div>
                </td>
                <td style="width: 50%;" rowspan="3">
                  <img src="/loog.png" alt="Vision 2030" style="display: block; margin: 0 auto 2px auto; max-width: 85px; height: auto;" />
                  <div style="text-decoration: underline; font-size: 13.5px;">
                    ${m1}
                  </div>
                  <div style="color: #16a34a; font-weight: bold; font-size: 13px; margin-top: 1px;">
                    [ نموذج الإجابة ]
                  </div>
                </td>
                <td style="width: 25%; text-align: right;">${l1}</td>
              </tr>
              <tr>
                <td style="text-align: right;">${l2}</td>
              </tr>
              <tr>
                <td style="text-align: right;">${l3}</td>
              </tr>
            </tbody>
          </table>

          <!-- Subtitle -->
          <div style="text-align: center; margin-bottom: 4px;">
            <p style="font-size: 13.5px; font-weight: bold; color: #000000; margin: 0;">
              نستعن بالله ثم نبدأ بالإجابة على الأسئلة التالية
            </p>
          </div>

          <!-- Section 1: Reading Comprehension & Literature (7 items) - Answers Marked -->
          <div class="question-block">
            <div class="section-title">السؤال الأول : فهم المقروء والتحليل القرائي والأدبي (اختر الإجابة الصحيحة) :</div>
            ${readingQuestions.map(q => `
              <div class="mcq-box">
                <div class="mcq-header">${q.questionText}</div>
                <div class="mcq-grid">
                  ${q.options.map((opt, i) => {
                    const isCorrect = opt === q.correctAnswer;
                    return `
                      <div class="mcq-opt ${isCorrect ? 'opt-correct' : ''}" style="${i !== 0 ? 'border-right: 1px solid #cbd5e1;' : ''}">
                        <span class="mcq-circle ${isCorrect ? 'mcq-circle-correct' : ''}">${['أ', 'ب', 'ج', 'د'][i]}</span>
                        <span>${opt}</span>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Section 2: True / False (5 items) - Answers Marked -->
          <div class="question-block" style="margin-top: 4px;">
            <div class="section-title">السؤال الثاني : ضع علامة (✓) أو (×) أمام ما يناسبها من عبارات :</div>
            <table class="tf-table">
              <tbody>
                ${trueFalseQuestions.map(q => `
                  <tr>
                    <td style="width: 82%;">${toArabicDigits(q.id)}- ${q.statement}</td>
                    <td style="width: 18%; text-align: center; border-right: 1.5px solid #000; font-weight: bold; font-size: 14px;">
                      ( <span style="color: ${q.isCorrect ? '#16a34a' : '#dc2626'};">${q.symbol}</span> )
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- ==================== PAGE 2 ==================== -->
        <div class="page-container page-break">
          <!-- Section 3: Grammar & Linguistic Lessons (8 items) - Answers Marked -->
          <div class="question-block">
            <div class="section-title">السؤال الثالث : الدروس اللغوية والنحوية والإملائية (اختر الإجابة الصحيحة) :</div>
            ${grammarQuestions.map(q => `
              <div class="mcq-box">
                <div class="mcq-header">${q.questionText}</div>
                <div class="mcq-grid">
                  ${q.options.map((opt, i) => {
                    const isCorrect = opt === q.correctAnswer;
                    return `
                      <div class="mcq-opt ${isCorrect ? 'opt-correct' : ''}" style="${i !== 0 ? 'border-right: 1px solid #cbd5e1;' : ''}">
                        <span class="mcq-circle ${isCorrect ? 'mcq-circle-correct' : ''}">${['أ', 'ب', 'ج', 'د'][i]}</span>
                        <span>${opt}</span>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Section 4: Applied Linguistic & Syntactic Problems (5 items) - Concise Approved Answers -->
          <div class="question-block" style="margin-top: 4px;">
            <div class="section-title">السؤال الرابع : التطبيق اللغوي والتحليل الإعرابي والإملائي :</div>
            ${conciseAppliedAnswers.map(q => `
              <div class="app-box">
                <div style="font-weight: bold; font-size: 13px; margin-bottom: 2px;">${toArabicDigits(q.id)}) ${q.instruction}</div>
                <div style="padding: 2.5px 5px; background: #f0fdf4; border: 1px solid #86efac; border-radius: 3px; font-size: 12px; color: #0f172a; line-height: 1.3;">
                  ${q.answers.map(a => `<div style="margin-bottom: 1.5px;">${a}</div>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Footer -->
          <div style="margin-top: 6px; padding-top: 4px; border-top: 1px dashed #cbd5e1; text-align: center; font-size: 12.5px; font-weight: bold; color: #64748b;">
            تم بحمد الله • نموذج الإجابة
          </div>
        </div>
      </body>
      </html>
    `);
    doc.close();

    setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => {
        document.body.removeChild(iframe);
      }, 2500);
    }, 450);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        padding: "24px 16px 80px 16px",
        fontFamily: "Calibri, sans-serif",
        fontSize: "15.5px",
        color: "#000000",
      }}
      dir="rtl"
    >
      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Floating Download Answer Key PDF Button (Green Arrow, positioned directly above Blue Button) */}
      <button
        onClick={handleDownloadAnswerKeyPdf}
        title="تحميل نموذج الإجابة (PDF)"
        className="no-print"
        style={{
          position: "fixed",
          bottom: "288px",
          right: "16px",
          zIndex: 50,
          width: "46px",
          height: "46px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          border: "1.5px solid #cbd5e1",
          borderRadius: "50%",
          boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
          cursor: "pointer",
          transition: "all 0.2s ease-in-out",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#f0fdf4";
          e.currentTarget.style.borderColor = "#86efac";
          e.currentTarget.style.transform = "scale(1.05)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#ffffff";
          e.currentTarget.style.borderColor = "#cbd5e1";
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        <div
          style={{
            width: "26px",
            height: "26px",
            background: "#16a34a",
            border: "2px solid #000000",
            borderRadius: "2px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          ↓
        </div>
      </button>

      {/* Floating Download Questions PDF Button (Blue Arrow Icon) */}
      <button
        onClick={handleDownloadPdf}
        title="تحميل نموذج الأسئلة (PDF)"
        className="no-print"
        style={{
          position: "fixed",
          bottom: "228px",
          right: "16px",
          zIndex: 50,
          width: "46px",
          height: "46px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          border: "1.5px solid #cbd5e1",
          borderRadius: "50%",
          boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
          cursor: "pointer",
          transition: "all 0.2s ease-in-out",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#f0f9ff";
          e.currentTarget.style.borderColor = "#7dd3fc";
          e.currentTarget.style.transform = "scale(1.05)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#ffffff";
          e.currentTarget.style.borderColor = "#cbd5e1";
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        <div
          style={{
            width: "26px",
            height: "26px",
            background: "#0284c7",
            border: "2px solid #000000",
            borderRadius: "2px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          ↓
        </div>
      </button>

      {/* Floating Explanations Toggle Button (Lamp Icon Only, positioned directly above AudioPlayer toggle) */}
      <button
        onClick={() => setShowExplanations(!showExplanations)}
        className="no-print"
        title={showExplanations ? "إخفاء كافة الشروحات" : "كشف كافة الشروحات والإجابات"}
        style={{
          position: "fixed",
          bottom: "168px",
          right: "16px",
          zIndex: 50,
          width: "46px",
          height: "46px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: showExplanations ? "#fef3c7" : "#ffffff",
          border: showExplanations ? "2px solid #f59e0b" : "1.5px solid #cbd5e1",
          borderRadius: "50%",
          boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
          cursor: "pointer",
          transition: "all 0.2s ease-in-out",
        }}
      >
        <span style={{ fontSize: "22px", filter: showExplanations ? "drop-shadow(0 0 4px #f59e0b)" : "none" }}>💡</span>
      </button>

      {/* Main Container */}
      <div
        style={{
          maxWidth: 920,
          margin: "0 auto",
          background: "#ffffff",
          padding: "32px 36px",
          border: "1px solid #e2e8f0",
          borderRadius: "8px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        }}
      >
        {/* Exam Header */}
        <ExamHeader
          pageId="loghati-g9-u1"
          subject="لغتي الخالدة"
          grade="الثالث المتوسط"
          time="ساعة ونصف"
          defaultTitle="اختبار الوحدة الأولى : حقوق وواجبات لغتي الخالدة - الصف الثالث المتوسط"
          coloredTitlePart="حقوق وواجبات"
        />

        {/* Subtitle */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <p
            style={{
              fontSize: "16px",
              fontWeight: "bold",
              color: "#000000",
              margin: 0,
            }}
          >
            نستعن بالله ثم نبدأ بالإجابة على الأسئلة التالية
          </p>
        </div>

        {/* -----------------------------------------------------------------
            السؤال الأول : فهم المقروء والتحليل القرائي والأدبي (٧ فقرات)
            ----------------------------------------------------------------- */}
        <div style={{ marginBottom: "24px" }}>
          <h2
            style={{
              color: "#000000",
              fontSize: "17.5px",
              fontWeight: "bold",
              marginBottom: "14px",
            }}
          >
            السؤال الأول : فهم المقروء والتحليل القرائي والأدبي (اختر الإجابة الصحيحة) :
          </h2>

          <div
            style={{
              border: "1.5px solid #000",
              borderRadius: "4px",
              overflow: "hidden",
            }}
          >
            {readingQuestions.map((q, qIndex) => {
              const isRevealed = !!readingState[q.id];
              return (
                <div
                  key={q.id}
                  style={{
                    borderBottom:
                      qIndex !== readingQuestions.length - 1 ? "1.5px solid #000" : "none",
                  }}
                >
                  <div
                    onClick={() => toggleReading(q.id)}
                    style={{
                      cursor: "pointer",
                      transition: "background-color 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#fafafa";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    {/* Question Title Header */}
                    <div
                      style={{
                        background: "#f1f5f9",
                        padding: "10px 16px",
                        fontWeight: "bold",
                        fontSize: "15.5px",
                        borderBottom: "1px solid #cbd5e1",
                      }}
                    >
                      {q.questionText}
                    </div>

                    {/* Options Row with Radio Circles */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: `repeat(${q.options.length}, 1fr)`,
                        background: "#ffffff",
                      }}
                    >
                      {q.options.map((opt, optIdx) => {
                        const isCorrect = opt === q.correctAnswer;
                        const isHighlighted = (isRevealed || showExplanations) && isCorrect;

                        return (
                          <div
                            key={opt}
                            style={{
                              padding: "10px 14px",
                              textAlign: "center",
                              borderRight:
                                optIdx !== 0 ? "1px solid #e2e8f0" : "none",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "8px",
                              fontWeight: isHighlighted ? "bold" : "normal",
                              color: isHighlighted ? "#15803d" : "#000000",
                              background: isHighlighted ? "#f0fdf4" : "transparent",
                              transition: "all 0.2s",
                            }}
                          >
                            <span
                              style={{
                                width: "22px",
                                height: "22px",
                                minWidth: "22px",
                                minHeight: "22px",
                                borderRadius: "50%",
                                border: isHighlighted
                                  ? "2px solid #16a34a"
                                  : "1.5px solid #000000",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background: isHighlighted ? "#16a34a" : "#ffffff",
                                color: isHighlighted ? "#ffffff" : "#000000",
                                fontSize: "13px",
                                fontWeight: "bold",
                                lineHeight: 1,
                                flexShrink: 0,
                                transition: "all 0.2s",
                              }}
                            >
                              {["أ", "ب", "ج", "د"][optIdx]}
                            </span>
                            <span style={{ fontSize: "15.5px" }}>{opt}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* -----------------------------------------------------------------
            السؤال الثاني : الدروس اللغوية والنحوية والإملائية (٨ فقرات)
            ----------------------------------------------------------------- */}
        <div style={{ marginBottom: "24px" }}>
          <h2
            style={{
              color: "#000000",
              fontSize: "17.5px",
              fontWeight: "bold",
              marginBottom: "14px",
            }}
          >
            السؤال الثاني : الدروس اللغوية والنحوية والإملائية (اختر الإجابة الصحيحة) :
          </h2>

          <div
            style={{
              border: "1.5px solid #000",
              borderRadius: "4px",
              overflow: "hidden",
            }}
          >
            {grammarQuestions.map((q, qIndex) => {
              const isRevealed = !!grammarState[q.id];
              return (
                <div
                  key={q.id}
                  style={{
                    borderBottom:
                      qIndex !== grammarQuestions.length - 1 ? "1.5px solid #000" : "none",
                  }}
                >
                  <div
                    onClick={() => toggleGrammar(q.id)}
                    style={{
                      cursor: "pointer",
                      transition: "background-color 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#fafafa";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    {/* Question Title Header */}
                    <div
                      style={{
                        background: "#f1f5f9",
                        padding: "10px 16px",
                        fontWeight: "bold",
                        fontSize: "15.5px",
                        borderBottom: "1px solid #cbd5e1",
                      }}
                    >
                      {q.questionText}
                    </div>

                    {/* Options Row with Radio Circles */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: `repeat(${q.options.length}, 1fr)`,
                        background: "#ffffff",
                      }}
                    >
                      {q.options.map((opt, optIdx) => {
                        const isCorrect = opt === q.correctAnswer;
                        const isHighlighted = (isRevealed || showExplanations) && isCorrect;

                        return (
                          <div
                            key={opt}
                            style={{
                              padding: "10px 14px",
                              textAlign: "center",
                              borderRight:
                                optIdx !== 0 ? "1px solid #e2e8f0" : "none",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "8px",
                              fontWeight: isHighlighted ? "bold" : "normal",
                              color: isHighlighted ? "#15803d" : "#000000",
                              background: isHighlighted ? "#f0fdf4" : "transparent",
                              transition: "all 0.2s",
                            }}
                          >
                            <span
                              style={{
                                width: "22px",
                                height: "22px",
                                minWidth: "22px",
                                minHeight: "22px",
                                borderRadius: "50%",
                                border: isHighlighted
                                  ? "2px solid #16a34a"
                                  : "1.5px solid #000000",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background: isHighlighted ? "#16a34a" : "#ffffff",
                                color: isHighlighted ? "#ffffff" : "#000000",
                                fontSize: "13px",
                                fontWeight: "bold",
                                lineHeight: 1,
                                flexShrink: 0,
                                transition: "all 0.2s",
                              }}
                            >
                              {["أ", "ب", "ج", "د"][optIdx]}
                            </span>
                            <span style={{ fontSize: "15.5px" }}>{opt}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Separator Line */}
        <div
          style={{
            borderBottom: "1.5px dotted #94a3b8",
            margin: "24px 0",
          }}
        />

        {/* -----------------------------------------------------------------
            السؤال الثالث : ضع علامة (✓) أو (×) أمام ما يناسبها من عبارات (٥ عبارات)
            ----------------------------------------------------------------- */}
        <div style={{ marginBottom: "24px" }}>
          <h2
            style={{
              color: "#000000",
              fontSize: "17.5px",
              fontWeight: "bold",
              marginBottom: "14px",
            }}
          >
            السؤال الثالث : ضع علامة (✓) أو (×) أمام ما يناسبها من عبارات :
          </h2>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              border: "1.5px solid #000",
            }}
          >
            <tbody>
              {trueFalseQuestions.map((q) => {
                const isRevealed = !!tfState[q.id];
                return (
                  <React.Fragment key={q.id}>
                    <tr
                      onClick={() => toggleTF(q.id)}
                      style={{
                        cursor: "pointer",
                        transition: "background-color 0.15s",
                        borderBottom: "1px solid #cbd5e1",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#f8fafc";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      {/* Statement Cell on the RIGHT */}
                      <td
                        style={{
                          padding: "10px 16px",
                          fontWeight: "bold",
                          fontSize: "15.5px",
                          color: "#0f172a",
                          width: "82%",
                        }}
                      >
                        {toArabicDigits(q.id)}- {q.statement}
                      </td>

                      {/* Bracket Cell on the LEFT */}
                      <td
                        style={{
                          width: "18%",
                          padding: "10px 16px",
                          textAlign: "center",
                          borderRight: "1.5px solid #000",
                          fontSize: "17px",
                          fontWeight: "bold",
                        }}
                      >
                        (
                        <span
                          style={{
                            display: "inline-block",
                            minWidth: "32px",
                            textAlign: "center",
                            color: isRevealed || showExplanations
                              ? q.isCorrect
                                ? "#16a34a"
                                : "#dc2626"
                              : "transparent",
                            fontWeight: "bold",
                            fontSize: "19px",
                            transition: "all 0.2s",
                          }}
                        >
                          {isRevealed || showExplanations ? q.symbol : " "}
                        </span>
                        )
                      </td>
                    </tr>
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Separator Line */}
        <div
          style={{
            borderBottom: "1.5px dotted #94a3b8",
            margin: "24px 0",
          }}
        />

        {/* -----------------------------------------------------------------
            السؤال الرابع : التطبيق اللغوي والتحليل الإعرابي والإملائي (٥ مسائل)
            (النقر المباشر على المسألة يُظهر الحل والخطوات الإعرابية والشرح)
            ----------------------------------------------------------------- */}
        <div style={{ marginBottom: "24px" }}>
          <h2
            style={{
              color: "#000000",
              fontSize: "17.5px",
              fontWeight: "bold",
              marginBottom: "14px",
            }}
          >
            السؤال الرابع : التطبيق اللغوي والتحليل الإعرابي والإملائي :
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {appliedQuestions.map((q) => {
              const isRevealed = !!appliedState[q.id];
              return (
                <div
                  key={q.id}
                  onClick={() => toggleApplied(q.id)}
                  style={{
                    border: "1.5px solid #000",
                    borderRadius: "6px",
                    overflow: "hidden",
                    cursor: "pointer",
                    transition: "all 0.15s ease-in-out",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#0284c7";
                    e.currentTarget.style.boxShadow = "0 2px 8px rgba(2,132,199,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#000";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {/* Problem Header */}
                  <div
                    style={{
                      background: isRevealed ? "#f0f9ff" : "#f8fafc",
                      padding: "14px 20px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      borderBottom: isRevealed || showExplanations ? "1.5px solid #0284c7" : "none",
                      transition: "background-color 0.15s",
                    }}
                  >
                    <div style={{ fontWeight: "bold", fontSize: "16px", color: "#000000" }}>
                      {toArabicDigits(q.id)}) {q.instruction}
                    </div>
                  </div>

                  {/* Revealed Detailed Solution & Steps */}
                  {(isRevealed || showExplanations) && (
                    <div style={{ padding: "18px 22px", background: "#ffffff" }}>
                      <div style={{ fontWeight: "bold", color: "#0284c7", marginBottom: "8px", fontSize: "15px" }}>
                        خطوات الإجابة والتطبيق بالتفصيل :
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "12px" }}>
                        {q.steps.map((step, idx) => (
                          <div
                            key={idx}
                            style={{
                              padding: "6px 14px",
                              background: "#f0f9ff",
                              borderRadius: "4px",
                              borderRight: "3px solid #0284c7",
                              fontSize: "15px",
                              fontWeight: "bold",
                              color: "#0f172a",
                            }}
                          >
                            {step}
                          </div>
                        ))}
                      </div>

                      <div
                        style={{
                          padding: "8px 14px",
                          background: "#f0fdf4",
                          border: "1.5px solid #86efac",
                          borderRadius: "4px",
                          fontWeight: "bold",
                          color: "#166534",
                          fontSize: "15.5px",
                          marginBottom: "10px",
                        }}
                      >
                        الخلاصة المعتمدة : {q.finalAnswer}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
export default LoghatiG9U1Page;
