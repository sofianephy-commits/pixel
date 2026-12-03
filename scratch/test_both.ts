import fs from 'fs';
import path from 'path';

// Let's read math-g9-ch1.tsx and loghati-g9-u1.tsx
const mathSrc = fs.readFileSync('src/routes/math-g9-ch1.tsx', 'utf-8');
const loghatiSrc = fs.readFileSync('src/routes/loghati-g9-u1.tsx', 'utf-8');

console.log("mathSrc length:", mathSrc.length);
console.log("loghatiSrc length:", loghatiSrc.length);
