# Personal Calculator

A simple calculator for beginners: **React** (frontend) + **FastAPI** (backend).

## What you need installed

- [Python 3.10+](https://www.python.org/downloads/)
- [Node.js 18+](https://nodejs.org/)

## Project structure

```
Personal calculator/
├── backend/          ← FastAPI (math happens here)
│   ├── main.py
│   └── requirements.txt
└── frontend/         ← React (buttons & display)
    └── src/
        └── App.jsx
```

## How to run

### 1. Start the backend (Terminal 1)

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

API runs at **http://localhost:8000**  
Docs: **http://localhost:8000/docs**

### 2. Start the frontend (Terminal 2)

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

## How it works

1. You tap numbers and an operator (+, −, ×, ÷).
2. Press **=** (or chain another operator).
3. React sends `{ a, b, operation }` to `POST /calculate`.
4. FastAPI returns `{ "result": 42 }` and React shows it on screen.

## Try the API alone

```bash
curl -X POST http://localhost:8000/calculate ^
  -H "Content-Type: application/json" ^
  -d "{\"a\": 10, \"b\": 5, \"operation\": \"+\"}"
```

(PowerShell: use the same URL with `Invoke-RestMethod` or run curl from Git Bash.)
