import { useEffect, useState } from 'react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ]

  const closeMenu = () => setIsOpen(false)

  useEffect(() => {
    const sections = links
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)

    let frame = 0
    const updateActiveSection = () => {
      if (frame) return

      frame = window.requestAnimationFrame(() => {
        const marker = window.innerHeight * 0.3
        const currentSection = sections.find((section) => {
          const bounds = section.getBoundingClientRect()
          return bounds.top <= marker && bounds.bottom > marker
        })

        if (currentSection) setActiveSection(currentSection.id)
        frame = 0
      })
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <nav className="navigation" aria-label="Main navigation">
      <button
        className="menu-toggle"
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="main-menu"
      >
        <span className="sr-only">Toggle navigation</span>
        <span></span><span></span><span></span>
      </button>
      <ul id="main-menu" className={isOpen ? 'nav-list is-open' : 'nav-list'}>
        {links.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={closeMenu}
              className={activeSection === id ? 'active' : undefined}
              aria-current={activeSection === id ? 'location' : undefined}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}