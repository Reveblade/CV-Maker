import { FilePdf, X } from '@phosphor-icons/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Overlay } from '@/features/builder/controls'
import { Button } from '@/features/builder/ui'
import { downloadCvPdf, renderCvPdfBlob } from '@/features/pdf/download'
import { A4Preview, type OverflowInfo } from '@/features/preview/A4Preview'
import { messages } from '@/i18n'
import { buildDraftFile, downloadJson, parseDraftFile, slugName } from '@/lib/export'
import { useCvStore } from '@/state/cv-store'
import { A4_HEIGHT_MM, A4_WIDTH_MM } from '@/themes/tokens'

const MM_TO_PX = 96 / 25.4

export function PreviewStep() {
  const locale = useCvStore((s) => s.locale)
  const doc = useCvStore((s) => s.doc)
  const photo = useCvStore((s) => s.photoDataUrl)
  const photoManual = useCvStore((s) => s.photoManual)
  const resetDraft = useCvStore((s) => s.resetDraft)
  const importDraft = useCvStore((s) => s.importDraft)
  const t = messages(locale)
  const boxRef = useRef<HTMLDivElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const [scale, setScale] = useState(0.4)
  const [overflow, setOverflow] = useState<OverflowInfo | null>(null)
  const [busy, setBusy] = useState<'download' | 'preview' | null>(null)
  const [pdfUrl, setPdfUrl] = useState<string | null>(null)

  const handleOverflow = useCallback((info: OverflowInfo) => {
    setOverflow((prev) => {
      if (prev && prev.over === info.over && prev.pages === info.pages && Math.abs(prev.fitScale - info.fitScale) < 0.008) {
        return prev
      }
      return info
    })
  }, [])

  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const measure = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      const next = Math.max(0.2, Math.min(w / (A4_WIDTH_MM * MM_TO_PX), h / (A4_HEIGHT_MM * MM_TO_PX)))
      setScale((prev) => (Math.abs(prev - next) < 0.002 ? prev : next))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl)
    }
  }, [pdfUrl])

  const closePdf = () => {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl)
    setPdfUrl(null)
  }

  return (
    <div className="flex h-full min-h-0 min-w-0 flex-col gap-3">
      <div className="flex shrink-0 min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="min-h-[2.5em] min-w-0 text-[12px] leading-snug text-muted sm:min-h-0">
          {overflow?.over ? t.review.overflow : t.review.overflowOk}
        </p>
        <div className="flex min-w-0 flex-wrap justify-end gap-1">
          <Button
            disabled={busy !== null}
            onClick={() => {
              setBusy('preview')
              void renderCvPdfBlob(doc, photo, locale, overflow?.fitScale ?? 1)
                .then((blob) => {
                  if (pdfUrl) URL.revokeObjectURL(pdfUrl)
                  setPdfUrl(URL.createObjectURL(blob))
                })
                .finally(() => setBusy(null))
            }}
          >
            <FilePdf size={15} />
            {busy === 'preview' ? t.review.downloading : t.review.preview}
          </Button>
          <Button
            variant="line"
            disabled={busy !== null}
            onClick={() => {
              setBusy('download')
              void downloadCvPdf(doc, photo, locale, overflow?.fitScale ?? 1).finally(() => setBusy(null))
            }}
          >
            {busy === 'download' ? t.review.downloading : t.review.download}
          </Button>
          <Button
            variant="ghost"
            onClick={() =>
              downloadJson(
                `${slugName(doc.identity.name)}-draft.json`,
                buildDraftFile({ locale, photoManual, document: doc, photo }),
              )
            }
          >
            {t.review.export}
          </Button>
          <Button variant="ghost" onClick={() => fileRef.current?.click()}>
            {t.review.import}
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              if (window.confirm(t.review.clearConfirm)) void resetDraft()
            }}
          >
            {t.review.clear}
          </Button>
        </div>
      </div>
      <div ref={boxRef} className="flex min-h-0 min-w-0 flex-1 items-center justify-center overflow-hidden">
        <A4Preview
          doc={doc}
          photo={photo}
          locale={locale}
          t={t}
          scale={scale}
          onOverflow={handleOverflow}
        />
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="application/json"
        className="hidden"
        onChange={async (e) => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (!file) return
          try {
            await importDraft(parseDraftFile(JSON.parse(await file.text())))
          } catch {
            window.alert(locale === 'tr' ? 'Geçersiz taslak dosyası.' : 'That draft file could not be read.')
          }
        }}
      />
      {pdfUrl ? (
        <Overlay onClose={closePdf}>
          <div className="flex h-10 shrink-0 items-center justify-between border-b border-line px-3">
            <span className="text-[13px] font-medium">{t.review.preview}</span>
            <Button variant="ghost" className="h-8 w-8 px-0" onClick={closePdf} aria-label={t.review.closePreview}>
              <X size={14} />
            </Button>
          </div>
          <iframe title={t.review.preview} src={pdfUrl} className="min-h-0 w-full flex-1 bg-paper" />
        </Overlay>
      ) : null}
    </div>
  )
}
