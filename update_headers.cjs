const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src', 'routes');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

const mappings = [
  {
    file: 'math-g4.tsx',
    old: '<ExamHeader pageId="math-g4" />',
    new: '<ExamHeader pageId="math-g4" subject="الرياضيات" grade="الرابع الابتدائي" time="ساعة ونصف" defaultTitle="اختبار الفترة الأولى رياضيات النموذج 1 العام الدراسي 1448 هـ" coloredTitlePart="النموذج 1" />'
  },
  {
    file: 'math-g4-midterm.tsx',
    old: '<ExamHeader pageId="math-g4-midterm" />',
    new: '<ExamHeader pageId="math-g4-midterm" subject="الرياضيات" grade="الرابع الابتدائي" time="ساعة ونصف" defaultTitle="اختبار منتصف الفصل الأول رياضيات النموذج 1 العام الدراسي 1448 هـ" coloredTitlePart="النموذج 1" />'
  },
  {
    file: 'math-g4-m2.tsx',
    old: '<ExamHeader pageId="math-g4-m2" />',
    new: '<ExamHeader pageId="math-g4-m2" subject="الرياضيات" grade="الرابع الابتدائي" time="ساعة ونصف" defaultTitle="اختبار الفترة الأولى رياضيات النموذج 2 العام الدراسي 1448 هـ" coloredTitlePart="النموذج 2" />'
  },
  {
    file: 'loghati-g6-m2.tsx',
    old: '<ExamHeader pageId="loghati-g6-m2" defaultTitle="اختبار الفترة الأولى لغتي سادس النموذج 2" />',
    new: '<ExamHeader pageId="loghati-g6-m2" subject="لغتي" grade="السادس الابتدائي" time="ساعة ونصف" defaultTitle="اختبار الفترة الأولى لغتي النموذج 2 العام الدراسي 1448 هـ" coloredTitlePart="النموذج 2" />'
  },
  {
    file: 'loghati-g6-m1.tsx',
    old: '<ExamHeader pageId="loghati-g6-m1" defaultTitle="اختبار الفترة الأولى لغتي سادس النموذج 1" />',
    new: '<ExamHeader pageId="loghati-g6-m1" subject="لغتي" grade="السادس الابتدائي" time="ساعة ونصف" defaultTitle="اختبار الفترة الأولى لغتي النموذج 1 العام الدراسي 1448 هـ" coloredTitlePart="النموذج 1" />'
  },
  {
    file: 'english-g5.tsx',
    old: '<ExamHeader pageId="english-g5" defaultTitle="English G5" />',
    new: '<ExamHeader pageId="english-g5" subject="اللغة الإنجليزية" grade="الخامس الابتدائي" time="ساعة ونصف" defaultTitle="اختبار الفترة الأولى لغة إنجليزية النموذج 1 العام الدراسي 1448 هـ" coloredTitlePart="النموذج 1" />'
  },
  {
    file: 'english-g5-m4.tsx',
    old: '<ExamHeader pageId="english-g5-m4" defaultTitle="English G5 - M4" />',
    new: '<ExamHeader pageId="english-g5-m4" subject="اللغة الإنجليزية" grade="الخامس الابتدائي" time="ساعة ونصف" defaultTitle="اختبار الفترة الأولى لغة إنجليزية النموذج 4 العام الدراسي 1448 هـ" coloredTitlePart="النموذج 4" />'
  },
  {
    file: 'english-g5-m3.tsx',
    old: '<ExamHeader pageId="english-g5-m3" defaultTitle="English G5 - M3" />',
    new: '<ExamHeader pageId="english-g5-m3" subject="اللغة الإنجليزية" grade="الخامس الابتدائي" time="ساعة ونصف" defaultTitle="اختبار الفترة الأولى لغة إنجليزية النموذج 3 العام الدراسي 1448 هـ" coloredTitlePart="النموذج 3" />'
  },
  {
    file: 'english-g5-m2.tsx',
    old: '<ExamHeader pageId="english-g5-m2" defaultTitle="English G5 - M2" />',
    new: '<ExamHeader pageId="english-g5-m2" subject="اللغة الإنجليزية" grade="الخامس الابتدائي" time="ساعة ونصف" defaultTitle="اختبار الفترة الأولى لغة إنجليزية النموذج 2 العام الدراسي 1448 هـ" coloredTitlePart="النموذج 2" />'
  },
  {
    file: 'english-g4-diagnostic.tsx',
    old: '<ExamHeader pageId="english-g4-diagnostic" defaultTitle="Diagnostic Test" />',
    new: '<ExamHeader pageId="english-g4-diagnostic" subject="اللغة الإنجليزية" grade="الرابع الابتدائي" time="ساعة ونصف" defaultTitle="اختبار تشخيصي لغة إنجليزية النموذج 1 العام الدراسي 1448 هـ" coloredTitlePart="النموذج 1" />'
  }
];

let replaced = 0;
for (const map of mappings) {
  const filePath = path.join(dir, map.file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (content.includes(map.old)) {
      content = content.replace(map.old, map.new);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated ${map.file}`);
      replaced++;
    } else {
      console.log(`Target not found in ${map.file}`);
    }
  }
}

console.log(`Total files replaced: ${replaced}`);
