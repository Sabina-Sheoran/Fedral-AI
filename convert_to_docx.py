from docx import Document
import os

md_file = "project_report.md"
docx_file = "project_report_with_figures.docx"

def convert_markdown_to_docx(md_path, docx_path):
    doc = Document()
    
    with open(md_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    lines = content.split('\n')
    
    for line in lines:
        line = line.rstrip()
        
        if line.startswith('# '):
            title = doc.add_heading(line[2:], level=0)
        elif line.startswith('## '):
            doc.add_heading(line[3:], level=1)
        elif line.startswith('### '):
            doc.add_heading(line[4:], level=2)
        elif line.startswith('#### '):
            doc.add_heading(line[5:], level=3)
        elif line.startswith('**Figure'):
            p = doc.add_paragraph()
            p.add_run(line).bold = True
        elif line.startswith('**Table'):
            p = doc.add_paragraph()
            p.add_run(line).bold = True
        elif line.startswith('|') or line.startswith('---'):
            pass
        elif line.startswith('```'):
            pass
        elif line.startswith('../docs/'):
            pass
        elif line.strip():
            if len(line) > 3:
                doc.add_paragraph(line)
    
    doc.save(docx_path)
    print(f"Successfully converted to {docx_path}")

if __name__ == "__main__":
    convert_markdown_to_docx(md_file, docx_file)
