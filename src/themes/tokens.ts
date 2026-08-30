import type { ThemeId } from '@/types/cv'

export type ThemeTokens = {
  id: ThemeId
  pageBg: string
  ink: string
  muted: string
  rule: string
  accent: string
  accentSoft: string
  nameFamily: string
  bodyFamily: string
  nameSize: number
  bodySize: number
  headingSize: number
  pagePad: number
}

export const THEME_TOKENS: Record<ThemeId, ThemeTokens> = {
  ledger: {
    id: 'ledger',
    pageBg: '#fbfaf6',
    ink: '#1b2a4a',
    muted: '#5c6475',
    rule: '#c4a35a',
    accent: '#1b2a4a',
    accentSoft: '#eef1f6',
    nameFamily: '"Source Serif 4", "Times New Roman", serif',
    bodyFamily: '"Source Sans 3", Calibri, sans-serif',
    nameSize: 26,
    bodySize: 10.5,
    headingSize: 10,
    pagePad: 16,
  },
  signal: {
    id: 'signal',
    pageBg: '#ffffff',
    ink: '#1a2332',
    muted: '#5b6574',
    rule: '#2f6fed',
    accent: '#2f6fed',
    accentSoft: '#eef3ff',
    nameFamily: '"IBM Plex Sans", Arial, sans-serif',
    bodyFamily: '"IBM Plex Sans", Arial, sans-serif',
    nameSize: 24,
    bodySize: 10.5,
    headingSize: 10,
    pagePad: 15,
  },
  cadence: {
    id: 'cadence',
    pageBg: '#f7fbfb',
    ink: '#16343a',
    muted: '#5a6e72',
    rule: '#2a7d7a',
    accent: '#2a7d7a',
    accentSoft: '#e5f3f2',
    nameFamily: '"Source Sans 3", Calibri, sans-serif',
    bodyFamily: '"Source Sans 3", Calibri, sans-serif',
    nameSize: 24,
    bodySize: 10.5,
    headingSize: 10,
    pagePad: 15,
  },
  atelier: {
    id: 'atelier',
    pageBg: '#f6f1ea',
    ink: '#241c16',
    muted: '#6d5e52',
    rule: '#c45c26',
    accent: '#c45c26',
    accentSoft: '#f0e4d8',
    nameFamily: 'Fraunces, Georgia, serif',
    bodyFamily: 'Outfit, Arial, sans-serif',
    nameSize: 22,
    bodySize: 10,
    headingSize: 9,
    pagePad: 0,
  },
  folio: {
    id: 'folio',
    pageBg: '#fbf7f2',
    ink: '#3b1f28',
    muted: '#6b5560',
    rule: '#7a2e3a',
    accent: '#7a2e3a',
    accentSoft: '#f3e6e8',
    nameFamily: '"EB Garamond", Georgia, serif',
    bodyFamily: '"Source Sans 3", Calibri, sans-serif',
    nameSize: 24,
    bodySize: 10,
    headingSize: 10,
    pagePad: 14,
  },
}

export const A4_WIDTH_MM = 210
export const A4_HEIGHT_MM = 297
