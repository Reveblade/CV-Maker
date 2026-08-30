import { FilePdf } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { IdentityStep } from '@/features/builder/steps/IdentityStep'
import { PreviewStep } from '@/features/builder/steps/PreviewStep'
import { SectionsStep } from '@/features/builder/steps/SectionsStep'
import { SummaryStep } from '@/features/builder/steps/SummaryStep'
import { TargetStep } from '@/features/builder/steps/TargetStep'
import { ThemeStep } from '@/features/builder/steps/ThemeStep'
import { Button } from '@/features/builder/ui'
import { messages } from '@/i18n'
import { useCvStore } from '@/state/cv-store'
import { STEPS, type StepId } from '@/types/cv'

export function BuilderPage() {
  const locale = useCvStore((s) => s.locale)
  const setLocale = useCvStore((s) => s.setLocale)
  const step = useCvStore((s) => s.step)
  const setStep = useCvStore((s) => s.setStep)
  const t = messages(locale)
  const safeStep: StepId = STEPS.includes(step) ? step : 'theme'
  const index = STEPS.indexOf(safeStep)

  return (
    <div className="flex h-dvh w-full min-w-0 flex-col overflow-hidden bg-paper">
      <header className="grid h-12 shrink-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-4">
        <Link to="/" className="min-w-0 truncate text-[15px] font-medium tracking-tight text-ink">
          {t.brand}
        </Link>
        <div className="flex items-center gap-1.5">
          {STEPS.map((id, i) => (
            <button
              key={id}
              type="button"
              aria-label={t.nav[id]}
              onClick={() => setStep(id)}
              className={`h-1.5 rounded-full transition ${
                i === index ? 'w-5 bg-ink' : i < index ? 'w-1.5 bg-ink/40' : 'w-1.5 bg-line'
              }`}
            />
          ))}
        </div>
        <div className="flex items-center justify-end gap-1">
          <Button
            variant={safeStep === 'preview' ? 'primary' : 'ghost'}
            className="h-8 px-2.5"
            onClick={() => setStep('preview')}
          >
            <FilePdf size={15} />
            {t.nav.preview}
          </Button>
          <Button variant="ghost" className="h-8 px-2.5" onClick={() => setLocale(locale === 'en' ? 'tr' : 'en')}>
            {locale === 'en' ? 'TR' : 'EN'}
          </Button>
        </div>
      </header>

      <main
        className={`mx-auto flex min-h-0 w-full min-w-0 flex-1 flex-col px-4 pb-2 ${
          safeStep === 'preview' ? 'max-w-5xl' : 'max-w-[560px]'
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={safeStep}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-full min-h-0 min-w-0 flex-col"
          >
            {safeStep === 'theme' ? <ThemeStep /> : null}
            {safeStep === 'target' ? <TargetStep /> : null}
            {safeStep === 'identity' ? <IdentityStep /> : null}
            {safeStep === 'summary' ? <SummaryStep /> : null}
            {safeStep === 'sections' ? <SectionsStep /> : null}
            {safeStep === 'preview' ? <PreviewStep /> : null}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer
        className={`mx-auto grid h-14 w-full min-w-0 shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 ${
          safeStep === 'preview' ? 'max-w-5xl' : 'max-w-[560px]'
        }`}
      >
        <div>
          <Button
            variant="line"
            className="min-w-[88px]"
            disabled={index <= 0}
            onClick={() => setStep(STEPS[index - 1] as StepId)}
          >
            {t.nav.back}
          </Button>
        </div>
        <span className="font-mono text-[11px] text-muted">
          {index + 1} / {STEPS.length}
        </span>
        <div className="flex justify-end">
          {index < STEPS.length - 1 ? (
            <Button className="min-w-[88px]" onClick={() => setStep(STEPS[index + 1] as StepId)}>
              {t.nav.next}
            </Button>
          ) : (
            <span className="inline-block min-w-[88px]" />
          )}
        </div>
      </footer>
    </div>
  )
}
