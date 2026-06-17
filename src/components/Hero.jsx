const HERO_IMAGE =
  'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&w=1920&q=80'

export default function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${HERO_IMAGE})` }}
    >
      <div className="hero__overlay" />
      <div className="container hero__content">
        <p className="label label--orange">SEVENTH-DAY ADVENTIST CHURCH - PAPUA NEW GUINEA UNION MISSION</p>
        <h1 className="hero__title">
          Serving God&apos;s People
          <span className="hero__title-accent">Across the Islands</span>
        </h1>
        <p className="hero__desc">
          Proclaiming the everlasting gospel through worship, education, health,
          media, and community service across Papua New Guinea and the Pacific
          Islands.
        </p>
        <div className="hero__actions">
          <a href="#ministries" className="btn btn--orange">
            OUR MINISTRIES
          </a>
          <a href="#updates" className="btn btn--outline-white">
            LATEST UPDATES
          </a>
        </div>
      </div>
    </section>
  )
}
