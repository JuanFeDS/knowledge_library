"""Idea schemas"""

from datetime import datetime
from typing import Optional
from pydantic import BaseModel
from ..models.idea import IdeaStatus


class IdeaBase(BaseModel):
    """Idea base model"""

    title: str
    description: Optional[str] = None
    status: Optional[IdeaStatus] = IdeaStatus.DRAFT


class IdeaCreate(IdeaBase):
    """Idea create model"""

    pass


class IdeaUpdate(IdeaBase):
    """Idea update model"""

    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[IdeaStatus] = None


class IdeaInDB(IdeaBase):
    """Idea in database model"""

    id: int
    owner_id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        """Config class"""

        from_attributes = True


class IdeaResponse(IdeaInDB):
    """Idea response model"""

    pass
