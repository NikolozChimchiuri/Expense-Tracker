# ბიუჯეტისა და ხარჯების მენეჯერი (Expense Tracker)

Fullstack აპლიკაცია: **FastAPI + SQLite** ბექენდი და **React (Vite) + Tailwind + Recharts** ფრონტენდი.

## ფუნქციონალი

- რეგისტრაცია/ავტორიზაცია (JWT, პაროლები დაჰეშილია `bcrypt`-ით)
- მონაცემთა იზოლაცია — ყველა მომხმარებელი ხედავს მხოლოდ საკუთარ ტრანზაქციებს
- ტრანზაქციების CRUD (დამატება/რედაქტირება/წაშლა), ფილტრაცია თვის, წლის, კატეგორიის და ტიპის მიხედვით
- დაშბორდი: ბალანსი, ჯამური შემოსავალი/ხარჯი, წრიული დიაგრამა კატეგორიების მიხედვით
- თვიური ბიუჯეტის ლიმიტი + გაფრთხილება გადაჭარბებისას
- CSV ექსპორტი
- Dark mode

## გაშვება

### 1. ბექენდი (FastAPI)

```bash
cd backend
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

ბექენდი აეშვება `http://localhost:8000`-ზე. API დოკუმენტაცია (Swagger): `http://localhost:8000/docs`.
SQLite ბაზის ფაილი (`expenses.db`) ავტომატურად შეიქმნება `backend/` საქაღალდეში პირველივე გაშვებისას.

### 2. ფრონტენდი (React + Vite)

ცალკე ტერმინალში:

```bash
cd frontend
npm install
npm run dev
```

ფრონტენდი აეშვება `http://localhost:5173`-ზე და უკვე კონფიგურირებულია ბექენდთან (`http://localhost:8000`) სასაუბროდ.

## გარემოს ცვლადები (production-ისთვის)

`backend/app/auth.py`-ში `SECRET_KEY` ნაგულისხმევად აყენებს დეველოპმენტისთვის უსაფრთხო არასაკმარის მნიშვნელობას.
production-ში აუცილებლად დააყენეთ:

```bash
export EXPENSE_TRACKER_SECRET="თქვენი-გრძელი-შემთხვევითი-გასაღები"
```

## პროექტის სტრუქტურა

```
expense-tracker/
├── backend/
│   ├── app/
│   │   ├── main.py          # FastAPI app + CORS
│   │   ├── database.py      # SQLAlchemy engine/session
│   │   ├── models.py        # User, Transaction
│   │   ├── schemas.py       # Pydantic schemas
│   │   ├── auth.py          # JWT + password hashing
│   │   └── routers/
│   │       ├── auth.py          # /api/auth/*
│   │       ├── transactions.py  # /api/transactions/* + /summary
│   │       ├── budget.py        # /api/budget
│   │       └── export.py        # /api/transactions/export/csv
│   └── requirements.txt
└── frontend/
    └── src/
        ├── api/client.js         # axios + JWT interceptor
        ├── context/AuthContext.jsx
        ├── pages/{Login,Register,Dashboard}.jsx
        └── components/
            ├── StatCards.jsx
            ├── ExpensePieChart.jsx
            ├── BudgetWarning.jsx
            ├── TransactionForm.jsx
            ├── TransactionList.jsx
            └── DarkModeToggle.jsx
```

## შემდეგი ნაბიჯები (თუ გინდა კიდევ გააფართოვო)

- PDF ექსპორტი (`reportlab` ან `weasyprint` ბექენდზე)
- განმეორებადი ტრანზაქციები (subscriptions)
- multi-currency მხარდაჭერა
- დეპლოი: ბექენდი — Render/Railway, ფრონტენდი — Vercel/Netlify, ბაზა — გადაერთოს PostgreSQL-ზე production-ისთვის
