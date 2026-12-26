from datetime import date, datetime
from decimal import Decimal
from typing import Optional
from pydantic import BaseModel, ConfigDict, EmailStr, Field


class UserRegister(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6)
    full_name: Optional[str] = None


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    email: Optional[EmailStr] = None


class UserOut(BaseModel):
    id: int
    email: str
    full_name: Optional[str] = None
    is_active: bool = True
    created_at: Optional[datetime] = None
    model_config = ConfigDict(from_attributes=True)


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: Optional[UserOut] = None


class TransactionBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=255)
    amount: Decimal = Field(..., gt=0)
    type: str = Field(..., pattern="^(income|expense)$")
    category: str = Field(..., min_length=1, max_length=100)
    payment_method: Optional[str] = "card"
    notes: Optional[str] = None
    tags: Optional[str] = None
    date: Optional[date] = None


class TransactionCreate(TransactionBase):
    pass


class TransactionUpdate(BaseModel):
    title: Optional[str] = None
    amount: Optional[Decimal] = Field(None, gt=0)
    type: Optional[str] = Field(None, pattern="^(income|expense)$")
    category: Optional[str] = None
    payment_method: Optional[str] = None
    notes: Optional[str] = None
    tags: Optional[str] = None
    date: Optional[date] = None


class TransactionOut(TransactionBase):
    id: int
    user_id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


class BudgetCreate(BaseModel):
    category: str = Field(..., min_length=1, max_length=100)
    limit_amount: Decimal = Field(..., gt=0)
    period: str = Field("monthly", pattern="^(monthly|yearly|weekly)$")


class BudgetOut(BaseModel):
    id: int
    category: str
    limit_amount: Decimal
    period: str
    spent: Decimal = Decimal("0.00")
    model_config = ConfigDict(from_attributes=True)


class GoalCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=255)
    target_amount: Decimal = Field(..., gt=0)
    current_amount: Decimal = Field(Decimal("0.00"), ge=0)
    deadline: Optional[date] = None


class GoalOut(BaseModel):
    id: int
    title: str
    target_amount: Decimal
    current_amount: Decimal
    deadline: Optional[date] = None
    status: str
    model_config = ConfigDict(from_attributes=True)


class SavingsGoalTopUp(BaseModel):
    amount: Decimal = Field(..., gt=0)


SavingsGoalCreate = GoalCreate
SavingsGoalOut = GoalOut


class RecurringCreate(BaseModel):
    title: str
    amount: Decimal = Field(..., gt=0)
    type: str = Field(..., pattern="^(income|expense)$")
    category: str
    frequency: str = Field("monthly", pattern="^(daily|weekly|monthly|yearly)$")
    next_run_date: Optional[date] = None


class RecurringOut(BaseModel):
    id: int
    title: str
    amount: Decimal
    type: str
    category: str
    frequency: str
    next_run_date: date
    is_active: bool
    model_config = ConfigDict(from_attributes=True)


class NotificationOut(BaseModel):
    id: int
    title: str
    message: str
    level: str
    is_read: bool
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


class ActivityLogOut(BaseModel):
    id: int
    action: str
    details: Optional[str] = None
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


class PreferencesUpdate(BaseModel):
    currency: Optional[str] = None
    date_format: Optional[str] = None
    timezone: Optional[str] = None
    email_notifications: Optional[bool] = None


class PreferencesOut(BaseModel):
    currency: str
    date_format: str
    timezone: str
    email_notifications: bool
    model_config = ConfigDict(from_attributes=True)