import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

export default function Contact() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [scrollProgress, setScrollProgress] = useState(0)
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('') // 'sending', 'success', 'error'
  const [focusedField, setFocusedField] = useState('')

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
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus(''), 3000);
      } else {
        console.error('Submission failed:', data.message);
        setStatus('error');
        setTimeout(() => setStatus(''), 3000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
      setTimeout(() => setStatus(''), 3000);
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const inputClass = (field) =>
    `w-full px-0 py-4 bg-transparent border-b-2 text-black placeholder-neutral-400 focus:outline-none transition-all duration-300 text-lg ${
      focusedField === field ? 'border-indigo-600' : 'border-neutral-300'
    }`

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
      <section className="min-h-[55vh] flex items-center relative px-6 pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden opacity-5">
          <div className="absolute top-16 right-12 text-9xl font-bold text-indigo-600 animate-float">@</div>
          <div className="absolute bottom-10 left-10 text-9xl font-bold text-indigo-600 animate-float-delayed">{'~'}</div>
        </div>

        <div className="max-w-6xl w-full relative z-10">
          <div className="scroll-reveal opacity-0 translate-y-12 transition-all duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-indigo-600 text-indigo-600 text-xs tracking-[0.3em] mb-8">
              <div className="w-2 h-2 bg-indigo-600 rounded-full animate-ping" />
              OPEN TO OPPORTUNITIES
            </div>

            <h1 className="text-7xl md:text-8xl lg:text-[9rem] font-bold leading-[0.85] tracking-tighter mb-8">
              <span className="block animate-slide-up" style={{ animationDelay: '0.1s' }}>Let's</span>
              <span className="block animate-slide-up" style={{ animationDelay: '0.2s' }}>Get in</span>
              <span className="block text-indigo-600 italic font-serif animate-slide-up" style={{ animationDelay: '0.3s' }}>Touch</span>
            </h1>

            <p className="text-xl md:text-2xl text-neutral-600 max-w-2xl leading-relaxed animate-fade-in" style={{ animationDelay: '0.5s' }}>
              Have a project in mind or want to collaborate?{' '}
              <span className="text-black font-semibold">Drop me a message!</span>
            </p>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-xs text-neutral-400 tracking-wider">SCROLL</span>
          <div className="w-[1px] h-20 bg-gradient-to-b from-indigo-600 to-transparent animate-scroll-line" />
        </div>
      </section>

      {/* Main Content — 2-column */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-start">

            {/* Left — Editorial headline + social links */}
            <div className="scroll-reveal opacity-0 translate-x-[-50px] transition-all duration-1000">
              <div className="text-sm text-indigo-600 font-semibold uppercase tracking-[0.3em] mb-6">
                Start a conversation
              </div>
              <h2 className="text-5xl md:text-6xl font-bold leading-[0.9] mb-10">
                I'm always happy
                <span className="block mt-2">to hear about</span>
                <span className="block text-indigo-600 italic font-serif mt-2">new ideas.</span>
              </h2>
              <p className="text-lg text-neutral-600 leading-relaxed mb-12 pl-6 border-l-2 border-indigo-600">
                Whether it's a freelance gig, a full-time opportunity, a collab, or just a technical chat — reach out.
                I typically respond within 24 hours.
              </p>

              {/* Other Ways to Connect */}
              <div className="text-sm text-neutral-400 uppercase tracking-[0.3em] mb-6">Other ways to connect</div>
              <div className="space-y-4">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=saishsagvekar102@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-5 p-5 border border-neutral-200 hover:border-indigo-600 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100 transition-all duration-300"
                >
                  <div className="w-10 h-10 flex items-center justify-center border border-neutral-200 group-hover:border-indigo-600 group-hover:text-indigo-600 transition-colors shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-black group-hover:text-indigo-600 transition-colors">Email</div>
                    <div className="text-sm text-neutral-500">saishsagvekar102@gmail.com</div>
                  </div>
                  <svg className="w-4 h-4 ml-auto text-neutral-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>

                <a
                  href="https://github.com/sa7sh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-5 p-5 border border-neutral-200 hover:border-indigo-600 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100 transition-all duration-300"
                >
                  <div className="w-10 h-10 flex items-center justify-center border border-neutral-200 group-hover:border-indigo-600 group-hover:text-indigo-600 transition-colors shrink-0">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-black group-hover:text-indigo-600 transition-colors">GitHub</div>
                    <div className="text-sm text-neutral-500">Sa7sh</div>
                  </div>
                  <svg className="w-4 h-4 ml-auto text-neutral-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>

                <a
                  href="https://www.linkedin.com/in/saish-sagvekar-678100376/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-5 p-5 border border-neutral-200 hover:border-indigo-600 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100 transition-all duration-300"
                >
                  <div className="w-10 h-10 flex items-center justify-center border border-neutral-200 group-hover:border-indigo-600 group-hover:text-indigo-600 transition-colors shrink-0">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-black group-hover:text-indigo-600 transition-colors">LinkedIn</div>
                    <div className="text-sm text-neutral-500">Saish Sagvekar</div>
                  </div>
                  <svg className="w-4 h-4 ml-auto text-neutral-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Right — Form */}
            <div className="scroll-reveal opacity-0 translate-x-[50px] transition-all duration-1000">
              <form onSubmit={handleSubmit} className="space-y-10">
                {/* Name */}
                <div className="relative">
                  <label className={`block text-xs font-semibold uppercase tracking-[0.2em] mb-2 transition-colors duration-300 ${focusedField === 'name' ? 'text-indigo-600' : 'text-neutral-400'}`}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField('')}
                    required
                    className={inputClass('name')}
                    placeholder="Your Name"
                  />
                </div>

                {/* Email */}
                <div className="relative">
                  <label className={`block text-xs font-semibold uppercase tracking-[0.2em] mb-2 transition-colors duration-300 ${focusedField === 'email' ? 'text-indigo-600' : 'text-neutral-400'}`}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField('')}
                    required
                    className={inputClass('email')}
                    placeholder="your.email@example.com"
                  />
                </div>

                {/* Subject */}
                <div className="relative">
                  <label className={`block text-xs font-semibold uppercase tracking-[0.2em] mb-2 transition-colors duration-300 ${focusedField === 'subject' ? 'text-indigo-600' : 'text-neutral-400'}`}>
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('subject')}
                    onBlur={() => setFocusedField('')}
                    required
                    className={inputClass('subject')}
                    placeholder="What's this about?"
                  />
                </div>

                {/* Message */}
                <div className="relative">
                  <label className={`block text-xs font-semibold uppercase tracking-[0.2em] mb-2 transition-colors duration-300 ${focusedField === 'message' ? 'text-indigo-600' : 'text-neutral-400'}`}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField('')}
                    required
                    rows={5}
                    className={`${inputClass('message')} resize-none`}
                    placeholder="Tell me about your project or idea..."
                  />
                </div>

                {/* Submit */}
                <div>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group relative w-full px-10 py-5 bg-indigo-600 text-white font-semibold text-lg tracking-wide overflow-hidden disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                  >
                    <span className="relative z-10">
                      {status === 'sending' ? (
                        <span className="flex items-center justify-center gap-3">
                          <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending...
                        </span>
                      ) : 'Send Message'}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-indigo-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </button>

                  {/* Status Messages */}
                  {status === 'success' && (
                    <div className="mt-4 p-4 border-l-4 border-emerald-500 bg-emerald-50 text-emerald-700 animate-fade-in">
                      <div className="font-semibold">Message sent!</div>
                      <div className="text-sm mt-1">I'll get back to you within 24 hours.</div>
                    </div>
                  )}
                  {status === 'error' && (
                    <div className="mt-4 p-4 border-l-4 border-red-500 bg-red-50 text-red-700 animate-fade-in">
                      <div className="font-semibold">Something went wrong.</div>
                      <div className="text-sm mt-1">Please try again or reach out directly via email.</div>
                    </div>
                  )}
                </div>
              </form>
            </div>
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