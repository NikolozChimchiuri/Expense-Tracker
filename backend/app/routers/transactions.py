from typing import Optional, List
from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import extract

from .. import models, schemas, auth
from ..database import get_db

router = APIRouter(prefix="/api/transactions", tags=["transactions"])


def _get_owned_transaction(db: Session, user: models.User, transaction_id: int) -> models.Transaction:
    tx = (
        db.query(models.Transaction)
        .filter(models.Transaction.id == transaction_id, models.Transaction.user_id == user.id)
        .first()
    )
    if not tx:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="ტრანზაქცია ვერ მოიძებნა")
    return tx


@router.post("", response_model=schemas.TransactionOut, status_code=status.HTTP_201_CREATED)
def create_transaction(
    payload: schemas.TransactionCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    tx = models.Transaction(**payload.model_dump(), user_id=current_user.id)
    db.add(tx)
    db.commit()
    db.refresh(tx)
    return tx


@router.get("", response_model=List[schemas.TransactionOut])
def list_transactions(
    category: Optional[str] = None,
    type: Optional[models.TransactionType] = None,
    month: Optional[int] = None,
    year: Optional[int] = None,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    query = db.query(models.Transaction).filter(models.Transaction.user_id == current_user.id)

    if category:
        query = query.filter(models.Transaction.category == category)
    if type:
        query = query.filter(models.Transaction.type == type)
    if month:
        query = query.filter(extract("month", models.Transaction.date) == month)
    if year:
        query = query.filter(extract("year", models.Transaction.date) == year)

    return query.order_by(models.Transaction.date.desc()).all()


@router.get("/summary", response_model=schemas.Summary)
def summary(
    month: Optional[int] = None,
    year: Optional[int] = None,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    now = datetime.utcnow()
    month = month or now.month
    year = year or now.year

    txs = (
        db.query(models.Transaction)
        .filter(
            models.Transaction.user_id == current_user.id,
            extract("month", models.Transaction.date) == month,
            extract("year", models.Transaction.date) == year,
        )
        .all()
    )

    total_income = sum(t.amount for t in txs if t.type == models.TransactionType.income)
    total_expense = sum(t.amount for t in txs if t.type == models.TransactionType.expense)

    by_category_map = {}
    for t in txs:
        if t.type == models.TransactionType.expense:
            by_category_map[t.category] = by_category_map.get(t.category, 0) + t.amount

    by_category = [
        schemas.CategoryBreakdown(
            category=cat,
            total=total,
            percentage=round((total / total_expense) * 100, 1) if total_expense else 0,
        )
        for cat, total in sorted(by_category_map.items(), key=lambda x: -x[1])
    ]

    budget = current_user.monthly_budget
    budget_remaining = (budget - total_expense) if budget is not None else None
    budget_exceeded = bool(budget is not None and total_expense > budget)

    return schemas.Summary(
        total_income=total_income,
        total_expense=total_expense,
        balance=total_income - total_expense,
        monthly_budget=budget,
        budget_remaining=budget_remaining,
        budget_exceeded=budget_exceeded,
        by_category=by_category,
    )


@router.put("/{transaction_id}", response_model=schemas.TransactionOut)
def update_transaction(
    transaction_id: int,
    payload: schemas.TransactionUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    tx = _get_owned_transaction(db, current_user, transaction_id)
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(tx, field, value)
    db.commit()
    db.refresh(tx)
    return tx


@router.delete("/{transaction_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_transaction(
    transaction_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    tx = _get_owned_transaction(db, current_user, transaction_id)
    db.delete(tx)
    db.commit()
    return None
