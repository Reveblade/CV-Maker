import { z } from 'zod'

export const THEME_IDS = ['ledger', 'signal', 'cadence', 'atelier', 'folio'] as const
export type ThemeId = (typeof THEME_IDS)[number]

export const LOCALES = ['en', 'tr'] as const
export type Locale = (typeof LOCALES)[number]

export const STEPS = ['theme', 'target', 'identity', 'summary', 'sections', 'preview'] as const
export type StepId = (typeof STEPS)[number]

export const experienceSchema = z.object({
  id: z.string(),
  title: z.string(),
  employer: z.string(),
  city: z.string(),
  start: z.string(),
  end: z.string(),
  current: z.boolean(),
  bullets: z.array(z.string()),
})

export const educationSchema = z.object({
  id: z.string(),
  school: z.string(),
  degree: z.string(),
  field: z.string(),
  city: z.string(),
  start: z.string(),
  end: z.string(),
  extras: z.string(),
})

export const certificationSchema = z.object({
  id: z.string(),
  name: z.string(),
  issuer: z.string(),
  year: z.string(),
})

export const projectSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  link: z.string(),
})

export const languageSchema = z.object({
  id: z.string(),
  name: z.string(),
  level: z.string(),
})

export const publicationSchema = z.object({
  id: z.string(),
  title: z.string(),
  venue: z.string(),
  year: z.string(),
  link: z.string(),
})

export const sectionVisibilitySchema = z.object({
  summary: z.boolean(),
  experience: z.boolean(),
  education: z.boolean(),
  skills: z.boolean(),
  certifications: z.boolean(),
  projects: z.boolean(),
  languages: z.boolean(),
  publications: z.boolean(),
  localDetails: z.boolean(),
})

export const cvDocumentSchema = z.object({
  version: z.literal(1),
  theme: z.enum(THEME_IDS),
  photoEnabled: z.boolean(),
  target: z.object({
    country: z.string(),
    role: z.string(),
    company: z.string(),
    script: z.string(),
  }),
  identity: z.object({
    name: z.string(),
    headline: z.string(),
    city: z.string(),
    email: z.string(),
    phone: z.string(),
    linkedin: z.string(),
    website: z.string(),
  }),
  summary: z.string(),
  experience: z.array(experienceSchema),
  education: z.array(educationSchema),
  skills: z.array(z.string()),
  certifications: z.array(certificationSchema),
  projects: z.array(projectSchema),
  languages: z.array(languageSchema),
  publications: z.array(publicationSchema),
  localDetails: z.object({
    dateOfBirth: z.string(),
    military: z.string(),
  }),
  sections: sectionVisibilitySchema,
})

export type Experience = z.infer<typeof experienceSchema>
export type Education = z.infer<typeof educationSchema>
export type Certification = z.infer<typeof certificationSchema>
export type Project = z.infer<typeof projectSchema>
export type Language = z.infer<typeof languageSchema>
export type Publication = z.infer<typeof publicationSchema>
export type SectionVisibility = z.infer<typeof sectionVisibilitySchema>
export type CvDocument = z.infer<typeof cvDocumentSchema>

export const draftFileSchema = z.object({
  version: z.literal(1),
  locale: z.enum(LOCALES),
  photoManual: z.boolean(),
  document: cvDocumentSchema,
  photo: z.string().nullable(),
})

export type DraftFile = z.infer<typeof draftFileSchema>

export type SectionKey = keyof SectionVisibility
