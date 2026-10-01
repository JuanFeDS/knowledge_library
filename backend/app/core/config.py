from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    # Configuración de la aplicación
    PROJECT_NAME: str = "Gestión de Ideas API"
    API_V1_STR: str = "/api/v1"
    
    # Configuración de base de datos
    DATABASE_URL: str = "sqlite:///./ideas.db"
    
    # Configuración de autenticación
    SECRET_KEY: str = "tu_clave_secreta_aqui_cambiar_en_produccion"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # Configuración de CORS (para desarrollo)
    BACKEND_CORS_ORIGINS: list = ["*"]
    
    class Config:
        case_sensitive = True
        env_file = ".env"

# Instancia de configuración
settings = Settings()
