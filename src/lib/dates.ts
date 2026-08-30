import type { Experience } from '@/types/cv'

export function formatMonth(value: string, locale: 'en' | 'tr'): string {
  if (!value) return ''
  const [year, month] = value.split('-')
  if (!year) return value
  if (!month) return year
  const date = new Date(Number(year), Number(month) - 1, 1)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString(locale === 'tr' ? 'tr-TR' : 'en-GB', {
    month: 'short',
    year: 'numeric',
  })
}

export function dateRange(
  start: string,
  end: string,
  current: boolean,
  locale: 'en' | 'tr',
  presentLabel: string,
): string {
  const from = formatMonth(start, locale)
  const to = current ? presentLabel : formatMonth(end, locale)
  if (from && to) return `${from} – ${to}`
  return from || to
}

export function yearsFromExperience(items: Experience[]): number | null {
  const dated = items.filter((item) => item.start)
  if (dated.length === 0) return null
  const starts = dated.map((item) => new Date(`${item.start}-01`).getTime()).filter((n) => !Number.isNaN(n))
  if (starts.length === 0) return null
  const earliest = Math.min(...starts)
  const years = (Date.now() - earliest) / (1000 * 60 * 60 * 24 * 365.25)
  const rounded = Math.max(1, Math.round(years))
  return rounded
}

export function latestRole(items: Experience[]): Experience | undefined {
  return items.find((item) => item.title.trim() || item.employer.trim())
}
