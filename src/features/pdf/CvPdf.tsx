import { Document, Image, Page, StyleSheet, Text, View } from '@react-pdf/renderer'
import type { Messages } from '@/i18n'
import { PDF_SANS, PDF_SERIF } from '@/features/pdf/fonts'
import { contactBits, formatRange, localBits, visibleBlocks } from '@/themes/model'
import type { CvDocument, Locale, ThemeId } from '@/types/cv'

type Props = {
  doc: CvDocument
  photo: string | null
  locale: Locale
  t: Messages
  fitScale?: number
}

const palette: Record<
  ThemeId,
  { bg: string; ink: string; muted: string; accent: string; soft: string; nameFont: typeof PDF_SANS | typeof PDF_SERIF }
> = {
  ledger: { bg: '#fbfaf6', ink: '#1b2a4a', muted: '#5c6475', accent: '#1b2a4a', soft: '#eef1f6', nameFont: PDF_SERIF },
  signal: { bg: '#ffffff', ink: '#1a2332', muted: '#5b6574', accent: '#2f6fed', soft: '#eef3ff', nameFont: PDF_SANS },
  cadence: { bg: '#f7fbfb', ink: '#16343a', muted: '#5a6e72', accent: '#2a7d7a', soft: '#e5f3f2', nameFont: PDF_SANS },
  atelier: { bg: '#f6f1ea', ink: '#241c16', muted: '#6d5e52', accent: '#c45c26', soft: '#f0e4d8', nameFont: PDF_SERIF },
  folio: { bg: '#fbf7f2', ink: '#3b1f28', muted: '#6b5560', accent: '#7a2e3a', soft: '#f3e6e8', nameFont: PDF_SERIF },
}

function stylesFor(theme: ThemeId) {
  const c = palette[theme]
  return StyleSheet.create({
    page: {
      backgroundColor: c.bg,
      color: c.ink,
      fontFamily: PDF_SANS,
      fontSize: 10,
      lineHeight: 1.35,
      padding: theme === 'atelier' ? 0 : 20,
    },
    name: { fontFamily: c.nameFont, fontWeight: 700, fontSize: 22, color: c.ink },
    headline: { fontFamily: PDF_SANS, fontWeight: 700, fontSize: 11, color: c.accent, marginTop: 4 },
    muted: { color: c.muted, fontSize: 9.5, marginTop: 6 },
    heading: {
      fontFamily: PDF_SANS,
      fontWeight: 700,
      fontSize: 9,
      letterSpacing: 1.2,
      textTransform: 'uppercase',
      color: c.accent,
      marginTop: 8,
      marginBottom: 4,
      paddingBottom: 2,
      borderBottomWidth: 1,
      borderBottomColor: c.accent,
    },
    row: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, marginBottom: 2 },
    bold: { fontFamily: PDF_SANS, fontWeight: 700 },
    item: { marginBottom: 6 },
    bullet: { marginLeft: 10, marginTop: 1 },
    photo: { width: 64, height: 64, objectFit: 'cover' },
    tag: { backgroundColor: c.soft, paddingHorizontal: 5, paddingVertical: 2, marginRight: 4, marginBottom: 4, fontSize: 9 },
    rail: { width: '34%', height: '100%', backgroundColor: c.soft, paddingTop: 16, paddingBottom: 16, paddingLeft: 14, paddingRight: 12 },
    main: { width: '66%', height: '100%', paddingTop: 16, paddingBottom: 16, paddingLeft: 12, paddingRight: 16 },
    atelierRow: { flexDirection: 'row', height: '100%' },
    cred: {
      backgroundColor: c.soft,
      color: c.accent,
      paddingHorizontal: 6,
      paddingVertical: 2,
      marginRight: 4,
      marginTop: 6,
      fontSize: 8,
    },
    rule: { height: 1, backgroundColor: c.accent, marginVertical: 10 },
  })
}

function Header({
  doc,
  t,
  photo,
  styles,
  round,
}: {
  doc: CvDocument
  t: Messages
  photo: string | null
  styles: ReturnType<typeof stylesFor>
  round?: boolean
}) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{doc.identity.name.trim() || t.preview.namePlaceholder}</Text>
        {doc.identity.headline.trim() ? <Text style={styles.headline}>{doc.identity.headline}</Text> : null}
        {contactBits(doc).length ? <Text style={styles.muted}>{contactBits(doc).join('  ·  ')}</Text> : null}
      </View>
      {doc.photoEnabled && photo ? (
        <Image src={photo} style={[styles.photo, round ? { borderRadius: 32 } : {}]} />
      ) : null}
    </View>
  )
}

function Experience({
  doc,
  locale,
  t,
  styles,
}: {
  doc: CvDocument
  locale: Locale
  t: Messages
  styles: ReturnType<typeof stylesFor>
}) {
  return (
    <>
      {doc.experience
        .filter((e) => e.title.trim() || e.employer.trim())
        .map((item) => (
          <View key={item.id} style={styles.item} wrap={false}>
            <View style={styles.row}>
              <Text>
                <Text style={styles.bold}>{item.title}</Text>
                {item.employer.trim() ? `  ·  ${item.employer}${item.city.trim() ? `, ${item.city}` : ''}` : ''}
              </Text>
              <Text style={{ color: palette[doc.theme].muted, fontSize: 9 }}>
                {formatRange(item.start, item.end, item.current, locale, t)}
              </Text>
            </View>
            {item.bullets
              .map((b) => b.trim())
              .filter(Boolean)
              .map((b) => (
                <Text key={b} style={styles.bullet}>
                  • {b}
                </Text>
              ))}
          </View>
        ))}
    </>
  )
}

function Education({
  doc,
  locale,
  t,
  styles,
}: {
  doc: CvDocument
  locale: Locale
  t: Messages
  styles: ReturnType<typeof stylesFor>
}) {
  return (
    <>
      {doc.education
        .filter((e) => e.school.trim() || e.degree.trim())
        .map((item) => (
          <View key={item.id} style={styles.item} wrap={false}>
            <View style={styles.row}>
              <Text>
                <Text style={styles.bold}>{[item.degree, item.field].filter((x) => x.trim()).join(', ')}</Text>
                {item.school.trim() ? `  ·  ${item.school}` : ''}
                {item.city.trim() ? `, ${item.city}` : ''}
              </Text>
              <Text style={{ color: palette[doc.theme].muted, fontSize: 9 }}>
                {formatRange(item.start, item.end, false, locale, t)}
              </Text>
            </View>
            {item.extras.trim() ? <Text>{item.extras}</Text> : null}
          </View>
        ))}
    </>
  )
}

function CoreSections({
  doc,
  locale,
  t,
  styles,
  order,
}: {
  doc: CvDocument
  locale: Locale
  t: Messages
  styles: ReturnType<typeof stylesFor>
  order: Array<'summary' | 'experience' | 'education' | 'skills' | 'certifications' | 'projects' | 'languages' | 'publications'>
}) {
  const show = visibleBlocks(doc)
  return (
    <>
      {order.map((key) => {
        if (!show.has(key)) return null
        if (key === 'summary') {
          return (
            <View key={key}>
              <Text style={styles.heading}>{t.preview.summary}</Text>
              <Text>{doc.summary}</Text>
            </View>
          )
        }
        if (key === 'experience') {
          return (
            <View key={key}>
              <Text style={styles.heading}>{t.preview.experience}</Text>
              <Experience doc={doc} locale={locale} t={t} styles={styles} />
            </View>
          )
        }
        if (key === 'education') {
          return (
            <View key={key}>
              <Text style={styles.heading}>{t.preview.education}</Text>
              <Education doc={doc} locale={locale} t={t} styles={styles} />
            </View>
          )
        }
        if (key === 'skills') {
          return (
            <View key={key}>
              <Text style={styles.heading}>{t.preview.skills}</Text>
              {doc.theme === 'signal' ? (
                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                  {doc.skills
                    .filter((s) => s.trim())
                    .map((s) => (
                      <Text key={s} style={styles.tag}>
                        {s}
                      </Text>
                    ))}
                </View>
              ) : (
                <Text>{doc.skills.filter((s) => s.trim()).join('  ·  ')}</Text>
              )}
            </View>
          )
        }
        if (key === 'certifications') {
          return (
            <View key={key}>
              <Text style={styles.heading}>{t.preview.certifications}</Text>
              {doc.certifications
                .filter((c) => c.name.trim())
                .map((c) => (
                  <Text key={c.id}>
                    <Text style={styles.bold}>{c.name}</Text>
                    {c.issuer || c.year ? `  ·  ${[c.issuer, c.year].filter(Boolean).join(', ')}` : ''}
                  </Text>
                ))}
            </View>
          )
        }
        if (key === 'projects') {
          return (
            <View key={key}>
              <Text style={styles.heading}>{t.preview.projects}</Text>
              {doc.projects
                .filter((p) => p.name.trim())
                .map((p) => (
                  <View key={p.id} style={styles.item}>
                    <Text style={styles.bold}>{p.name}</Text>
                    {p.description.trim() ? <Text>{p.description}</Text> : null}
                    {p.link.trim() ? <Text>{p.link}</Text> : null}
                  </View>
                ))}
            </View>
          )
        }
        if (key === 'languages') {
          return (
            <View key={key}>
              <Text style={styles.heading}>{t.preview.languages}</Text>
              <Text>
                {doc.languages
                  .filter((l) => l.name.trim())
                  .map((l) => (l.level ? `${l.name} (${l.level})` : l.name))
                  .join('  ·  ')}
              </Text>
            </View>
          )
        }
        return (
          <View key={key}>
            <Text style={styles.heading}>{t.preview.publications}</Text>
            {doc.publications
              .filter((p) => p.title.trim())
              .map((p) => (
                <Text key={p.id}>
                  <Text style={styles.bold}>{p.title}</Text>
                  {p.venue || p.year ? `  ·  ${[p.venue, p.year].filter(Boolean).join(', ')}` : ''}
                </Text>
              ))}
          </View>
        )
      })}
    </>
  )
}

function AtelierPdf({ doc, photo, locale, t, styles }: Props & { styles: ReturnType<typeof stylesFor> }) {
  const show = visibleBlocks(doc)
  return (
    <View style={styles.atelierRow}>
      <View style={styles.rail}>
        {doc.photoEnabled && photo ? <Image src={photo} style={{ width: 78, height: 78, objectFit: 'cover', marginBottom: 10 }} /> : null}
        <Text style={styles.name}>{doc.identity.name.trim() || t.preview.namePlaceholder}</Text>
        {doc.identity.headline.trim() ? <Text style={styles.headline}>{doc.identity.headline}</Text> : null}
        <View style={{ marginTop: 10 }}>
          {contactBits(doc).map((bit) => (
            <Text key={bit} style={{ fontSize: 9, marginBottom: 2 }}>
              {bit}
            </Text>
          ))}
        </View>
        {show.has('localDetails')
          ? localBits(doc, t).map((bit) => (
              <Text key={bit} style={styles.muted}>
                {bit}
              </Text>
            ))
          : null}
        {show.has('skills') ? (
          <View>
            <Text style={styles.heading}>{t.preview.skills}</Text>
            {doc.skills
              .filter((s) => s.trim())
              .map((s) => (
                <Text key={s}>{s}</Text>
              ))}
          </View>
        ) : null}
        {show.has('languages') ? (
          <View>
            <Text style={styles.heading}>{t.preview.languages}</Text>
            {doc.languages
              .filter((l) => l.name.trim())
              .map((l) => (
                <Text key={l.id}>
                  {l.name}
                  {l.level ? ` · ${l.level}` : ''}
                </Text>
              ))}
          </View>
        ) : null}
      </View>
      <View style={styles.main}>
        <CoreSections
          doc={doc}
          locale={locale}
          t={t}
          styles={styles}
          order={['summary', 'experience', 'projects', 'education', 'certifications', 'publications']}
        />
      </View>
    </View>
  )
}

export function CvPdfDocument({ doc, photo, locale, t, fitScale = 1 }: Props) {
  const styles = stylesFor(doc.theme)
  const show = visibleBlocks(doc)
  const creds = doc.certifications.map((c) => c.name.trim()).filter(Boolean)
  const order: Array<
    'summary' | 'experience' | 'education' | 'skills' | 'certifications' | 'projects' | 'languages' | 'publications'
  > =
    doc.theme === 'folio'
      ? ['summary', 'education', 'publications', 'experience', 'projects', 'certifications', 'skills', 'languages']
      : doc.theme === 'signal'
        ? ['summary', 'skills', 'experience', 'projects', 'education', 'certifications', 'languages', 'publications']
        : ['summary', 'experience', 'education', 'skills', 'certifications', 'projects', 'languages', 'publications']

  const scale = doc.theme === 'atelier' ? 1 : Math.min(1, Math.max(0.7, fitScale))
  const body = (
    <>
      {doc.theme === 'atelier' ? (
        <AtelierPdf doc={doc} photo={photo} locale={locale} t={t} styles={styles} />
      ) : (
        <>
          <Header doc={doc} t={t} photo={photo} styles={styles} round={doc.theme === 'signal'} />
          {doc.theme === 'cadence' && show.has('certifications') && creds.length ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {creds.map((c) => (
                <Text key={c} style={styles.cred}>
                  {c}
                </Text>
              ))}
            </View>
          ) : null}
          {doc.theme === 'ledger' || doc.theme === 'folio' ? <View style={styles.rule} /> : null}
          {show.has('localDetails') ? <Text style={styles.muted}>{localBits(doc, t).join('  ·  ')}</Text> : null}
          <CoreSections doc={doc} locale={locale} t={t} styles={styles} order={order} />
        </>
      )}
    </>
  )

  return (
    <Document title={`${doc.identity.name || 'CV'} — CV Maker`} author="CV Maker">
      <Page size="A4" wrap={false} style={{ ...styles.page, width: 595.28, height: 841.89 }}>
        <View style={{ width: '100%', height: 841.89 - (doc.theme === 'atelier' ? 0 : 40) }}>
          {scale < 0.999 ? (
            <View
              style={{
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
                width: `${100 / scale}%`,
              }}
            >
              {body}
            </View>
          ) : (
            body
          )}
        </View>
      </Page>
    </Document>
  )
}
