import type { Lang } from '@/data/types'

/**
 * Where the site lives and which language a URL is in. Arabic (the patients' first
 * language) is at the root, English under /en/, so each language has its own crawlable
 * addresses. The old /ar/ addresses redirect to the root (see public/.htaccess).
 */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://mazcodex-fdt.github.io/DrHaithamAlHatiem').replace(/\/$/, '')

const BASE = import.meta.env.BASE_URL // '/' or '/DrHaithamAlHatiem/'

/** The language of the current address */
export function urlLang(pathname = window.location.pathname): Lang {
  return pathname === BASE + 'en' || pathname.startsWith(BASE + 'en/') ? 'en' : 'ar'
}

/** Router basename for a language: /base/ (Arabic) or /base/en */
export const routerBase = (lang: Lang) => (lang === 'en' ? BASE + 'en' : BASE)

/** Absolute, canonical URL of a router path in a language, with the trailing slash GitHub Pages serves */
export function absUrl(path: string, lang: Lang) {
  const clean = path.replace(/\/+$/, '')
  return `${SITE_URL}${lang === 'en' ? '/en' : ''}${clean}/`
}

/** The same page in the other language, as a full address in this deployment */
export function otherLangHref(target: Lang, loc: Location = window.location) {
  const inner = urlLang(loc.pathname) === 'en' ? loc.pathname.slice((BASE + 'en').length) || '/' : '/' + loc.pathname.slice(BASE.length)
  const prefix = target === 'en' ? BASE + 'en' : BASE.replace(/\/$/, '')
  return `${prefix}${inner === '/' ? '/' : inner}${loc.search}${loc.hash}`
}
