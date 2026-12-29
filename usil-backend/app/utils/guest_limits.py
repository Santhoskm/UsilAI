from datetime import date
from threading import Lock
from typing import Optional, Dict, Tuple

# In-memory daily usage store keyed by (date_str, bucket_key)
# Enforces limits by both IP and browser ID (and per-user ID when signed in).
_lock = Lock()
_usage: Dict[Tuple[str, str], int] = {}

GUEST_OCR_DAILY_LIMIT = 3
USER_OCR_DAILY_LIMIT = 30

GUEST_AUDIO_DAILY_SECONDS = 120   # 2 minutes
USER_AUDIO_DAILY_SECONDS = 1800   # 30 minutes


def _today_key() -> str:
    return date.today().isoformat()


def _cleanup_old_days(today: str) -> None:
    stale = [k for k in _usage.keys() if k[0] != today]
    for k in stale:
        _usage.pop(k, None)


def _keys_for_actor(ip: str, browser_id: str, user_id: Optional[str], tool: str) -> list:
    if user_id:
        return [f"user:{user_id}:{tool}"]
    keys = []
    if ip:
        keys.append(f"ip:{ip}:{tool}")
    if browser_id:
        keys.append(f"browser:{browser_id}:{tool}")
    return keys or [f"anon:default:{tool}"]


def get_usage_status(
    tool: str,
    ip: str,
    browser_id: str,
    user_id: Optional[str] = None,
) -> dict:
    today = _today_key()
    is_auth = bool(user_id)
    if tool == "ocr":
        limit = USER_OCR_DAILY_LIMIT if is_auth else GUEST_OCR_DAILY_LIMIT
    else:
        limit = USER_AUDIO_DAILY_SECONDS if is_auth else GUEST_AUDIO_DAILY_SECONDS

    keys = _keys_for_actor(ip, browser_id, user_id, tool)
    with _lock:
        _cleanup_old_days(today)
        used = max((_usage.get((today, k), 0) for k in keys), default=0)

    remaining = max(0, limit - used)
    return {
        "tool": tool,
        "is_authenticated": is_auth,
        "used": used,
        "limit": limit,
        "remaining": remaining,
        "allowed": remaining > 0,
    }


def check_and_consume(
    tool: str,
    amount: int,
    ip: str,
    browser_id: str,
    user_id: Optional[str] = None,
    dry_run: bool = False,
) -> dict:
    today = _today_key()
    is_auth = bool(user_id)
    if tool == "ocr":
        limit = USER_OCR_DAILY_LIMIT if is_auth else GUEST_OCR_DAILY_LIMIT
    else:
        limit = USER_AUDIO_DAILY_SECONDS if is_auth else GUEST_AUDIO_DAILY_SECONDS

    keys = _keys_for_actor(ip, browser_id, user_id, tool)
    with _lock:
        _cleanup_old_days(today)
        used = max((_usage.get((today, k), 0) for k in keys), default=0)
        if used + amount > limit:
            remaining = max(0, limit - used)
            return {
                "allowed": False,
                "used": used,
                "limit": limit,
                "remaining": remaining,
                "requires_login": not is_auth,
            }

        if not dry_run and amount > 0:
            new_val = used + amount
            for k in keys:
                _usage[(today, k)] = max(_usage.get((today, k), 0), new_val)
            used = new_val

        remaining = max(0, limit - used)
        return {
            "allowed": True,
            "used": used,
            "limit": limit,
            "remaining": remaining,
            "requires_login": False,
        }
