const footerLinks = {
  ABOUT: ['Who We Are', 'Leadership', 'History', 'Annual Report'],
  MINISTRIES: ['Education', 'Health & ADRA', 'Youth', 'Communication'],
  CONNECT: ['Find a Church', 'Events Calendar', 'Prayer Requests', 'Contact Us'],
}

function Logo() {
  return (
    <div className="footer__logo">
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
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo />
          <p className="footer__desc">
            The Papua New Guinea Union Mission of the Seventh-day Adventist Church
            is committed to proclaiming the everlasting gospel, nurturing believers,
            and serving communities across Papua New Guinea and the Pacific Islands.
          </p>
        </div>

        <div className="footer__links">
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading} className="footer__column">
              <h4 className="footer__heading">{heading}</h4>
              <ul>
                {links.map((link) => (
                  <li key={link}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Papua New Guinea Union Mission. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
