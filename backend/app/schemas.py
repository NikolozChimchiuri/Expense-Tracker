from datetime import date, datetime
from typing import Optional
from pydantic import BaseModel, EmailStr, Field


class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6)
    full_name: Optional[str] = None


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: int
    email: EmailStr
    full_name: Optional[str] = None
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


class TransactionBase(BaseModel):
    title: str
    amount: float
    type: str
    category: str
    payment_method: Optional[str] = "card"
    notes: Optional[str] = None
    tags: Optional[str] = None
    date: date


class TransactionCreate(TransactionBase):
    pass


class TransactionUpdate(BaseModel):
    title: Optional[str] = None
    amount: Optional[float] = None
    type: Optional[str] = None
    category: Optional[str] = None
    payment_method: Optional[str] = None
    notes: Optional[str] = None
    tags: Optional[str] = None
    date: Optional[date] = None


class TransactionOut(TransactionBase):
    id: int
    user_id: int
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class BudgetCreate(BaseModel):
    category: str
    limit_amount: float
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
    title: str
    target_amount: float
    saved_amount: float = 0.0
    icon: Optional[str] = "target"
    deadline: Optional[date] = None


class SavingsGoalTopUp(BaseModel):
    amount: float


class SavingsGoalOut(BaseModel):
    id: int
    title: str
    target_amount: float
    saved_amount: float
    percent_complete: float = 0.0
    icon: Optional[str] = "target"
    deadline: Optional[date] = None
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class NotificationOut(BaseModel):
    id: int
    user_id: Optional[int] = None
    title: Optional[str] = None
    message: str
    is_read: bool = False
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class ActivityLogOut(BaseModel):
    id: int
    user_id: Optional[int] = None
    action: str
    details: Optional[str] = None
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class RecurringCreate(BaseModel):
    title: str
    amount: float
    type: str = "expense"
    category: str
    frequency: str = "monthly"
    next_date: Optional[date] = None
    is_active: bool = True


class RecurringOut(BaseModel):
    id: int
    user_id: Optional[int] = None
    title: str
    amount: float
    type: str = "expense"
    category: str
    frequency: str = "monthly"
    next_date: Optional[date] = None
    is_active: bool = True
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class PreferencesUpdate(BaseModel):
    currency: Optional[str] = "GEL"
    language: Optional[str] = "en"
    theme: Optional[str] = "dark"
    notifications_enabled: Optional[bool] = True


class PreferencesOut(BaseModel):
    id: Optional[int] = None
    user_id: Optional[int] = None
    currency: str = "GEL"
    language: str = "en"
    theme: str = "dark"
    notifications_enabled: bool = True

    class Config:
        from_attributes = True