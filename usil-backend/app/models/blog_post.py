from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime
from sqlalchemy.sql import func
from app.database import Base


class BlogPost(Base):
    __tablename__ = "blog_posts"

    id = Column(Integer, primary_key=True, autoincrement=True)
    slug = Column(String(220), unique=True, nullable=False, index=True)
    title = Column(String(300), nullable=False)
    category = Column(String(100), nullable=False, default="Typing Guide")
    summary = Column(Text, nullable=False, default="")
    content = Column(Text, nullable=False, default="")
    read_time = Column(String(50), nullable=False, default="3 min read")
    tool_path = Column(String(120), nullable=False, default="/")
    tool_label = Column(String(120), nullable=False, default="Open Usil AI")
    is_published = Column(Boolean, nullable=False, default=True, index=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
