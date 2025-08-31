"""Idea services"""

from typing import List, Optional
from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from ..models.idea import Idea
from ..schemas.idea import IdeaCreate, IdeaUpdate
from ..services.auth import get_current_active_user


class IdeaService:
    """Idea service"""

    @staticmethod
    def get_idea(db: Session, idea_id: int, user_id: int) -> Optional[Idea]:
        """Obtiene una idea por su ID si pertenece al usuario"""
        idea = (
            db.query(Idea).filter(Idea.id == idea_id, Idea.owner_id == user_id).first()
        )

        if not idea:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Idea no encontrada"
            )
        return idea

    @staticmethod
    def get_user_ideas(
        db: Session, user_id: int, skip: int = 0, limit: int = 100
    ) -> List[Idea]:
        """Obtiene todas las ideas de un usuario"""
        return (
            db.query(Idea)
            .filter(Idea.owner_id == user_id)
            .offset(skip)
            .limit(limit)
            .all()
        )

    @staticmethod
    def create_idea(db: Session, idea_data: IdeaCreate, user_id: int) -> Idea:
        """Crea una nueva idea para el usuario"""
        db_idea = Idea(**idea_data.dict(), owner_id=user_id)
        db.add(db_idea)
        db.commit()
        db.refresh(db_idea)
        return db_idea

    @staticmethod
    def update_idea(
        db: Session, idea_id: int, idea_data: IdeaUpdate, user_id: int
    ) -> Idea:
        """Actualiza una idea existente"""
        db_idea = IdeaService.get_idea(db, idea_id, user_id)

        # Actualizar solo los campos proporcionados
        update_data = idea_data.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_idea, field, value)

        db.commit()
        db.refresh(db_idea)
        return db_idea

    @staticmethod
    def delete_idea(db: Session, idea_id: int, user_id: int) -> bool:
        """Elimina una idea si pertenece al usuario"""
        db_idea = IdeaService.get_idea(db, idea_id, user_id)
        db.delete(db_idea)
        db.commit()
        return True
