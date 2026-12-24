from datetime import date as dt_date, datetime
from typing import Optional, List, Literal
from pydantic import BaseModel, EmailStr, Field


class UserRegister(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=128)
    username: Optional[str] = Field(None, max_length=100)
    full_name: Optional[str] = Field(None, max_length=150)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserUpdate(BaseModel):
    username: Optional[str] = Field(None, max_length=100)
    full_name: Optional[str] = Field(None, max_length=150)
    monthly_budget: Optional[float] = Field(None, ge=0)
    currency: Optional[str] = Field(None, max_length=10)


class UserOut(BaseModel):
    id: int
    email: EmailStr
    username: Optional[str] = None
    full_name: Optional[str] = None
    monthly_budget: float = 0.0
    currency: str = "GEL"
    created_at: datetime

    class Config:
        from_attributes = True


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


class TransactionBase(BaseModel):
    type: Literal["income", "expense"]
    amount: float = Field(..., gt=0)
    category: str = Field(..., min_length=1, max_length=100)
    description: Optional[str] = Field("", max_length=500)
    date: dt_date = Field(default_factory=dt_date.today)
    receipt_url: Optional[str] = None


class TransactionCreate(TransactionBase):
    pass


class TransactionUpdate(BaseModel):
    type: Optional[Literal["income", "expense"]] = None
    amount: Optional[float] = Field(None, gt=0)
    category: Optional[str] = Field(None, min_length=1, max_length=100)
    description: Optional[str] = Field(None, max_length=500)
    date: Optional[dt_date] = None
    receipt_url: Optional[str] = None


class TransactionOut(TransactionBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True


class BudgetCreate(BaseModel):
    category: str = Field(..., min_length=1, max_length=100)
    limit_amount: float = Field(..., gt=0)
    month: Optional[str] = None


class BudgetOut(BaseModel):
    id: int
    category: str
    limit_amount: float
    spent_amount: float = 0.0
    percent_used: float = 0.0
    month: str

    class Config:
        from_attributes = True


class SavingsGoalCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=150)
    target_amount: float = Field(..., gt=0)
    saved_amount: float = Field(0.0, ge=0)
    icon: str = "🎯"
    deadline: Optional[dt_date] = None


class SavingsGoalTopUp(BaseModel):
    amount: float


class SavingsGoalOut(BaseModel):
    id: int
    title: str
    target_amount: float
    saved_amount: float
    percent_complete: float = 0.0
    icon: str
    deadline: Optional[dt_date] = None
    created_at: datetime

    class Config:
        from_attributes = True


class RecurringCreate(BaseModel):
    type: Literal["income", "expense"]
    amount: float = Field(..., gt=0)
    category: str = Field(..., min_length=1, max_length=100)
    description: Optional[str] = ""
    frequency: Literal["daily", "weekly", "monthly", "yearly"] = "monthly"
    next_run_date: dt_date = Field(default_factory=dt_date.today)


class RecurringOut(RecurringCreate):
    id: int
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


class CategoryStat(BaseModel):
    category: str
    amount: float
    percent: float
    count: int


class MonthlyPoint(BaseModel):
    month: str
    income: float
    expense: float
    net: float


class AnalyticsSummary(BaseModel):
    total_income: float
    total_expense: float
    balance: float
    savings_rate: float
    transaction_count: int
    top_categories: List[CategoryStat]
    monthly_series: List[MonthlyPoint]