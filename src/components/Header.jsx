import { useState } from 'react'

const navLinks = [
  { label: 'Home', href: '#' },
  {
    label: 'Ministries',
    href: '#ministries',
    children: ['Education', 'Health & ADRA', 'Youth', 'Communication'],
  },
  { label: 'Resources', href: '#' },
  { label: 'Updates', href: '#updates' },
  { label: 'Giving', href: '#giving' },
  { label: 'Updates', href: '#updates' },
]

function Logo() {
  return (
    <a href="#" className="logo">
      <svg className="logo__icon" viewBox="0 0 40 48" aria-hidden="true">
        <path
          d="M20 4c-3 6-10 10-10 16a10 10 0 1 0 20 0c0-6-7-10-10-16z"
          fill="#e8751a"
        />
        <path
          d="M20 22v18M14 34h12"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <div className="logo__text">
        <span className="logo__title">PAPUA NEW GUINEA</span>
        <span className="logo__subtitle">Union Mission</span>
      </div>
    </a>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <Logo />

        <button
          type="button"
          className="header__toggle"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
          <ul className="header__links">
            {navLinks.map((link) => (
              <li
                key={`${link.label}-${link.href}`}
                className={link.children ? 'header__item--dropdown' : ''}
              >
                <a href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                  {link.children && <span className="header__arrow">▾</span>}
                </a>
                {link.children && (
                  <ul className="header__dropdown">
                    {link.children.map((item) => (
                      <li key={item}>
                        <a href="#ministries" onClick={() => setMenuOpen(false)}>
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <a href="#giving" className="btn btn--teal header__cta">
            Give Now
          </a>
        </nav>
      </div>
    </header>
  )
}
