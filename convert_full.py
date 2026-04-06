from docx import Document
from docx.shared import Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx2pdf import convert
import re

# Read the markdown file
with open('project_report.md', 'r', encoding='utf-8') as f:
    content = f.read()

# Create a new document
doc = Document()

# Set default font
style = doc.styles['Normal']
font = style.font
font.name = 'Calibri'
font.size = Pt(11)

# Parse markdown and convert to DOCX
lines = content.split('\n')
in_code_block = False
code_content = []

def add_heading(doc, text, level):
    heading = doc.add_heading(text, level=level)
    heading.alignment = WD_ALIGN_PARAGRAPH.LEFT

# Process line by line
i = 0
while i < len(lines):
    line = lines[i]
    
    if not line.strip() and i == 0:
        i += 1
        continue
    
    # Code blocks
    if line.startswith('```'):
        if not in_code_block:
            in_code_block = True
            code_content = []
            i += 1
            continue
        else:
            in_code_block = False
            code_text = '\n'.join(code_content)
            p = doc.add_paragraph(code_text)
            p.runs[0].font.name = 'Consolas'
            p.runs[0].font.size = Pt(10)
            i += 1
            continue
    
    if in_code_block:
        code_content.append(line)
        i += 1
        continue
    
    # Skip horizontal rules
    if line.strip() in ['---', '***', '___']:
        i += 1
        continue
    
    # Chapter headings (H1)
    if line.startswith('# ') and 'CHAPTER' in line.upper():
        if i > 0:
            doc.add_page_break()
        add_heading(doc, line.replace('# ', '').strip(), level=1)
    
    # Section headings (H2)
    elif line.startswith('## '):
        if i > 0 and not lines[i-1].strip().startswith('#'):
            doc.add_paragraph()
        add_heading(doc, line.replace('## ', '').strip(), level=2)
    
    # Subsection headings (H3)
    elif line.startswith('### '):
        add_heading(doc, line.replace('### ', '').strip(), level=3)
    
    # Bold text
    elif '**' in line:
        parts = re.split(r'(\*\*[^*]+\*\*|\*[^*]+\*)', line)
        p = doc.add_paragraph()
        for part in parts:
            if part.startswith('**') and part.endswith('**'):
                run = p.add_run(part.replace('**', ''))
                run.bold = True
            elif part.startswith('*') and part.endswith('*'):
                run = p.add_run(part.replace('*', ''))
                run.italic = True
            else:
                p.add_run(part)
    
    # Tables
    elif line.startswith('|'):
        table_lines = [line]
        i += 1
        while i < len(lines) and lines[i].startswith('|'):
            if '---' not in lines[i]:
                table_lines.append(lines[i])
            i += 1
        i -= 1
        
        if len(table_lines) >= 2:
            headers = [h.strip() for h in table_lines[0].split('|')[1:-1]]
            table = doc.add_table(rows=1, cols=len(headers))
            table.style = 'Table Grid'
            
            hdr_cells = table.rows[0].cells
            for j, header in enumerate(headers):
                hdr_cells[j].text = header
                hdr_cells[j].paragraphs[0].runs[0].bold = True
            
            for row_data in table_lines[2:]:
                cells = [c.strip() for c in row_data.split('|')[1:-1]]
                if len(cells) == len(headers):
                    row_cells = table.add_row().cells
                    for j, cell in enumerate(cells):
                        row_cells[j].text = cell
    
    elif line.strip():
        p = doc.add_paragraph(line.strip())
    
    i += 1

# Save the document
doc.save('project_report_final.docx')
print("DOCX created successfully!")

# Convert to PDF
try:
    convert("project_report_final.docx", "project_report_final.pdf")
    print("PDF created successfully!")
except Exception as e:
    print(f"PDF conversion: {e}")
    print("To create PDF manually: Open DOCX in MS Word and Save As PDF")