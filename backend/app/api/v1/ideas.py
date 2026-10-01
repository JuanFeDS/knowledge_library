"""Ideas API"""
from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.base import get_db
from app.models.user import User
from app.schemas.idea import IdeaCreate, IdeaResponse, IdeaUpdate
from app.services.idea import IdeaService
from app.services.auth import get_current_active_user

router = APIRouter()

@router.post("/", response_model=IdeaResponse, status_code=status.HTTP_201_CREATED)
def create_idea(
    idea: IdeaCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Crea una nueva idea.
    
    - **title**: Título de la idea (obligatorio)
    - **description**: Descripción detallada (opcional)
    - **status**: Estado de la idea (draft, in_progress, completed, archived)
    """
    return IdeaService.create_idea(db, idea, current_user.id)

@router.get("/", response_model=List[IdeaResponse])
def read_ideas(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Obtiene una lista de las ideas del usuario actual.
    
    - **skip**: Número de registros a saltar (paginación)
    - **limit**: Número máximo de registros a devolver
    """
    return IdeaService.get_user_ideas(db, current_user.id, skip, limit)

@router.get("/{idea_id}", response_model=IdeaResponse)
def read_idea(
    idea_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Obtiene los detalles de una idea específica por su ID.
    """
    return IdeaService.get_idea(db, idea_id, current_user.id)

@router.put("/{idea_id}", response_model=IdeaResponse)
def update_idea(
    idea_id: int,
    idea: IdeaUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Actualiza una idea existente.
    
    Solo el propietario de la idea puede actualizarla.
    """
    return IdeaService.update_idea(db, idea_id, idea, current_user.id)

@router.delete("/{idea_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_idea(
    idea_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Elimina una idea.
    
    Solo el propietario de la idea puede eliminarla.
    """
    IdeaService.delete_idea(db, idea_id, current_user.id)
    return {"ok": True}
