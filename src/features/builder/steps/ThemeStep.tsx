import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import { Button, StepIntro } from '@/features/builder/ui'
import { messages } from '@/i18n'
import { useCvStore } from '@/state/cv-store'
import { THEME_IDS, type ThemeId } from '@/types/cv'

const swatches: Record<ThemeId, { bg: string; ink: string; accent: string; two?: boolean }> = {
  ledger: { bg: '#fbfaf6', ink: '#1b2a4a', accent: '#c4a35a' },
  signal: { bg: '#ffffff', ink: '#1a2332', accent: '#2f6fed' },
  cadence: { bg: '#f7fbfb', ink: '#16343a', accent: '#2a7d7a' },
  atelier: { bg: '#f6f1ea', ink: '#241c16', accent: '#c45c26', two: true },
  folio: { bg: '#fbf7f2', ink: '#3b1f28', accent: '#7a2e3a' },
}

function Mini({ id }: { id: ThemeId }) {
  const s = swatches[id]
  return (
    <div className="h-full w-full overflow-hidden" style={{ background: s.bg }}>
      {s.two ? (
        <div className="flex h-full">
          <div className="w-[32%] p-3" style={{ background: `${s.accent}22` }}>
            <div className="mb-2 h-7 w-7" style={{ background: s.accent }} />
            <div className="mb-1 h-1 w-10" style={{ background: s.ink }} />
            <div className="h-1 w-8 bg-black/15" />
          </div>
          <div className="flex-1 space-y-1.5 p-3">
            <div className="h-1 w-12" style={{ background: s.accent }} />
            <div className="h-1 w-full bg-black/15" />
            <div className="h-1 w-5/6 bg-black/10" />
            <div className="h-1 w-2/3 bg-black/10" />
          </div>
        </div>
      ) : (
        <div className="flex h-full flex-col p-4">
          <div className="mb-1 h-3 w-2/3" style={{ background: s.ink }} />
          <div className="mb-3 h-1 w-1/3" style={{ background: s.accent }} />
          <div className="mb-3 h-px w-full" style={{ background: s.accent }} />
          <div className="space-y-1.5">
            <div className="h-1 w-full bg-black/15" />
            <div className="h-1 w-11/12 bg-black/10" />
            <div className="h-1 w-10/12 bg-black/10" />
          </div>
        </div>
      )}
    </div>
  )
}

export function ThemeStep() {
  const locale = useCvStore((s) => s.locale)
  const theme = useCvStore((s) => s.doc.theme)
  const setTheme = useCvStore((s) => s.setTheme)
  const t = messages(locale)
  const index = THEME_IDS.indexOf(theme)

  const go = (delta: number) => {
    const next = THEME_IDS[(index + delta + THEME_IDS.length) % THEME_IDS.length]
    if (next) setTheme(next)
  }

  return (
    <div className="flex h-full min-h-0 min-w-0 flex-col">
      <StepIntro title={t.nav.theme} lead={t.landing.themes[theme].blurb} />
      <div className="flex min-h-0 min-w-0 flex-1 items-center gap-3">
        <Button variant="line" className="h-9 w-9 shrink-0 px-0" onClick={() => go(-1)} aria-label={t.nav.back}>
          <CaretLeft size={16} weight="bold" />
        </Button>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col items-center">
          <p className="mb-2 font-mono text-[11px] tracking-wider text-muted uppercase">
            {t.landing.themes[theme].sector}
          </p>
          <p className="mb-3 text-[28px] leading-none font-medium tracking-tight">{t.landing.themes[theme].name}</p>
          <div className="relative min-h-0 w-full max-w-[200px] flex-1">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="aspect-[210/297] h-full max-h-full overflow-hidden border border-line bg-surface">
                <Mini id={theme} />
              </div>
            </div>
          </div>
        </div>
        <Button variant="line" className="h-9 w-9 shrink-0 px-0" onClick={() => go(1)} aria-label={t.nav.next}>
          <CaretRight size={16} weight="bold" />
        </Button>
      </div>
      <div className="mt-3 flex justify-center gap-1.5">
        {THEME_IDS.map((id) => (
          <button
            key={id}
            type="button"
            aria-label={t.landing.themes[id].name}
            onClick={() => setTheme(id)}
            className={`h-1.5 w-1.5 rounded-full ${id === theme ? 'bg-ink' : 'bg-line'}`}
          />
        ))}
      </div>
    </div>
  )
}
