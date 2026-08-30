import { createElement } from 'react'
import type { ReactElement } from 'react'
import { ensurePdfFonts } from '@/features/pdf/fonts'
import { messages } from '@/i18n'
import { slugName } from '@/lib/export'
import { resolvePreviewDocument } from '@/lib/placeholder'
import type { CvDocument, Locale } from '@/types/cv'

export async function renderCvPdfBlob(
  doc: CvDocument,
  photo: string | null,
  locale: Locale,
  fitScale = 1,
): Promise<Blob> {
  const [{ pdf }, { CvPdfDocument }] = await Promise.all([
    import('@react-pdf/renderer'),
    import('@/features/pdf/CvPdf'),
    ensurePdfFonts(),
  ])
  const t = messages(locale)
  const viewDoc = resolvePreviewDocument(doc, photo)
  const element = createElement(CvPdfDocument, { doc: viewDoc, photo, locale, t, fitScale })
  return (pdf as (node: ReactElement) => { toBlob: () => Promise<Blob> })(element).toBlob()
}

export async function downloadCvPdf(
  doc: CvDocument,
  photo: string | null,
  locale: Locale,
  fitScale = 1,
): Promise<void> {
  const blob = await renderCvPdfBlob(doc, photo, locale, fitScale)
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${slugName(doc.identity.name)}-cv.pdf`
  a.click()
  URL.revokeObjectURL(url)
}
