import { uid } from '@/lib/ids'
import type { CvDocument, ThemeId } from '@/types/cv'

export function emptyExperience() {
  return {
    id: uid(),
    title: '',
    employer: '',
    city: '',
    start: '',
    end: '',
    current: false,
    bullets: [''],
  }
}

export function emptyEducation() {
  return {
    id: uid(),
    school: '',
    degree: '',
    field: '',
    city: '',
    start: '',
    end: '',
    extras: '',
  }
}

export function emptyCertification() {
  return { id: uid(), name: '', issuer: '', year: '' }
}

export function emptyProject() {
  return { id: uid(), name: '', description: '', link: '' }
}

export function emptyLanguage() {
  return { id: uid(), name: '', level: '' }
}

export function emptyPublication() {
  return { id: uid(), title: '', venue: '', year: '', link: '' }
}

export function defaultSections(theme: ThemeId): CvDocument['sections'] {
  return {
    summary: true,
    experience: true,
    education: true,
    skills: true,
    certifications: theme === 'cadence',
    projects: theme === 'signal' || theme === 'atelier',
    languages: false,
    publications: theme === 'folio',
    localDetails: false,
  }
}

export function createEmptyDocument(theme: ThemeId = 'signal'): CvDocument {
  return {
    version: 1,
    theme,
    photoEnabled: theme === 'atelier',
    target: { country: '', role: '', company: '', script: '' },
    identity: {
      name: '',
      headline: '',
      city: '',
      email: '',
      phone: '',
      linkedin: '',
      website: '',
    },
    summary: '',
    experience: [emptyExperience()],
    education: [emptyEducation()],
    skills: [],
    certifications: theme === 'cadence' ? [emptyCertification()] : [],
    projects: theme === 'signal' || theme === 'atelier' ? [emptyProject()] : [],
    languages: [],
    publications: theme === 'folio' ? [emptyPublication()] : [],
    localDetails: { dateOfBirth: '', military: '' },
    sections: defaultSections(theme),
  }
}

