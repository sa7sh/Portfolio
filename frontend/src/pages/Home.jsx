import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import { useEffect, useState, useRef } from 'react'

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [scrollProgress, setScrollProgress] = useState(0)
  const heroRef = useRef(null)

  // Mouse follow effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = (window.scrollY / totalScroll) * 100
      setScrollProgress(progress)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Intersection Observer for scroll animations
  // Delay startup so it only fires AFTER the curtain transition has
  // finished and scrollTo(0,0) has already run (curtain fires scroll at 350ms).
  useEffect(() => {
    let observer
    const timer = setTimeout(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate-in')
            }
          })
        },
        { threshold: 0.1, rootMargin: '0px 0px -80px 0px' }
      )
      document.querySelectorAll('.scroll-reveal').forEach((el) => observer.observe(el))
    }, 650)

    return () => {
      clearTimeout(timer)
      observer?.disconnect()
    }
  }, [])

  return (
    <div className="bg-white text-black overflow-hidden">
      {/* Mouse Follow Glow */}
      <div
        className="fixed w-96 h-96 rounded-full pointer-events-none z-50 mix-blend-screen opacity-20 transition-all duration-300"
        style={{
          background: `radial-gradient(circle, rgba(79, 70, 229, 0.3) 0%, transparent 70%)`,
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
      />

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-neutral-200 z-50">
        <div
          className="h-full bg-indigo-600 transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Hero Section with Parallax */}
      <section
        ref={heroRef}
        className="min-h-screen flex items-center justify-center relative px-6 pt-20 pb-32 overflow-hidden"
      >
        {/* Floating Background Elements */}
        <div className="absolute inset-0 overflow-hidden opacity-5">
          <div className="absolute top-20 left-10 text-9xl font-bold text-indigo-600 animate-float">
            {'</>'}
          </div>
          <div className="absolute bottom-20 right-10 text-9xl font-bold text-indigo-600 animate-float-delayed">
            { }
          </div>
        </div>

        <div className="max-w-6xl w-full relative z-10">
          <div className="scroll-reveal opacity-0 translate-y-12 transition-all duration-1000">
            {/* Animated Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-indigo-600 text-indigo-600 text-xs tracking-[0.3em] mb-8 animate-pulse-subtle">
              <div className="w-2 h-2 bg-indigo-600 rounded-full animate-ping" />
              AVAILABLE FOR WORK
            </div>

            {/* Main Heading with Stagger Animation */}
            <h1 className="text-5xl md:text-6xl lg:text-8xl font-bold leading-[0.85] tracking-tighter mb-8">
              <span className="block animate-slide-up" style={{ animationDelay: '0.1s' }}>
                Engineering
              </span>
              <span className="block animate-slide-up" style={{ animationDelay: '0.2s' }}>
                Web
              </span>
              <span className="block text-indigo-600 italic font-serif animate-slide-up" style={{ animationDelay: '0.3s' }}>
                Platforms
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-neutral-600 max-w-2xl leading-relaxed mb-12 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              Hi, I'm <span className="text-black font-semibold">Saish Sagvekar</span> — a Computer Engineering graduate
              <span> focused on building scalable full-stack applications, backend systems,</span>and AI-powered solutions using modern technologies.
            </p>

            {/* CTA Buttons with Hover Effects */}
            <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: '0.7s' }}>
              <Link
                to="/projects"
                className="group relative px-10 py-5 bg-indigo-600 text-white overflow-hidden transition-all hover:px-12"
              >
                <span className="relative z-10 font-medium tracking-wide">View Projects</span>
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-700 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              </Link>
              <Link
                to="/contact"
                className="group relative px-10 py-5 border-2 border-black text-black overflow-hidden"
              >
                <span className="relative z-10 font-medium tracking-wide group-hover:text-white transition-colors duration-300">
                  Get in Touch
                </span>
                <div className="absolute inset-0 bg-black transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </Link>
            </div>
          </div>
        </div>

        {/* Animated Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-20">
          <span className="text-xs text-neutral-400 tracking-wider">SCROLL</span>
          <div className="w-[1px] h-20 bg-gradient-to-b from-indigo-600 to-transparent animate-scroll-line" />
        </div>
      </section>



      {/* About Section with Parallax */}
      <section className="py-40 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="scroll-reveal opacity-0 translate-x-[-50px] transition-all duration-1000">
              <div className="text-sm text-indigo-600 font-semibold uppercase tracking-[0.3em] mb-6">
                About Me
              </div>
              <h2 className="text-6xl md:text-7xl font-bold leading-[0.9] mb-8">
                Turning ideas
                <span className="block mt-2">into</span>
                <span className="block text-indigo-600 italic font-serif mt-2">
                  production systems
                </span>
              </h2>
            </div>

            <div className="scroll-reveal opacity-0 translate-x-[50px] transition-all duration-1000 space-y-6">
              {[
                "My work centers around architecting scalable full-stack platforms, high-performance backend systems, and AI-driven applications designed for real-world impact. I’m passionate about building production-grade software that blends seamless user experiences with robust, scalable architecture."
              ].map((text, i) => (
                <p
                  key={i}
                  className="text-lg text-neutral-700 leading-relaxed pl-6 border-l-2 border-indigo-600 hover:border-indigo-400 transition-colors"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {text}
                </p>
              ))}

              <div className="pt-6">
                <Link
                  to="/projects"
                  className="group inline-flex items-center gap-3 text-indigo-600 hover:gap-5 transition-all font-semibold text-lg"
                >
                  Explore My Work
                  <svg className="w-6 h-6 group-hover:rotate-[-45deg] transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section with Glassmorphism */}
      <section className="py-40 px-6 bg-gradient-to-b from-white via-neutral-50 to-white relative overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-20 scroll-reveal opacity-0 translate-y-12 transition-all duration-1000">
            <div className="text-sm text-indigo-600 font-semibold uppercase tracking-[0.3em] mb-4">
              Technical Expertise
            </div>
            <h2 className="text-6xl md:text-7xl font-bold">
              Tech <span className="text-indigo-600 italic font-serif">Stack</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries({
              'Frontend': ['React', 'React Native', 'TailwindCSS', 'JavaScript'],
              'Backend': ['Node.js', 'Express', 'MongoDB', 'RESTful APIs'],
              'AI/ML': ['Python', 'TensorFlow', 'Machine Learning', 'Keras'],
              'Tools': ['Git', 'Docker', 'Postman', 'VS Code']
            }).map(([category, items], i) => (
              <div
                key={category}
                className="scroll-reveal opacity-0 translate-y-12 transition-all duration-1000 group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="bg-white/60 backdrop-blur-sm p-8 border border-neutral-200 hover:border-indigo-600 hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500 hover:-translate-y-2">
                  <h3 className="text-xl font-bold mb-6 text-indigo-600 group-hover:scale-105 transition-transform">
                    {category}
                  </h3>
                  <ul className="space-y-3">
                    {items.map((skill) => (
                      <li key={skill} className="flex items-center gap-3 text-neutral-700 hover:text-black hover:translate-x-2 transition-all cursor-default">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full group-hover:scale-150 transition-transform" />
                        <span className="font-medium">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects - Dark Section with Cinematic Feel */}
      <section className="py-40 px-6 bg-gradient-to-b from-black via-neutral-900 to-black text-white relative overflow-hidden">
        {/* Ambient Light Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[150px]" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex items-end justify-between mb-20 scroll-reveal opacity-0 translate-y-12 transition-all duration-1000">
            <div>
              <div className="text-sm text-indigo-400 font-semibold uppercase tracking-[0.3em] mb-4">
                Featured Work
              </div>
              <h2 className="text-6xl md:text-7xl font-bold">
                Recent <span className="text-indigo-400 italic font-serif">Projects</span>
              </h2>
            </div>
            <Link
              to="/projects"
              className="group text-white hover:text-indigo-400 transition-colors font-semibold text-lg hidden md:flex items-center gap-2"
            >
              View All
              <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Portfolio & CMS', tech: 'React, Node.js, MongoDB', desc: 'Modern portfolio and CMS' },
              { title: 'AI Resume Analyzer', tech: 'React, Node.js, TailwindCSS, Gemini API', desc: 'Intelligent resume scoring tool' },
              { title: 'Brain Stroke Detection', tech: 'Python, TensorFlow', desc: 'CNN-based medical imaging' }
            ].map((project, i) => (
              <Link
                key={i}
                to="/projects"
                className="scroll-reveal opacity-0 translate-y-12 transition-all duration-1000 group"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="relative p-10 border border-neutral-800 hover:border-indigo-600 transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl hover:shadow-indigo-900/20 overflow-hidden">
                  {/* Card Number */}
                  <div className="absolute top-6 right-6 text-7xl font-bold text-neutral-900 group-hover:text-indigo-900 transition-colors">
                    0{i + 1}
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-indigo-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-neutral-400 mb-6 group-hover:text-neutral-300 transition-colors">
                      {project.desc}
                    </p>
                    <div className="text-sm text-indigo-400 font-medium">
                      {project.tech}
                    </div>
                  </div>

                  {/* Hover Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with Cinematic Typography */}
      <section className="py-40 px-6 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="scroll-reveal opacity-0 scale-95 transition-all duration-1000">
            <h2 className="text-7xl md:text-8xl lg:text-9xl font-bold leading-[0.9] mb-12">
              <span className="block">Let's Build</span>
              <span className="block">Something</span>
              <span className="block text-indigo-600 italic font-serif">Amazing</span>
            </h2>
            <p className="text-xl md:text-2xl text-neutral-600 mb-16 max-w-3xl mx-auto leading-relaxed">
              Open to freelance projects, collaborations, and full-time opportunities.
              Let's create something extraordinary together.
            </p>
            <Link
              to="/contact"
              className="group inline-block relative px-16 py-6 bg-indigo-600 text-white text-lg font-semibold overflow-hidden"
            >
              <span className="relative z-10">Start a Conversation</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-indigo-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(20px) rotate(-5deg); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scroll-line {
          0% { height: 0; opacity: 1; }
          100% { height: 80px; opacity: 0; }
        }
        @keyframes pulse-subtle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 6s ease-in-out infinite; animation-delay: 1s; }
        .animate-slide-up { animation: slide-up 0.8s ease-out forwards; opacity: 0; }
        .animate-fade-in { animation: fade-in 1s ease-out forwards; opacity: 0; }
        .animate-scroll-line { animation: scroll-line 2s ease-in-out infinite; }
        .animate-pulse-subtle { animation: pulse-subtle 2s ease-in-out infinite; }
        
        .scroll-reveal.animate-in {
          opacity: 1 !important;
          transform: translateY(0) translateX(0) scale(1) !important;
        }
      `}</style>
    </div>
  )
}