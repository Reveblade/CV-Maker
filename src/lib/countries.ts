export type PhotoAdvice = 'omit' | 'expect' | 'optional'

export type CountryOption = {
  code: string
  en: string
  tr: string
  photo: PhotoAdvice
  suggestLocalDetails: boolean
}

export const COUNTRIES: CountryOption[] = [
  { code: 'TR', en: 'Turkey', tr: 'Türkiye', photo: 'optional', suggestLocalDetails: true },
  { code: 'DE', en: 'Germany', tr: 'Almanya', photo: 'expect', suggestLocalDetails: true },
  { code: 'AT', en: 'Austria', tr: 'Avusturya', photo: 'expect', suggestLocalDetails: true },
  { code: 'CH', en: 'Switzerland', tr: 'İsviçre', photo: 'expect', suggestLocalDetails: true },
  { code: 'US', en: 'United States', tr: 'Amerika Birleşik Devletleri', photo: 'omit', suggestLocalDetails: false },
  { code: 'GB', en: 'United Kingdom', tr: 'Birleşik Krallık', photo: 'omit', suggestLocalDetails: false },
  { code: 'IE', en: 'Ireland', tr: 'İrlanda', photo: 'omit', suggestLocalDetails: false },
  { code: 'CA', en: 'Canada', tr: 'Kanada', photo: 'omit', suggestLocalDetails: false },
  { code: 'AU', en: 'Australia', tr: 'Avustralya', photo: 'omit', suggestLocalDetails: false },
  { code: 'NZ', en: 'New Zealand', tr: 'Yeni Zelanda', photo: 'omit', suggestLocalDetails: false },
  { code: 'FR', en: 'France', tr: 'Fransa', photo: 'optional', suggestLocalDetails: false },
  { code: 'ES', en: 'Spain', tr: 'İspanya', photo: 'optional', suggestLocalDetails: false },
  { code: 'IT', en: 'Italy', tr: 'İtalya', photo: 'optional', suggestLocalDetails: false },
  { code: 'NL', en: 'Netherlands', tr: 'Hollanda', photo: 'optional', suggestLocalDetails: false },
  { code: 'SE', en: 'Sweden', tr: 'İsveç', photo: 'optional', suggestLocalDetails: false },
  { code: 'NO', en: 'Norway', tr: 'Norveç', photo: 'optional', suggestLocalDetails: false },
  { code: 'PL', en: 'Poland', tr: 'Polonya', photo: 'expect', suggestLocalDetails: false },
  { code: 'JP', en: 'Japan', tr: 'Japonya', photo: 'expect', suggestLocalDetails: false },
  { code: 'KR', en: 'South Korea', tr: 'Güney Kore', photo: 'expect', suggestLocalDetails: false },
  { code: 'AE', en: 'United Arab Emirates', tr: 'Birleşik Arap Emirlikleri', photo: 'expect', suggestLocalDetails: false },
  { code: 'BR', en: 'Brazil', tr: 'Brezilya', photo: 'expect', suggestLocalDetails: false },
  { code: 'OTHER', en: 'Other / not sure', tr: 'Diğer / emin değilim', photo: 'optional', suggestLocalDetails: false },
]

export const THEME_PHOTO_DEFAULT: Record<string, boolean> = {
  ledger: false,
  signal: false,
  cadence: false,
  atelier: true,
  folio: false,
}

export function countryByCode(code: string): CountryOption | undefined {
  return COUNTRIES.find((c) => c.code === code)
}

export function resolvePhotoEnabled(args: {
  country: string
  theme: string
  photoManual: boolean
  current: boolean
}): boolean {
  if (args.photoManual) return args.current
  const country = countryByCode(args.country)
  if (country?.photo === 'omit') return false
  if (country?.photo === 'expect') return true
  return THEME_PHOTO_DEFAULT[args.theme] ?? false
}

export function allowedPages(theme: string): number {
  return theme === 'folio' ? 2 : 1
}

export function warnAtPages(theme: string): number {
  return theme === 'folio' ? 3 : 2
}
