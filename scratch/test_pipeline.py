import os
import subprocess
import pymupdf
import re

EDGE_PATH = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'

def to_arabic_digits(num):
    arabic_digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩']
    return ''.join(arabic_digits[int(d)] for d in str(num))

# Let's read math-g9-ch1.tsx
with open(r'c:\Users\sofiane\Desktop\pixel-perfect-quiz-forge-main\src\routes\math-g9-ch1.tsx', 'r', encoding='utf-8') as f:
    math_code = f.read()

# Let's read loghati-g9-u1.tsx
with open(r'c:\Users\sofiane\Desktop\pixel-perfect-quiz-forge-main\src\routes\loghati-g9-u1.tsx', 'r', encoding='utf-8') as f:
    loghati_code = f.read()

print("Files read successfully")
