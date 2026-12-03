const fs = require('fs');
const path = require('path');
const dir = './src/routes';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));
for (const file of files) {
  const p = path.join(dir, file);
  let content = fs.readFileSync(p, 'utf8');
  // Replace base font sizes
  content = content.replace(/fontSize:\s*14/g, 'fontSize: 15.5');
  fs.writeFileSync(p, content);
}
console.log("Fonts updated successfully.");
