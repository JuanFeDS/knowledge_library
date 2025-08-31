"""Token schemas"""
from datetime import datetime

from typing import Optional
from pydantic import BaseModel, EmailStr


class Token(BaseModel):
    """Token model"""

    access_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    """Token data model"""

    username: Optional[str] = None


class UserBase(BaseModel):
    """User base model"""

    email: EmailStr
    username: str
    full_name: Optional[str] = None
    is_active: bool = True
    is_superuser: bool = False


class UserCreate(UserBase):
    """User create model"""

    password: str


class UserInDB(UserBase):
    """User in database model"""

    id: int

    class Config:
        """Config class"""
        from_attributes = True  # Habilita el modo ORM para SQLAlchemy


class UserResponse(UserBase):
    """User response model"""

    id: int
    created_at: datetime

    class Config:
        """Config class"""
        from_attributes = True
