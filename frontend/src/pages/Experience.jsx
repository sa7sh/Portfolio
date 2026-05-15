import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

export default function Experience() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('.scroll-reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const experiences = [
    {
      role: 'Full Stack Developer Intern',
      company: 'Gurudipak Salvi Private Limited',
      period: 'Week 1-14, 2025',
      duration: '14 weeks',
      type: 'Internship',
      location: 'Remote',
      description: 'Built Treato, a comprehensive food delivery ecosystem from the ground up.',
      achievements: [
        'Developed three React Native applications (Customer, Restaurant, Delivery) serving real-world users',
        'Architected Node.js microservices backend with 5 services handling, API gateway, authentication, orders,delivery, restaurant ',
        'Implemented real-time order tracking and delivery coordination systems',
        'Integrated multiple third-party APIs for payments, maps, and notifications',
      ],
      technologies: ['React Native', 'Node.js', 'Express', 'MongoDB', 'Microservices', 'RESTful APIs', 'JWT', 'Real-time Systems']
    }
  ]

  const education = {
    degree: 'Bachelor of Technology in Computer Engineering',
    institution: 'Pillai College of Engineering, New Panvel',
    university: 'University of Mumbai',
    period: '2022 - 2026',
    status: 'Completed',
    achievements: [
      'Published research paper in Vesper Journal on CNN-based brain stroke detection',
      'Developed multiple full-stack projects demonstrating practical skills',
    ]
  }

  const publications = [
    {
      title: 'Brain Stroke Detection and Classification Using Ensemble Learning',
      journal: 'Vesper Journal',
      year: '2025',
      description: 'CNN-based medical imaging system using U-Net segmentation combined with ensemble of LightGBM, AdaBoost, and CatBoost classifiers. Achieved ~95% accuracy on brain CT scan datasets.',
      technologies: ['Python', 'TensorFlow', 'Keras', 'Machine Learning', 'Medical Imaging']
    }
  ]

  return (
    <div className="bg-white text-black pt-20">
      {/* Hero Section */}
      <section className="py-32 px-6 border-b border-neutral-200">
        <div className="max-w-6xl mx-auto">
          <div className="scroll-reveal opacity-0 translate-y-12 transition-all duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-indigo-600 text-indigo-600 text-xs tracking-[0.3em] mb-8">
              PROFESSIONAL JOURNEY
            </div>
            <h1 className="text-7xl md:text-8xl font-bold leading-[0.9] mb-8">
              Work &
              <span className="block text-indigo-600 italic font-serif">Experience</span>
            </h1>
            <p className="text-xl text-neutral-600 max-w-2xl leading-relaxed">
              Building production systems, publishing research, and continuously learning through hands-on development.
            </p>
          </div>
        </div>
      </section>

      {/* Professional Experience Timeline */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="scroll-reveal opacity-0 translate-y-12 transition-all duration-1000 mb-20">
            <div className="text-sm text-indigo-600 font-semibold uppercase tracking-[0.3em] mb-4">
              Professional Experience
            </div>
            <h2 className="text-5xl md:text-6xl font-bold">
              Work <span className="text-indigo-600 italic font-serif">History</span>
            </h2>
          </div>

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="scroll-reveal opacity-0 translate-x-[-50px] transition-all duration-1000 relative"
              >
                <div className="grid md:grid-cols-[300px_1fr] gap-12">
                  {/* Left: Meta Info */}
                  <div className="space-y-4">
                    <div>
                      <div className="inline-block px-3 py-1 bg-indigo-100 text-indigo-600 text-sm font-semibold rounded-full mb-3">
                        {exp.type}
                      </div>
                      <div className="text-neutral-600 text-sm font-medium">{exp.period}</div>
                      <div className="text-neutral-400 text-sm">{exp.duration} • {exp.location}</div>
                    </div>
                  </div>

                  {/* Right: Content */}
                  <div className="border-l-4 border-indigo-600 pl-12 space-y-6">
                    <div>
                      <h3 className="text-3xl font-bold mb-2">{exp.role}</h3>
                      <p className="text-xl text-indigo-600 font-semibold mb-4">{exp.company}</p>
                      <p className="text-lg text-neutral-700 leading-relaxed">{exp.description}</p>
                    </div>

                    {/* Key Achievements */}
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-500 mb-4">
                        Key Achievements
                      </h4>
                      <ul className="space-y-3">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-3 text-neutral-700">
                            <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-500 mb-4">
                        Technologies Used
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, i) => (
                          <span
                            key={i}
                            className="px-4 py-2 bg-neutral-100 text-neutral-700 text-sm font-medium rounded-lg hover:bg-indigo-100 hover:text-indigo-600 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-32 px-6 bg-gradient-to-b from-white to-neutral-50">
        <div className="max-w-6xl mx-auto">
          <div className="scroll-reveal opacity-0 translate-y-12 transition-all duration-1000 mb-20">
            <div className="text-sm text-indigo-600 font-semibold uppercase tracking-[0.3em] mb-4">
              Education
            </div>
            <h2 className="text-5xl md:text-6xl font-bold">
              Academic <span className="text-indigo-600 italic font-serif">Background</span>
            </h2>
          </div>

          <div className="scroll-reveal opacity-0 translate-y-12 transition-all duration-1000">
            <div className="bg-white border-2 border-neutral-200 p-12 hover:border-indigo-600 transition-all duration-500 hover:shadow-2xl">
              <div className="flex flex-wrap items-start justify-between gap-6 mb-8">
                <div>
                  <div className="inline-block px-3 py-1 bg-green-100 text-green-600 text-sm font-semibold rounded-full mb-4">
                    {education.status}
                  </div>
                  <h3 className="text-3xl font-bold mb-2">{education.degree}</h3>
                  <p className="text-xl text-indigo-600 font-semibold mb-2">{education.institution}</p>
                  <p className="text-neutral-600">{education.university}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-neutral-400">{education.period}</div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-500 mb-4">
                  Notable Achievements
                </h4>
                <ul className="space-y-3">
                  {education.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-3 text-neutral-700">
                      <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Publications & Research */}
      <section className="py-32 px-6 bg-gradient-to-b from-neutral-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="scroll-reveal opacity-0 translate-y-12 transition-all duration-1000 mb-20">
            <div className="text-sm text-indigo-600 font-semibold uppercase tracking-[0.3em] mb-4">
              Publications
            </div>
            <h2 className="text-5xl md:text-6xl font-bold">
              Research & <span className="text-indigo-600 italic font-serif">Writing</span>
            </h2>
          </div>

          <div className="space-y-8">
            {publications.map((pub, index) => (
              <div
                key={index}
                className="scroll-reveal opacity-0 translate-y-12 transition-all duration-1000"
              >
                <div className="bg-gradient-to-br from-indigo-50 to-white border-2 border-indigo-200 p-12 hover:border-indigo-600 transition-all duration-500 hover:shadow-2xl">
                  <div className="flex flex-wrap items-start justify-between gap-6 mb-6">
                    <div className="flex-1">
                      <div className="inline-block px-3 py-1 bg-indigo-600 text-white text-sm font-semibold rounded-full mb-4">
                        Published
                      </div>
                      <h3 className="text-3xl font-bold mb-3">{pub.title}</h3>
                      <p className="text-lg text-indigo-600 font-semibold mb-4">
                        {pub.journal} • {pub.year}
                      </p>
                      <p className="text-neutral-700 leading-relaxed">{pub.description}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {pub.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 bg-white text-indigo-600 text-sm font-medium rounded-lg border border-indigo-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 border-t border-neutral-200">
        <div className="max-w-4xl mx-auto text-center scroll-reveal opacity-0 scale-95 transition-all duration-1000">
          <h2 className="text-6xl md:text-7xl font-bold leading-tight mb-8">
            Interested in
            <span className="block text-indigo-600 italic font-serif">working together?</span>
          </h2>
          <p className="text-xl text-neutral-600 mb-12">
            I'm open to full-time opportunities, internships, and freelance projects.
          </p>
          <Link
            to="/contact"
            className="inline-block px-12 py-5 bg-indigo-600 text-white text-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      <Footer />
      <style jsx>{`
        .scroll-reveal.animate-in {
          opacity: 1 !important;
          transform: translateY(0) translateX(0) scale(1) !important;
        }
      `}</style>
    </div>
  )
}