import { useState } from 'react'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Courses', to: '/courses' },
  { label: 'About', to: '/about' },
  { label: 'Students', to: '/students' },
  { label: 'Contact', to: '/contact' },
]

function Navbar() {
  const [path, setPath] = useState(window.location.pathname)

  function navigate(event, to) {
    event.preventDefault()
    window.history.pushState({}, '', to)
    setPath(to)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  return (
    <nav className="navbar" aria-label="Main navigation">
      <a className="navbar-brand" href="/" onClick={(event) => navigate(event, '/')}>Internship</a>
      <ul className="navbar-links">
        {links.map((link) => (
          <li key={link.to}>
            <a
              className={path === link.to ? 'nav-link active' : 'nav-link'}
              href={link.to}
              onClick={(event) => navigate(event, link.to)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar
