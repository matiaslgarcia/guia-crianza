import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ChapterPage } from './pages/ChapterPage'
import { ChecklistsPage } from './pages/ChecklistsPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { RemindersPage } from './pages/RemindersPage'
import { SearchPage } from './pages/SearchPage'
import { SettingsPage } from './pages/SettingsPage'

/** Definición de rutas de la aplicación. */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/capitulo/:slug" element={<ChapterPage />} />
        <Route path="/buscar" element={<SearchPage />} />
        <Route path="/checklists" element={<ChecklistsPage />} />
        <Route path="/recordatorios" element={<RemindersPage />} />
        <Route path="/ajustes" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
