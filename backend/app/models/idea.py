"""Idea model"""
from sqlalchemy import Column, String, Text, ForeignKey, Enum, Integer
from sqlalchemy.orm import relationship
from .base import BaseModel
import enum

class IdeaStatus(str, enum.Enum):
    """Idea status enum"""
    DRAFT = "draft"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"
    ARCHIVED = "archived"

class Idea(BaseModel):
    """Idea model"""
    __tablename__ = "ideas"

    title = Column(String(200), nullable=False)
    description = Column(Text)
    status = Column(Enum(IdeaStatus), default=IdeaStatus.DRAFT)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    # Relación con el usuario
    owner = relationship("User", back_populates="ideas")
