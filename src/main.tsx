import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App'
import { DataProvider } from './data/store'
import { LangProvider } from './lib/i18n'
import { otherLangHref, routerBase, urlLang } from './lib/site'

const lang = urlLang()

// Arabic is the default. A visitor who switched to English before (an explicit choice, saved by the
// language toggle) and lands on an Arabic address is taken to the same page in English.
let redirect = false
try {
  redirect = lang === 'ar' && localStorage.getItem('dha:lang-choice') === 'en' && !navigator.webdriver
} catch {
  /* storage unavailable */
}

if (redirect) {
  window.location.replace(otherLangHref('en'))
} else {
  // Pre-rendered pages carry their head tags for crawlers; the app renders its own, so drop those to avoid duplicates.
  document.querySelectorAll('head [data-seo]').forEach((el) => el.remove())

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter basename={routerBase(lang)}>
        <LangProvider lang={lang}>
          <DataProvider>
            <App />
          </DataProvider>
        </LangProvider>
      </BrowserRouter>
    </StrictMode>,
  )
}
