from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from .. import models, schemas, auth
from ..database import get_db

router = APIRouter(prefix="/api/budget", tags=["budget"])


@router.get("", response_model=schemas.UserOut)
def get_budget(current_user: models.User = Depends(auth.get_current_user)):
    return current_user


@router.put("", response_model=schemas.UserOut)
def set_budget(
    payload: schemas.BudgetUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    current_user.monthly_budget = payload.monthly_budget
    db.commit()
    db.refresh(current_user)
    return current_user
