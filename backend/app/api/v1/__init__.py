from fastapi import APIRouter
from . import auth, ideas

# Crear el router principal de la API v1
api_router = APIRouter()

# Incluir los routers de cada módulo
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(ideas.router, prefix="/ideas", tags=["ideas"])
