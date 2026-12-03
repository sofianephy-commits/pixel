const fs = require('fs');

let content = fs.readFileSync('src/routes/math-g7-diagnostic.tsx', 'utf8');

content = content.replace(/explanation:\s*string;/, 'explanation: React.ReactNode;');
content = content.replace(/explanationText:\s*string;/, 'explanationText: React.ReactNode;');

content = content.replace(/(questionText|explanation):\s*"([^"]+)"/g, (match, prop, str) => {
    let hasFraction = false;
    
    let newStr = str.replace(/([\u0660-\u0669]+)\s+([\u0660-\u0669]+)\s*\/\s*([\u0660-\u0669]+)/g, (m, whole, num, den) => {
        hasFraction = true;
        return `<span style={{ display: "inline-flex", alignItems: "center", margin: "0 4px" }}><span>${whole}</span><Fraction num="${num}" den="${den}" /></span>`;
    });

    newStr = newStr.replace(/([\u0660-\u0669]+)\s*\/\s*([\u0660-\u0669]+)/g, (m, num, den) => {
        hasFraction = true;
        return `<Fraction num="${num}" den="${den}" />`;
    });

    if (hasFraction) {
        return `${prop}: <>${newStr}</>`;
    }
    return match;
});

fs.writeFileSync('src/routes/math-g7-diagnostic.tsx', content);
console.log('Done!');
