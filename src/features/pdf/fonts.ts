import { Font } from '@react-pdf/renderer'
import sourceSansBold from '@/assets/fonts/SourceSans3-Bold.ttf'
import sourceSansRegular from '@/assets/fonts/SourceSans3-Regular.ttf'
import sourceSerifBold from '@/assets/fonts/SourceSerif4-Bold.ttf'

export const PDF_SANS = 'CvSans'
export const PDF_SERIF = 'CvSerif'

let ready: Promise<void> | null = null

function registerPdfFonts() {
  Font.register({
    family: PDF_SANS,
    fonts: [
      { src: sourceSansRegular, fontWeight: 400 },
      { src: sourceSansBold, fontWeight: 700 },
    ],
  })
  Font.register({
    family: PDF_SERIF,
    fonts: [{ src: sourceSerifBold, fontWeight: 700 }],
  })
  // Built-in hyphenation is English-only and can split Turkish words incorrectly.
  Font.registerHyphenationCallback((word) => [word])
}

export function ensurePdfFonts(): Promise<void> {
  if (!ready) {
    registerPdfFonts()
    ready = Promise.all([
      Font.load({ fontFamily: PDF_SANS, fontWeight: 400 }),
      Font.load({ fontFamily: PDF_SANS, fontWeight: 700 }),
      Font.load({ fontFamily: PDF_SERIF, fontWeight: 700 }),
    ]).then(() => undefined)
  }
  return ready
}
