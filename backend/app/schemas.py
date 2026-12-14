from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional, List
from datetime import datetime
from .models import TransactionType


# ---------- Auth ----------
class UserCreate(BaseModel):
    email: EmailStr
    password: str

    @field_validator("password")
    @classmethod
    def password_min_length(cls, v):
        if len(v) < 6:
            raise ValueError("პაროლი უნდა შეიცავდეს მინიმუმ 6 სიმბოლოს")
        return v


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: int
    email: EmailStr
    monthly_budget: Optional[float] = None

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


# ---------- Transactions ----------
class TransactionBase(BaseModel):
    amount: float
    category: str
    type: TransactionType
    date: datetime
    description: Optional[str] = None

    @field_validator("amount")
    @classmethod
    def amount_positive(cls, v):
        if v <= 0:
            raise ValueError("თანხა უნდა იყოს დადებითი რიცხვი")
        return v


class TransactionCreate(TransactionBase):
    pass


class TransactionUpdate(BaseModel):
    amount: Optional[float] = None
    category: Optional[str] = None
    type: Optional[TransactionType] = None
    date: Optional[datetime] = None
    description: Optional[str] = None


class TransactionOut(TransactionBase):
    id: int

    class Config:
        from_attributes = True


# ---------- Budget ----------
class BudgetUpdate(BaseModel):
    monthly_budget: float


class CategoryBreakdown(BaseModel):
    category: str
    total: float
    percentage: float


class Summary(BaseModel):
    total_income: float
    total_expense: float
    balance: float
    monthly_budget: Optional[float]
    budget_remaining: Optional[float]
    budget_exceeded: bool
    by_category: List[CategoryBreakdown]
