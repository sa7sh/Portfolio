import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import { useEffect, useState } from 'react'

export default function Projects() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeFilter, setActiveFilter] = useState('All')

  useEffect(() => {
    const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress((window.scrollY / totalScroll) * 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    let observer
    const timer = setTimeout(() => {
      observer = new IntersectionObserver(
        (entries) => entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('animate-in') }),
        { threshold: 0.1, rootMargin: '0px 0px -80px 0px' }
      )
      document.querySelectorAll('.scroll-reveal').forEach((el) => observer.observe(el))
    }, 650)
    return () => { clearTimeout(timer); observer?.disconnect() }
  }, [activeFilter])

  const projects = [
    {
      id: 1,
      title: 'Portfolio & Blog CMS',
      description: 'A custom-built content management system for my personal portfolio and blog. Features include JWT authentication, a rich text editor with Markdown support, image uploads, and a complete admin dashboard for managing blog posts.',
      longDescription: 'Built from scratch to demonstrate full-stack capabilities without relying on WordPress or other CMS platforms. The admin panel includes draft/publish workflows, WYSIWYG editing, and real-time preview.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'TailwindCSS'],
      github: 'https://github.com/yourusername/portfolio-cms',
      demo: '#',
      status: 'In Progress',
      category: 'Full-Stack',
    },
    {
      id: 2,
      title: 'AI Resume Analyzer',
      description: "An intelligent resume analysis tool powered by Google's Gemini API. Provides detailed scoring across multiple categories with animated visualizations and actionable feedback.",
      longDescription: 'Features a premium dark-themed interface with glassmorphism effects, animated score rings, and comprehensive analysis of resume content including ATS compatibility, keyword optimization, and formatting suggestions.',
      tech: ['React', 'Node.js', 'Gemini API', 'TailwindCSS'],
      github: 'https://github.com/sa7sh/Resume-analyzer',
      demo: '#',
      status: 'Completed',
      category: 'Full-Stack',
    },
    {
      id: 3,
      title: 'Brain Stroke Detection System',
      description: 'CNN-based brain stroke detection and classification system using ensemble learning techniques. Published in Vesper Journal.',
      longDescription: 'Implemented U-Net segmentation combined with an ensemble of LightGBM, AdaBoost, and CatBoost classifiers with a Decision Tree meta-classifier. Achieved approximately 95% accuracy on brain CT scan datasets.',
      tech: ['Python', 'TensorFlow', 'Keras', 'LightGBM', 'AdaBoost', 'CatBoost'],
      github: 'https://github.com/sa7sh/Brain_Stroke_Detection',
      demo: '#',
      status: 'Published',
      category: 'AI/ML',
    },
  ]

  const filters = ['All', 'Full-Stack', 'AI/ML']
  const filteredProjects = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter)

  const statusStyle = {
    'Completed': 'text-emerald-700 bg-emerald-50 border-emerald-200',
    'In Progress': 'text-amber-700 bg-amber-50 border-amber-200',
    'Published': 'text-indigo-700 bg-indigo-50 border-indigo-200',
  }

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
        <div className="h-full bg-indigo-600 transition-all duration-300" style={{ width: `${scrollProgress}%` }} />
      </div>

      {/* Hero */}
      <section className="min-h-[60vh] flex items-center relative px-6 pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden opacity-5">
          <div className="absolute top-20 left-10 text-9xl font-bold text-indigo-600 animate-float">{'{ }'}</div>
          <div className="absolute bottom-10 right-10 text-9xl font-bold text-indigo-600 animate-float-delayed">{'</>'}</div>
        </div>

        <div className="max-w-6xl w-full relative z-10">
          <div className="scroll-reveal opacity-0 translate-y-12 transition-all duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-indigo-600 text-indigo-600 text-xs tracking-[0.3em] mb-8">
              <div className="w-2 h-2 bg-indigo-600 rounded-full animate-ping" />
              SELECTED WORK
            </div>

            <h1 className="text-7xl md:text-8xl lg:text-[9rem] font-bold leading-[0.85] tracking-tighter mb-8">
              <span className="block animate-slide-up" style={{ animationDelay: '0.1s' }}>Things</span>
              <span className="block animate-slide-up" style={{ animationDelay: '0.2s' }}>I've</span>
              <span className="block text-indigo-600 italic font-serif animate-slide-up" style={{ animationDelay: '0.3s' }}>Built</span>
            </h1>

            <p className="text-xl md:text-2xl text-neutral-600 max-w-2xl leading-relaxed animate-fade-in" style={{ animationDelay: '0.5s' }}>
              A collection of <span className="text-black font-semibold">full-stack applications</span>,{' '}
              <span className="text-indigo-600 font-medium">AI-powered tools</span>, and systems designed to solve real-world problems.
            </p>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-xs text-neutral-400 tracking-wider">SCROLL</span>
          <div className="w-[1px] h-20 bg-gradient-to-b from-indigo-600 to-transparent animate-scroll-line" />
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-y border-neutral-200 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-6 py-5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-neutral-400 tracking-widest uppercase mr-2">Filter:</span>
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 text-sm font-medium tracking-wide transition-all duration-300 border ${
                  activeFilter === filter
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-neutral-600 border-neutral-200 hover:border-indigo-600 hover:text-indigo-600'
                }`}
              >
                {filter}
              </button>
            ))}
            <span className="ml-auto text-sm text-neutral-400">{filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}</span>
          </div>
        </div>
      </section>

      {/* Projects — Dark Cinematic Section */}
      <section className="py-32 px-6 bg-gradient-to-b from-black via-neutral-900 to-black text-white relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-indigo-600/10 rounded-full blur-[150px]" />

        <div className="max-w-6xl mx-auto relative z-10 space-y-8">
          {filteredProjects.map((project, i) => (
            <div
              key={project.id}
              className="scroll-reveal opacity-0 translate-y-12 transition-all duration-1000 group"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="relative p-10 md:p-14 border border-neutral-800 hover:border-indigo-600 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-900/20 overflow-hidden">
                {/* Big Number */}
                <div className="absolute top-6 right-8 text-[8rem] font-bold text-neutral-900 group-hover:text-indigo-900/60 transition-colors leading-none select-none">
                  0{i + 1}
                </div>

                <div className="relative z-10 grid md:grid-cols-[1fr_auto] gap-10 items-start">
                  <div>
                    {/* Badges */}
                    <div className="flex items-center gap-3 mb-5 flex-wrap">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium border rounded-full ${statusStyle[project.status]}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {project.status}
                      </span>
                      <span className="px-3 py-1 text-xs text-neutral-400 border border-neutral-700 tracking-wider uppercase">
                        {project.category}
                      </span>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold mb-4 group-hover:text-indigo-400 transition-colors duration-300">
                      {project.title}
                    </h2>

                    <p className="text-neutral-300 text-lg leading-relaxed mb-4 pl-6 border-l-2 border-indigo-600/50 group-hover:border-indigo-400 transition-colors">
                      {project.description}
                    </p>
                    <p className="text-neutral-500 text-sm leading-relaxed">{project.longDescription}</p>

                    <div className="flex flex-wrap gap-2 mt-6">
                      {project.tech.map((tech) => (
                        <span key={tech} className="px-3 py-1 border border-neutral-700 text-neutral-400 text-xs tracking-wide hover:border-indigo-600 hover:text-indigo-400 transition-all cursor-default">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex md:flex-col gap-3 md:items-end shrink-0">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn relative inline-flex items-center gap-2 px-6 py-3 border border-neutral-700 text-neutral-300 hover:border-indigo-600 hover:text-white overflow-hidden transition-all duration-300 text-sm font-medium whitespace-nowrap"
                    >
                      <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      View Code
                      <div className="absolute inset-0 bg-indigo-600/10 transform -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-300" />
                    </a>
                    {project.demo !== '#' && (
                      <a
                        href={project.demo}
                        className="group/btn relative inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white overflow-hidden transition-all duration-300 text-sm font-medium whitespace-nowrap"
                      >
                        <svg className="w-4 h-4 shrink-0 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        <span className="relative z-10">Live Demo</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-indigo-700 transform -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="scroll-reveal opacity-0 scale-95 transition-all duration-1000">
            <div className="text-sm text-indigo-600 font-semibold uppercase tracking-[0.3em] mb-6">What's Next</div>
            <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.9] mb-10">
              <span className="block">Have an idea</span>
              <span className="block text-indigo-600 italic font-serif">worth building?</span>
            </h2>
            <p className="text-xl text-neutral-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              I'm always open to new challenges, collaborations, and interesting problems.
            </p>
            <Link to="/contact" className="group inline-block relative px-14 py-5 bg-indigo-600 text-white text-lg font-semibold overflow-hidden">
              <span className="relative z-10">Let's Talk</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-indigo-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)rotate(0)} 50%{transform:translateY(-20px)rotate(5deg)} }
        @keyframes float-delayed { 0%,100%{transform:translateY(0)rotate(0)} 50%{transform:translateY(20px)rotate(-5deg)} }
        @keyframes slide-up { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fade-in { from{opacity:0} to{opacity:1} }
        @keyframes scroll-line { 0%{height:0;opacity:1} 100%{height:80px;opacity:0} }
        .animate-float{animation:float 6s ease-in-out infinite}
        .animate-float-delayed{animation:float-delayed 6s ease-in-out infinite;animation-delay:1s}
        .animate-slide-up{animation:slide-up 0.8s ease-out forwards;opacity:0}
        .animate-fade-in{animation:fade-in 1s ease-out forwards;opacity:0}
        .animate-scroll-line{animation:scroll-line 2s ease-in-out infinite}
        .scroll-reveal.animate-in{opacity:1!important;transform:translateY(0) translateX(0) scale(1)!important}
      `}</style>
    </div>
  )
}