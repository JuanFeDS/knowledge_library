# API de Gestión de Ideas

API RESTful para la gestión de ideas con autenticación JWT, construida con FastAPI y SQLAlchemy.

## Características

- Autenticación con JWT
- CRUD completo de ideas
- Validación de datos con Pydantic
- Base de datos SQLite (configurable)
- Documentación interactiva con Swagger UI y ReDoc
- CORS habilitado
- Variables de entorno para configuración

## Requisitos

- Python 3.8+
- pip (gestor de paquetes de Python)

## Instalación

1. Clona el repositorio:
   ```bash
   git clone [url-del-repositorio]
   cd backend
   ```

2. Crea un entorno virtual (recomendado):
   ```bash
   python -m venv venv
   # En Windows:
   .\venv\Scripts\activate
   # En Unix o MacOS:
   source venv/bin/activate
   ```

3. Instala las dependencias:
   ```bash
   pip install -r requirements.txt
   ```

4. Configura las variables de entorno:
   ```bash
   cp .env.example .env
   ```
   Edita el archivo `.env` según sea necesario.

## Configuración de la base de datos

1. Inicializa la base de datos con Alembic:
   ```bash
   alembic upgrade head
   ```

## Ejecutar la aplicación

```bash
uvicorn app.main:app --reload
```

La aplicación estará disponible en `http://localhost:8000`

## Documentación de la API

- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

## Estructura del proyecto

```
backend/
├── app/
│   ├── api/
│   │   ├── v1/
│   │   │   ├── __init__.py
│   │   │   ├── auth.py
│   │   │   └── ideas.py
│   │   └── __init__.py
│   ├── core/
│   │   ├── config.py
│   │   └── security.py
│   ├── db/
│   │   └── base.py
│   ├── models/
│   │   ├── base.py
│   │   ├── idea.py
│   │   └── user.py
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── idea.py
│   │   └── token.py
│   ├── services/
│   │   ├── __init__.py
│   │   ├── auth.py
│   │   └── idea.py
│   └── main.py
├── alembic/
│   └── ...
├── tests/
├── .env.example
├── .gitignore
├── requirements.txt
└── README.md
```

## Endpoints

### Autenticación

- `POST /api/v1/auth/signup` - Registrar un nuevo usuario
- `POST /api/v1/auth/login` - Iniciar sesión y obtener token JWT
- `GET /api/v1/auth/me` - Obtener información del usuario actual

### Ideas

- `GET /api/v1/ideas` - Obtener todas las ideas del usuario
- `GET /api/v1/ideas/{id}` - Obtener una idea específica
- `POST /api/v1/ideas` - Crear una nueva idea
- `PUT /api/v1/ideas/{id}` - Actualizar una idea existente
- `DELETE /api/v1/ideas/{id}` - Eliminar una idea

## Pruebas

Para ejecutar las pruebas:

```bash
pytest
```

## Despliegue

Para producción, se recomienda usar un servidor ASGI como uvicorn con gunicorn:

```bash
pip install gunicorn

gunicorn -w 4 -k uvicorn.workers.UvicornWorker app.main:app
```

## Licencia

MIT
