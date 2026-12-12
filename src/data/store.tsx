import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { createSeed } from './seed'
import type { DB } from './types'
import { cairoToday, isLive } from '@/lib/schedule'

/**
 * The site's content. It lives in code (src/data/seed.ts and serviceContent.ts) and
 * ships with every build, so every visitor sees the same thing. To change it, edit
 * those files and deploy. (An earlier in-browser dashboard saved edits only in the
 * editor's own browser, so it was removed.)
 */
const Ctx = createContext<DB | null>(null)

export function DataProvider({ children }: { children: ReactNode }) {
  const db = useMemo(createSeed, [])
  return <Ctx.Provider value={db}>{children}</Ctx.Provider>
}

/** Public-facing selectors — only what the site should show */
export function usePublicData() {
  const db = useContext(Ctx)
  if (!db) throw new Error('usePublicData must be used inside <DataProvider>')
  return useMemo(() => {
    const today = cairoToday()
    return {
      services: db.services.filter((s) => s.active).sort((a, b) => a.order - b.order),
      // scheduled articles (future date) stay hidden until their day
      tips: db.tips.filter((t) => isLive(t, today)).sort((a, b) => b.date.localeCompare(a.date)),
      reviews: db.reviews.filter((r) => r.status === 'approved'),
      faqs: db.faqs,
      settings: db.settings,
    }
  }, [db])
}
