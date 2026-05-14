import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Experience from './pages/Experience'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

// ─── Cinematic Page Transition Curtain ───────────────────────
// Phase 1 (entering): dark panel + indigo stripe sweep UP from bottom → covers old page
// Phase 2 (exiting) : both pull UP off screen → reveals new page
// Scroll-to-top fires at the midpoint while the curtain is fully opaque.
function TransitionCurtain() {
  const { pathname } = useLocation()
  const [phase, setPhase] = useState(null) // null | 'entering' | 'exiting'
  const isFirst = useRef(true)
  const timers = useRef([])

  const clear = () => timers.current.forEach(clearTimeout)

  useEffect(() => {
    if (isFirst.current) { isFirst.current = false; return }

    clear()
    // Phase 1 — curtain covers old page
    setPhase('entering')

    // Midpoint: curtain fully opaque → safe to snap scroll without visual jump
    timers.current[0] = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }, 350)

    // Phase 2 — curtain lifts to reveal new page
    timers.current[1] = setTimeout(() => setPhase('exiting'), 450)

    // Done — unmount curtain
    timers.current[2] = setTimeout(() => setPhase(null), 1050)

    return clear
  }, [pathname])

  if (!phase) return null

  return (
    <>
      {/* Main curtain panel — deep black with indigo tint */}
      <div
        className={`fixed inset-0 pointer-events-none ${phase === 'entering' ? 'curtain-entering' : 'curtain-exiting'}`}
        style={{ zIndex: 9990, background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #0d0d0d 100%)' }}
      />
      {/* Indigo accent stripe that rides the leading edge of the curtain */}
      <div
        className={`fixed left-0 w-full h-1 pointer-events-none ${phase === 'entering' ? 'stripe-entering' : 'stripe-exiting'}`}
        style={{ zIndex: 9991, background: 'linear-gradient(90deg, #4f46e5, #7c3aed, #4f46e5)', top: 0 }}
      />
    </>
  )
}

// ─── Page wrapper — re-mounts on every route change ──────────
function PageWrapper({ children }) {
  const { pathname } = useLocation()
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  )
}

function AppContent() {
  const { pathname } = useLocation()
  const isAdminRoute = pathname.startsWith('/admin') || pathname.startsWith('/login')

  return (
    <>
      <TransitionCurtain />
      <div className="min-h-screen bg-white">
        {!isAdminRoute && <Navbar />}
        <PageWrapper>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
          </Routes>
        </PageWrapper>
      </div>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App