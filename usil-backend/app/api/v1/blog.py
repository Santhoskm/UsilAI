from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, desc
from pydantic import BaseModel, Field
from typing import Optional
import re
import time

from app.database import get_db
from app.models.blog_post import BlogPost
from app.api.v1.admin import require_admin_auth

router = APIRouter(tags=["blog"])


class BlogPostPayload(BaseModel):
    title: str = Field(..., min_length=2, max_length=300)
    slug: Optional[str] = Field(None, max_length=220)
    category: str = Field("Typing Guide", max_length=100)
    summary: str = Field("", max_length=2000)
    content: str = Field(..., min_length=1)
    read_time: str = Field("3 min read", max_length=50)
    tool_path: str = Field("/", max_length=120)
    tool_label: str = Field("Open Usil AI", max_length=120)
    is_published: bool = True


def _slugify(text: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", (text or "").lower()).strip("-")
    return slug[:180] or f"post-{int(time.time())}"


def _serialize_post(post: BlogPost) -> dict:
    created_iso = post.created_at.isoformat() if post.created_at else None
    updated_iso = post.updated_at.isoformat() if post.updated_at else None
    return {
        "id": post.id,
        "slug": post.slug,
        "title": post.title,
        "category": post.category,
        "summary": post.summary,
        "content": post.content,
        "read_time": post.read_time,
        "tool_path": post.tool_path,
        "tool_label": post.tool_label,
        "is_published": post.is_published,
        "created_at": created_iso,
        "updated_at": updated_iso,
    }


# ── Public Blog Endpoints ────────────────────────────────────────────────────

@router.get("/blog/posts")
async def list_published_posts(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(BlogPost)
        .where(BlogPost.is_published == True)
        .order_by(desc(BlogPost.created_at), desc(BlogPost.id))
    )
    posts = result.scalars().all()
    return {"posts": [_serialize_post(p) for p in posts]}


@router.get("/blog/posts/{slug}")
async def get_published_post(slug: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(BlogPost).where(BlogPost.slug == slug, BlogPost.is_published == True)
    )
    post = result.scalar_one_or_none()
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")
    return _serialize_post(post)


# ── Admin Blog Management Endpoints ──────────────────────────────────────────

@router.get("/admin/blog")
async def admin_list_posts(
    _: str = Depends(require_admin_auth),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(BlogPost).order_by(desc(BlogPost.created_at), desc(BlogPost.id))
    )
    posts = result.scalars().all()
    return {"posts": [_serialize_post(p) for p in posts]}


@router.post("/admin/blog")
async def admin_create_post(
    payload: BlogPostPayload,
    _: str = Depends(require_admin_auth),
    db: AsyncSession = Depends(get_db),
):
    base_slug = _slugify(payload.slug or payload.title)
    slug = base_slug
    existing = await db.execute(select(BlogPost).where(BlogPost.slug == slug))
    if existing.scalar_one_or_none():
        slug = f"{base_slug}-{int(time.time())}"

    post = BlogPost(
        slug=slug,
        title=payload.title.strip(),
        category=payload.category.strip() or "Typing Guide",
        summary=payload.summary.strip(),
        content=payload.content.strip(),
        read_time=payload.read_time.strip() or "3 min read",
        tool_path=payload.tool_path.strip() or "/",
        tool_label=payload.tool_label.strip() or "Open Usil AI",
        is_published=payload.is_published,
    )
    db.add(post)
    await db.commit()
    await db.refresh(post)
    return _serialize_post(post)


@router.put("/admin/blog/{post_id}")
async def admin_update_post(
    post_id: int,
    payload: BlogPostPayload,
    _: str = Depends(require_admin_auth),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(BlogPost).where(BlogPost.id == post_id))
    post = result.scalar_one_or_none()
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")

    if payload.slug and payload.slug.strip():
        new_slug = _slugify(payload.slug)
        dup = await db.execute(
            select(BlogPost).where(BlogPost.slug == new_slug, BlogPost.id != post_id)
        )
        if dup.scalar_one_or_none():
            raise HTTPException(status_code=400, detail="Slug already exists")
        post.slug = new_slug

    post.title = payload.title.strip()
    post.category = payload.category.strip() or "Typing Guide"
    post.summary = payload.summary.strip()
    post.content = payload.content.strip()
    post.read_time = payload.read_time.strip() or "3 min read"
    post.tool_path = payload.tool_path.strip() or "/"
    post.tool_label = payload.tool_label.strip() or "Open Usil AI"
    post.is_published = payload.is_published

    await db.commit()
    await db.refresh(post)
    return _serialize_post(post)


@router.delete("/admin/blog/{post_id}")
async def admin_delete_post(
    post_id: int,
    _: str = Depends(require_admin_auth),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(BlogPost).where(BlogPost.id == post_id))
    post = result.scalar_one_or_none()
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")

    await db.delete(post)
    await db.commit()
    return {"status": "deleted", "id": post_id}
