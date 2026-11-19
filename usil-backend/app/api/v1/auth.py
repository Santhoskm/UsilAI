from fastapi import APIRouter, Depends, Request, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.sql import func
from pydantic import BaseModel, Field
from typing import Optional

from app.database import get_db
from app.models.user_login import UserLogin

router = APIRouter(prefix="/auth", tags=["auth"])


class RecordLoginRequest(BaseModel):
    user_id: str = Field(..., min_length=1, max_length=150)
    email: Optional[str] = Field(None, max_length=150)
    name: Optional[str] = Field(None, max_length=150)
    picture: Optional[str] = None
    provider: Optional[str] = Field("google", max_length=50)
    user_agent: Optional[str] = None


@router.post("/record-login")
async def record_user_login(
    req: RecordLoginRequest,
    request: Request,
    db: AsyncSession = Depends(get_db)
):
    """Records a user login event with identity, timestamp, IP address, and provider."""
    try:
        # Determine client IP address
        client_ip = request.headers.get("x-forwarded-for")
        if client_ip:
            client_ip = client_ip.split(",")[0].strip()
        elif request.client and request.client.host:
            client_ip = request.client.host
        else:
            client_ip = None

        ua = req.user_agent or request.headers.get("user-agent")

        login_record = UserLogin(
            user_id=req.user_id.strip(),
            email=(req.email.strip() if req.email else req.user_id.strip()),
            name=req.name.strip() if req.name else None,
            picture=req.picture.strip() if req.picture else None,
            provider=req.provider or "google",
            ip_address=client_ip[:64] if client_ip else None,
            user_agent=ua[:500] if ua else None,
            login_at=func.now()
        )
        db.add(login_record)
        await db.commit()
        await db.refresh(login_record)

        return {
            "success": True,
            "id": login_record.id,
            "login_at": login_record.login_at.isoformat() if login_record.login_at else None,
            "message": "Login event recorded successfully"
        }
    except Exception as e:
        print(f"[Auth] Warning: Could not record user login: {e}")
        # Non-blocking for client experience
        return {
            "success": False,
            "error": str(e)
        }
