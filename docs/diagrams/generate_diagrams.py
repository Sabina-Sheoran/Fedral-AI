from PIL import Image, ImageDraw, ImageFont
import textwrap

WIDTH, HEIGHT = 1200, 1600
BG_COLOR = (255, 255, 255)
TEXT_COLOR = (0, 0, 0)
ACCENT_COLORS = {
    'blue': (52, 152, 219),
    'green': (46, 204, 113),
    'yellow': (241, 196, 15),
    'red': (231, 76, 60),
    'purple': (155, 89, 182),
    'orange': (230, 126, 34),
    'gray': (149, 165, 166),
    'light_blue': (189, 195, 199),
}

def create_base_image():
    img = Image.new('RGB', (WIDTH, HEIGHT), BG_COLOR)
    draw = ImageDraw.Draw(img)
    try:
        font_title = ImageFont.truetype("arial.ttf", 28)
        font_header = ImageFont.truetype("arial.ttf", 20)
        font_body = ImageFont.truetype("arial.ttf", 14)
        font_small = ImageFont.truetype("arial.ttf", 12)
    except:
        font_title = ImageFont.load_default()
        font_header = ImageFont.load_default()
        font_body = ImageFont.load_default()
        font_small = ImageFont.load_default()
    return img, draw, font_title, font_header, font_body, font_small

def draw_box(draw, x, y, w, h, fill, outline):
    draw.rectangle([x, y, x+w, y+h], fill=fill, outline=outline, width=2)

def draw_arrow(draw, x1, y1, x2, y2, color):
    draw.line([x1, y1, x2, y2], fill=color, width=2)

def draw_text(draw, text, x, y, font, color=TEXT_COLOR):
    draw.text((x, y), text, fill=color, font=font)

def generate_architecture_diagram():
    img, draw, ft, fh, fb, fs = create_base_image()
    
    draw_text(draw, "Figure 1: FEDRAL.AI System Architecture", 300, 30, ft)
    
    layers = [
        (60, 140, "PRESENTATION LAYER", "Admin Dashboard (React)", ACCENT_COLORS['blue']),
        (280, 440, "APPLICATION LAYER", "Backend Server (FastAPI)", ACCENT_COLORS['green']),
        (500, 680, "DATA LAYER", "SQLite + Model Artifacts", ACCENT_COLORS['yellow']),
        (720, 950, "CLIENT LAYER", "Desktop Agent (Python)", ACCENT_COLORS['gray']),
    ]
    
    for y, h, title, desc, color in layers:
        draw_box(draw, 50, y, 1100, h, (255, 255, 255), color)
        draw_text(draw, title, 60, y + 10, fh, color)
        draw_text(draw, desc, 60, y + 40, fb)
        
        if y > 60:
            draw.line([50, y, 1150, y], fill=color, width=3)
    
    components = [
        (100, 90, "Dashboard", "Page"),
        (250, 90, "Experiments", "Page"),
        (400, 90, "Clients", "Page"),
        (550, 90, "Compliance", "Page"),
        (700, 90, "Settings", "Page"),
        
        (100, 310, "REST API", "Endpoints"),
        (300, 310, "Federated", "Learning"),
        (500, 310, "Aggregation", "Service"),
        (700, 310, "Differential", "Privacy"),
        
        (150, 530, "SQLite", "Database"),
        (400, 530, "Model", "Artifacts"),
        (650, 530, "Audit", "Logs"),
        
        (150, 760, "Data", "Loader"),
        (350, 760, "Local", "Training"),
        (550, 760, "Differential", "Privacy"),
    ]
    
    for x, y, title, subtitle in components:
        draw_box(draw, x, y, 100, 70, ACCENT_COLORS['light_blue'], (100, 100, 100))
        draw_text(draw, title, x + 10, y + 10, fb)
        draw_text(draw, subtitle, x + 10, y + 40, fs)
    
    arrows = [
        (150, 160, 150, 280),
        (300, 160, 300, 280),
        (500, 160, 500, 280),
        
        (150, 380, 150, 500),
        (350, 380, 350, 500),
        (550, 380, 550, 500),
    ]
    
    for x1, y1, x2, y2 in arrows:
        draw.line([x1, y1, x2, y2], fill=(100, 100, 100), width=2)
    
    draw_text(draw, "Hospital System (Local Data)", 800, 900, fb)
    draw.ellipse([850, 900, 950, 960], fill=ACCENT_COLORS['orange'], outline=(0,0,0))
    
    img.save('E:/Sem4/Fedral_Project/docs/diagrams/architecture-diagram.png')
    print("Architecture diagram saved!")

def generate_data_flow_diagram():
    img, draw, ft, fh, fb, fs = create_base_image()
    
    draw_text(draw, "Figure 2: Federated Learning Data Flow", 300, 20, ft)
    
    steps = [
        (80, 80, "1. EXPERIMENT SETUP", "Admin creates experiment config", ACCENT_COLORS['blue']),
        (200, 200, "2. MODEL BROADCAST", "Server distributes global model", ACCENT_COLORS['green']),
        (320, 320, "3. LOCAL TRAINING", "Hospitals train on local data", ACCENT_COLORS['purple']),
        (440, 440, "4. DIFFERENTIAL PRIVACY", "Apply Laplace noise", ACCENT_COLORS['orange']),
        (560, 560, "5. CONTRIBUTION SUBMIT", "Send weight updates", ACCENT_COLORS['yellow']),
        (680, 680, "6. AGGREGATION", "Combine using FedAvg", ACCENT_COLORS['red']),
        (800, 800, "7. ITERATE", "Repeat for next round", ACCENT_COLORS['green']),
    ]
    
    for y, h, title, desc, color in steps:
        draw_box(draw, 50, y, 1100, h, (255, 255, 255), color)
        draw_text(draw, title, 60, y + 10, fh, color)
        draw_text(draw, desc, 60, y + 40, fb)
    
    hospitals = [(100, 340, "Hospital A"), (350, 340, "Hospital B"), (600, 340, "Hospital C")]
    for x, y, name in hospitals:
        draw_box(draw, x, y, 80, 60, ACCENT_COLORS['light_blue'], (0,0,0))
        draw_text(draw, name, x + 5, y + 20, fs)
    
    for i in range(6):
        draw.line([150, 170 + i*20, 150, 190 + i*20], fill=(100,100,100), width=2)
    
    draw.ellipse([500, 500, 700, 600], fill=ACCENT_COLORS['green'], outline=(0,0,0))
    draw_text(draw, "Aggregation", 530, 530, fb)
    draw_text(draw, "FedAvg / CWMed", 520, 555, fs)
    
    img.save('E:/Sem4/Fedral_Project/docs/diagrams/data-flow-diagram.png')
    print("Data Flow diagram saved!")

def generate_sequence_diagram():
    img, draw, ft, fh, fb, fs = create_base_image()
    
    draw_text(draw, "Figure 3: Federated Learning Sequence Diagram", 280, 20, ft)
    
    actors = [(150, 100, "Admin"), (400, 100, "Server"), (650, 100, "Hospital A")]
    for x, y, name in actors:
        draw.ellipse([x-40, y-20, x+40, y+20], fill=ACCENT_COLORS['blue'], outline=(0,0,0))
        draw_text(draw, name, x-20, y-15, fb)
    
    timeline_y = 150
    draw.line([150, timeline_y, 150, 900], fill=(100,100,100), width=2)
    draw.line([400, timeline_y, 400, 900], fill=(100,100,100), width=2)
    draw.line([650, timeline_y, 650, 900], fill=(100,100,100), width=2)
    
    events = [
        (150, 180, "Create Experiment", "POST /api/experiments"),
        (400, 220, "Broadcast Model", "Round 1"),
        (650, 280, "Local Training", "5 epochs"),
        (650, 340, "Apply Privacy", "ε=2.0"),
        (650, 400, "Submit Contribution", "POST /api/contributions"),
        (400, 460, "Aggregate", "FedAvg"),
        (400, 520, "Update Model", "Round 2"),
        (400, 700, "Complete", "Final Model"),
    ]
    
    for x, y, event, detail in events:
        draw.line([x-30, y, x+30, y], fill=(100,100,100), width=1)
        if x == 150:
            draw.line([150, y, 400, y+20], fill=(100,100,100), width=1)
            draw.line([400, y+20, 650, y], fill=(100,100,100), width=1)
        elif x == 400:
            draw.line([400, y, 650, y+20], fill=(100,100,100), width=1)
        elif x == 650:
            draw.line([650, y, 400, y+20], fill=(100,100,100), width=1)
        
        draw_text(draw, event, x + 50, y - 8, fs)
        draw_text(draw, detail, x + 50, y + 8, fs)
    
    img.save('E:/Sem4/Fedral_Project/docs/diagrams/sequence-diagram.png')
    print("Sequence diagram saved!")

def generate_er_diagram():
    img, draw, ft, fh, fb, fs = create_base_image()
    
    draw_text(draw, "Figure 4: Database Entity-Relationship Diagram", 280, 20, ft)
    
    tables = [
        (80, 100, "Hospital", ["id (PK)", "name", "type", "location", "status", "samples"], ACCENT_COLORS['blue']),
        (400, 100, "Experiment", ["id (PK)", "name", "rounds", "epsilon", "status"], ACCENT_COLORS['green']),
        (80, 400, "Contribution", ["id (PK)", "hospital_id (FK)", "experiment_id (FK)", "weights", "accuracy"], ACCENT_COLORS['purple']),
        (400, 400, "GlobalModel", ["id (PK)", "version", "accuracy", "weights_path"], ACCENT_COLORS['orange']),
        (80, 650, "AuditLog", ["id (PK)", "user_id", "action", "timestamp"], ACCENT_COLORS['red']),
        (400, 650, "User", ["id (PK)", "name", "email", "role_id (FK)"], ACCENT_COLORS['yellow']),
    ]
    
    for x, y, name, fields, color in tables:
        h = len(fields) * 20 + 40
        draw_box(draw, x, y, 200, h, (255, 255, 255), color)
        draw_text(draw, name, x + 70, y + 10, fb, color)
        draw.line([x, y+30, x+200, y+30], fill=color, width=2)
        
        for i, field in enumerate(fields):
            draw_text(draw, field, x + 10, y + 40 + i*18, fs)
    
    draw.line([180, 200, 180, 280], fill=(100,100,100), width=2)
    draw.line([180, 280, 480, 280], fill=(100,100,100), width=2)
    draw.line([480, 280, 480, 200], fill=(100,100,100), width=2)
    draw_text(draw, "1:N", 310, 270, fs)
    
    draw.line([180, 380, 400, 380], fill=(100,100,100), width=2)
    draw.polygon([400, 375, 410, 380, 400, 385], fill=(100,100,100))
    draw_text(draw, "N:1", 270, 370, fs)
    
    draw.line([180, 600, 180, 630], fill=(100,100,100), width=2)
    draw.line([180, 630, 480, 630], fill=(100,100,100), width=2)
    draw.line([480, 630, 480, 650], fill=(100,100,100), width=2)
    draw_text(draw, "N:1", 310, 620, fs)
    
    img.save('E:/Sem4/Fedral_Project/docs/diagrams/er-diagram.png')
    print("ER Diagram saved!")

if __name__ == "__main__":
    generate_architecture_diagram()
    generate_data_flow_diagram()
    generate_sequence_diagram()
    generate_er_diagram()
    print("All diagrams generated successfully!")
