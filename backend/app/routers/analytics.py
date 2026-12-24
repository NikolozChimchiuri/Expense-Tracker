from collections import defaultdict
from datetime import date
from typing import Optional
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from ..auth import get_current_user
from ..database import get_db
from ..models import Transaction, User
from ..schemas import AnalyticsSummary, CategoryStat, MonthlyPoint

router = APIRouter()


@router.get("/summary", response_model=AnalyticsSummary)
def get_analytics_summary(
    date_from: Optional[date] = Query(None),
    date_to: Optional[date] = Query(None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    query = db.query(Transaction).filter(Transaction.user_id == current_user.id)
    if date_from:
        query = query.filter(Transaction.date >= date_from)
    if date_to:
        query = query.filter(Transaction.date <= date_to)

    transactions = query.all()

    total_income = 0.0
    total_expense = 0.0
    cat_totals = defaultdict(lambda: {"amount": 0.0, "count": 0})
    monthly_totals = defaultdict(lambda: {"income": 0.0, "expense": 0.0})

    for tx in transactions:
        amt = float(tx.amount or 0.0)
        month_key = tx.date.strftime("%Y-%m") if tx.date else date.today().strftime("%Y-%m")

        if tx.type == "income":
            total_income += amt
            monthly_totals[month_key]["income"] += amt
        else:
            total_expense += amt
            monthly_totals[month_key]["expense"] += amt
            cat_totals[tx.category]["amount"] += amt
            cat_totals[tx.category]["count"] += 1

    balance = total_income - total_expense
    savings_rate = round(max(0.0, (balance / total_income) * 100.0), 1) if total_income > 0 else 0.0

    top_categories = [
        CategoryStat(
            category=cat,
            amount=round(data["amount"], 2),
            percent=round((data["amount"] / total_expense) * 100.0, 1) if total_expense > 0 else 0.0,
            count=data["count"],
        )
        for cat, data in sorted(cat_totals.items(), key=lambda x: x[1]["amount"], reverse=True)
    ]

    monthly_series = [
        MonthlyPoint(
            month=month,
            income=round(vals["income"], 2),
            expense=round(vals["expense"], 2),
            net=round(vals["income"] - vals["expense"], 2),
        )
        for month, vals in sorted(monthly_totals.items())[-12:]
    ]

    return AnalyticsSummary(
        total_income=round(total_income, 2),
        total_expense=round(total_expense, 2),
        balance=round(balance, 2),
        savings_rate=savings_rate,
        transaction_count=len(transactions),
        top_categories=top_categories,
        monthly_series=monthly_series,
    )