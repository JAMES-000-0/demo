import { useState } from 'react'

const CTA_IMAGE =
  'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&w=1920&q=80'

const amounts = [10, 50, 250]

export default function CallToAction() {
  const [selected, setSelected] = useState(50)

  return (
    <section
      id="giving"
      className="cta"
      style={{ backgroundImage: `url(${CTA_IMAGE})` }}
    >
      <div className="cta__overlay" />
      <div className="container cta__content">
        <p className="label label--orange">SUPPORT THE MISSION</p>
        <h2 className="cta__heading">Partner With Us to Transform Lives in PNG</h2>
        <p className="cta__desc">
          Your gift supports church planting, Adventist schools, and health clinics
          across the islands — bringing practical hope and the gospel to every
          province.
        </p>
        <div className="cta__amounts">
          {amounts.map((amount) => (
            <button
              key={amount}
              type="button"
              className={`cta__amount ${selected === amount ? 'cta__amount--active' : ''}`}
              onClick={() => setSelected(amount)}
            >
              ${amount}
            </button>
          ))}
          <button type="button" className="btn btn--orange">
            GIVE NOW
          </button>
        </div>
      </div>
    </section>
  )
}
