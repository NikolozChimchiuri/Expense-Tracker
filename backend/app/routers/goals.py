from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..auth import get_current_user
from ..database import get_db
from ..models import SavingsGoal, User
from ..schemas import SavingsGoalCreate, SavingsGoalOut, SavingsGoalTopUp

router = APIRouter(prefix="/goals", tags=["Goals"])


def _to_out(goal: SavingsGoal) -> SavingsGoalOut:
    pct = round(min(100.0, (goal.saved_amount / goal.target_amount) * 100.0), 1) if goal.target_amount > 0 else 0.0
    return SavingsGoalOut(
        id=goal.id,
        title=goal.title,
        target_amount=goal.target_amount,
        saved_amount=goal.saved_amount,
        percent_complete=pct,
        icon=goal.icon,
        deadline=goal.deadline,
        created_at=goal.created_at,
    )


@router.get("", response_model=List[SavingsGoalOut])
def list_goals(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    goals = (
        db.query(SavingsGoal)
        .filter(SavingsGoal.user_id == current_user.id)
        .order_by(SavingsGoal.created_at.desc())
        .all()
    )
    return [_to_out(g) for g in goals]


@router.post("", response_model=SavingsGoalOut, status_code=status.HTTP_201_CREATED)
def create_goal(
    payload: SavingsGoalCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    goal = SavingsGoal(
        user_id=current_user.id,
        title=payload.title.strip(),
        target_amount=payload.target_amount,
        saved_amount=payload.saved_amount,
        icon=payload.icon,
        deadline=payload.deadline,
    )
    db.add(goal)
    db.commit()
    db.refresh(goal)
    return _to_out(goal)


@router.post("/{goal_id}/topup", response_model=SavingsGoalOut)
def topup_goal(
    goal_id: int,
    payload: SavingsGoalTopUp,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    goal = (
        db.query(SavingsGoal)
        .filter(SavingsGoal.id == goal_id, SavingsGoal.user_id == current_user.id)
        .first()
    )
    if not goal:
        raise HTTPException(status_code=404, detail="მიზანი ვერ მოიძებნა")

    goal.saved_amount = max(0.0, round(goal.saved_amount + payload.amount, 2))
    db.commit()
    db.refresh(goal)
    return _to_out(goal)


@router.delete("/{goal_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_goal(
    goal_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    goal = (
        db.query(SavingsGoal)
        .filter(SavingsGoal.id == goal_id, SavingsGoal.user_id == current_user.id)
        .first()
    )
    if not goal:
        raise HTTPException(status_code=404, detail="მიზანი ვერ მოიძებნა")
    db.delete(goal)
    db.commit()
    return None