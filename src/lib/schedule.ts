/**
 * Scheduled articles: a published article whose date is still in the future stays off
 * the site until that day (Cairo time). Used by the public pages and, at build time,
 * by the sitemap and pre-render list.
 */
export function cairoToday(now: Date = new Date()): string {
  // en-CA formats as YYYY-MM-DD
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo' }).format(now)
}

export function isLive(tip: { published: boolean; date: string }, today: string = cairoToday()): boolean {
  return tip.published && tip.date <= today
}

export function isScheduled(tip: { published: boolean; date: string }, today: string = cairoToday()): boolean {
  return tip.published && tip.date > today
}
