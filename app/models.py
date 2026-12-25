from sqlmodel import Field, SQLModel

class User(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    username: str
    email: str
    password: str  

class LoginUser(SQLModel):
    username: str
    password: str

class Post(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    content: str
    user_id: int | None = Field(default=None, foreign_key="user.id")