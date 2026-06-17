const stats = [
  { value: '250,000+', label: 'CHURCH MEMBERS' },
  { value: '1,200+', label: 'CONGREGATIONS' },
  { value: '400+', label: 'SCHOOLS' },
  { value: '22', label: 'PROVINCES REACHED' },
]

export default function Mission() {
  return (
    <section className="mission">
      <div className="container mission__inner">
        <div className="mission__text">
          <p className="label label--orange">OUR MISSION</p>
          <h2 className="mission__heading">
            To make disciples of all nations, baptising them in the name of the
            Father, Son, and Holy Spirit.
          </h2>
          <p className="mission__desc">
            PNGUM supports local churches, schools, hospitals, media ministries,
            and relief work so every province can encounter practical hope in
            Jesus.
          </p>
        </div>
        <div className="mission__stats">
          {stats.map((stat, index) => (
            <div key={stat.label} className="mission__stat">
              {index > 0 && <span className="mission__divider" aria-hidden="true" />}
              <div className="mission__stat-content">
                <span className="mission__stat-value">{stat.value}</span>
                <span className="mission__stat-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
