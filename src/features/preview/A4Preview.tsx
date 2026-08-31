import { useEffect, useMemo, useRef, useState } from 'react'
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
const SCALE_EPS = 0.008
const OVER_SLACK_PX = 8

function sameOverflow(a: OverflowInfo | null, b: OverflowInfo) {
  return !!a && a.pages === b.pages && a.over === b.over && Math.abs(a.fitScale - b.fitScale) < SCALE_EPS
}

export function A4Preview({ doc, photo, locale, t, scale = 1, onOverflow }: Props) {
  const measureRef = useRef<HTMLDivElement>(null)
  const onOverflowRef = useRef(onOverflow)
  const lastInfo = useRef<OverflowInfo | null>(null)
  const viewDoc = useMemo(() => resolvePreviewDocument(doc, photo), [doc, photo])
  const tokens = THEME_TOKENS[doc.theme]
  const pageWidthPx = A4_WIDTH_MM * MM_TO_PX
  const pageHeightPx = A4_HEIGHT_MM * MM_TO_PX
  const [fitScale, setFitScale] = useState(1)

  onOverflowRef.current = onOverflow

  useEffect(() => {
    const el = measureRef.current
    if (!el) return

    const publish = (info: OverflowInfo) => {
      if (sameOverflow(lastInfo.current, info)) return
      lastInfo.current = info
      setFitScale((prev) => (Math.abs(prev - info.fitScale) < SCALE_EPS ? prev : info.fitScale))
      onOverflowRef.current?.(info)
    }

    const measure = () => {
      // Layout size only — never getBoundingClientRect (that includes ancestor scales).
      const height = el.scrollHeight
      const over = height > pageHeightPx + OVER_SLACK_PX
      publish({
        pages: 1,
        over,
        fitScale: over ? Math.min(1, pageHeightPx / height) : 1,
      })
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    void document.fonts.ready.then(() => {
      if (measureRef.current) measure()
    })
    return () => ro.disconnect()
  }, [viewDoc, photo, locale, pageHeightPx])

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
                minHeight: pageHeightPx,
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
