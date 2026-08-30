import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/features/builder/ui'
import { messages } from '@/i18n'
import { useCvStore } from '@/state/cv-store'

export function LandingPage() {
  const navigate = useNavigate()
  const locale = useCvStore((s) => s.locale)
  const setLocale = useCvStore((s) => s.setLocale)
  const hasUserEdits = useCvStore((s) => s.hasUserEdits)
  const setStep = useCvStore((s) => s.setStep)
  const t = messages(locale)

  return (
    <div className="flex h-dvh w-full min-w-0 flex-col overflow-hidden bg-paper">
      <header className="flex h-12 items-center justify-between px-5">
        <p className="text-[15px] font-medium tracking-tight">{t.brand}</p>
        <Button variant="ghost" onClick={() => setLocale(locale === 'en' ? 'tr' : 'en')}>
          {locale === 'en' ? 'TR' : 'EN'}
        </Button>
      </header>

      <main className="mx-auto flex min-h-0 w-full max-w-[440px] flex-1 flex-col justify-center px-6">
        <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">{t.landing.kicker}</p>
        <h1 className="mt-3 text-[40px] leading-[1.05] font-medium tracking-tight text-balance">{t.landing.title}</h1>
        <p className="mt-3 max-w-[36ch] text-[15px] leading-relaxed text-muted">{t.landing.subtitle}</p>
        <p className="mt-2 text-[13px] text-muted">{t.privacy}</p>
        <div className="mt-8 flex items-center gap-3">
          <Button
            className="px-6"
            onClick={() => {
              setStep('theme')
              navigate('/create')
            }}
          >
            {t.landing.start}
          </Button>
          {hasUserEdits ? (
            <Link to="/create" className="text-[13px] text-muted hover:text-ink">
              {t.landing.continue}
            </Link>
          ) : null}
        </div>
      </main>

      <footer className="flex h-12 items-center justify-center">
        <a href="https://reveblade.com" className="text-[12px] text-muted hover:text-ink">
          {t.byline}
        </a>
      </footer>
    </div>
  )
}
