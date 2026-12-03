import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('src/routes/math-g9-ch1.tsx', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for idx, line in enumerate(lines, 1):
    if any(c in line for c in ['²', '³', '⁴', 'القوة', 'الأسية']):
        print(f"L{idx}: {line.strip()[:140]}")
