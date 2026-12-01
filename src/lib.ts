/** True while a value is still a "[YOUR ...]" placeholder from portfolioData.ts */
export const isPlaceholder = (v: string) => !v || v.trim().startsWith('[')

import { profile } from './data/portfolioData'

/** Booking link. Until a Calendly/Cal.com URL is set, it opens an email asking for a call. */
export const bookingHref = (url: string) =>
  !isPlaceholder(url) ? url
  : !isPlaceholder(profile.email) ? `mailto:${profile.email}?subject=${encodeURIComponent('15-min call')}`
  : '#contact'

export const externalProps = (href: string) =>
  href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}

/** 0→1 progress of t between a and b, clamped. */
export const seg = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)))
export const ease = (x: number) => 1 - Math.pow(1 - x, 3)
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p
