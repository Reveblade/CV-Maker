import { useEffect, type ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LandingPage } from '@/app/LandingPage'
import { BuilderPage } from '@/features/builder/BuilderPage'
import { useCvStore } from '@/state/cv-store'

function Boot({ children }: { children: ReactNode }) {
  const locale = useCvStore((s) => s.locale)
  const loadPhotoFromDb = useCvStore((s) => s.loadPhotoFromDb)

  useEffect(() => {
    void loadPhotoFromDb()
  }, [loadPhotoFromDb])

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = 'CV Maker'
  }, [locale])

  return children
}

export function App() {
  return (
    <Boot>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/create" element={<BuilderPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </Boot>
  )
}
