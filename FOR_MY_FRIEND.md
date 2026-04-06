# 🏥 FEDRAL.AI — Explained for My Friend
### "A Healthcare AI Project... but written like you're 16 years old."

---

## 🤔 First, What is This Project Even About?

Okay imagine this situation:

> 🏥 Hospital A has data of **1000 patients**.
> 🏥 Hospital B has data of **2000 patients**.
> 🏥 Hospital C has data of **1500 patients**.

All these hospitals want to **train an AI model** together — so that the AI becomes really smart at predicting diseases from patient data.

**The problem?**
Hospitals **cannot share patient data** with each other. It's private. It's illegal. It's unethical.

**So what do we do?**
We built **FEDRAL.AI** — a platform where hospitals can **collaborate to train a shared AI model WITHOUT ever sharing their patient data**.

This magical technique is called → **Federated Learning** 🎉

---

## 💡 The Big Idea (Federated Learning in 1 Minute)

Instead of sending patient records, each hospital:
1. Trains an AI model **on its own data, on its own computer**
2. Sends only the **"what I learned" (model updates / weights)** to a central server
3. The central server **mixes together** what all hospitals learned
4. The resulting **smarter AI model** is sent back to everyone

Think of it like this:

> 📚 Three students study for an exam separately.
> They don't share their notes (private!).
> But they tell each other: *"I think Question 3 is about X"*.
> Together, they figure out the full picture. **Nobody shared their private notes.**

That's Federated Learning. The hospitals share knowledge, not data. 🔐

---

## 🔒 But Wait — Even the "What I Learned" Could Be Dangerous!

Good thinking! Even model weights (what the AI learned) could technically be reverse-engineered to figure out private patient info.

So we add a second protection — **Differential Privacy (DP)**.

**What does it do?**
Before a hospital sends its model updates to the server, we add a tiny bit of **random noise (fake data)** to it. This makes it mathematically impossible to trace back to any individual patient.

```
Real model update → Add random noise → Send to server
```

It's like saying: "I learned that patients with high blood pressure are at risk... but I'm also going to randomly tell you some fake things, so you can never be sure exactly which patient taught me this."

The amount of noise is controlled by a thing called **epsilon (ε)**:
- Low epsilon (e.g., 0.5) = More noise = **Stronger privacy** but slightly less accurate AI
- High epsilon (e.g., 8.0) = Less noise = **Weaker privacy** but more accurate AI

We let the admin control this balance. 🎛️

---

## 🏗️ Project Structure — What Are All These Folders?

```
Fedral_Project/
│
├── backend/          ← The SERVER brain 🧠
├── frontend/         ← The beautiful WEB DASHBOARD 🌐
├── desktop-agent/    ← App installed on hospital computers 💻
├── public_portal/    ← Simple website for hospitals to test their data 🏥
└── docs/             ← Documentation
```

Let's go through each one! 👇

---

## 🧠 Part 1: The BACKEND (The Brain)

**Location:** `backend/`
**Technology:** Python + FastAPI

**What is FastAPI?**
It's a Python framework to build APIs super fast. An API is basically a "waiter" — hospitals ask it questions, it gives answers.

**What does the backend DO?**

| What | Why |
|------|-----|
| Manages hospital accounts | Keeps track of which hospitals are connected |
| Runs experiments | Controls the federated learning training rounds |
| Aggregates model weights | Mixes together what all hospitals learned |
| Applies differential privacy | Adds noise to protect patient data |
| Stores everything | Saves all data in a database (SQLite) |
| Gives a REST API | So the frontend and desktop agent can talk to it |

**Key Files:**

| File | What it does |
|------|-------------|
| `backend/app/main.py` | Entry point — starts the server |
| `backend/app/models.py` | Defines data structures (Hospital, Experiment, etc.) |
| `backend/app/services/federated_learning.py` | The actual federated learning logic! |
| `backend/app/services/aggregator.py` | Mixes hospital model weights together |
| `backend/app/database.py` | Connects to the database |
| `backend/app/routers/` | Different URL routes (like /hospitals, /experiments) |

---

## 🌐 Part 2: The FRONTEND (What You See)

**Location:** `frontend/`
**Technology:** React + Vite (JavaScript)

**What is React?**
React is a JavaScript library for building web pages that update without refreshing. It's what makes modern apps feel snappy.

**What does the frontend DO?**

It's an **Admin Dashboard** — the person running this platform can:

| Page | What you can do there |
|------|----------------------|
| 🏠 Dashboard Home | See overview stats — hospitals connected, experiments running |
| 🏥 Clients Page | See all hospitals, their status (online/offline/training) |
| 🔬 Experiments Page | Create and manage federated learning experiments |
| 📊 Experiment Detail | Watch live training rounds, see accuracy improving |
| 🔐 Compliance Page | See privacy audit logs — who did what and when |
| 📬 Inbox | Messages/notifications from hospitals |
| ⚙️ Settings | Configure the platform |
| 🧪 Test Your Data | Hospitals can test their CSV data before contributing |

**Key Files:**

| File | What it is |
|------|------------|
| `frontend/src/App.jsx` | Main app with all page routes |
| `frontend/src/pages/DashboardHome.jsx` | Home dashboard page |
| `frontend/src/pages/ExperimentsPage.jsx` | Experiment list and creation |
| `frontend/src/pages/ClientsPage.jsx` | Hospital management |
| `frontend/src/pages/CompliancePage.jsx` | Audit logs and privacy compliance |

**How it talks to the backend:**
The frontend makes API calls (HTTP requests) to `http://localhost:8000` (where the backend is running).

---

## 💻 Part 3: The DESKTOP AGENT (Installed on Hospital Computers)

**Location:** `desktop-agent/`
**Technology:** Electron (JavaScript Desktop App)

**What is Electron?**
Electron lets you build desktop apps using web technologies (HTML/JS). Same technology that powers VS Code and Slack.

**What does the Desktop Agent DO?**

This is the app that gets **installed on each hospital's own computer**. It:

1. Lets the hospital **upload their patient data (CSV file)**
2. **Trains the AI model locally** on their own machine (data never leaves!)
3. Sends only the **model weight updates** to the central FEDRAL server
4. Shows the hospital its own privacy report

Think of it like: each hospital gets a little "box" they install. The box trains locally, and only sends its "opinion" to the server. The actual patient files always stay inside the box. 📦🔒

**Why Electron and not just a website?**
Because training AI models needs real computing power — it runs on the local machine. A website can't do that. A desktop app can.

---

## 🔄 How Does a Full Training Round Actually Work?

Here's the step-by-step of what happens during a **Federated Learning Experiment**:

```
ADMIN creates an experiment on the dashboard
        ↓
System picks participating hospitals (e.g., Hospital A, B, C)
        ↓
Each hospital's Desktop Agent gets notified
        ↓
Hospital A trains on its local data → gets model weights
Hospital B trains on its local data → gets model weights
Hospital C trains on its local data → gets model weights
        ↓
Each hospital adds NOISE to weights (Differential Privacy) 🔒
        ↓
All hospitals send noised weights to the BACKEND
        ↓
Backend AGGREGATES (averages) all the weights together
        ↓
A new, smarter GLOBAL MODEL is created
        ↓
Global model is sent back to all hospitals
        ↓
Repeat for next round... (10 rounds by default)
        ↓
Final global model is DONE ✅
```

After each round, accuracy should go up. The admin can watch this live on the dashboard. 📈

---

## 🗄️ The Database — What Gets Saved?

**Technology:** SQLite (a simple file-based database — just one file: `database.db`)

What we store:

| Table | What's in it |
|-------|-------------|
| `Hospital` | Name, location, status, accuracy, privacy budget |
| `Experiment` | Training config, status, current round, accuracy metrics |
| `Contribution` | Each hospital's contribution record (NOT the weights themselves) |
| `GlobalModel` | The latest aggregated global model info |
| `AuditLog` | Who did what and when (for compliance/legal) |
| `User` | Admin users and their roles |
| `Setting` | System settings |

---

## 🧩 How All the Parts Talk to Each Other

```
┌─────────────────────┐
│   ADMIN BROWSER     │  ← visits http://localhost:5173
│   (React Frontend)  │
└────────┬────────────┘
         │ HTTP API calls
         ▼
┌─────────────────────┐
│   BACKEND SERVER    │  ← runs at http://localhost:8000
│   (FastAPI Python)  │────────── saves to ──────────► database.db
└────────┬────────────┘
         │ sends model weights back and forth
         ▼
┌─────────────────────┐
│  HOSPITAL COMPUTERS │
│  (Electron App)     │  ← installed at each hospital
│                     │  ← trains on LOCAL patient data
└─────────────────────┘
```

---

## 🔧 Tech Stack Summary (What Technologies We Used)

| Layer | Technology | Why we chose it |
|-------|-----------|----------------|
| Backend | **Python + FastAPI** | Fast to build, great for AI/ML, automatic API docs |
| Database | **SQLite + SQLModel** | Simple, no setup needed, file-based |
| Frontend | **React + Vite** | Fast, modern, component-based UI |
| Desktop App | **Electron** | Build desktop apps with web tech, cross-platform |
| AI/ML | **NumPy** | Math for weight aggregation |
| Privacy | **Differential Privacy (Laplace Mechanism)** | Industry standard for private ML |

---

## 🌍 Why Does This Matter in the Real World?

Right now in healthcare:
- 🏥 Hospitals have TONS of data that could help AI predict diseases
- 🔒 But they **legally CANNOT share** patient data (HIPAA, GDPR laws)
- 🤷 So most of that data just sits unused

FEDRAL.AI solves this. It lets hospitals collaborate on AI **without breaking any privacy laws**. 

Real-world use cases:
- Predicting ICU patient deterioration
- Detecting early cancer markers
- Identifying drug resistance patterns
- Personalized treatment recommendations

All of this — powered by data from 100s of hospitals — without any patient ever knowing their data left the hospital. 🔐

---

## 🚀 How to Run It (Quick Reference)

### Step 1 — Setup (only once)
```powershell
# In PowerShell, inside the project folder:
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
cd frontend && npm install && cd ..
```

### Step 2 — Run the Backend
```powershell
# Terminal 1:
.venv\Scripts\python.exe -m uvicorn app.main:app --app-dir backend --host 127.0.0.1 --port 8000 --reload
```

### Step 3 — Run the Frontend
```powershell
# Terminal 2:
cd frontend
npm run dev
```

### Step 4 — Open in Browser
Go to → **http://localhost:5173** 🎉

---

## 📝 Summary (The 30-Second Version)

> **FEDRAL.AI is a platform that allows hospitals to train an AI model together, without sharing patient data. Each hospital trains locally, adds privacy noise, and sends only model updates to a central server. The server combines everything into a smarter global model. The result: powerful AI + full patient privacy. Built with Python, FastAPI, React, and Electron.**

---

*Made with ❤️ — now you understand the whole project!*
