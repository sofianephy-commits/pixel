const fs = require('fs');

let content = fs.readFileSync('src/routes/math-g7-diagnostic.tsx', 'utf8');

content = content.replace(/options: \{ letter: string; text: string \}\[\];/g, 'options: { letter: string; text: React.ReactNode }[];');
content = content.replace(/correctText: string;/g, 'correctText: React.ReactNode;');

// Add Fraction Component
const fractionComp = `function Fraction({ num, den }: { num: React.ReactNode, den: React.ReactNode }) {
  return (
    <span style={{ display: "inline-flex", flexDirection: "column", verticalAlign: "middle", alignItems: "center", margin: "0 4px", fontSize: "0.85em", lineHeight: 1.2 }}>
      <span style={{ borderBottom: "1px solid #000", padding: "0 2px" }}>{num}</span>
      <span style={{ padding: "0 2px" }}>{den}</span>
    </span>
  );
}

`;

content = content.replace('function useInteractive() {', fractionComp + 'function useInteractive() {');

// Replace all fractions in strings with JSX
// For instance: "٨ / ١٢" -> <Fraction num="٨" den="١٢" />
content = content.replace(/"([٠-٩]+)\s*\/\s*([٠-٩]+)"/g, '<Fraction num="$1" den="$2" />');
content = content.replace(/"([٠-٩]+)\s+([٠-٩]+)\/([٠-٩]+)"/g, '<span style={{ display: "inline-flex", alignItems: "center" }}><span>$1</span><Fraction num="$2" den="$3" /></span>');

content = content.replace(/answer: <div style=\{\{ color: "#16a34a", fontWeight: "bold", fontSize: 18 \}\}>١٤,٢٤<\/div>/, `answer: (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 20px)", textAlign: "center", fontSize: 20, fontFamily: "Calibri", direction: "ltr" }}>
              <div style={{ color: "#c026d3", fontSize: 14 }}></div>
              <div style={{ color: "#c026d3", fontSize: 14 }}>٢</div>
              <div style={{ color: "#c026d3", fontSize: 14 }}>٢</div>
              <div></div>
              <div></div>
              <div></div>
              <div>٣</div>
              <div>,</div>
              <div>٥</div>
              <div>٦</div>
              <div>×</div>
              <div></div>
              <div></div>
              <div></div>
              <div>٤</div>
              <div style={{ gridColumn: "1 / -1", borderBottom: "2px solid #000", margin: "4px 0" }}></div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>١</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٤</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>,</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٢</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٤</div>
            </div>
          )`);

content = content.replace(/answer: <div style=\{\{ color: "#16a34a", fontWeight: "bold", fontSize: 18 \}\}>٤٨,٤٧١<\/div>/, `answer: (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 20px)", textAlign: "center", fontSize: 20, fontFamily: "Calibri", direction: "ltr" }}>
              <div></div>
              <div></div>
              <div style={{ color: "#c026d3", fontSize: 14 }}>١</div>
              <div style={{ color: "#c026d3", fontSize: 14 }}>١</div>
              <div></div>
              <div style={{ color: "#c026d3", fontSize: 14 }}>١</div>
              <div></div>

              <div></div>
              <div>١</div>
              <div>٢</div>
              <div>,</div>
              <div>٩</div>
              <div>٧</div>
              <div>٦</div>

              <div>+</div>
              <div>٣</div>
              <div>٥</div>
              <div>,</div>
              <div>٤</div>
              <div>٩</div>
              <div>٥</div>

              <div style={{ gridColumn: "1 / -1", borderBottom: "2px solid #000", margin: "4px 0" }}></div>

              <div style={{ color: "#c026d3", fontWeight: "bold" }}></div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٤</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٨</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>,</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٤</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٧</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>١</div>
            </div>
          )`);

content = content.replace(/answer: <div style=\{\{ color: "#16a34a", fontWeight: "bold", fontSize: 18 \}\}>٢٩,٨<\/div>/, `answer: (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", direction: "ltr", fontSize: 20, fontFamily: "Calibri" }}>
              <div style={{ color: "#c026d3", fontWeight: "bold", paddingLeft: 24, letterSpacing: 6 }}>٢٩,٨</div>
              <div style={{ display: "flex", borderTop: "2px solid #000" }}>
                <div style={{ padding: "0 8px", borderRight: "2px solid #000" }}>٣</div>
                <div style={{ padding: "0 8px", letterSpacing: 6 }}>٨٩,٤</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", paddingLeft: 24, letterSpacing: 6, alignItems: "flex-start", width: "100%" }}>
                <div>- ٦</div>
                <div style={{ borderTop: "2px solid #000", width: 30, margin: "2px 0" }}></div>
                <div style={{ paddingLeft: 12 }}>٢٩</div>
                <div style={{ paddingLeft: 0 }}>- ٢٧</div>
                <div style={{ borderTop: "2px solid #000", width: 40, margin: "2px 0", marginLeft: 10 }}></div>
                <div style={{ paddingLeft: 24 }}>٢٤</div>
                <div style={{ paddingLeft: 10 }}>- ٢٤</div>
                <div style={{ borderTop: "2px solid #000", width: 40, margin: "2px 0", marginLeft: 20 }}></div>
                <div style={{ paddingLeft: 24 }}>٠٠</div>
              </div>
            </div>
          )`);


content = content.replace(/answer: <div style=\{\{ color: "#16a34a", fontWeight: "bold", fontSize: 18 \}\}>٢١٥,٣١<\/div>/, `answer: (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 20px)", textAlign: "center", fontSize: 20, fontFamily: "Calibri", direction: "ltr" }}>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div style={{ color: "#c026d3", fontSize: 14 }}>٤</div>
              <div style={{ color: "#c026d3", fontSize: 14 }}>١٠</div>

              <div></div>
              <div>٣</div>
              <div>٤</div>
              <div>٧</div>
              <div>,</div>
              <div style={{ textDecoration: "line-through" }}>٥</div>
              <div style={{ textDecoration: "line-through" }}>٠</div>

              <div>-</div>
              <div>١</div>
              <div>٣</div>
              <div>٢</div>
              <div>,</div>
              <div>١</div>
              <div>٩</div>

              <div style={{ gridColumn: "1 / -1", borderBottom: "2px solid #000", margin: "4px 0" }}></div>

              <div style={{ color: "#c026d3", fontWeight: "bold" }}></div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٢</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>١</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٥</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>,</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>٣</div>
              <div style={{ color: "#c026d3", fontWeight: "bold" }}>١</div>
            </div>
          )`);

content = content.replace(/text: "✔ صح"/g, 'text: <span style={{ color: "#16a34a", fontWeight: "bold" }}>✔ صح</span>');
content = content.replace(/text: "✘ خطأ"/g, 'text: <span style={{ color: "#dc2626", fontWeight: "bold" }}>✘ خطأ</span>');
content = content.replace(/correctText: "✔ صح"/g, 'correctText: <span style={{ color: "#16a34a", fontWeight: "bold" }}>✔ صح</span>');
content = content.replace(/correctText: "✘ خطأ"/g, 'correctText: <span style={{ color: "#dc2626", fontWeight: "bold" }}>✘ خطأ</span>');


content = content.replace(/<ExamMCQCell\s+key=\{i\}\s+letter=\{opt\.letter\}\s+text=\{opt\.text\}/g, `<ExamMCQCell
                key={i}
                letter={opt.letter}
                text={opt.text as React.ReactNode}`);

fs.writeFileSync('src/routes/math-g7-diagnostic.tsx', content);
console.log('Done!');
