import { useRef } from 'react'
import { Button, Field, Input, StepIntro } from '@/features/builder/ui'
import { messages } from '@/i18n'
import { LIMITS, clip } from '@/lib/limits'
import { fieldSeeds } from '@/lib/placeholder'
import { cropToSquareDataUrl } from '@/lib/photo-db'
import { useCvStore } from '@/state/cv-store'

export function IdentityStep() {
  const locale = useCvStore((s) => s.locale)
  const doc = useCvStore((s) => s.doc)
  const photo = useCvStore((s) => s.photoDataUrl)
  const patchIdentity = useCvStore((s) => s.patchIdentity)
  const setPhoto = useCvStore((s) => s.setPhoto)
  const fileRef = useRef<HTMLInputElement>(null)
  const t = messages(locale)
  const seed = fieldSeeds(locale)

  const onFile = async (file: File | undefined) => {
    if (!file) return
    try {
      await setPhoto(await cropToSquareDataUrl(file))
    } catch {
      window.alert(locale === 'tr' ? 'Fotoğraf okunamadı.' : 'That photo could not be read.')
    }
  }

  return (
    <div className="flex h-full min-h-0 min-w-0 flex-col">
      <StepIntro title={t.identity.title} lead={t.identity.lead} />
      <div className="grid min-h-0 min-w-0 flex-1 content-start gap-3 overflow-x-hidden overflow-y-auto">
        {doc.photoEnabled ? (
          <div className="flex items-center gap-3">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded bg-line">
              {photo ? <img src={photo} alt="" className="h-full w-full object-cover" /> : null}
            </div>
            <div className="flex gap-2">
              <Button variant="line" onClick={() => fileRef.current?.click()}>
                {t.identity.changePhoto}
              </Button>
              {photo ? (
                <Button variant="ghost" onClick={() => void setPhoto(null)}>
                  {t.identity.removePhoto}
                </Button>
              ) : null}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => void onFile(e.target.files?.[0])}
            />
          </div>
        ) : null}
        <div className="grid min-w-0 grid-cols-2 gap-3">
          <Field label={t.identity.name}>
            <Input
              maxLength={LIMITS.name}
              placeholder={seed.identity.name}
              value={doc.identity.name}
              onChange={(e) => patchIdentity({ name: clip(e.target.value, LIMITS.name) })}
            />
          </Field>
          <Field label={t.identity.headline}>
            <Input
              maxLength={LIMITS.headline}
              placeholder={seed.identity.headline}
              value={doc.identity.headline}
              onChange={(e) => patchIdentity({ headline: clip(e.target.value, LIMITS.headline) })}
            />
          </Field>
          <Field label={t.identity.city}>
            <Input
              maxLength={LIMITS.city}
              placeholder={seed.identity.city}
              value={doc.identity.city}
              onChange={(e) => patchIdentity({ city: clip(e.target.value, LIMITS.city) })}
            />
          </Field>
          <Field label={t.identity.phone}>
            <Input
              maxLength={LIMITS.phone}
              placeholder={seed.identity.phone}
              value={doc.identity.phone}
              onChange={(e) => patchIdentity({ phone: clip(e.target.value, LIMITS.phone) })}
            />
          </Field>
          <Field label={t.identity.email}>
            <Input
              type="email"
              maxLength={LIMITS.email}
              placeholder={seed.identity.email}
              value={doc.identity.email}
              onChange={(e) => patchIdentity({ email: clip(e.target.value, LIMITS.email) })}
            />
          </Field>
          <Field label={t.identity.linkedin}>
            <Input
              maxLength={LIMITS.link}
              placeholder={seed.identity.linkedin}
              value={doc.identity.linkedin}
              onChange={(e) => patchIdentity({ linkedin: clip(e.target.value, LIMITS.link) })}
            />
          </Field>
        </div>
        <Field label={t.identity.website}>
          <Input
            maxLength={LIMITS.link}
            placeholder={seed.identity.website}
            value={doc.identity.website}
            onChange={(e) => patchIdentity({ website: clip(e.target.value, LIMITS.link) })}
          />
        </Field>
      </div>
    </div>
  )
}
