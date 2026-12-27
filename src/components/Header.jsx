import { useState } from 'react'
import { courses } from '../data/homepage.js'
import Icon from './Icon.jsx'
import logoImage from '../assets/logo.jpeg'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Courses', href: '#courses', dropdown: true },
  { label: 'Bootcamps', href: '#bootcamps', dropdown: true },
  { label: 'Live Classes', href: '#bootcamps' },
  { label: 'Resources', href: '#resources', dropdown: true },
  { label: 'About', href: '#why-vaixy' },
  { label: 'Contact', href: '#contact' },
]

export function Brand({ compact = false }) {
  return (
    <a className={`brand${compact ? ' brand-compact' : ''}`} href="#home" aria-label="VAIXY Academy home">
      <img className="brand-logo-image" src={logoImage} alt="" />
    </a>
  )
}

function SearchPanel({ onClose }) {
  const [query, setQuery] = useState('')
  const destinations = [
    ...courses.map((course) => ({ label: course.title, href: '#courses', detail: 'Course' })),
    { label: 'Upcoming bootcamps', href: '#bootcamps', detail: 'Live learning' },
    { label: 'Student learning portal', href: '#student-portal', detail: 'Learning experience' },
    { label: 'Learning resources', href: '#courses', detail: 'Resources' },
  ]
  const results = destinations.filter((item) =>
    `${item.label} ${item.detail}`.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <div className="search-panel">
      <label className="search-input-wrap">
        <Icon name="search" size={19} />
        <input
          autoFocus
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search courses and learning"
          aria-label="Search courses and learning"
        />
        <button className="icon-button search-close" type="button" onClick={onClose} aria-label="Close search">
          <Icon name="close" size={18} />
        </button>
      </label>
      <div className="search-results">
        {(query ? results : destinations.slice(0, 3)).map((item) => (
          <a href={item.href} key={item.label} onClick={onClose}>
            <span>{item.label}</span>
            <small>{item.detail}</small>
          </a>
        ))}
        {query && results.length === 0 && <p>No matching learning options. Try another search.</p>}
      </div>
    </div>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="header-inner page-width">
        <Brand />
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {links.map((link) => (
            <a href={link.href} key={link.label} onClick={closeMenu}>
              {link.label}
              {link.dropdown && <Icon name="chevron" size={12} />}
            </a>
          ))}
          <a className="mobile-login" href="#student-portal" onClick={closeMenu}>Student Login</a>
          <a className="mobile-cta" href="#courses" onClick={closeMenu}>Explore Courses</a>
        </nav>
        <div className="header-actions">
          <button
            className="icon-button search-toggle"
            type="button"
            aria-label={searchOpen ? 'Close search' : 'Search'}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
          >
            <Icon name={searchOpen ? 'close' : 'search'} size={19} />
          </button>
          <a className="login-link" href="#student-portal">Student Login</a>
          <button
            className="icon-button menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>
      {searchOpen && <SearchPanel onClose={() => setSearchOpen(false)} />}
    </header>
  )
}
