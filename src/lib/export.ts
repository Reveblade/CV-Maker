import { draftFileSchema, type CvDocument, type DraftFile, type Locale } from '@/types/cv'

export function buildDraftFile(args: {
  locale: Locale
  photoManual: boolean
  document: CvDocument
  photo: string | null
}): DraftFile {
  return {
    version: 1,
    locale: args.locale,
    photoManual: args.photoManual,
    document: args.document,
    photo: args.photo,
  }
}

export function parseDraftFile(raw: unknown): DraftFile {
  return draftFileSchema.parse(raw)
}

export function downloadJson(filename: string, data: unknown): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function slugName(name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return slug || 'reve-cv'
}
