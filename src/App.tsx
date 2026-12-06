import { Navigate, Route, Routes } from 'react-router-dom'
import { Capabilities } from './components/Capabilities'
import { Contact } from './components/Contact'
import { Hero } from './components/Hero'
import { Layout } from './components/Layout'
import { NotFound } from './components/NotFound'
import { Privacy } from './components/Privacy'
import { Projects } from './components/Projects'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Hero />} />
        <Route path="work" element={<Projects />} />
        <Route path="capabilities" element={<Capabilities />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
        {/* /about was the old person/entity page; it belongs at the root so
            Google consolidates on / rather than a subpage. */}
        <Route path="about" element={<Navigate to="/" replace />} />
        <Route path="skills" element={<Navigate to="/capabilities/" replace />} />
        <Route path="experience" element={<Navigate to="/capabilities/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
