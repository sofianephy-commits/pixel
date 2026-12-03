import fs from 'fs';
import { execSync } from 'child_process';

const toArabicDigits = (num: number | string) => {
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return num.toString().replace(/\d/g, (d) => arabicDigits[parseInt(d)]);
};

// --- MATH DATA ---
const mathContent = fs.readFileSync('src/routes/math-g9-ch1.tsx', 'utf-8');

// We can extract mcqQuestions, trueFalseQuestions, stepByStepQuestions using eval or regex
const extractVar = (code: string, varName: string) => {
  const startRegex = new RegExp(`const ${varName} = (\\[[\\s\\S]*?\\]);\\r?\\n\\r?\\n`, 'm');
  const match = code.match(startRegex);
  if (!match) {
    throw new Error(`Could not find ${varName}`);
  }
  return eval(match[1]);
};

const mathMCQ = extractVar(mathContent, 'mcqQuestions');
const mathTF = extractVar(mathContent, 'trueFalseQuestions');
const mathSteps = extractVar(mathContent, 'stepByStepQuestions');

console.log('Math parsed:', { mcq: mathMCQ.length, tf: mathTF.length, steps: mathSteps.length });

// --- LUGHATI DATA ---
const loghatiContent = fs.readFileSync('src/routes/loghati-g9-u1.tsx', 'utf-8');
const loghatiReading = extractVar(loghatiContent, 'readingQuestions');
const loghatiGrammar = extractVar(loghatiContent, 'grammarQuestions');
const loghatiTF = extractVar(loghatiContent, 'trueFalseQuestions');
const loghatiApplied = extractVar(loghatiContent, 'appliedQuestions');

console.log('Loghati parsed:', {
  reading: loghatiReading.length,
  grammar: loghatiGrammar.length,
  tf: loghatiTF.length,
  applied: loghatiApplied.length,
});

fs.writeFileSync('scratch/data_parsed.json', JSON.stringify({
  mathMCQ, mathTF, mathSteps,
  loghatiReading, loghatiGrammar, loghatiTF, loghatiApplied
}, null, 2));

console.log('Data saved to scratch/data_parsed.json');
