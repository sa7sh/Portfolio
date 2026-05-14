import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  const isActive = (path) => location.pathname === path
  
  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-lg shadow-sm' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-black hover:text-indigo-600 transition-colors">
            Saish<span className="text-indigo-600">'s</span> Portfolio<span className="text-indigo-600">.</span>
          </Link>
          
          <div className="flex gap-8">
            {[
              { path: '/', label: 'Home' },
              { path: '/projects', label: 'Projects' },
              { path: '/experience', label: 'Experience' },
              { path: '/contact', label: 'Contact' }
            ].map(({ path, label }) => (
              <Link 
                key={path}
                to={path} 
                className={`relative font-medium transition-colors ${
                  isActive(path) 
                    ? 'text-indigo-600' 
                    : 'text-neutral-700 hover:text-black'
                }`}
              >
                {label}
                {isActive(path) && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-indigo-600" />
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}