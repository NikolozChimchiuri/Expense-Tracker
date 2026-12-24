import csv
import io
import json
from datetime import date
from typing import Optional
from fastapi import APIRouter, Depends, Query
from fastapi.responses import StreamingResponse, JSONResponse
from sqlalchemy.orm import Session
from ..auth import get_current_user
from ..config import settings
from ..database import get_db
from ..models import Transaction, User

router = APIRouter()


@router.get("/csv")
def export_transactions_csv(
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

    rows = (
        query.order_by(Transaction.date.desc(), Transaction.id.desc())
        .limit(settings.MAX_EXPORT_ROWS)
        .all()
    )

    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(["ID", "Type", "Category", "Amount", "Date", "Description"])
    for tx in rows:
        writer.writerow([
            tx.id,
            tx.type,
            tx.category,
            f"{tx.amount:.2f}",
            tx.date.isoformat() if tx.date else "",
            tx.description or "",
        ])

    output.seek(0)
    filename = f"expense-tracker-{date.today().isoformat()}.csv"
    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv; charset=utf-8",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )


@router.get("/json")
def export_transactions_json(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    rows = (
        db.query(Transaction)
        .filter(Transaction.user_id == current_user.id)
        .order_by(Transaction.date.desc(), Transaction.id.desc())
        .limit(settings.MAX_EXPORT_ROWS)
        .all()
    )
    payload = [
        {
            "id": tx.id,
            "type": tx.type,
            "category": tx.category,
            "amount": tx.amount,
            "date": tx.date.isoformat() if tx.date else None,
            "description": tx.description or "",
            "receipt_url": tx.receipt_url,
        }
        for tx in rows
    ]
    return JSONResponse(
        content=json.loads(json.dumps(payload)),
        headers={
            "Content-Disposition": f'attachment; filename="expense-tracker-{date.today().isoformat()}.json"'
        },
    )