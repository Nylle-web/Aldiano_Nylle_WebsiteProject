import { useEffect, useRef, useState } from 'react'
import './style.css'
import Header from './components/Header'
import Home from './components/Home'
import About from './components/About'
import Footer from './components/Footer'
import GlassBubbles from './components/GlassBubbles'

function ProjectCard({ project, onOpen }) {
  return (
    <article className="project-card">
      <div className="project-card-body">
        <div className="project-card-action-row">
          <span className="project-card-open">Open folder</span>
          <span className="project-card-arrow" aria-hidden="true">↗</span>
        </div>
        <h3>{project.title}</h3>
      </div>
      <div className="project-image-wrap">
        <img src={project.image} alt="" />
      </div>
      <button
        className="project-card-trigger"
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`View details for ${project.title}`}
        aria-haspopup="dialog"
      >
        <span className="sr-only">Open project details</span>
      </button>
    </article>
  )
}

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const dialogRef = useRef(null)
  const projects = [
    {
      index: 1,
      title: 'Calculator',
      type: 'Console application',
      description: 'Developed a console-based application in the C programming language that executes core arithmetic operations including addition, subtraction, multiplication, and division.',
      tags: ['C', 'Arithmetic operations'],
      image: `${import.meta.env.BASE_URL}images/calculator.svg`,
    },
    {
      index: 2,
      title: 'Campus Buzz',
      type: '.NET web application',
      description: 'Developed and published a .NET-based campus information web application using Visual Studio, enabling students to view announcements and event photos while administrators manage content through CRUD operations.',
      tags: ['.NET', 'Visual Studio', 'CRUD'],
      image: `${import.meta.env.BASE_URL}images/campusbuzz.png`,
    },
    {
      index: 3,
      title: 'Phone Retailer Management System',
      type: 'Management system',
      description: 'Developed a phone retailer management system with MySQL database integration, allowing users to create, view, update, and delete phone inventory records through CRUD operations.',
      tags: ['MySQL', 'CRUD'],
      image: `${import.meta.env.BASE_URL}images/phone-retailer.svg`,
    },
    {
      index: 4,
      title: 'Pokemon Trainer Management System',
      type: 'Management system',
      description: 'Developed a Java-based management system with MySQL database connectivity to manage trainer and staff records using CRUD operations and a graphical user interface (GUI).',
      tags: ['Java', 'MySQL', 'CRUD', 'GUI'],
      image: `${import.meta.env.BASE_URL}images/trainer-manager.svg`,
    },
  ]

  useEffect(() => {
    const dialog = dialogRef.current
    if (!selectedProject || !dialog) return

    const previousOverflow = document.body.style.overflow
    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'

    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [selectedProject])

  const closeProjectDetails = () => dialogRef.current?.close()

  return (
    <section id="projects" className="section projects-section">
      <GlassBubbles />
      <div className="section-heading">
        <div>
          <p className="kicker">My work</p>
          <h2>Projects I made.</h2>
        </div>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} onOpen={setSelectedProject} />
        ))}
      </div>
      <dialog
        className="project-dialog"
        ref={dialogRef}
        aria-labelledby={selectedProject ? `project-dialog-title-${selectedProject.index}` : undefined}
        onClose={() => setSelectedProject(null)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            closeProjectDetails()
          }
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeProjectDetails()
        }}
      >
        {selectedProject && (
          <>
            <button
              className="project-dialog-close"
              type="button"
              onClick={closeProjectDetails}
              aria-label="Close project details"
            >
              ×
            </button>
            <div className="project-dialog-layout">
              <div className="project-dialog-content">
                <p className="project-dialog-type" style={{ color: 'var(--muted)' }}>
                  {selectedProject.type}
                </p>
                <h3 id={`project-dialog-title-${selectedProject.index}`}>{selectedProject.title}</h3>
                <p className="project-dialog-description">{selectedProject.description}</p>
                <h4>Built with</h4>
                <ul className="project-dialog-tags">
                  {selectedProject.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}

const contactEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getContactFieldError(name, value) {
  if (name === 'name' && !value.trim()) return 'Please enter your name.'
  if (name === 'email' && !value.trim()) return 'Please enter your email.'
  if (name === 'email' && !contactEmailPattern.test(value)) return 'Please enter a valid email address.'
  if (name === 'message' && !value.trim()) return 'Please enter a message.'
  return ''
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const error = getContactFieldError(name, value)
      const next = { ...current }
      if (error) next[name] = error
      else delete next[name]
      return next
    })
    setStatus('')
  }

  const handleBlur = (event) => {
    const { name, value } = event.target
    const error = getContactFieldError(name, value)
    setErrors((current) => {
      const next = { ...current }
      if (error) next[name] = error
      else delete next[name]
      return next
    })
  }

  const submitForm = (event) => {
    event.preventDefault()
    const nextErrors = Object.keys(form).reduce((current, name) => {
      const error = getContactFieldError(name, form[name])
      if (error) current[name] = error
      return current
    }, {})
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('Please correct the highlighted fields.')
      return
    }

    setStatus(`Thanks, ${form.name}! Your message is ready for review.`)
    setForm({ name: '', email: '', message: '' })
    setErrors({})
  }

  return (
    <section id="contact" className="section contact-section">
      <GlassBubbles />
      <div className="contact-copy">
        <p className="kicker">Get in touch</p>
        <h2>Let’s make something useful.</h2>
        <p>Have a work chance or a project idea? Send me a sample message.</p>
        <a href="mailto:nyllebarbosaaldiano@gmail.com">nyllebarbosaaldiano@gmail.com</a>
      </div>
      <form className="contact-form" onSubmit={submitForm} noValidate>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
          required
        />
        {errors.name && <p className="field-error" id="name-error" role="alert">{errors.name}</p>}

        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          required
        />
        {errors.email && <p className="field-error" id="email-error" role="alert">{errors.email}</p>}

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          required
        />
        {errors.message && <p className="field-error" id="message-error" role="alert">{errors.message}</p>}

        <button className="button button-primary" type="submit">Send message</button>
        <p className="form-status" role="status" aria-live="polite">{status}</p>
      </form>
    </section>
  )
}

function App() {
  const [theme, setTheme] = useState('light')
  const toggleTheme = () => setTheme((current) => current === 'light' ? 'dark' : 'light')

  return (
    <div className={`portfolio-app ${theme}`} id="main">
      <Header theme={theme} onThemeToggle={toggleTheme} />
      <main>
        <Home />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
