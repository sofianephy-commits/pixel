import { createFileRoute, Link } from "@tanstack/react-router";
import React, { useState } from "react";
import { Search, Filter, BookOpen, Sparkles, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "منصة الاختبارات التفاعلية" },
      { name: "description", content: "منصة لإدارة واستعراض الاختبارات التفاعلية" },
    ],
  }),
  component: DashboardPage,
});

const subjectsData = [
  {
    name: "اللغة الإنجليزية",
    icon: "🔤",
    color: "from-blue-600 to-indigo-600",
    bgColor: "bg-blue-50",
    models: [
      {
        id: "english-g5-m1",
        title: "نموذج 1",
        grade: "الصف الخامس الابتدائي - الفترة الأولى",
        date: "٢٠٢٦/٠٧/٢٤",
        path: "/english-g5",
      },
      {
        id: "english-g5-m2",
        title: "نموذج 2",
        grade: "الصف الخامس الابتدائي - الفترة الأولى",
        date: "٢٠٢٦/٠٧/٢٤",
        path: "/english-g5-m2",
      },
      {
        id: "english-g5-m3",
        title: "نموذج 3",
        grade: "الصف الخامس الابتدائي - الفترة الأولى",
        date: "٢٠٢٦/٠٧/٢٤",
        path: "/english-g5-m3",
      },
      {
        id: "english-g5-m4",
        title: "نموذج 4",
        grade: "الصف الخامس الابتدائي - الفترة الأولى",
        date: "٢٠٢٦/٠٧/٢٥",
        path: "/english-g5-m4",
      }
    ]
  },
  {
    name: "اللغة الإنجليزية - الصف الرابع",
    icon: "🔤",
    color: "from-sky-500 to-blue-500",
    bgColor: "bg-sky-50",
    models: [
      {
        id: "english-g4-diagnostic",
        title: "اختبار تشخيصي",
        grade: "الصف الرابع الابتدائي - الفترة الأولى",
        date: "٢٠٢٦/٠٧/٢٥",
        path: "/english-g4-diagnostic",
      }
    ]
  },
  {
    name: "اللغة الإنجليزية - الصف الأول المتوسط",
    icon: "🔤",
    color: "from-sky-500 to-blue-500",
    bgColor: "bg-sky-50",
    models: [
      {
        id: "english-g7-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الأول المتوسط - الفترة الأولى",
        date: "٢٠٢٦/١٠/١٢",
        path: "/english-g7-m1",
        badgeColor: "red",
      },
      {
        id: "english-g7-all-models",
        title: "نماذج اختبار مادة اللغة الإنجليزية: الفترة الأولى العام الدراسي 1448 هـ",
        grade: "الصف الأول المتوسط - نماذج شاملة",
        date: "٢٠٢٦/١٠/١٦",
        path: "/english-g7-models",
        badgeColor: "green",
        badgeLabel: "1",
      },
      {
        id: "english-g7-m2",
        title: "اختبار الفترة 2",
        grade: "الصف الأول المتوسط - الفترة الثانية",
        date: "٢٠٢٦/١٢/٠٦",
        path: "/english-g7-m2",
        badgeColor: "red",
        badgeLabel: "2",
      }
    ]
  },
  {
    name: "اللغة الإنجليزية - الصف الثاني المتوسط",
    icon: "🔤",
    color: "from-sky-500 to-blue-500",
    bgColor: "bg-sky-50",
    models: [
      {
        id: "english-g8-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الثاني المتوسط - الفترة الأولى",
        date: "٢٠٢٦/١٠/١٢",
        path: "/english-g8-m1",
        badgeColor: "red",
      }
    ]
  },
  {
    name: "اللغة الإنجليزية - الصف الثالث المتوسط",
    icon: "🔤",
    color: "from-sky-500 to-blue-500",
    bgColor: "bg-sky-50",
    models: [
      {
        id: "english-g9-diagnostic",
        title: "اختبار تشخيصي",
        grade: "الصف الثالث المتوسط - إنجليزي",
        date: "٢٠٢٦/٠٨/١٧",
        path: "/english-g9-diagnostic",
      },
      {
        id: "english-g9-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الثالث المتوسط - الفترة الأولى",
        date: "٢٠٢٦/١٠/١١",
        path: "/english-g9-m1",
        badgeColor: "red",
      }
    ]
  },
  {
    name: "العلوم - الصف الرابع",
    icon: "🔬",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50",
    models: [
      {
        id: "science-g4-diagnostic",
        title: "اختبار تشخيصي",
        grade: "الصف الرابع الابتدائي - علوم",
        date: "٢٠٢٦/٠٨/٠٧",
        path: "/science-g4-diagnostic",
      },
      {
        id: "science-g4-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الرابع الابتدائي - الفترة الأولى",
        date: "٢٠٢٦/١٠/١١",
        path: "/science-g4-m1",
        badgeColor: "red",
      }
    ]
  },
  {
    name: "العلوم - الصف الخامس",
    icon: "🔬",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50",
    models: [
      {
        id: "science-g5-diagnostic",
        title: "اختبار تشخيصي",
        grade: "الصف الخامس الابتدائي - علوم",
        date: "٢٠٢٦/٠٨/١١",
        path: "/science-g5-diagnostic",
      },
      {
        id: "science-g4-m3",
        title: "اختبار الفترة 2",
        grade: "الصف الرابع الابتدائي - الفترة الثانية",
        date: "٢٠٢٦/١٢/٠٦",
        path: "/science-g4-m3",
        badgeColor: "red",
        badgeLabel: "1",
      },
      {
        id: "science-g5-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الخامس الابتدائي - الفترة الأولى",
        date: "٢٠٢٦/١٠/١١",
        path: "/science-g5-m1",
        badgeColor: "red",
      },
      {
        id: "science-g5-m2",
        title: "اختبار الفترة 2",
        grade: "الصف الخامس الابتدائي - الفترة الثانية",
        date: "٢٠٢٦/١٢/٠٣",
        path: "/science-g5-m2",
        badgeColor: "red",
        badgeLabel: "1",
      }
    ]
  },
  {
    name: "العلوم - الصف السادس",
    icon: "🔬",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50",
    models: [
      {
        id: "science-g6-diagnostic",
        title: "اختبار تشخيصي",
        grade: "الصف السادس الابتدائي - علوم",
        date: "٢٠٢٦/٠٩/٠٨",
        path: "/science-g6-diagnostic",
      },
      {
        id: "science-g6-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف السادس الابتدائي - الفترة الأولى",
        date: "٢٠٢٦/١٠/١١",
        path: "/science-g6-m1",
        badgeColor: "red",
      },
      {
        id: "science-g6-p2",
        title: "اختبار الفترة 2",
        grade: "الصف السادس الابتدائي - الفترة الثانية",
        date: "٢٠٢٦/١٢/٠٣",
        path: "/science-g6-p2",
        badgeColor: "red",
        badgeLabel: "1",
      },
      {
        id: "science-g6-m2",
        title: "نموذج 2",
        grade: "الصف السادس الابتدائي - علوم",
        date: "٢٠٢٦/٠٨/٠٢",
        path: "/science-g6-m2",
      },
      {
        id: "science-g6-m3",
        title: "نموذج 3",
        grade: "الصف السادس الابتدائي - علوم",
        date: "٢٠٢٦/٠٨/٠٢",
        path: "/science-g6-m3",
      },
      {
        id: "science-g6-m4",
        title: "نموذج 4",
        grade: "الصف السادس الابتدائي - علوم",
        date: "٢٠٢٦/٠٨/٠٢",
        path: "/science-g6-m4",
      }
    ]
  },
  {
    name: "العلوم - الأول المتوسط",
    icon: "🔬",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50",
    models: [
      {
        id: "science-g7-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الأول المتوسط - الفترة الأولى",
        date: "٢٠٢٦/١٠/١١",
        path: "/science-g7-m1",
        badgeColor: "red",
      },
      {
        id: "science-g7-m2",
        title: "اختبار الفترة 2",
        grade: "الصف الأول المتوسط - الفترة الثانية",
        date: "١٤٤٨/٠٥/٠٩",
        path: "/science-g7-m2",
        badgeColor: "red",
        badgeLabel: "1",
      },
    ],
  },
  {
    name: "العلوم - الثاني المتوسط",
    icon: "🔬",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50",
    models: [
      {
        id: "science-g8-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الثاني المتوسط - الفترة الأولى",
        date: "٢٠٢٦/١٠/١١",
        path: "/science-g8-m1",
        badgeColor: "red",
      },
      {
        id: "science-g8-m2",
        title: "اختبار الفترة 2",
        grade: "الصف الثاني المتوسط - الفترة الثانية",
        date: "٢٠٢٦/١٢/٠٣",
        path: "/science-g8-m2",
        badgeColor: "red",
        badgeLabel: "1",
      },
      {
        id: "science-g8-m3",
        title: "اختبار الفترة 2",
        grade: "الصف الثاني المتوسط - الفترة الثانية",
        date: "٢٠٢٦/١٢/٠٦",
        path: "/science-g8-m3",
        badgeColor: "red",
        badgeLabel: "2",
      },
    ],
  },
  {
    name: "العلوم - الثالث المتوسط",
    icon: "🔬",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50",
    models: [
      {
        id: "science-g9-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الثالث المتوسط - الفترة الأولى",
        date: "٢٠٢٦/١٠/٠٨",
        path: "/science-g9-m1",
        badgeColor: "red",
      },
      {
        id: "science-g9-m2",
        title: "اختبار الفترة 2",
        grade: "الصف الثالث المتوسط - الفترة الثانية",
        date: "٢٠٢٦/١٢/٠٣",
        path: "/science-g9-m2",
        badgeColor: "red",
        badgeLabel: "1",
      },
      {
        id: "science-g9-diagnostic",
        title: "اختبار تشخيصي",
        grade: "الصف الثالث المتوسط - علوم",
        date: "٢٠٢٦/٠٩/٠٧",
        path: "/science-g9-diagnostic",
      },
      {
        id: "science-g9-diagnostic-2",
        title: "اختبار تشخيصي 2",
        grade: "الصف الثالث المتوسط - علوم",
        date: "٢٠٢٦/٠٩/٠٧",
        path: "/science-g9-diagnostic-2",
      }
    ]
  },
  {
    name: "لغتي - الصف السادس",
    icon: "📖",
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-50",
    models: [
      {
        id: "loghati-g6-diagnostic",
        title: "اختبار تشخيصي",
        grade: "الصف السادس الابتدائي - لغتي",
        date: "٢٠٢٦/٠٨/٣٠",
        path: "/loghati-g6-diagnostic",
      },
      {
        id: "loghati-g6-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف السادس الابتدائي - الفترة الأولى",
        date: "٢٠٢٦/٠٩/٣٠",
        path: "/loghati-g6-m1",
        badgeColor: "red",
      },
      {
        id: "loghati-g6-m2",
        title: "اختبار الفترة 2",
        grade: "الصف السادس الابتدائي - الفترة الثانية",
        date: "٢٠٢٦/١١/١١",
        path: "/loghati-g6-m2",
        badgeColor: "red",
        badgeLabel: "1",
      }
    ]
  },
  {
    name: "لغتي - الصف الرابع",
    icon: "📖",
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-50",
    models: [
      {
        id: "loghati-g4-diagnostic",
        title: "اختبار تشخيصي",
        grade: "الصف الرابع الابتدائي - لغتي",
        date: "٢٠٢٦/٠٨/١٠",
        path: "/loghati-g4-diagnostic",
      },
      {
        id: "loghati-g4-diagnostic-2",
        title: "اختبار تشخيصي 2",
        grade: "الصف الرابع الابتدائي - لغتي",
        date: "٢٠٢٦/٠٩/٠١",
        path: "/loghati-g4-diagnostic-2",
      },
      {
        id: "loghati-g4-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الرابع الابتدائي - الفترة الأولى",
        date: "٢٠٢٦/١٠/٠٦",
        path: "/loghati-g4-m1",
        badgeColor: "red",
      }
    ]
  },
  {
    name: "لغتي - الصف الخامس",
    icon: "📖",
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-50",
    models: [
      {
        id: "loghati-g5-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الخامس الابتدائي - الفترة الأولى",
        date: "٢٠٢٦/٠٩/٣٠",
        path: "/loghati-g5-m1",
        badgeColor: "red",
      },
      {
        id: "loghati-g5-m2",
        title: "اختبار الفترة 2",
        grade: "الصف الخامس الابتدائي - الفترة الثانية",
        date: "٢٠٢٦/١١/١١",
        path: "/loghati-g5-m2",
        badgeColor: "red",
        badgeLabel: "1",
      },
      {
        id: "loghati-g5-diagnostic",
        title: "اختبار تشخيصي",
        grade: "الصف الخامس الابتدائي - لغتي",
        date: "٢٠٢٦/٠٨/١٧",
        path: "/loghati-g5-diagnostic",
      }
    ]
  },
  {
    name: "لغتي - الثالث المتوسط",
    icon: "📖",
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-50",
    models: [
      {
        id: "loghati-g9-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الثالث المتوسط - الفترة الأولى",
        date: "٢٠٢٦/٠٩/٢٩",
        path: "/loghati-g9-m1",
        badgeColor: "red",
      },
      {
        id: "loghati-g9-m2",
        title: "اختبار الفترة 2",
        grade: "الصف الثالث المتوسط - الفترة الثانية",
        date: "٢٠٢٦/١١/١١",
        path: "/loghati-g9-m2",
        badgeColor: "red",
        badgeLabel: "1",
      },
      {
        id: "loghati-g9-u1",
        title: "نموذج 1",
        grade: "الصف الثالث المتوسط - الفترة الأولى",
        date: "٢٠٢٦/٠٩/٠٩",
        path: "/loghati-g9-u1",
        badgeColor: "red",
      },
      {
        id: "loghati-g9-diagnostic",
        title: "اختبار تشخيصي",
        grade: "الصف الثالث المتوسط - لغتي",
        date: "٢٠٢٦/٠٨/١٧",
        path: "/loghati-g9-diagnostic",
      }
    ]
  },
  {
    name: "لغتي - الأول المتوسط",
    icon: "📖",
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-50",
    models: [
      {
        id: "loghati-g7-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الأول المتوسط - الفترة الأولى",
        date: "٢٠٢٦/٠٩/٢٩",
        path: "/loghati-g7-m1",
        badgeColor: "red",
      },
      {
        id: "loghati-g7-m2",
        title: "اختبار الفترة 2",
        grade: "الصف الأول المتوسط - الفترة الثانية",
        date: "٢٠٢٦/١١/١١",
        path: "/loghati-g7-m2",
        badgeColor: "red",
        badgeLabel: "1",
      },
      {
        id: "loghati-g7-diagnostic",
        title: "اختبار تشخيصي",
        grade: "الصف الأول المتوسط - لغتي",
        date: "٢٠٢٦/٠٩/٠١",
        path: "/loghati-g7-diagnostic",
      }
    ]
  },
  {
    name: "لغتي - الثاني المتوسط",
    icon: "📖",
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-50",
    models: [
      {
        id: "loghati-g8-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الثاني المتوسط - الفترة الأولى",
        date: "٢٠٢٦/٠٩/٢٩",
        path: "/loghati-g8-m1",
        badgeColor: "red",
      },
      {
        id: "loghati-g8-m2",
        title: "اختبار الفترة 2",
        grade: "الصف الثاني المتوسط - الفترة الثانية",
        date: "٢٠٢٦/١١/١١",
        path: "/loghati-g8-m2",
        badgeColor: "red",
        badgeLabel: "1",
      },
      {
        id: "loghati-g8-m3",
        title: "اختبار الفترة 2",
        grade: "الصف الثاني المتوسط - الفترة الثانية",
        date: "٢٠٢٦/١٢/٠٦",
        path: "/loghati-g8-m3",
        badgeColor: "red",
        badgeLabel: "2",
      }
    ]
  },
  {
    name: "الدراسات الاجتماعية - الثالث المتوسط",
    icon: "🇸🇦",
    color: "from-emerald-600 to-teal-700",
    bgColor: "bg-emerald-50",
    models: [
      {
        id: "social-g9-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الثالث المتوسط - دراسات اجتماعية",
        date: "٢٠٢٦/١٠/١٤",
        path: "/social-g9-m1",
        badgeColor: "red",
      }
    ]
  },
  {
    name: "الدراسات الاجتماعية - الثاني المتوسط",
    icon: "🇸🇦",
    color: "from-emerald-600 to-teal-700",
    bgColor: "bg-emerald-50",
    models: [
      {
        id: "social-g8-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الثاني المتوسط - دراسات اجتماعية",
        date: "٢٠٢٦/١٠/١٤",
        path: "/social-g8-m1",
        badgeColor: "red",
      }
    ]
  },
  {
    name: "الدراسات الاجتماعية - الأول المتوسط",
    icon: "🇸🇦",
    color: "from-emerald-600 to-teal-700",
    bgColor: "bg-emerald-50",
    models: [
      {
        id: "social-g7-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الأول المتوسط - دراسات اجتماعية",
        date: "٢٠٢٦/١٠/١٤",
        path: "/social-g7-m1",
        badgeColor: "red",
      }
    ]
  },
  {
    name: "الدراسات الاجتماعية - الصف السادس",
    icon: "🇸🇦",
    color: "from-emerald-600 to-teal-700",
    bgColor: "bg-emerald-50",
    models: [
      {
        id: "social-g6-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف السادس الابتدائي - دراسات اجتماعية",
        date: "٢٠٢٦/١٠/١٤",
        path: "/social-g6-m1",
        badgeColor: "red",
      }
    ]
  },
  {
    name: "الدراسات الاجتماعية - الصف الخامس",
    icon: "🇸🇦",
    color: "from-emerald-600 to-teal-700",
    bgColor: "bg-emerald-50",
    models: [
      {
        id: "social-g5-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الخامس الابتدائي - دراسات اجتماعية",
        date: "٢٠٢٦/١٠/١٤",
        path: "/social-g5-m1",
        badgeColor: "red",
      }
    ]
  },
  {
    name: "الدراسات الاجتماعية - الصف الرابع",
    icon: "🇸🇦",
    color: "from-emerald-600 to-teal-700",
    bgColor: "bg-emerald-50",
    models: [
      {
        id: "social-g4-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الرابع الابتدائي - دراسات اجتماعية",
        date: "٢٠٢٦/١٠/١٤",
        path: "/social-g4-m1",
        badgeColor: "red",
      },
      {
        id: "social-g4-u1",
        title: "نموذج 1",
        grade: "الصف الرابع الابتدائي - دراسات اجتماعية",
        date: "٢٠٢٦/٠٩/١٠",
        path: "/social-g4-u1",
        badgeColor: "red",
      }
    ]
  },
  {
    name: "الرياضيات",
    icon: "🧮",
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-50",
    models: [
      {
        id: "math-g7-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الأول المتوسط - الفترة الأولى",
        date: "٢٠٢٦/١٠/٠٨",
        path: "/math-g7-m1",
        badgeColor: "red",
      },
      {
        id: "math-g7-m2",
        title: "اختبار الفترة 2",
        grade: "الصف الأول المتوسط - الفترة الثانية",
        date: "٢٠٢٦/١١/١٩",
        path: "/math-g7-m2",
        badgeColor: "red",
        badgeLabel: "1",
      },
      {
        id: "math-g7-ch3",
        title: "اختبار الفترة الأولى - الفصل الثالث: المعادلات الخطية والدوال",
        grade: "الصف الأول المتوسط - الفترة الأولى",
        date: "٢٠٢٦/١٠/٣١",
        path: "/math-g7-ch3",
        badgeColor: "red",
        badgeLabel: "2",
      },
      {
        id: "math-g7-m3",
        title: "اختبار الفترة 2",
        grade: "الصف الأول المتوسط - الفترة الثانية",
        date: "٢٠٢٦/١٢/٠٦",
        path: "/math-g7-m3",
        badgeColor: "red",
        badgeLabel: "3",
      },
      {
        id: "math-g7-diagnostic",
        title: "اختبار تشخيصي",
        grade: "الصف الأول المتوسط - الرياضيات",
        date: "٢٠٢٦/٠٩/٠١",
        path: "/math-g7-diagnostic",
      },
      {
        id: "math-g9-ch1",
        title: "نموذج 1",
        grade: "الصف الأول المتوسط - الفترة الأولى",
        date: "٢٠٢٦/٠٩/١٦",
        path: "/math-g9-ch1",
        badgeColor: "red",
      },
      {
        id: "math-g8-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الثاني المتوسط - الفترة الأولى",
        date: "٢٠٢٦/١٠/٠٧",
        path: "/math-g8-m1",
        badgeColor: "red",
      },
      {
        id: "math-g8-m2",
        title: "اختبار الفترة 2",
        grade: "الصف الثاني المتوسط - الفترة الثانية",
        date: "٢٠٢٦/١١/١٩",
        path: "/math-g8-m2",
        badgeColor: "red",
        badgeLabel: "1",
      },
      {
        id: "math-g8-ch3",
        title: "اختبار الفترة الأولى - الفصل الثالث: التناسب والتشابه",
        grade: "الصف الثاني المتوسط - الفترة الأولى",
        date: "٢٠٢٦/١٠/٣١",
        path: "/math-g8-ch3",
        badgeColor: "red",
        badgeLabel: "2",
      },
      {
        id: "math-g8-m3",
        title: "اختبار الفترة 2",
        grade: "الصف الثاني المتوسط - الفترة الثانية",
        date: "٢٠٢٦/١٢/٠٦",
        path: "/math-g8-m3",
        badgeColor: "red",
        badgeLabel: "3",
      },
      {
        id: "math-g8-ch1",
        title: "نموذج 1",
        grade: "الصف الثاني المتوسط - الفترة الأولى",
        date: "٢٠٢٦/٠٩/١٦",
        path: "/math-g8-ch1",
        badgeColor: "red",
      },
      {
        id: "math-g6-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف السادس الابتدائي - الفترة الأولى",
        date: "٢٠٢٦/١٠/٠٨",
        path: "/math-g6-m1",
        badgeColor: "red",
      },
      {
        id: "math-g6-m2",
        title: "اختبار الفترة 2",
        grade: "الصف السادس الابتدائي - الفترة الثانية",
        date: "١٤٤٦/٠٢/١٨",
        path: "/math-g6-m2",
        badgeColor: "red",
        badgeLabel: "1",
      },
      {
        id: "math-g6-ch3",
        title: "اختبار الفترة الأولى - الفصل الثالث: العمليات على الكسور العشرية",
        grade: "الصف السادس الابتدائي - الفترة الأولى",
        date: "٢٠٢٦/١٠/٣١",
        path: "/math-g6-ch3",
        badgeColor: "red",
        badgeLabel: "2",
      },
      {
        id: "math-g6-diagnostic",
        title: "اختبار تشخيصي",
        grade: "الصف السادس الابتدائي - الرياضيات",
        date: "٢٠٢٦/٠٨/٣٠",
        path: "/math-g6-diagnostic",
      },
      {
        id: "math-g5-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الخامس الابتدائي - الفترة الأولى",
        date: "٢٠٢٦/١٠/٠٨",
        path: "/math-g5-m1",
        badgeColor: "red",
      },
      {
        id: "math-g5-m2",
        title: "اختبار الفترة 2",
        grade: "الصف الخامس الابتدائي - الفترة الثانية",
        date: "١٤٤٦/٠٢/١٨",
        path: "/math-g5-m2",
        badgeColor: "red",
        badgeLabel: "1",
      },
      {
        id: "math-g5-ch4",
        title: "اختبار الفترة الأولى - الفصل الرابع: القسمة",
        grade: "الصف الخامس الابتدائي - الفترة الأولى",
        date: "٢٠٢٦/١٠/٣١",
        path: "/math-g5-ch4",
        badgeColor: "red",
        badgeLabel: "2",
      },
      {
        id: "math-g4-p2",
        title: "اختبار الفترة 2",
        grade: "الصف الرابع الابتدائي - الفترة الثانية",
        date: "١٤٤٨/٠٥/٠٨",
        path: "/math-g4-p2",
        badgeColor: "red",
        badgeLabel: "1",
      },
      {
        id: "math-g4-m3",
        title: "اختبار الفترة 2",
        grade: "الصف الرابع الابتدائي - الفترة الثانية",
        date: "٢٠٢٦/١٢/٠٦",
        path: "/math-g4-m3",
        badgeColor: "red",
        badgeLabel: "2",
      },
      {
        id: "math-g4-m1",
        title: "نموذج 1",
        grade: "الصف الرابع الابتدائي - الفترة الأولى",
        date: "٢٠٢٦/٠٧/٢٤",
        path: "/math-g4",
      },
      {
        id: "math-g4-m2",
        title: "نموذج 2",
        grade: "الصف الرابع الابتدائي - الفترة الأولى",
        date: "٢٠٢٦/٠٧/٢٥",
        path: "/math-g4-m2",
      },
      {
        id: "math-g4-diagnostic",
        title: "اختبار تشخيصي - نموذج 1",
        grade: "الصف الرابع الابتدائي - الرياضيات",
        date: "٢٠٢٦/٠٨/٠٧",
        path: "/math-g4-diagnostic",
      },
      {
        id: "math-g4-midterm",
        title: "نموذج 3",
        grade: "الصف الرابع الابتدائي - الرياضيات",
        date: "٢٠٢٦/٠٧/٢٥",
        path: "/math-g4-midterm",
      },
      {
        id: "math-g9-m1",
        title: "اختبار الفترة الأولى",
        grade: "الصف الثالث المتوسط - الفترة الأولى",
        date: "٢٠٢٦/١٠/٠٦",
        path: "/math-g9-m1",
        badgeColor: "red",
      },
      {
        id: "math-g9-m2",
        title: "اختبار الفترة 2",
        grade: "الصف الثالث المتوسط - الفترة الثانية",
        date: "٢٠٢٦/١١/١٩",
        path: "/math-g9-m2",
        badgeColor: "red",
        badgeLabel: "1",
      },
      {
        id: "math-g9-p2",
        title: "اختبار الفترة 2",
        grade: "الصف الثالث المتوسط - الفترة الثانية",
        date: "١٤٤٨/٠٥/٠٨",
        path: "/math-g9-p2",
        badgeColor: "red",
        badgeLabel: "2",
      },
      {
        id: "math-g9-m3",
        title: "اختبار الفترة 2",
        grade: "الصف الثالث المتوسط - الفترة الثانية",
        date: "٢٠٢٦/١٢/٠٦",
        path: "/math-g9-m3",
        badgeColor: "red",
        badgeLabel: "3",
      },
      {
        id: "math-g9-ch3",
        title: "اختبار الفترة الأولى - الفصل الثالث: الدوال الخطية",
        grade: "الصف الثالث المتوسط - الفترة الأولى",
        date: "٢٠٢٦/١٠/٢٦",
        path: "/math-g9-ch3",
        badgeColor: "red",
        badgeLabel: "2",
      },
      {
        id: "math-g9-diagnostic",
        title: "اختبار تشخيصي",
        grade: "الصف الثالث المتوسط - الرياضيات",
        date: "٢٠٢٦/٠٩/٠٧",
        path: "/math-g9-diagnostic",
      },
      {
        id: "math-g9-diagnostic-2",
        title: "اختبار تشخيصي 2",
        grade: "الصف الثالث المتوسط - الرياضيات",
        date: "٢٠٢٦/٠٩/٠٧",
        path: "/math-g9-diagnostic-2",
      },
      {
        id: "math-g5-diagnostic",
        title: "اختبار تشخيصي",
        grade: "الصف الخامس الابتدائي - الرياضيات",
        date: "٢٠٢٦/٠٨/١٢",
        path: "/math-g5-diagnostic",
      }
    ]
  },
  {
    name: "الدراسات الإسلامية",
    icon: "🕌",
    color: "from-emerald-600 to-teal-600",
    bgColor: "bg-emerald-50",
    models: [
      {
        id: "islamic-g9-all-models",
        title: "نماذج اختبار مادة الدراسات الإسلامية: الفترة الأولى العام الدراسي 1448 هـ",
        grade: "الصف الثالث المتوسط - الفترة الأولى",
        date: "٢٠٢٦/١٠/١٨",
        path: "/islamic-g9-models",
        badgeColor: "green",
        badgeLabel: "1",
      }
    ]
  }
];

function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [selectedGrade, setSelectedGrade] = useState("all");

  const allModels = subjectsData.flatMap(subjectNode => 
    subjectNode.models.map(model => {
      let grade = "صفوف أخرى";
      if (model.grade.includes("الرابع")) grade = "الصف الرابع";
      if (model.grade.includes("الخامس")) grade = "الصف الخامس";
      if (model.grade.includes("السادس")) grade = "الصف السادس";
      if (model.grade.includes("الأول المتوسط")) grade = "الصف الأول المتوسط";
      if (model.grade.includes("الثاني المتوسط")) grade = "الصف الثاني المتوسط";
      if (model.grade.includes("الثالث المتوسط")) grade = "الصف الثالث المتوسط";

      let subject = subjectNode.name;
      if (subject.includes("إنجليز") || subject.includes("انجليز")) subject = "انجليزي";
      else if (subject.includes("رياضيات")) subject = "رياضيات";
      else if (subject.includes("علوم")) subject = "علوم";
      else if (subject.includes("لغتي")) subject = "لغتي";
      else if (subject.includes("اجتماعية") || subject.includes("اجتماع")) subject = "اجتماعية";
      else if (subject.includes("إسلام") || subject.includes("اسلام")) subject = "إسلامية";

      let category = "اختبار الفترة 1"; 
      if (model.title.includes("الفترة 2") || model.title.includes("الفترة الثانية") || model.grade.includes("الفترة الثانية")) category = "اختبار الفترة 2";
      else if (model.title.includes("تشخيصي")) category = "اختبار تشخيصي الفترة 1";
      else if (model.title.includes("منتصف")) category = "اختبار منتصف الفترة 1";
      else if (model.title.includes("نماذج اختبار") || model.title.includes("نماذج")) category = "نماذج اختبارات الفترة الأولى";

      return {
        ...model,
        grade,
        subject,
        category,
        _originalTitle: model.title
      };
    })
  );

  const filteredModels = allModels.filter(m => {
    const matchesSearch = 
       m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
       m.grade.toLowerCase().includes(searchTerm.toLowerCase()) ||
       m.subject.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesGrade = selectedGrade === "all" || m.grade === selectedGrade;
    
    let subjectToMatch = selectedSubject;
    if (selectedSubject === "اللغة الإنجليزية") subjectToMatch = "انجليزي";
    else if (selectedSubject === "الدراسات الاجتماعية") subjectToMatch = "اجتماعية";
    else if (selectedSubject === "الدراسات الإسلامية") subjectToMatch = "إسلامية";
    const matchesSubject = selectedSubject === "all" || m.subject === subjectToMatch;

    return matchesSearch && matchesGrade && matchesSubject;
  });

  const grades = Array.from(new Set(filteredModels.map(m => m.grade))).sort();
  const gradeOrder = [
    "الصف الأول المتوسط",
    "الصف الثاني المتوسط",
    "الصف الثالث المتوسط",
    "الصف السادس",
    "الصف الخامس",
    "الصف الرابع",
    "صفوف أخرى"
  ];
  grades.sort((a, b) => {
    let idxA = gradeOrder.indexOf(a); if (idxA === -1) idxA = 99;
    let idxB = gradeOrder.indexOf(b); if (idxB === -1) idxB = 99;
    return idxA - idxB;
  });

  return (
    <div 
      className="min-h-screen bg-[#f8fafc] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50/50 via-slate-50 to-slate-100 flex flex-col items-center py-8 px-4" 
      dir="rtl"
      style={{ fontFamily: "Calibri, sans-serif" }}
    >
      <div className="max-w-[1200px] w-full space-y-6">
        
        {/* Header Section */}
        <div className="relative overflow-hidden bg-white rounded-3xl shadow-sm border border-slate-200 p-8 flex flex-col md:flex-row items-center justify-between gap-6 transition-transform duration-300 hover:shadow-md">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60"></div>
          
          <div className="relative z-10 flex items-center gap-4 text-center md:text-right">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-3 rounded-2xl shadow-lg shadow-indigo-200">
              <Sparkles className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
                منصة الاختبارات <span className="text-transparent bg-clip-text bg-gradient-to-l from-indigo-600 to-purple-600">التفاعلية</span>
              </h1>
              <p className="text-sm text-slate-500 mt-1 font-medium">
                اختر المادة والنموذج المطلوب لبدء الاختبار التفاعلي الذكي
              </p>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="relative z-10 flex gap-4">
            <div className="bg-slate-50 border border-slate-100 px-5 py-3 rounded-2xl text-center">
              <span className="block text-2xl font-black text-indigo-600">
                {subjectsData.reduce((acc, curr) => acc + curr.models.length, 0)}
              </span>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">اختبار متاح</span>
            </div>
            <div className="bg-slate-50 border border-slate-100 px-5 py-3 rounded-2xl text-center">
              <span className="block text-2xl font-black text-emerald-600">
                {subjectsData.length}
              </span>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">مواد دراسية</span>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white/80 backdrop-blur-xl p-3 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap md:flex-nowrap items-center gap-3">
          
          {/* Search Box */}
          <div className="flex-1 min-w-[200px] relative group">
            <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
            <input
              type="text"
              placeholder="ابحث عن مادة، نموذج، أو صف..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-11 pl-4 py-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:border-indigo-300 focus:ring-4 focus:ring-indigo-500/10 text-slate-800 transition-all placeholder:text-slate-400"
            />
          </div>

          <div className="w-px h-8 bg-slate-200 hidden md:block"></div>

          {/* Subject Filter Dropdown */}
          <div className="flex items-center gap-2 min-w-[160px]">
            <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
              <Filter className="w-4 h-4" />
            </div>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full bg-transparent border-none py-2 text-sm font-bold text-slate-700 focus:outline-none cursor-pointer hover:text-indigo-600 transition-colors appearance-none"
              style={{ backgroundImage: 'none' }}
            >
              <option value="all">كل المواد (الكل)</option>
              <option value="اللغة الإنجليزية">اللغة الإنجليزية</option>
              <option value="الرياضيات">الرياضيات</option>
              <option value="العلوم">العلوم</option>
              <option value="لغتي">لغتي</option>
              <option value="الدراسات الاجتماعية">الدراسات الاجتماعية</option>
              <option value="الدراسات الإسلامية">الدراسات الإسلامية</option>
            </select>
          </div>

          <div className="w-px h-8 bg-slate-200 hidden md:block"></div>

          {/* Grade Filter Dropdown */}
          <div className="flex items-center gap-2 min-w-[160px]">
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="w-full bg-transparent border-none py-2 text-sm font-bold text-slate-700 focus:outline-none cursor-pointer hover:text-indigo-600 transition-colors appearance-none"
              style={{ backgroundImage: 'none' }}
            >
              <option value="all">كل الصفوف (الكل)</option>
              <option value="الصف الأول المتوسط">الصف الأول المتوسط</option>
              <option value="الصف الثاني المتوسط">الصف الثاني المتوسط</option>
              <option value="الصف الثالث المتوسط">الصف الثالث المتوسط</option>
              <option value="الصف السادس">الصف السادس</option>
              <option value="الصف الخامس">الصف الخامس</option>
              <option value="الصف الرابع">الصف الرابع</option>
            </select>
          </div>
        </div>

        {/* Dynamic Compact Matrix Table By Grade */}
        <div className="w-full">
          {grades.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 py-16 text-center shadow-sm">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-slate-300" />
              </div>
              <h3 className="text-lg font-bold text-slate-700">لا توجد نتائج</h3>
              <p className="text-slate-500 text-sm mt-1">حاول استخدام كلمات بحث أخرى أو تغيير خيارات الفلترة</p>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              {grades.map((grade, index) => {
                const gradeModels = filteredModels.filter(m => m.grade === grade);
                const gradeCategories = Array.from(new Set(gradeModels.map(m => m.category)));
                const catOrder = ["اختبار تشخيصي الفترة 1", "اختبار الفترة 1", "اختبار الفترة 2", "اختبار منتصف الفترة 1", "نماذج اختبارات الفترة الأولى"];
                gradeCategories.sort((a, b) => {
                  let idxA = catOrder.indexOf(a); if (idxA === -1) idxA = 99;
                  let idxB = catOrder.indexOf(b); if (idxB === -1) idxB = 99;
                  return idxA - idxB;
                });

                return (
                  <React.Fragment key={grade}>
                    <div className="w-full overflow-x-auto bg-white rounded-2xl shadow-sm border-2 border-slate-200">
                      <table className="w-full border-collapse text-center min-w-max">
                        <thead>
                          <tr className="bg-slate-50 text-slate-800">
                            {/* Grade on the right-most (first in DOM for RTL) */}
                            <th className="border border-slate-200 p-3 md:p-4 bg-slate-100/80 w-48 text-right pr-6 text-indigo-900 font-extrabold text-sm md:text-base sticky right-0 z-10 shadow-[1px_0_0_0_#e2e8f0]">
                              {grade}
                            </th>
                            <th className="border border-slate-200 p-3 md:p-4 font-extrabold text-sm min-w-[120px]">
                              لغتي
                            </th>
                            <th className="border border-slate-200 p-3 md:p-4 font-extrabold text-sm min-w-[120px]">
                              انجليزي
                            </th>
                            <th className="border border-slate-200 p-3 md:p-4 font-extrabold text-sm min-w-[120px]">
                              رياضيات
                            </th>
                            <th className="border border-slate-200 p-3 md:p-4 font-extrabold text-sm min-w-[120px]">
                              علوم
                            </th>
                            <th className="border border-slate-200 p-3 md:p-4 font-extrabold text-sm min-w-[120px]">
                              اجتماعية
                            </th>
                            <th className="border border-slate-200 p-3 md:p-4 font-extrabold text-sm min-w-[120px]">
                              إسلامية
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {gradeCategories.map((cat, idx) => (
                            <tr key={cat} className="hover:bg-indigo-50/40 transition-colors">
                              {/* Category on the right-most (first in DOM for RTL) */}
                              <td className="border border-slate-200 p-3 md:p-4 bg-white/95 sticky right-0 z-10 text-right pr-6 font-bold text-slate-700 text-sm shadow-[1px_0_0_0_#e2e8f0]">
                                {cat}
                              </td>
                              {["لغتي", "انجليزي", "رياضيات", "علوم", "اجتماعية", "إسلامية"].map(col => {
                                const cellModels = gradeModels.filter(m => m.category === cat && m.subject === col);
                                cellModels.sort((a, b) => {
                                  const numA = parseInt(a._originalTitle.match(/\d+/) || "0");
                                  const numB = parseInt(b._originalTitle.match(/\d+/) || "0");
                                  return numA - numB;
                                });

                                return (
                                  <td key={col} className="border border-slate-200 p-2 align-middle">
                                    {cellModels.length > 0 ? (
                                      <div className="flex flex-wrap items-center justify-center gap-2" dir="ltr">
                                        {cellModels.map((m, i) => {
                                          const isRed = (m as any).badgeColor === "red";
                                          const isGreen = (m as any).badgeColor === "green";
                                          const displayLabel = (m as any).badgeLabel || (m._originalTitle.match(/\d+/) ? m._originalTitle.match(/\d+/)[0] : (i + 1).toString());
                                          return (
                                            <Link 
                                              key={m.id} 
                                              to={m.path}
                                              className={`w-7 h-7 flex items-center justify-center font-black rounded-md shadow-sm transition-all duration-200 text-sm border hover:-translate-y-0.5 ${
                                                isGreen
                                                  ? "text-emerald-700 bg-emerald-100 hover:bg-emerald-600 hover:text-white border-emerald-400 hover:border-emerald-600 ring-2 ring-emerald-400/40"
                                                  : isRed
                                                  ? "text-red-600 bg-red-50 hover:bg-red-600 hover:text-white border-red-200 hover:border-red-600"
                                                  : "text-indigo-600 bg-indigo-50 hover:bg-indigo-600 hover:text-white border-indigo-100 hover:border-indigo-600"
                                              }`}
                                              title={m._originalTitle}
                                            >
                                              {displayLabel}
                                            </Link>
                                          )
                                        })}
                                      </div>
                                    ) : (
                                      <span className="text-slate-200 font-bold block">—</span>
                                    )}
                                  </td>
                                )
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {/* Small clear gap between tables */}
                    {index < grades.length - 1 && (
                      <div className="h-6 w-full"></div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="mt-8 text-center flex items-center justify-center gap-2 text-slate-400 text-xs font-medium">
          <BookOpen className="w-4 h-4" />
          <p>© ٢٠٢٦ منصة الاختبارات التفاعلية المتقدمة</p>
        </div>

      </div>
    </div>
  );
}
