import hashlib
from fastapi import APIRouter
from sqlmodel import Session, select
from app.database import engine
from app.models import User, LoginUser

router = APIRouter(prefix="/auth", tags=["auth"])

def hash_password(pwd: str) -> str:
    return hashlib.sha256(pwd.encode()).hexdigest()

@router.post("/signup", summary="Register a new user")
async def signup(user: User):
    with Session(engine) as session:
        existing = session.exec(select(User).where(User.username == user.username)).first()
        if existing:
            return {"error": "Username already taken"}

        user.password = hash_password(user.password)
        session.add(user)
        session.commit()
        session.refresh(user)
        return {"message": "Signup success", "user_id": user.id, "username": user.username}

@router.post("/login", summary="Login user")
async def login(user: LoginUser):
    with Session(engine) as session:
        statement = select(User).where(User.username == user.username)
        db_user = session.exec(statement).first()

        if db_user and db_user.password == hash_password(user.password):
            return {
                "message": "login success",
                "user_id": db_user.id,
                "username": db_user.username
            }
        return {"error": "Invalid username or password"}