<div align="center">

# 🏥 FEDRAL.AI
### Federated Learning Platform for Privacy-Preserving Healthcare AI

[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-2.0-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Electron](https://img.shields.io/badge/Electron-29-47848F?style=for-the-badge&logo=electron&logoColor=white)](https://www.electronjs.org)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge)]()

> **Train AI models across hospitals — without ever sharing patient data.**  
> Built on Federated Learning + Differential Privacy for HIPAA/GDPR compliance.

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [The Problem We Solve](#-the-problem-we-solve)
- [Core Concepts](#-core-concepts)
- [System Architecture](#-system-architecture)
- [Federated Learning Flow](#-federated-learning-flow)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Data Models](#-data-models)
- [API Reference](#-api-reference)
- [Screenshots](#-screenshots)
- [Getting Started](#-getting-started)
- [Running the System](#-running-the-system)
- [Docker Deployment](#-docker-deployment)
- [Privacy & Compliance](#-privacy--compliance)
- [Real-World Use Cases](#-real-world-use-cases)

---

## 🌟 Overview

**FEDRAL.AI** is a full-stack, production-ready platform that enables multiple hospitals to collaboratively train AI/ML models using **Federated Learning** — a privacy-first machine learning paradigm where **raw patient data never leaves the hospital's premises**.

The platform consists of three tightly integrated components:
- A **Python/FastAPI Backend** — the central coordination server
- A **React/Vite Admin Dashboard** — for managing hospitals, experiments, and compliance
- An **Electron Desktop Agent** — installed at each hospital for local training

---

## 🔴 The Problem We Solve

```
Hospital A  ──────┐
  1,000 patients  │
                  │   ❌ Cannot share patient data
Hospital B  ──────┤      (HIPAA / GDPR laws)
  2,000 patients  │
                  │
Hospital C  ──────┘
  1,500 patients
```

Hospitals hold enormous amounts of patient data that could power life-saving AI — but **data privacy laws make sharing illegal**. Traditional centralized ML requires pooling data, which is impossible in healthcare.

FEDRAL.AI solves this with Federated Learning: hospitals share **what they learned, not what they know**.

---

## 💡 Core Concepts

### 🔄 Federated Learning

Each hospital trains a model locally on its own data and sends only the **model weight updates** (gradients) to the central server. The server aggregates these updates into a smarter **global model**, which is distributed back to all hospitals.

```
┌──────────────────────────────────────────────────────┐
│                FEDERATED LEARNING ROUND               │
│                                                       │
│  Hospital A          Hospital B          Hospital C   │
│  ┌─────────┐        ┌─────────┐        ┌─────────┐  │
│  │Local    │        │Local    │        │Local    │  │
│  │Training │        │Training │        │Training │  │
│  │on own   │        │on own   │        │on own   │  │
│  │data     │        │data     │        │data     │  │
│  └────┬────┘        └────┬────┘        └────┬────┘  │
│       │ Weight Δ         │ Weight Δ          │Weight Δ│
│       │ + DP Noise       │ + DP Noise        │+DP Noise│
│       └──────────────────┴──────────────────┘       │
│                          │                           │
│                   ┌──────▼──────┐                   │
│                   │  Aggregation │                   │
│                   │  (FedAvg)   │                   │
│                   └──────┬──────┘                   │
│                          │ Global Model              │
│          ┌───────────────┼───────────────┐          │
│          ▼               ▼               ▼          │
│     Hospital A      Hospital B      Hospital C       │
└──────────────────────────────────────────────────────┘
```

### 🔐 Differential Privacy (DP)

Before sending weight updates to the server, each hospital applies **Laplace noise** to the gradients. This provides a mathematical privacy guarantee, making it impossible to reverse-engineer individual patient records — even from the model updates.

```
Real Gradient → [ Add Laplace Noise (ε) ] → Noised Gradient → Server
```

**Privacy Budget (ε — Epsilon):**

| Epsilon (ε) | Privacy Level | Accuracy Impact |
|-------------|--------------|-----------------|
| 0.5         | 🛡️ Very High  | Slight reduction |
| 1.0         | 🔒 High       | Minimal          |
| 2.0         | ⚖️ Balanced   | Recommended      |
| 5.0+        | ⚠️ Low        | High accuracy    |

### 🧮 FedAvg Aggregation

The server uses **Federated Averaging (FedAvg)** — a weighted average of all hospital weight updates, proportional to the number of samples contributed:

```
Global_Weights = Σ (n_k / N) × Local_Weights_k

where:
  n_k = number of samples from hospital k
  N   = total samples across all hospitals
```

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        FEDRAL.AI SYSTEM                      │
│                                                             │
│  ┌───────────────────────────────────────┐                 │
│  │         ADMIN BROWSER (Port 5173)      │                 │
│  │         React + Vite Dashboard         │                 │
│  │                                       │                 │
│  │  ┌──────────┐  ┌──────────────────┐  │                 │
│  │  │Dashboard │  │  Experiments Mgmt │  │                 │
│  │  ├──────────┤  ├──────────────────┤  │                 │
│  │  │Hospitals │  │  Compliance Logs  │  │                 │
│  │  ├──────────┤  ├──────────────────┤  │                 │
│  │  │Inbox     │  │  Test Your Data   │  │                 │
│  │  └──────────┘  └──────────────────┘  │                 │
│  └──────────────────┬────────────────────┘                 │
│                     │ HTTP REST API Calls                   │
│                     ▼                                       │
│  ┌──────────────────────────────────────┐                  │
│  │      BACKEND SERVER (Port 8000)       │                  │
│  │         FastAPI + Python              │                  │
│  │                                      │                  │
│  │  ┌──────────┐  ┌───────────────────┐ │                  │
│  │  │ Routers  │  │   Services         │ │                  │
│  │  │/hospitals│  │ federated_learning │ │                  │
│  │  │/experiments  │ aggregator        │ │                  │
│  │  │/admin    │  │ differential_priv  │ │                  │
│  │  └──────────┘  └───────────────────┘ │                  │
│  │                                      │                  │
│  │  ┌────────────────────────────────┐  │                  │
│  │  │   SQLite Database (database.db) │  │                  │
│  │  │  Hospitals | Experiments       │  │                  │
│  │  │  Contributions | AuditLogs     │  │                  │
│  │  │  GlobalModel | Users           │  │                  │
│  │  └────────────────────────────────┘  │                  │
│  └─────────────────┬────────────────────┘                  │
│                    │ Weight Exchange API                    │
│         ┌──────────┼──────────┐                            │
│         ▼          ▼          ▼                            │
│  ┌────────────┐ ┌──────────┐ ┌──────────┐                 │
│  │ Hospital A │ │Hospital B│ │Hospital C│                 │
│  │  Electron  │ │ Electron │ │ Electron │                 │
│  │  Agent     │ │  Agent   │ │  Agent   │                 │
│  │            │ │          │ │          │                 │
│  │ Local CSV  │ │Local CSV │ │Local CSV │                 │
│  │ Training   │ │Training  │ │Training  │                 │
│  │ (Private!) │ │(Private!)│ │(Private!)│                 │
│  └────────────┘ └──────────┘ └──────────┘                 │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Federated Learning Flow

```mermaid
flowchart TD
    A([👨‍💼 Admin Creates Experiment]) --> B[Configure Parameters\nRounds / Epsilon / Model]
    B --> C{Select Participating\nHospitals}
    C --> D[Notify Hospital Desktop Agents]
    
    D --> E1[🏥 Hospital A\nLocal Training]
    D --> E2[🏥 Hospital B\nLocal Training]
    D --> E3[🏥 Hospital C\nLocal Training]
    
    E1 --> F1[Apply DP Noise\nLaplace ε]
    E2 --> F2[Apply DP Noise\nLaplace ε]
    E3 --> F3[Apply DP Noise\nLaplace ε]
    
    F1 --> G[📡 Send Weight Δ to Server]
    F2 --> G
    F3 --> G
    
    G --> H[🧮 FedAvg Aggregation\nWeighted Average]
    H --> I[📊 Update Global Model]
    I --> J{More Rounds?}
    
    J -- Yes --> K[Distribute Updated\nGlobal Model]
    K --> E1 & E2 & E3
    
    J -- No --> L([✅ Final Global Model Ready])
    L --> M[Admin Views Results\non Dashboard]
```

---

## 💾 Data Flow — What Leaves Each Hospital

```
╔══════════════════════════════════════════════════════════╗
║                    HOSPITAL BOUNDARY                      ║
║                                                          ║
║   Patient CSV Data                                       ║
║   ┌────────────────────────────────────┐                ║
║   │ patient_id | age | bp | glucose... │  ← STAYS HERE  ║
║   │ P001       | 54  | 120 | 98...    │                ║
║   │ P002       | 67  | 145 | 112...   │                ║
║   └────────────────────────────────────┘                ║
║                     │                                    ║
║               Local Training                             ║
║                     │                                    ║
║   Model Weights ← Generated Locally                     ║
║   [0.23, -0.87, 0.41, ...] + Gaussian Noise             ║
╚═════════════════════════════╤════════════════════════════╝
                              │
                      ← ONLY THIS LEAVES →
                              │
                              ▼
                    ┌──────────────────┐
                    │  FEDRAL SERVER   │
                    │  Aggregates all  │
                    │  weight updates  │
                    └──────────────────┘
```

---

## 📁 Project Structure

```
Fedral_Project/
│
├── 📂 backend/                     # Python FastAPI Server
│   ├── 📂 app/
│   │   ├── main.py                 # App entry point, CORS, routers
│   │   ├── models.py               # SQLModel data definitions
│   │   ├── database.py             # SQLite connection & setup
│   │   ├── 📂 routers/
│   │   │   ├── hospitals.py        # Hospital CRUD & status
│   │   │   ├── experiments.py      # Experiment lifecycle
│   │   │   ├── admin.py            # Admin settings & audit
│   │   │   ├── hospital_agent.py   # Weight submission API
│   │   │   └── public_test.py      # Public data testing API
│   │   └── 📂 services/
│   │       ├── federated_learning.py  # Training round orchestration
│   │       └── aggregator.py          # FedAvg implementation
│   └── Dockerfile
│
├── 📂 frontend/                    # React + Vite Admin Dashboard
│   ├── 📂 src/
│   │   ├── App.jsx                 # Root app with routing
│   │   ├── 📂 pages/
│   │   │   ├── DashboardHome.jsx   # Overview stats & metrics
│   │   │   ├── ExperimentsPage.jsx # Create & manage experiments
│   │   │   ├── ExperimentDetail.jsx# Live round tracking
│   │   │   ├── ClientsPage.jsx     # Hospital list & status
│   │   │   ├── HospitalDetail.jsx  # Individual hospital view
│   │   │   ├── CompliancePage.jsx  # Audit logs & privacy reports
│   │   │   ├── TestYourDataPage.jsx# Public data testing UI
│   │   │   ├── InboxPage.jsx       # Notifications
│   │   │   ├── PermissionsPage.jsx # Role management
│   │   │   └── SettingsPage.jsx    # Platform configuration
│   │   ├── 📂 components/          # Reusable UI components
│   │   ├── 📂 layouts/             # Page layouts & sidebar
│   │   └── 📂 services/            # API client functions
│   └── Dockerfile
│
├── 📂 desktop-agent/               # Electron Hospital App
│   ├── 📂 electron/
│   │   └── main.js                 # Electron main process
│   ├── 📂 src/                     # React UI for the agent
│   ├── 📂 python/                  # Bundled Python ML worker
│   │   └── worker.py               # Local training & DP logic
│   └── package.json
│
├── 📂 public_portal/               # Public-facing hospital portal
├── 📂 docs/                        # Documentation & screenshots
│   ├── 📂 screenshots/
│   │   ├── 📂 frontend/            # Dashboard screenshots
│   │   └── 📂 desktop-agent/       # Agent screenshots
│   ├── paper.md                    # Research paper draft
│   └── viva_notes.md
│
├── docker-compose.yml              # Full-stack Docker config
├── requirements.txt                # Python dependencies
├── setup.sh                        # Unix setup script
├── run-web.ps1                     # Windows web runner
├── run-electron.ps1                # Windows Electron runner
└── start_hospital_system.sh        # Full system launcher
```

---

## 🛠️ Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Backend** | Python + FastAPI | 3.10+ / 2.0 | REST API server, FL orchestration |
| **Database** | SQLite + SQLModel | — | Persistent storage, ORM |
| **Frontend** | React + Vite | 18 / 5.x | Admin dashboard UI |
| **Desktop** | Electron | 29 | Hospital-side local training app |
| **ML/Math** | NumPy + PyTorch | — | Weight aggregation & local training |
| **Privacy** | Laplace Mechanism | — | Differential Privacy noise injection |
| **Charts** | Recharts | 2.x | Live training metrics visualization |
| **Animation** | Framer Motion | 12.x | Smooth UI transitions |
| **PDF Export** | jsPDF | 4.x | Privacy report generation |
| **CSV Parsing** | PapaParse | 5.x | Hospital data ingestion |
| **Containers** | Docker + Compose | — | Reproducible deployment |

---

## 🗄️ Data Models

### Hospital
```python
class Hospital(SQLModel, table=True):
    id: str                  # CL-XXXXXX (auto-generated)
    name: str
    type: str                # "General Hospital", "ICU", etc.
    location: str
    contact_email: str
    status: str              # "online" | "training" | "offline"
    samples: int             # Number of local training samples
    last_accuracy: float     # Latest local model accuracy
    privacy_budget: float    # Epsilon (ε) assigned to this hospital
    connected_since: datetime
```

### Experiment
```python
class Experiment(SQLModel, table=True):
    id: str                  # EXP-XXXXXXXX (auto-generated)
    name: str
    dataset: str             # e.g., "ICU Biomarkers"
    model: str               # e.g., "Logistic Regression"
    rounds: int              # Training rounds (default: 10)
    epsilon: float           # Global privacy budget
    min_clients: int         # Minimum hospitals needed
    fairness_enforced: bool  # Equal weighting regardless of samples
    robust_aggregation: bool # Median-based aggregation
    status: str              # "draft" | "running" | "completed"
    current_round: int
    metrics_json: str        # JSON array of per-round metrics
```

### Contribution
```python
class Contribution(SQLModel, table=True):
    hospital_id: str
    contribution_hash: str   # Deduplication hash
    weight_delta_size: int   # Bytes of model update sent
    privacy_budget: float    # Epsilon used for this contribution
    samples_count: int
    accuracy: float          # Local model accuracy before sending
    status: str              # "pending" | "accepted" | "rejected"
```

### Entity Relationship Diagram

```
┌──────────────┐        ┌───────────────┐       ┌──────────────┐
│   Hospital    │        │ Contribution  │       │  Experiment  │
├──────────────┤        ├───────────────┤       ├──────────────┤
│ id (PK)      │──┐     │ id (PK)       │   ┌──│ id (PK)      │
│ name         │  └────▶│ hospital_id   │   │  │ name         │
│ status       │        │ contribution_ │   │  │ rounds       │
│ samples      │        │   hash        │   │  │ epsilon      │
│ privacy_     │        │ weight_delta_ │   │  │ status       │
│   budget     │        │   size        │   │  │ metrics_json │
│ last_accuracy│        │ samples_count │   │  └──────────────┘
└──────────────┘        │ accuracy      │   │
                        │ status        │   │  ┌──────────────┐
┌──────────────┐        └───────────────┘   │  │ GlobalModel  │
│   AuditLog   │                            │  ├──────────────┤
├──────────────┤        ┌───────────────┐   └─▶│ id           │
│ id (PK)      │        │     User      │      │ version      │
│ user_id (FK) │        ├───────────────┤      │ total_samples│
│ action       │        │ id (PK)       │      │ current_     │
│ result       │        │ name          │      │   accuracy   │
│ timestamp    │        │ email         │      │ weights_path │
│ details      │        │ role_id (FK)  │      │ updated_at   │
└──────────────┘        │ hospital_id   │      └──────────────┘
                        └───────────────┘
```

---

## 🌐 API Reference

The backend runs at `http://localhost:8000`. Interactive docs available at:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

### Key Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | System health check |
| `GET` | `/hospitals` | List all connected hospitals |
| `POST` | `/hospitals` | Register a new hospital |
| `GET` | `/hospitals/{id}` | Get hospital details |
| `PATCH` | `/hospitals/{id}` | Update hospital status |
| `GET` | `/experiments` | List all experiments |
| `POST` | `/experiments` | Create new experiment |
| `POST` | `/experiments/{id}/start` | Start training rounds |
| `POST` | `/experiments/{id}/stop` | Stop experiment |
| `POST` | `/agent/contribute` | Hospital submits weight update |
| `GET` | `/agent/global-model` | Download current global model |
| `GET` | `/admin/audit-logs` | Get compliance audit trail |
| `POST` | `/public/test` | Test CSV data (public endpoint) |

---

## 📸 Screenshots

### Admin Dashboard — Overview
![Dashboard Overview](docs/screenshots/frontend/01_dashboard.png)

### Experiments Management
![Experiments Page](docs/screenshots/frontend/02_experiments.png)

### Hospital Clients View
![Clients Page](docs/screenshots/frontend/03_hospitals.png)

### Live Experiment Training Detail
![Experiment Detail](docs/screenshots/frontend/04_experiment_detail.png)

### Hospital Status & Management
![Hospital Management](docs/screenshots/frontend/05_clients.png)

### Platform Settings
![Settings Page](docs/screenshots/frontend/06_settings.png)

### Compliance & Audit Logs
![Compliance Page](docs/screenshots/frontend/07_compliance.png)

### Permissions & Roles
![Permissions Page](docs/screenshots/frontend/08_permissions.png)

### Test Your Data (Public Portal)
![Test Data Page](docs/screenshots/frontend/09_test_your_data.png)

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version | Download |
|------|---------|----------|
| Python | 3.10+ | [python.org](https://python.org) |
| Node.js | 18+ | [nodejs.org](https://nodejs.org) |
| npm | 9+ | Bundled with Node.js |
| Git | Any | [git-scm.com](https://git-scm.com) |

### 1. Clone the Repository

```bash
git clone https://github.com/Sabina-Sheoran/Fedral-AI.git
cd Fedral-AI
```

### 2. Backend Setup

```bash
# Create and activate virtual environment
python -m venv .venv

# Windows
.venv\Scripts\Activate.ps1

# macOS/Linux
source .venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt
```

### 3. Frontend Setup

```bash
cd frontend
npm install
cd ..
```

### 4. Desktop Agent Setup *(optional — for hospital clients)*

```bash
cd desktop-agent
npm install
cd ..
```

---

## ▶️ Running the System

### Option A — PowerShell (Windows)

**Run Backend + Frontend together:**
```powershell
.\run-web.ps1
```

**Run with Desktop Agent:**
```powershell
.\run-electron.ps1
```

### Option B — Manual (step by step)

**Terminal 1 — Backend:**
```powershell
.venv\Scripts\python.exe -m uvicorn app.main:app --app-dir backend --host 127.0.0.1 --port 8000 --reload
```

**Terminal 2 — Frontend:**
```powershell
cd frontend
npm run dev
```

**Terminal 3 — Desktop Agent (optional):**
```powershell
cd desktop-agent
npm run electron:dev
```

### Option C — Linux/macOS

```bash
bash start_hospital_system.sh
```

### Access Points

| Service | URL |
|---------|-----|
| 🌐 Admin Dashboard | http://localhost:5173 |
| 🔌 Backend API | http://localhost:8000 |
| 📖 API Docs (Swagger) | http://localhost:8000/docs |

---

## 🐳 Docker Deployment

```bash
# Build and start all services
docker-compose up --build

# Stop all services
docker-compose down
```

Services defined in `docker-compose.yml`:
- `backend` — FastAPI on port 8000
- `frontend` — React/Vite on port 5173

---

## 🔒 Privacy & Compliance

### Differential Privacy Implementation

FEDRAL.AI implements the **Laplace Mechanism** for ε-differential privacy:

```
Noise ~ Laplace(0, sensitivity / ε)
```

- **Sensitivity** is computed per-layer based on gradient norms
- **ε (epsilon)** is configurable per-experiment (default: `2.0`)
- Each hospital has a **privacy budget** tracked over time
- All privacy-relevant actions are **audit logged**

### Compliance Features

| Feature | Description |
|---------|-------------|
| ✅ Audit Logs | Every action logged with timestamp, user, result |
| ✅ Data Minimization | Only weight deltas transmitted, never raw data |
| ✅ Access Control | Role-based permissions (Admin / Hospital / Viewer) |
| ✅ No Data Retention | Hospital data never stored on the server |
| ✅ Privacy Budget Tracking | Epsilon budget enforced per hospital per round |
| ✅ Contribution Hashing | Weight updates hashed for integrity verification |

---

## 🌍 Real-World Use Cases

| Application | Description |
|------------|-------------|
| 🧬 ICU Deterioration Prediction | Early warning scores from multi-hospital ICU data |
| 🔬 Cancer Marker Detection | Collaborative oncology model without sharing biopsies |
| 💊 Drug Resistance Patterns | Identify antibiotic resistance across hospital networks |
| 🫀 Cardiac Risk Stratification | Heart disease models using distributed cardiology data |
| 🧠 Rare Disease Diagnosis | Aggregate rare disease patterns across smaller hospitals |

---

## 👥 Contributing

1. Fork this repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to your branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ by [Sabina Sheoran](https://github.com/Sabina-Sheoran)**

*Empowering hospitals to collaborate on AI — without compromising patient privacy.*

⭐ Star this project if you find it useful!

</div>