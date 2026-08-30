import { dateRange } from '@/lib/dates'
import type { Messages } from '@/i18n'
import type { CvDocument, Locale } from '@/types/cv'

export type VisibleBlock =
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'certifications'
  | 'projects'
  | 'languages'
  | 'publications'
  | 'localDetails'

export function filled(value: string | undefined | null): boolean {
  return Boolean(value && value.trim())
}

export function visibleBlocks(doc: CvDocument): Set<VisibleBlock> {
  const out = new Set<VisibleBlock>()
  if (doc.sections.summary && filled(doc.summary)) out.add('summary')
  if (doc.sections.experience && doc.experience.some((e) => filled(e.title) || filled(e.employer))) {
    out.add('experience')
  }
  if (doc.sections.education && doc.education.some((e) => filled(e.school) || filled(e.degree))) {
    out.add('education')
  }
  if (doc.sections.skills && doc.skills.some(filled)) out.add('skills')
  if (doc.sections.certifications && doc.certifications.some((c) => filled(c.name))) {
    out.add('certifications')
  }
  if (doc.sections.projects && doc.projects.some((p) => filled(p.name))) out.add('projects')
  if (doc.sections.languages && doc.languages.some((l) => filled(l.name))) out.add('languages')
  if (doc.sections.publications && doc.publications.some((p) => filled(p.title))) {
    out.add('publications')
  }
  if (
    doc.sections.localDetails &&
    (filled(doc.localDetails.dateOfBirth) || filled(doc.localDetails.military))
  ) {
    out.add('localDetails')
  }
  return out
}

export function credentialLine(doc: CvDocument): string[] {
  return doc.certifications.map((c) => c.name.trim()).filter(Boolean)
}

export function formatRange(
  start: string,
  end: string,
  current: boolean,
  locale: Locale,
  t: Messages,
): string {
  return dateRange(start, end, current, locale, t.preview.present)
}

export function contactBits(doc: CvDocument): string[] {
  return [doc.identity.city, doc.identity.email, doc.identity.phone, doc.identity.linkedin, doc.identity.website]
    .map((v) => v.trim())
    .filter(Boolean)
}

export function localBits(doc: CvDocument, t: Messages): string[] {
  const rows: string[] = []
  if (filled(doc.localDetails.dateOfBirth)) rows.push(`${t.sections.dateOfBirth}: ${doc.localDetails.dateOfBirth}`)
  if (filled(doc.localDetails.military)) rows.push(`${t.sections.military}: ${doc.localDetails.military}`)
  return rows
}
