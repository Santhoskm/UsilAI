from sqlalchemy import Column, String, Text, BigInteger, DateTime, Index
from sqlalchemy.sql import func
from app.database import Base


class UserLogin(Base):
    __tablename__ = "user_logins"

    id = Column(BigInteger, primary_key=True, autoincrement=True)
    user_id = Column(String(150), nullable=False, index=True)
    email = Column(String(150), nullable=True, index=True)
    name = Column(String(150), nullable=True)
    picture = Column(Text, nullable=True)
    provider = Column(String(50), nullable=False, default="google")
    ip_address = Column(String(64), nullable=True)
    user_agent = Column(Text, nullable=True)
    login_at = Column(DateTime(timezone=True), server_default=func.now(), index=True)

    __table_args__ = (
        Index("idx_user_logins_user_login_at", "user_id", "login_at"),
        Index("idx_user_logins_login_at", "login_at"),
    )
