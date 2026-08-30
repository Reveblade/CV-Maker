import { useEffect, useRef, useState } from 'react'
import type { Messages } from '@/i18n'
import { resolvePreviewDocument } from '@/lib/placeholder'
import { CvView } from '@/themes/CvView'
import { A4_HEIGHT_MM, A4_WIDTH_MM, THEME_TOKENS } from '@/themes/tokens'
import type { CvDocument, Locale } from '@/types/cv'

export type OverflowInfo = {
  pages: number
  over: boolean
  fitScale: number
}

type Props = {
  doc: CvDocument
  photo: string | null
  locale: Locale
  t: Messages
  scale?: number
  onOverflow?: (info: OverflowInfo) => void
}

const MM_TO_PX = 96 / 25.4

export function A4Preview({ doc, photo, locale, t, scale = 1, onOverflow }: Props) {
  const measureRef = useRef<HTMLDivElement>(null)
  const viewDoc = resolvePreviewDocument(doc, photo)
  const tokens = THEME_TOKENS[doc.theme]
  const pageWidthPx = A4_WIDTH_MM * MM_TO_PX
  const pageHeightPx = A4_HEIGHT_MM * MM_TO_PX
  const [fitScale, setFitScale] = useState(1)

  useEffect(() => {
    const el = measureRef.current
    if (!el) return

    const measure = () => {
      const height = Math.max(el.scrollHeight, el.getBoundingClientRect().height)
      const next = height > 0 ? Math.min(1, pageHeightPx / height) : 1
      setFitScale((prev) => (Math.abs(prev - next) < 0.004 ? prev : next))
      onOverflow?.({
        pages: 1,
        over: next < 0.98,
        fitScale: next,
      })
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [viewDoc, photo, locale, pageHeightPx, onOverflow])

  return (
    <div
      className="a4-preview"
      style={{
        width: pageWidthPx * scale,
        height: pageHeightPx * scale,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: pageWidthPx,
          height: pageHeightPx,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: pageWidthPx,
            height: pageHeightPx,
            overflow: 'hidden',
            background: tokens.pageBg,
            boxShadow: '0 1px 0 rgba(24,24,27,0.06), 0 12px 40px rgba(24,24,27,0.08)',
          }}
        >
          <div
            style={{
              transform: `scale(${fitScale})`,
              transformOrigin: 'top left',
            }}
          >
            <div
              ref={measureRef}
              style={{
                width: pageWidthPx,
                height: pageHeightPx,
                padding: tokens.pagePad,
                boxSizing: 'border-box',
              }}
            >
              <CvView doc={viewDoc} photo={photo} locale={locale} t={t} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
