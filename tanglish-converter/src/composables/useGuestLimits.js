import { ref, computed } from 'vue'
import { useAuth } from './useAuth'

const BROWSER_ID_KEY = 'usil_browser_id'
const USAGE_KEY_PREFIX = 'usil_guest_usage_'
const API_BASE = import.meta.env.VITE_API_BASE || '/api/usil'

export const GUEST_OCR_LIMIT = 3
export const USER_OCR_LIMIT = 30
export const GUEST_AUDIO_LIMIT_SEC = 120
export const USER_AUDIO_LIMIT_SEC = 1800

export const OCR_LIMIT_MESSAGE =
  "You've used today's 3 free scans. Sign in with Google to get 30 more every day – free."
export const AUDIO_LIMIT_MESSAGE =
  "You've used today's 2 free minutes of audio. Sign in with Google to get 30 more every day – free."

export function getBrowserId() {
  if (typeof window === 'undefined') return 'ssr'
  let id = localStorage.getItem(BROWSER_ID_KEY)
  if (!id) {
    id = 'br_' + Math.random().toString(36).slice(2, 11) + Date.now().toString(36)
    localStorage.setItem(BROWSER_ID_KEY, id)
  }
  return id
}

function todayKey() {
  return USAGE_KEY_PREFIX + new Date().toISOString().slice(0, 10)
}

function readLocalUsage() {
  if (typeof window === 'undefined') return { ocr: 0, audio: 0 }
  try {
    const raw = localStorage.getItem(todayKey())
    if (raw) {
      const parsed = JSON.parse(raw)
      return {
        ocr: Number(parsed.ocr) || 0,
        audio: Number(parsed.audio) || 0
      }
    }
  } catch {}
  return { ocr: 0, audio: 0 }
}

function writeLocalUsage(data) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(todayKey(), JSON.stringify(data))
  } catch {}
}

const localUsage = ref(readLocalUsage())

export function useGuestLimits() {
  const { isAuthenticated, user } = useAuth()

  const ocrLimit = computed(() => (isAuthenticated.value ? USER_OCR_LIMIT : GUEST_OCR_LIMIT))
  const audioLimitSec = computed(() => (isAuthenticated.value ? USER_AUDIO_LIMIT_SEC : GUEST_AUDIO_LIMIT_SEC))

  const ocrRemaining = computed(() => Math.max(0, ocrLimit.value - localUsage.value.ocr))
  const audioSecondsRemaining = computed(() => Math.max(0, audioLimitSec.value - localUsage.value.audio))

  const getHeaders = () => {
    const headers = {
      'Content-Type': 'application/json',
      'X-Browser-Id': getBrowserId()
    }
    if (isAuthenticated.value && user.value?.id) {
      headers['X-User-Id'] = String(user.value.id)
    }
    return headers
  }

  const refreshLimits = async () => {
    try {
      const res = await fetch(`${API_BASE}/tools/limits`, { headers: getHeaders() })
      if (!res.ok) return
      const data = await res.json()
      const current = readLocalUsage()
      const next = {
        ocr: Math.max(current.ocr, Number(data?.ocr?.used) || 0),
        audio: Math.max(current.audio, Number(data?.audio?.used) || 0)
      }
      localUsage.value = next
      writeLocalUsage(next)
    } catch {
      // Keep local usage if offline
    }
  }

  const canUseOCR = async (count = 1) => {
    const current = readLocalUsage()
    if (current.ocr + count > ocrLimit.value) {
      return {
        allowed: false,
        requiresLogin: !isAuthenticated.value,
        message: !isAuthenticated.value
          ? OCR_LIMIT_MESSAGE
          : "You've reached today's 30-scan limit. Please try again tomorrow."
      }
    }
    try {
      const res = await fetch(`${API_BASE}/tools/usage`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ tool: 'ocr', amount: count, dry_run: true })
      })
      if (res.ok) {
        const data = await res.json()
        if (!data.allowed) {
          return {
            allowed: false,
            requiresLogin: !!data.requires_login,
            message: data.message || OCR_LIMIT_MESSAGE
          }
        }
      }
    } catch {}
    return { allowed: true, requiresLogin: false, message: '' }
  }

  const consumeOCR = async (count = 1) => {
    const current = readLocalUsage()
    const next = { ...current, ocr: current.ocr + count }
    localUsage.value = next
    writeLocalUsage(next)
    try {
      await fetch(`${API_BASE}/tools/usage`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ tool: 'ocr', amount: count, dry_run: false })
      })
    } catch {}
  }

  const canUseAudio = async (seconds = 1) => {
    const current = readLocalUsage()
    if (current.audio + seconds > audioLimitSec.value) {
      return {
        allowed: false,
        requiresLogin: !isAuthenticated.value,
        message: !isAuthenticated.value
          ? AUDIO_LIMIT_MESSAGE
          : "You've reached today's audio limit. Please try again tomorrow."
      }
    }
    try {
      const res = await fetch(`${API_BASE}/tools/usage`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ tool: 'audio', amount: seconds, dry_run: true })
      })
      if (res.ok) {
        const data = await res.json()
        if (!data.allowed) {
          return {
            allowed: false,
            requiresLogin: !!data.requires_login,
            message: data.message || AUDIO_LIMIT_MESSAGE
          }
        }
      }
    } catch {}
    return { allowed: true, requiresLogin: false, message: '' }
  }

  const consumeAudio = async (seconds = 1) => {
    if (!seconds || seconds <= 0) return
    const current = readLocalUsage()
    const next = { ...current, audio: current.audio + seconds }
    localUsage.value = next
    writeLocalUsage(next)
    try {
      await fetch(`${API_BASE}/tools/usage`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ tool: 'audio', amount: seconds, dry_run: false })
      })
    } catch {}
  }

  return {
    ocrLimit,
    audioLimitSec,
    ocrRemaining,
    audioSecondsRemaining,
    refreshLimits,
    canUseOCR,
    consumeOCR,
    canUseAudio,
    consumeAudio
  }
}
