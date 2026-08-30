import { Button, StepIntro, Textarea, Toggle } from '@/features/builder/ui'
import { canCompose, composeSummary } from '@/features/summary/compose'
import { messages } from '@/i18n'
import { LIMITS, clip } from '@/lib/limits'
import { fieldSeeds } from '@/lib/placeholder'
import { useCvStore } from '@/state/cv-store'

export function SummaryStep() {
  const locale = useCvStore((s) => s.locale)
  const doc = useCvStore((s) => s.doc)
  const patchDoc = useCvStore((s) => s.patchDoc)
  const setSection = useCvStore((s) => s.setSection)
  const t = messages(locale)
  const seed = fieldSeeds(locale)

  return (
    <div className="flex h-full min-h-0 min-w-0 flex-col">
      <StepIntro title={t.summary.title} lead={t.summary.lead} />
      <div className="flex min-h-0 flex-1 flex-col gap-3">
        <Toggle checked={doc.sections.summary} onChange={(v) => setSection('summary', v)} label={t.summary.include} />
        {doc.sections.summary ? (
          <>
            <Textarea
              className="min-h-0 flex-1"
              maxLength={LIMITS.summary}
              placeholder={seed.summary}
              value={doc.summary}
              onChange={(e) => patchDoc({ summary: clip(e.target.value, LIMITS.summary) })}
            />
            <p className="text-[11px] text-muted">
              {doc.summary.length}/{LIMITS.summary}
            </p>
            <Button
              className="self-start"
              disabled={!canCompose(doc)}
              onClick={() => patchDoc({ summary: clip(composeSummary(doc, locale), LIMITS.summary) })}
            >
              {doc.summary.trim() ? t.summary.regenerate : t.summary.generate}
            </Button>
          </>
        ) : null}
      </div>
    </div>
  )
}
