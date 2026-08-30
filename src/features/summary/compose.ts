import { latestRole, yearsFromExperience } from '@/lib/dates'
import type { CvDocument, Locale } from '@/types/cv'

function clean(value: string): string {
  return value.replace(/\s+/g, ' ').trim()
}

function keywords(script: string, limit = 4): string[] {
  const parts = script
    .split(/[,;\n•]+/)
    .map((part) => clean(part))
    .filter((part) => part.length > 2 && part.length < 48)
  const unique: string[] = []
  for (const part of parts) {
    if (!unique.some((item) => item.toLowerCase() === part.toLowerCase())) unique.push(part)
    if (unique.length >= limit) break
  }
  return unique
}

function joinList(items: string[], locale: Locale): string {
  if (items.length === 0) return ''
  if (items.length === 1) return items[0] ?? ''
  const last = items[items.length - 1]
  const head = items.slice(0, -1).join(', ')
  return locale === 'tr' ? `${head} ve ${last}` : `${head}, and ${last}`
}

function firstBullet(doc: CvDocument): string {
  const role = latestRole(doc.experience)
  const bullet = role?.bullets.find((item) => clean(item))
  return bullet ? clean(bullet).replace(/\.$/, '') : ''
}

export function composeSummary(doc: CvDocument, locale: Locale): string {
  const role = clean(doc.target.role) || clean(doc.identity.headline)
  const company = clean(doc.target.company)
  const years = yearsFromExperience(doc.experience)
  const latest = latestRole(doc.experience)
  const latestTitle = latest ? clean(latest.title) : ''
  const latestEmployer = latest ? clean(latest.employer) : ''
  const skills = doc.skills.map(clean).filter(Boolean).slice(0, 4)
  const education = doc.education.find((item) => clean(item.school) || clean(item.degree))
  const eduBits = education
    ? [clean(education.degree), clean(education.field), clean(education.school)].filter(Boolean)
    : []
  const keys = keywords(doc.target.script)
  const proof = firstBullet(doc)

  const sentences: string[] = []

  if (locale === 'tr') {
    const who = role || 'Profesyonel'
    if (years && (latestTitle || latestEmployer)) {
      const where = [latestTitle, latestEmployer].filter(Boolean).join(', ')
      sentences.push(`${years} yıllık deneyime sahip ${who.toLocaleLowerCase('tr-TR')}, en son ${where} rolünde çalıştı.`)
    } else if (years) {
      sentences.push(`${who}, ${years} yıllık ilgili deneyime sahip.`)
    } else if (eduBits.length) {
      sentences.push(`${who}. Eğitim: ${eduBits.join(', ')}.`)
    } else {
      sentences.push(`${who}.`)
    }

    if (proof) sentences.push(`${proof}.`)
    else if (skills.length) sentences.push(`Öne çıkan beceriler: ${joinList(skills, 'tr')}.`)

    if (company && role) sentences.push(`${company} bünyesindeki ${role} pozisyonuna başvuruyor.`)
    else if (role) sentences.push(`${role} rolüne odaklanıyor.`)

    if (keys.length && !skills.length) sentences.push(`Odak: ${joinList(keys, 'tr')}.`)
  } else {
    const who = role || 'Professional'
    if (years && (latestTitle || latestEmployer)) {
      const where = [latestTitle, latestEmployer].filter(Boolean).join(' at ')
      sentences.push(
        `${who} with ${years} year${years === 1 ? '' : 's'} of relevant experience, most recently ${where}.`,
      )
    } else if (years) {
      sentences.push(`${who} with ${years} year${years === 1 ? '' : 's'} of relevant experience.`)
    } else if (eduBits.length) {
      sentences.push(`${who}. Educated at ${eduBits.join(', ')}.`)
    } else {
      sentences.push(`${who}.`)
    }

    if (proof) sentences.push(`${proof}.`)
    else if (skills.length) sentences.push(`Strengths include ${joinList(skills, 'en')}.`)

    if (company && role) sentences.push(`Applying for ${role} at ${company}.`)
    else if (role) sentences.push(`Focused on ${role} roles.`)

    if (keys.length && !skills.length) sentences.push(`Keywords in play: ${joinList(keys, 'en')}.`)
  }

  return sentences
    .map((s) => s.replace(/\s+\./g, '.').replace(/\.\./g, '.'))
    .join(' ')
    .trim()
}

export function canCompose(doc: CvDocument): boolean {
  return Boolean(
    clean(doc.target.role) ||
      clean(doc.identity.headline) ||
      clean(doc.target.script) ||
      latestRole(doc.experience) ||
      doc.skills.some((s) => clean(s)) ||
      doc.education.some((e) => clean(e.school)),
  )
}
