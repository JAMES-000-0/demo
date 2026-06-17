const ministries = [
  {
    name: 'Bible Study',
    description:
      "Discover God's word through guided studies and resources for every age.",
    image:
      'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=600&q=80',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    name: 'Hope Channel',
    description:
      'Watch inspiring programs and share the gospel through media across PNG.',
    image:
      'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=600&q=80',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="7" width="20" height="15" rx="2" />
        <path d="M17 2l-5 5-5-5" />
      </svg>
    ),
  },
  {
    name: 'ADRA PNG',
    description:
      'Humanitarian relief, disaster response, and community development.',
    image:
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    name: 'Education',
    description:
      'Adventist schools nurturing faith, character, and academic excellence.',
    image:
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c0 2 4 3 6 3s6-1 6-3v-5" />
      </svg>
    ),
  },
  {
    name: 'Youth Ministries',
    description:
      'Empowering young people to lead, serve, and grow in Christ.',
    image:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    name: 'Evangelism',
    description:
      'Church planting, outreach campaigns, and public evangelism.',
    image:
      'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=600&q=80',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3M8 22h8" />
      </svg>
    ),
  },
]

export default function Ministries() {
  return (
    <section id="ministries" className="ministries">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="label label--orange">WHAT WE DO</p>
            <h2 className="section-heading">Our Ministries</h2>
          </div>
          <a href="#" className="link-arrow">
            View all ministries →
          </a>
        </div>

        <div className="ministries__grid">
          {ministries.map((ministry) => (
            <article key={ministry.name} className="ministry-card">
              <div
                className="ministry-card__image"
                style={{ backgroundImage: `url(${ministry.image})` }}
                role="img"
                aria-label={`${ministry.name} ministry`}
              >
                <div className="ministry-card__overlay">
                  <span className="ministry-card__icon">{ministry.icon}</span>
                  <h3 className="ministry-card__name">{ministry.name}</h3>
                </div>
              </div>
              <div className="ministry-card__body">
                <p>{ministry.description}</p>
                <a href="#" className="link-arrow">
                  Learn More →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
