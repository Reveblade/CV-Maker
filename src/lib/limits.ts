/** Caps so a CV stays on one A4 page across themes. */
export const LIMITS = {
  name: 40,
  headline: 48,
  city: 32,
  email: 48,
  phone: 24,
  link: 48,
  summary: 320,
  experience: 3,
  bullets: 3,
  bullet: 120,
  education: 2,
  extras: 80,
  skills: 8,
  skill: 28,
  certifications: 3,
  projects: 2,
  projectDescription: 100,
  languages: 4,
  publications: 2,
  localField: 40,
} as const

export function clip(value: string, max: number): string {
  return value.length <= max ? value : value.slice(0, max)
}
