import type { ReactNode } from 'react'
import type { Messages } from '@/i18n'
import { Heading } from '@/themes/shared/Heading'
import { Photo } from '@/themes/shared/Photo'
import { contactBits, credentialLine, formatRange, localBits, visibleBlocks } from '@/themes/model'
import { THEME_TOKENS, type ThemeTokens } from '@/themes/tokens'
import type { CvDocument, Locale } from '@/types/cv'

export type CvViewProps = {
  doc: CvDocument
  photo: string | null
  locale: Locale
  t: Messages
}

function NameBlock({
  doc,
  t,
  tokens,
  align = 'left',
}: {
  doc: CvDocument
  t: Messages
  tokens: ThemeTokens
  align?: 'left' | 'center'
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'center' ? 'center' : 'flex-start',
        gap: 6,
        textAlign: align,
      }}
    >
      <div
        style={{
          fontFamily: tokens.nameFamily,
          fontSize: tokens.nameSize,
          lineHeight: 1.25,
          color: tokens.ink,
          fontWeight: 700,
        }}
      >
        {doc.identity.name.trim() || t.preview.namePlaceholder}
      </div>
      {doc.identity.headline.trim() ? (
        <div
          style={{
            fontFamily: tokens.bodyFamily,
            fontSize: tokens.bodySize + 1,
            lineHeight: 1.35,
            color: tokens.accent,
            fontWeight: 600,
          }}
        >
          {doc.identity.headline}
        </div>
      ) : null}
    </div>
  )
}

function ContactLine({ doc, tokens, sep = '  ·  ' }: { doc: CvDocument; tokens: ThemeTokens; sep?: string }) {
  const bits = contactBits(doc)
  if (bits.length === 0) return null
  return (
    <div
      style={{
        fontFamily: tokens.bodyFamily,
        fontSize: tokens.bodySize - 0.5,
        color: tokens.muted,
        marginTop: 6,
        lineHeight: 1.45,
      }}
    >
      {bits.join(sep)}
    </div>
  )
}

function ExperienceList({
  doc,
  locale,
  t,
  tokens,
}: {
  doc: CvDocument
  locale: Locale
  t: Messages
  tokens: ThemeTokens
}) {
  return (
    <>
      {doc.experience
        .filter((e) => e.title.trim() || e.employer.trim())
        .map((item) => (
          <div key={item.id} style={{ marginBottom: 7 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}>
              <div style={{ fontWeight: 700, color: tokens.ink }}>
                {item.title.trim()}
                {item.employer.trim() ? (
                  <span style={{ fontWeight: 500, color: tokens.muted }}>
                    {' '}
                    · {item.employer}
                    {item.city.trim() ? `, ${item.city}` : ''}
                  </span>
                ) : null}
              </div>
              <div style={{ color: tokens.muted, whiteSpace: 'nowrap', fontSize: tokens.bodySize - 0.5 }}>
                {formatRange(item.start, item.end, item.current, locale, t)}
              </div>
            </div>
            <ul style={{ margin: '3px 0 0', paddingLeft: 16 }}>
              {item.bullets
                .map((b) => b.trim())
                .filter(Boolean)
                .map((b) => (
                  <li key={b} style={{ marginBottom: 2 }}>
                    {b}
                  </li>
                ))}
            </ul>
          </div>
        ))}
    </>
  )
}

function EducationList({
  doc,
  locale,
  t,
  tokens,
}: {
  doc: CvDocument
  locale: Locale
  t: Messages
  tokens: ThemeTokens
}) {
  return (
    <>
      {doc.education
        .filter((e) => e.school.trim() || e.degree.trim())
        .map((item) => (
          <div key={item.id} style={{ marginBottom: 7 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <div>
                <span style={{ fontWeight: 700 }}>{[item.degree, item.field].filter((x) => x.trim()).join(', ')}</span>
                {item.school.trim() ? <span style={{ color: tokens.muted }}> · {item.school}</span> : null}
                {item.city.trim() ? <span style={{ color: tokens.muted }}>, {item.city}</span> : null}
              </div>
              <div style={{ color: tokens.muted, whiteSpace: 'nowrap', fontSize: tokens.bodySize - 0.5 }}>
                {formatRange(item.start, item.end, false, locale, t)}
              </div>
            </div>
            {item.extras.trim() ? <div style={{ color: tokens.muted }}>{item.extras}</div> : null}
          </div>
        ))}
    </>
  )
}

function SimpleRows({
  items,
}: {
  items: { id: string; title: string; meta?: string; extra?: string }[]
}) {
  return (
    <>
      {items.map((item) => (
        <div key={item.id} style={{ marginBottom: 5 }}>
          <div>
            <span style={{ fontWeight: 700 }}>{item.title}</span>
            {item.meta ? <span> · {item.meta}</span> : null}
          </div>
          {item.extra ? <div>{item.extra}</div> : null}
        </div>
      ))}
    </>
  )
}

function Body({
  tokens,
  children,
  fill,
}: {
  tokens: ThemeTokens
  children: ReactNode
  fill?: boolean
}) {
  return (
    <div
      style={{
        fontFamily: tokens.bodyFamily,
        fontSize: tokens.bodySize,
        color: tokens.ink,
        lineHeight: 1.35,
        height: fill ? '100%' : undefined,
      }}
    >
      {children}
    </div>
  )
}

export function LedgerView({ doc, photo, locale, t }: CvViewProps) {
  const tokens = THEME_TOKENS.ledger
  const show = visibleBlocks(doc)
  return (
    <Body tokens={tokens}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <NameBlock doc={doc} t={t} tokens={tokens} />
          <ContactLine doc={doc} tokens={tokens} />
        </div>
        <Photo src={photo} enabled={doc.photoEnabled} size={72} alt={t.preview.photo} />
      </div>
      <div style={{ height: 1, background: tokens.rule, margin: '12px 0 4px' }} />
      {show.has('localDetails') ? (
        <div style={{ color: tokens.muted, fontSize: tokens.bodySize - 0.5, marginBottom: 6 }}>
          {localBits(doc, t).join('  ·  ')}
        </div>
      ) : null}
      {show.has('summary') ? (
        <>
          <Heading tokens={tokens}>{t.preview.summary}</Heading>
          <p style={{ margin: 0 }}>{doc.summary}</p>
        </>
      ) : null}
      {show.has('experience') ? (
        <>
          <Heading tokens={tokens}>{t.preview.experience}</Heading>
          <ExperienceList doc={doc} locale={locale} t={t} tokens={tokens} />
        </>
      ) : null}
      {show.has('education') ? (
        <>
          <Heading tokens={tokens}>{t.preview.education}</Heading>
          <EducationList doc={doc} locale={locale} t={t} tokens={tokens} />
        </>
      ) : null}
      {show.has('skills') ? (
        <>
          <Heading tokens={tokens}>{t.preview.skills}</Heading>
          <div>{doc.skills.filter((s) => s.trim()).join('  ·  ')}</div>
        </>
      ) : null}
      {show.has('certifications') ? (
        <>
          <Heading tokens={tokens}>{t.preview.certifications}</Heading>
          <SimpleRows
            items={doc.certifications
              .filter((c) => c.name.trim())
              .map((c) => ({ id: c.id, title: c.name, meta: [c.issuer, c.year].filter(Boolean).join(', ') }))}
          />
        </>
      ) : null}
      {show.has('projects') ? (
        <>
          <Heading tokens={tokens}>{t.preview.projects}</Heading>
          <SimpleRows
            items={doc.projects
              .filter((p) => p.name.trim())
              .map((p) => ({ id: p.id, title: p.name, extra: p.description, meta: p.link }))}
          />
        </>
      ) : null}
      {show.has('languages') ? (
        <>
          <Heading tokens={tokens}>{t.preview.languages}</Heading>
          <div>
            {doc.languages
              .filter((l) => l.name.trim())
              .map((l) => (l.level ? `${l.name} (${l.level})` : l.name))
              .join('  ·  ')}
          </div>
        </>
      ) : null}
      {show.has('publications') ? (
        <>
          <Heading tokens={tokens}>{t.preview.publications}</Heading>
          <SimpleRows
            items={doc.publications
              .filter((p) => p.title.trim())
              .map((p) => ({
                id: p.id,
                title: p.title,
                meta: [p.venue, p.year].filter(Boolean).join(', '),
                extra: p.link,
              }))}
          />
        </>
      ) : null}
    </Body>
  )
}

export function SignalView({ doc, photo, locale, t }: CvViewProps) {
  const tokens = THEME_TOKENS.signal
  const show = visibleBlocks(doc)
  return (
    <Body tokens={tokens}>
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
        <Photo src={photo} enabled={doc.photoEnabled} size={64} radius={999} alt={t.preview.photo} />
        <div style={{ flex: 1, borderLeft: `3px solid ${tokens.accent}`, paddingLeft: 12 }}>
          <NameBlock doc={doc} t={t} tokens={tokens} />
          <ContactLine doc={doc} tokens={tokens} sep="  |  " />
        </div>
      </div>
      {show.has('localDetails') ? (
        <div style={{ color: tokens.muted, fontSize: tokens.bodySize - 0.5, marginTop: 8 }}>
          {localBits(doc, t).join('  ·  ')}
        </div>
      ) : null}
      {show.has('summary') ? (
        <>
          <Heading tokens={tokens}>{t.preview.summary}</Heading>
          <p style={{ margin: 0 }}>{doc.summary}</p>
        </>
      ) : null}
      {show.has('skills') ? (
        <>
          <Heading tokens={tokens}>{t.preview.skills}</Heading>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {doc.skills
              .filter((s) => s.trim())
              .map((s) => (
                <span
                  key={s}
                  style={{
                    background: tokens.accentSoft,
                    color: tokens.ink,
                    padding: '2px 7px',
                    borderRadius: 3,
                    fontSize: tokens.bodySize - 0.5,
                  }}
                >
                  {s}
                </span>
              ))}
          </div>
        </>
      ) : null}
      {show.has('experience') ? (
        <>
          <Heading tokens={tokens}>{t.preview.experience}</Heading>
          <ExperienceList doc={doc} locale={locale} t={t} tokens={tokens} />
        </>
      ) : null}
      {show.has('projects') ? (
        <>
          <Heading tokens={tokens}>{t.preview.projects}</Heading>
          <SimpleRows
            items={doc.projects
              .filter((p) => p.name.trim())
              .map((p) => ({ id: p.id, title: p.name, extra: p.description, meta: p.link }))}
          />
        </>
      ) : null}
      {show.has('education') ? (
        <>
          <Heading tokens={tokens}>{t.preview.education}</Heading>
          <EducationList doc={doc} locale={locale} t={t} tokens={tokens} />
        </>
      ) : null}
      {show.has('certifications') ? (
        <>
          <Heading tokens={tokens}>{t.preview.certifications}</Heading>
          <SimpleRows
            items={doc.certifications
              .filter((c) => c.name.trim())
              .map((c) => ({ id: c.id, title: c.name, meta: [c.issuer, c.year].filter(Boolean).join(', ') }))}
          />
        </>
      ) : null}
      {show.has('languages') ? (
        <>
          <Heading tokens={tokens}>{t.preview.languages}</Heading>
          <div>
            {doc.languages
              .filter((l) => l.name.trim())
              .map((l) => (l.level ? `${l.name} (${l.level})` : l.name))
              .join('  ·  ')}
          </div>
        </>
      ) : null}
      {show.has('publications') ? (
        <>
          <Heading tokens={tokens}>{t.preview.publications}</Heading>
          <SimpleRows
            items={doc.publications
              .filter((p) => p.title.trim())
              .map((p) => ({
                id: p.id,
                title: p.title,
                meta: [p.venue, p.year].filter(Boolean).join(', '),
              }))}
          />
        </>
      ) : null}
    </Body>
  )
}

export function CadenceView({ doc, photo, locale, t }: CvViewProps) {
  const tokens = THEME_TOKENS.cadence
  const show = visibleBlocks(doc)
  const creds = credentialLine(doc)
  return (
    <Body tokens={tokens}>
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
        <Photo src={photo} enabled={doc.photoEnabled} size={70} alt={t.preview.photo} />
        <div style={{ flex: 1 }}>
          <NameBlock doc={doc} t={t} tokens={tokens} />
          <ContactLine doc={doc} tokens={tokens} />
          {show.has('certifications') && creds.length > 0 ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 8 }}>
              {creds.map((c) => (
                <span
                  key={c}
                  style={{
                    background: tokens.accentSoft,
                    color: tokens.accent,
                    padding: '2px 8px',
                    borderRadius: 99,
                    fontSize: 10,
                    fontWeight: 600,
                  }}
                >
                  {c}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
      {show.has('localDetails') ? (
        <div style={{ color: tokens.muted, fontSize: tokens.bodySize - 0.5, marginTop: 8 }}>
          {localBits(doc, t).join('  ·  ')}
        </div>
      ) : null}
      {show.has('summary') ? (
        <>
          <Heading tokens={tokens}>{t.preview.summary}</Heading>
          <p style={{ margin: 0 }}>{doc.summary}</p>
        </>
      ) : null}
      {show.has('experience') ? (
        <>
          <Heading tokens={tokens}>{t.preview.experience}</Heading>
          <ExperienceList doc={doc} locale={locale} t={t} tokens={tokens} />
        </>
      ) : null}
      {show.has('education') ? (
        <>
          <Heading tokens={tokens}>{t.preview.education}</Heading>
          <EducationList doc={doc} locale={locale} t={t} tokens={tokens} />
        </>
      ) : null}
      {show.has('certifications') ? (
        <>
          <Heading tokens={tokens}>{t.preview.certifications}</Heading>
          <SimpleRows
            items={doc.certifications
              .filter((c) => c.name.trim())
              .map((c) => ({ id: c.id, title: c.name, meta: [c.issuer, c.year].filter(Boolean).join(', ') }))}
          />
        </>
      ) : null}
      {show.has('skills') ? (
        <>
          <Heading tokens={tokens}>{t.preview.skills}</Heading>
          <div>{doc.skills.filter((s) => s.trim()).join('  ·  ')}</div>
        </>
      ) : null}
      {show.has('languages') ? (
        <>
          <Heading tokens={tokens}>{t.preview.languages}</Heading>
          <div>
            {doc.languages
              .filter((l) => l.name.trim())
              .map((l) => (l.level ? `${l.name} (${l.level})` : l.name))
              .join('  ·  ')}
          </div>
        </>
      ) : null}
      {show.has('projects') ? (
        <>
          <Heading tokens={tokens}>{t.preview.projects}</Heading>
          <SimpleRows
            items={doc.projects
              .filter((p) => p.name.trim())
              .map((p) => ({ id: p.id, title: p.name, extra: p.description }))}
          />
        </>
      ) : null}
      {show.has('publications') ? (
        <>
          <Heading tokens={tokens}>{t.preview.publications}</Heading>
          <SimpleRows
            items={doc.publications
              .filter((p) => p.title.trim())
              .map((p) => ({ id: p.id, title: p.title, meta: [p.venue, p.year].filter(Boolean).join(', ') }))}
          />
        </>
      ) : null}
    </Body>
  )
}

function RailBlock({ tokens, title, children }: { tokens: ThemeTokens; title: string; children: ReactNode }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div
        style={{
          fontSize: 10,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: tokens.accent,
          fontWeight: 700,
          marginBottom: 6,
        }}
      >
        {title}
      </div>
      {children}
    </div>
  )
}

export function AtelierView({ doc, photo, locale, t }: CvViewProps) {
  const tokens = THEME_TOKENS.atelier
  const show = visibleBlocks(doc)
  return (
    <Body tokens={tokens} fill>
      <div style={{ display: 'flex', alignItems: 'stretch', height: '100%', minHeight: '100%' }}>
        <div
          style={{
            width: '34%',
            background: tokens.accentSoft,
            padding: '16px 14px',
            boxSizing: 'border-box',
            minHeight: '100%',
          }}
        >
          <Photo src={photo} enabled={doc.photoEnabled} size={80} radius={4} alt={t.preview.photo} />
          <div style={{ marginTop: doc.photoEnabled ? 12 : 0 }}>
            <NameBlock doc={doc} t={t} tokens={tokens} />
          </div>
          <div style={{ marginTop: 12, fontSize: tokens.bodySize - 0.5, color: tokens.ink, lineHeight: 1.55 }}>
            {contactBits(doc).map((bit) => (
              <div key={bit}>{bit}</div>
            ))}
          </div>
          {show.has('localDetails') ? (
            <div style={{ marginTop: 10, color: tokens.muted, fontSize: tokens.bodySize - 0.5 }}>
              {localBits(doc, t).map((bit) => (
                <div key={bit}>{bit}</div>
              ))}
            </div>
          ) : null}
          {show.has('skills') ? (
            <RailBlock tokens={tokens} title={t.preview.skills}>
              {doc.skills
                .filter((s) => s.trim())
                .map((s) => (
                  <div key={s}>{s}</div>
                ))}
            </RailBlock>
          ) : null}
          {show.has('languages') ? (
            <RailBlock tokens={tokens} title={t.preview.languages}>
              {doc.languages
                .filter((l) => l.name.trim())
                .map((l) => (
                  <div key={l.id}>
                    {l.name}
                    {l.level ? ` · ${l.level}` : ''}
                  </div>
                ))}
            </RailBlock>
          ) : null}
        </div>
        <div style={{ flex: 1, minWidth: 0, padding: '16px 16px 16px 14px', boxSizing: 'border-box' }}>
          {show.has('summary') ? (
            <>
              <Heading tokens={tokens} tight>
                {t.preview.summary}
              </Heading>
              <p style={{ margin: 0 }}>{doc.summary}</p>
            </>
          ) : null}
          {show.has('experience') ? (
            <>
              <Heading tokens={tokens}>{t.preview.experience}</Heading>
              <ExperienceList doc={doc} locale={locale} t={t} tokens={tokens} />
            </>
          ) : null}
          {show.has('projects') ? (
            <>
              <Heading tokens={tokens}>{t.preview.projects}</Heading>
              <SimpleRows
                items={doc.projects
                  .filter((p) => p.name.trim())
                  .map((p) => ({ id: p.id, title: p.name, extra: p.description, meta: p.link }))}
              />
            </>
          ) : null}
          {show.has('education') ? (
            <>
              <Heading tokens={tokens}>{t.preview.education}</Heading>
              <EducationList doc={doc} locale={locale} t={t} tokens={tokens} />
            </>
          ) : null}
          {show.has('certifications') ? (
            <>
              <Heading tokens={tokens}>{t.preview.certifications}</Heading>
              <SimpleRows
                items={doc.certifications
                  .filter((c) => c.name.trim())
                  .map((c) => ({ id: c.id, title: c.name, meta: [c.issuer, c.year].filter(Boolean).join(', ') }))}
              />
            </>
          ) : null}
          {show.has('publications') ? (
            <>
              <Heading tokens={tokens}>{t.preview.publications}</Heading>
              <SimpleRows
                items={doc.publications
                  .filter((p) => p.title.trim())
                  .map((p) => ({ id: p.id, title: p.title, meta: [p.venue, p.year].filter(Boolean).join(', ') }))}
              />
            </>
          ) : null}
        </div>
      </div>
    </Body>
  )
}

export function FolioView({ doc, photo, locale, t }: CvViewProps) {
  const tokens = THEME_TOKENS.folio
  const show = visibleBlocks(doc)
  return (
    <Body tokens={tokens}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 14 }}>
        <div>
          <NameBlock doc={doc} t={t} tokens={tokens} />
          <ContactLine doc={doc} tokens={tokens} />
        </div>
        <Photo src={photo} enabled={doc.photoEnabled} size={68} alt={t.preview.photo} />
      </div>
      <div style={{ height: 2, background: tokens.accent, margin: '10px 0 8px' }} />
      {show.has('localDetails') ? (
        <div style={{ color: tokens.muted, fontSize: tokens.bodySize - 0.5, marginBottom: 6 }}>
          {localBits(doc, t).join('  ·  ')}
        </div>
      ) : null}
      {show.has('summary') ? (
        <>
          <Heading tokens={tokens}>{t.preview.summary}</Heading>
          <p style={{ margin: 0 }}>{doc.summary}</p>
        </>
      ) : null}
      {show.has('education') ? (
        <>
          <Heading tokens={tokens}>{t.preview.education}</Heading>
          <EducationList doc={doc} locale={locale} t={t} tokens={tokens} />
        </>
      ) : null}
      {show.has('publications') ? (
        <>
          <Heading tokens={tokens}>{t.preview.publications}</Heading>
          <SimpleRows
            items={doc.publications
              .filter((p) => p.title.trim())
              .map((p) => ({
                id: p.id,
                title: p.title,
                meta: [p.venue, p.year].filter(Boolean).join(', '),
                extra: p.link,
              }))}
          />
        </>
      ) : null}
      {show.has('experience') ? (
        <>
          <Heading tokens={tokens}>{t.preview.experience}</Heading>
          <ExperienceList doc={doc} locale={locale} t={t} tokens={tokens} />
        </>
      ) : null}
      {show.has('projects') ? (
        <>
          <Heading tokens={tokens}>{t.preview.projects}</Heading>
          <SimpleRows
            items={doc.projects
              .filter((p) => p.name.trim())
              .map((p) => ({ id: p.id, title: p.name, extra: p.description }))}
          />
        </>
      ) : null}
      {show.has('certifications') ? (
        <>
          <Heading tokens={tokens}>{t.preview.certifications}</Heading>
          <SimpleRows
            items={doc.certifications
              .filter((c) => c.name.trim())
              .map((c) => ({ id: c.id, title: c.name, meta: [c.issuer, c.year].filter(Boolean).join(', ') }))}
          />
        </>
      ) : null}
      {show.has('skills') ? (
        <>
          <Heading tokens={tokens}>{t.preview.skills}</Heading>
          <div>{doc.skills.filter((s) => s.trim()).join('  ·  ')}</div>
        </>
      ) : null}
      {show.has('languages') ? (
        <>
          <Heading tokens={tokens}>{t.preview.languages}</Heading>
          <div>
            {doc.languages
              .filter((l) => l.name.trim())
              .map((l) => (l.level ? `${l.name} (${l.level})` : l.name))
              .join('  ·  ')}
          </div>
        </>
      ) : null}
    </Body>
  )
}

export function CvView(props: CvViewProps) {
  switch (props.doc.theme) {
    case 'ledger':
      return <LedgerView {...props} />
    case 'signal':
      return <SignalView {...props} />
    case 'cadence':
      return <CadenceView {...props} />
    case 'atelier':
      return <AtelierView {...props} />
    case 'folio':
      return <FolioView {...props} />
  }
}
