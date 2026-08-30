import { SegmentedControl, SelectMenu } from '@/features/builder/controls'
import { Field, Input, StepIntro, Textarea } from '@/features/builder/ui'
import { messages } from '@/i18n'
import { COUNTRIES, countryByCode } from '@/lib/countries'
import { fieldSeeds } from '@/lib/placeholder'
import { useCvStore } from '@/state/cv-store'

export function TargetStep() {
  const locale = useCvStore((s) => s.locale)
  const doc = useCvStore((s) => s.doc)
  const patchTarget = useCvStore((s) => s.patchTarget)
  const applyCountryDefaults = useCvStore((s) => s.applyCountryDefaults)
  const setPhotoEnabled = useCvStore((s) => s.setPhotoEnabled)
  const t = messages(locale)
  const seed = fieldSeeds(locale)
  const country = countryByCode(doc.target.country)
  const hint =
    country?.photo === 'omit'
      ? t.target.hintOmit
      : country?.photo === 'expect'
        ? t.target.hintExpect
        : t.target.hintOptional

  return (
    <div className="flex h-full min-h-0 min-w-0 flex-col">
      <StepIntro title={t.target.title} lead={t.target.lead} />
      <div className="grid min-h-0 min-w-0 flex-1 content-start gap-4 overflow-x-hidden overflow-y-auto">
        <Field label={t.target.country} hint={t.target.countryHint}>
          <SelectMenu
            value={doc.target.country}
            onChange={applyCountryDefaults}
            placeholder={t.target.countryPlaceholder}
            options={COUNTRIES.map((c) => ({ value: c.code, label: locale === 'tr' ? c.tr : c.en }))}
          />
        </Field>
        <div className="grid min-w-0 grid-cols-2 gap-3">
          <Field label={t.target.role}>
            <Input
              placeholder={seed.target.role}
              value={doc.target.role}
              onChange={(e) => patchTarget({ role: e.target.value })}
            />
          </Field>
          <Field label={t.target.company}>
            <Input
              placeholder={seed.target.company}
              value={doc.target.company}
              onChange={(e) => patchTarget({ company: e.target.value })}
            />
          </Field>
        </div>
        <Field label={t.target.script} hint={t.target.scriptHint}>
          <Textarea
            rows={3}
            className="h-[72px]"
            placeholder={seed.target.script}
            value={doc.target.script}
            onChange={(e) => patchTarget({ script: e.target.value })}
          />
        </Field>
        <Field label={t.target.photo} hint={hint}>
          <SegmentedControl
            value={doc.photoEnabled ? 'on' : 'off'}
            onChange={(next) => setPhotoEnabled(next === 'on')}
            options={[
              { value: 'on', label: t.target.photoOn },
              { value: 'off', label: t.target.photoOff },
            ]}
          />
        </Field>
      </div>
    </div>
  )
}
