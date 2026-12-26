import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.routers import auth, budget, goals, platform, transactions

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Expense Tracker API", version="1.0.0")

allowed_origins = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173",
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in allowed_origins if origin.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api")
app.include_router(transactions.router, prefix="/api")
app.include_router(budget.router, prefix="/api")
app.include_router(goals.router, prefix="/api")
app.include_router(platform.router, prefix="/api")

app.include_router(auth.router, prefix="/api/v1")
app.include_router(transactions.router, prefix="/api/v1")
app.include_router(budget.router, prefix="/api/v1")
app.include_router(goals.router, prefix="/api/v1")
app.include_router(platform.router, prefix="/api/v1")


@app.get("/")
def root():
    return {"message": "Expense Tracker API is running"}