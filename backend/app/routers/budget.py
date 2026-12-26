from datetime import date
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from ..auth import get_current_user
from ..database import get_db
from ..models import Budget, Transaction, User
from ..schemas import BudgetCreate, BudgetOut

router = APIRouter(prefix="/budget", tags=["Budget"])


def _month_spent(db: Session, user_id: int, category: str, month_str: str) -> float:
    year, month = map(int, month_str.split("-"))
    start = date(year, month, 1)
    if month == 12:
        end = date(year + 1, 1, 1)
    else:
        end = date(year, month + 1, 1)

    txs = (
        db.query(Transaction)
        .filter(
            Transaction.user_id == user_id,
            Transaction.type == "expense",
            Transaction.category == category,
            Transaction.date >= start,
            Transaction.date < end,
        )
        .all()
    )
    return round(sum(float(t.amount or 0.0) for t in txs), 2)


@router.get("", response_model=List[BudgetOut])
def list_budgets(
    month: Optional[str] = Query(None, pattern=r"^\d{4}-\d{2}$"),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    target_month = month or date.today().strftime("%Y-%m")
    items = (
        db.query(Budget)
        .filter(Budget.user_id == current_user.id, Budget.month == target_month)
        .all()
    )

    result = []
    for item in items:
        spent = _month_spent(db, current_user.id, item.category, item.month)
        pct = round((spent / item.limit_amount) * 100.0, 1) if item.limit_amount > 0 else 0.0
        result.append(
            BudgetOut(
                id=item.id,
                category=item.category,
                limit_amount=item.limit_amount,
                spent_amount=spent,
                percent_used=pct,
                month=item.month,
            )
        )
    return result


@router.post("", response_model=BudgetOut, status_code=status.HTTP_201_CREATED)
def upsert_budget(
    payload: BudgetCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    target_month = payload.month or date.today().strftime("%Y-%m")
    existing = (
        db.query(Budget)
        .filter(
            Budget.user_id == current_user.id,
            Budget.category == payload.category.strip(),
            Budget.month == target_month,
        )
        .first()
    )

    if existing:
        existing.limit_amount = payload.limit_amount
        item = existing
    else:
        item = Budget(
            user_id=current_user.id,
            category=payload.category.strip(),
            limit_amount=payload.limit_amount,
            month=target_month,
        )
        db.add(item)

    db.commit()
    db.refresh(item)
    spent = _month_spent(db, current_user.id, item.category, item.month)
    pct = round((spent / item.limit_amount) * 100.0, 1) if item.limit_amount > 0 else 0.0
    return BudgetOut(
        id=item.id,
        category=item.category,
        limit_amount=item.limit_amount,
        spent_amount=spent,
        percent_used=pct,
        month=item.month,
    )


@router.delete("/{budget_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_budget(
    budget_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    item = (
        db.query(Budget)
        .filter(Budget.id == budget_id, Budget.user_id == current_user.id)
        .first()
    )
    if not item:
        raise HTTPException(status_code=404, detail="ბიუჯეტის ლიმიტი ვერ მოიძებნა")
    db.delete(item)
    db.commit()
    return None