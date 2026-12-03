import os
import subprocess
import pymupdf

# Extract and generate HTML for math-g9-ch1
with open(r'c:\Users\sofiane\Desktop\pixel-perfect-quiz-forge-main\src\routes\math-g9-ch1.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

print("File read successfully, length:", len(content))
