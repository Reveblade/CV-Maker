import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { countryByCode, resolvePhotoEnabled } from '@/lib/countries'
import { clearPhoto, loadPhoto, savePhoto } from '@/lib/photo-db'
import { createEmptyDocument } from '@/lib/seed'
import { parseDraftFile } from '@/lib/export'
import type { CvDocument, Locale, StepId, ThemeId } from '@/types/cv'

type CvState = {
  locale: Locale
  step: StepId
  photoManual: boolean
  photoDataUrl: string | null
  hydratedPhoto: boolean
  hasUserEdits: boolean
  doc: CvDocument
  setLocale: (locale: Locale) => void
  setStep: (step: StepId) => void
  patchDoc: (patch: Partial<CvDocument>) => void
  patchTarget: (patch: Partial<CvDocument['target']>) => void
  patchIdentity: (patch: Partial<CvDocument['identity']>) => void
  patchLocal: (patch: Partial<CvDocument['localDetails']>) => void
  setSection: (key: keyof CvDocument['sections'], value: boolean) => void
  setTheme: (theme: ThemeId, opts?: { seed?: boolean }) => void
  setPhotoEnabled: (enabled: boolean, manual?: boolean) => void
  setPhoto: (dataUrl: string | null) => Promise<void>
  applyCountryDefaults: (country: string) => void
  resetDraft: () => Promise<void>
  startFresh: (theme: ThemeId) => Promise<void>
  importDraft: (raw: unknown) => Promise<void>
  loadPhotoFromDb: () => Promise<void>
}

function markEdited<T extends object>(state: T): T & { hasUserEdits: boolean } {
  return { ...state, hasUserEdits: true }
}

export const useCvStore = create<CvState>()(
  persist(
    (set, get) => ({
      locale: 'tr',
      step: 'theme',
      photoManual: false,
      photoDataUrl: null,
      hydratedPhoto: false,
      hasUserEdits: false,
      doc: createEmptyDocument('signal'),

      setLocale: (locale) => set({ locale }),
      setStep: (step) => set({ step }),

      patchDoc: (patch) =>
        set((s) => markEdited({ doc: { ...s.doc, ...patch } })),

      patchTarget: (patch) =>
        set((s) => markEdited({ doc: { ...s.doc, target: { ...s.doc.target, ...patch } } })),

      patchIdentity: (patch) =>
        set((s) => markEdited({ doc: { ...s.doc, identity: { ...s.doc.identity, ...patch } } })),

      patchLocal: (patch) =>
        set((s) =>
          markEdited({
            doc: { ...s.doc, localDetails: { ...s.doc.localDetails, ...patch } },
          }),
        ),

      setSection: (key, value) =>
        set((s) =>
          markEdited({
            doc: { ...s.doc, sections: { ...s.doc.sections, [key]: value } },
          }),
        ),

      setTheme: (theme, opts) => {
        if (opts?.seed) {
          const next = createEmptyDocument(theme)
          const photoEnabled = resolvePhotoEnabled({
            country: next.target.country,
            theme,
            photoManual: false,
            current: next.photoEnabled,
          })
          set({
            doc: { ...next, theme, photoEnabled },
            photoManual: false,
            hasUserEdits: false,
          })
          return
        }
        set((s) => {
          const photoEnabled = resolvePhotoEnabled({
            country: s.doc.target.country,
            theme,
            photoManual: s.photoManual,
            current: s.doc.photoEnabled,
          })
          return {
            doc: {
              ...s.doc,
              theme,
              photoEnabled,
              sections: {
                ...s.doc.sections,
                certifications: s.doc.sections.certifications || theme === 'cadence',
                projects: s.doc.sections.projects || theme === 'signal' || theme === 'atelier',
                publications: s.doc.sections.publications || theme === 'folio',
              },
            },
          }
        })
      },

      setPhotoEnabled: (enabled, manual = true) =>
        set((s) =>
          markEdited({
            photoManual: manual ? true : s.photoManual,
            doc: { ...s.doc, photoEnabled: enabled },
          }),
        ),

      setPhoto: async (dataUrl) => {
        if (dataUrl) await savePhoto(dataUrl)
        else await clearPhoto()
        set(markEdited({ photoDataUrl: dataUrl }))
      },

      applyCountryDefaults: (country) => {
        const info = countryByCode(country)
        set((s) => {
          const photoEnabled = resolvePhotoEnabled({
            country,
            theme: s.doc.theme,
            photoManual: s.photoManual,
            current: s.doc.photoEnabled,
          })
          return markEdited({
            doc: {
              ...s.doc,
              photoEnabled,
              target: { ...s.doc.target, country },
              sections: {
                ...s.doc.sections,
                localDetails: s.doc.sections.localDetails || Boolean(info?.suggestLocalDetails),
              },
            },
          })
        })
      },

      resetDraft: async () => {
        await clearPhoto()
        set({
          doc: createEmptyDocument(get().doc.theme),
          photoDataUrl: null,
          photoManual: false,
          hasUserEdits: false,
          step: 'theme',
        })
      },

      startFresh: async (theme) => {
        await clearPhoto()
        const empty = createEmptyDocument(theme)
        set({
          doc: empty,
          photoDataUrl: null,
          photoManual: false,
          hasUserEdits: false,
          step: 'theme',
        })
      },

      importDraft: async (raw) => {
        const file = parseDraftFile(raw)
        if (file.photo) await savePhoto(file.photo)
        else await clearPhoto()
        set({
          locale: file.locale,
          photoManual: file.photoManual,
          photoDataUrl: file.photo,
          hasUserEdits: true,
          doc: file.document,
          step: 'preview',
        })
      },

      loadPhotoFromDb: async () => {
        if (get().hydratedPhoto) return
        const photo = await loadPhoto()
        set({ photoDataUrl: photo, hydratedPhoto: true })
      },
    }),
    {
      name: 'cv-maker-draft-v4',
      partialize: (state) => ({
        locale: state.locale,
        step: state.step,
        photoManual: state.photoManual,
        hasUserEdits: state.hasUserEdits,
        doc: state.doc,
      }),
      migrate: (persisted) => {
        const state = persisted as { step?: string }
        if (state.step === 'review') state.step = 'preview'
        return persisted as never
      },
      version: 2,
    },
  ),
)

