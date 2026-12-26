from fastapi import APIRouter
from sqlmodel import Session, select
from app.database import engine
from app.models import Post, User

router = APIRouter(prefix="/posts", tags=["posts"])

@router.get("/", summary="Get all posts")
async def get_all_posts():
    with Session(engine) as session:
        statement = select(Post, User).join(User)
        results = session.exec(statement).all()
        return [
            {"id": p.id, "content": p.content, "user_id": p.user_id, "username": u.username}
            for p, u in results
        ]

@router.post("/", summary="Create a new post")
async def create_post(post: Post):
    with Session(engine) as session:
        post.id = None
        session.add(post)
        session.commit()
        session.refresh(post)
        return post

@router.put("/{post_id}", summary="Update own post (Authorization)")
async def update_post(post_id: int, updated: Post):
    with Session(engine) as session:
        post = session.get(Post, post_id)
        if not post:
            return {"error": "Post not found"}
        if post.user_id != updated.user_id:
            return {"error": "Unauthorized: you can only edit your own post"}
        post.content = updated.content
        session.add(post)
        session.commit()
        return {"message": "Post updated", "post": post}

@router.delete("/{post_id}/{user_id}", summary="Delete own post (Authorization)")
async def delete_post(post_id: int, user_id: int):
    with Session(engine) as session:
        post = session.get(Post, post_id)
        if not post:
            return {"error": "Post not found"}
        if post.user_id != user_id:
            return {"error": "Unauthorized: you can only delete your own post"}
        session.delete(post)
        session.commit()
        return {"message": "Post deleted"}