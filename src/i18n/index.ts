import { en } from '@/i18n/en'
import { tr } from '@/i18n/tr'
import type { Locale } from '@/types/cv'

type DeepStringify<T> = T extends string
  ? string
  : T extends Record<string, unknown>
    ? { [K in keyof T]: DeepStringify<T[K]> }
    : T

export type Messages = DeepStringify<typeof en>

const dictionaries: Record<Locale, Messages> = { en, tr }

export function messages(locale: Locale): Messages {
  return dictionaries[locale]
}
