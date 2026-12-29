from fastapi import APIRouter, HTTPException, Header, Request, status
from pydantic import BaseModel, Field
from typing import Optional
from app.services.tools_service import ToolsService
from app.utils.guest_limits import check_and_consume, get_usage_status

router = APIRouter(prefix="/tools", tags=["tools"])
tools_service = ToolsService()


def _client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for", "")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


class GrammarRequest(BaseModel):
    text: str = Field(..., min_length=1)


class BlogRequest(BaseModel):
    topic: str = Field(..., min_length=1)
    tone: str = Field("conversational")
    word_count: int = Field(500, ge=100, le=2500)
    instructions: Optional[str] = Field("")


class OCRVisionRequest(BaseModel):
    image_base64: str = Field(..., min_length=1)
    mime_type: str = Field("image/jpeg")


class AIWordRequest(BaseModel):
    tanglish_word: str = Field(..., min_length=1)
    surrounding_tamil: Optional[str] = Field("")


@router.post("/grammar")
async def check_grammar(request: GrammarRequest):
    """AI Grammar check using Claude (server-side secure execution)."""
    if not request.text.strip():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Text is required")
    result = await tools_service.grammar_check(request.text)
    return result


@router.post("/blog")
async def generate_blog(request: BlogRequest):
    """Generate Tamil SEO blog post using Claude (server-side secure execution)."""
    try:
        result = await tools_service.generate_blog(
            topic=request.topic,
            tone=request.tone,
            word_count=request.word_count,
            instructions=request.instructions or ""
        )
        return result
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=f"AI service error: {str(e)}")


@router.post("/ocr")
async def ocr_vision(
    request_body: OCRVisionRequest,
    request: Request,
    x_browser_id: Optional[str] = Header(default=""),
    x_user_id: Optional[str] = Header(default=""),
):
    """Extract Tamil text from image via Claude Vision (with daily IP + browser ID rate limit)."""
    ip = _client_ip(request)
    uid = (x_user_id or "").strip() or None
    bid = (x_browser_id or "").strip()

    limit_check = check_and_consume("ocr", 1, ip=ip, browser_id=bid, user_id=uid)
    if not limit_check["allowed"]:
        msg = (
            "You've used today's 3 free scans. Sign in with Google to get 30 more every day – free."
            if limit_check["requires_login"]
            else "You've reached today's 30-scan limit. Please try again tomorrow."
        )
        raise HTTPException(status_code=status.HTTP_429_TOO_MANY_REQUESTS, detail=msg)

    try:
        result = await tools_service.ocr_vision(
            image_base64=request_body.image_base64,
            mime_type=request_body.mime_type
        )
        return {**result, "usage": limit_check}
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=f"OCR Vision error: {str(e)}")


class UsageTrackRequest(BaseModel):
    tool: str = Field(..., pattern="^(ocr|audio)$")
    amount: int = Field(1, ge=0, le=3600)
    dry_run: bool = Field(False)


@router.get("/limits")
async def get_tool_limits(
    request: Request,
    x_browser_id: Optional[str] = Header(default=""),
    x_user_id: Optional[str] = Header(default=""),
):
    """Return remaining daily OCR scans and Audio seconds for the current IP / browser / user."""
    ip = _client_ip(request)
    uid = (x_user_id or "").strip() or None
    bid = (x_browser_id or "").strip()
    return {
        "ocr": get_usage_status("ocr", ip=ip, browser_id=bid, user_id=uid),
        "audio": get_usage_status("audio", ip=ip, browser_id=bid, user_id=uid),
    }


@router.post("/usage")
async def track_tool_usage(
    payload: UsageTrackRequest,
    request: Request,
    x_browser_id: Optional[str] = Header(default=""),
    x_user_id: Optional[str] = Header(default=""),
):
    """Check or consume daily OCR scans / Audio seconds by IP + browser ID."""
    ip = _client_ip(request)
    uid = (x_user_id or "").strip() or None
    bid = (x_browser_id or "").strip()
    res = check_and_consume(
        payload.tool,
        payload.amount,
        ip=ip,
        browser_id=bid,
        user_id=uid,
        dry_run=payload.dry_run,
    )
    if not res["allowed"]:
        if payload.tool == "ocr":
            msg = (
                "You've used today's 3 free scans. Sign in with Google to get 30 more every day – free."
                if res["requires_login"]
                else "You've reached today's 30-scan limit. Please try again tomorrow."
            )
        else:
            msg = (
                "You've used today's 2 free minutes of audio. Sign in with Google to get 30 more every day – free."
                if res["requires_login"]
                else "You've reached today's audio limit. Please try again tomorrow."
            )
        return {**res, "message": msg}
    return res


@router.post("/ai-word")
async def transliterate_ai_word(request: AIWordRequest):
    """Translate single Tanglish word to Tamil via Claude (server-side secure execution)."""
    try:
        result = await tools_service.transliterate_ai_word(
            tanglish_word=request.tanglish_word,
            surrounding_tamil=request.surrounding_tamil or ""
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=f"AI word error: {str(e)}")


class TranslateRequest(BaseModel):
    text: str = Field(..., min_length=1)


@router.post("/translate")
async def translate_text(request: TranslateRequest):
    """Translate Tamil text to English via Claude (server-side secure execution)."""
    try:
        result = await tools_service.translate_to_english(request.text)
        return result
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=f"Translation error: {str(e)}")


class ConvertAllRequest(BaseModel):
    text: str = Field(..., min_length=1)


@router.post("/convert-all")
async def convert_all_tanglish(request: ConvertAllRequest):
    """Convert full Tanglish article / text to accurate Tamil using Claude."""
    try:
        result = await tools_service.convert_tanglish_to_tamil(request.text)
        return result
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=f"Claude conversion error: {str(e)}")