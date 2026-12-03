/**
 * Safe GA4 / GTM event tracking helper.
 * Never throws or blocks UI if analytics is blocked or offline.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined' || !eventName) return
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params)
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...params })
    }
  } catch {
    // Ignore analytics errors
  }
}
