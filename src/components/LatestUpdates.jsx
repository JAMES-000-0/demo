const newsItems = [
  {
    category: 'Evangelism',
    categoryClass: 'tag--orange',
    date: 'March 12, 2026',
    title: 'Island-wide evangelism series launches in New Ireland',
    summary:
      'Church members across the province gather for a three-week gospel outreach program reaching coastal and inland communities.',
  },
  {
    category: 'Education',
    categoryClass: 'tag--blue',
    date: 'March 8, 2026',
    title: 'New classroom block opens at Kabiufa Adventist Secondary',
    summary:
      'Students and teachers celebrate the opening of six new classrooms, expanding capacity for Adventist education in the highlands.',
  },
  {
    category: 'ADRA',
    categoryClass: 'tag--red',
    date: 'March 3, 2026',
    title: 'Relief supplies distributed after flooding in Morobe',
    summary:
      'ADRA PNG teams deliver food, clean water, and shelter materials to families affected by recent flooding along the Markham River.',
  },
]

const videos = [
  {
    title: 'What Do Adventists Believe?',
    image:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
    large: true,
  },
  {
    title: 'The Remnant and its Mission',
    image:
      'https://images.unsplash.com/photo-1478737270729-0811521106ca?auto=format&fit=crop&w=400&q=80',
    large: false,
  },
  {
    title: 'Adventist Church in Solidarity',
    image:
      'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=400&q=80',
    large: false,
  },
]

function PlayButton() {
  return (
    <span className="play-btn" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  )
}

export default function LatestUpdates() {
  const featuredVideo = videos.find((v) => v.large)
  const smallVideos = videos.filter((v) => !v.large)

  return (
    <section id="updates" className="updates">
      <div className="container">
        <p className="label label--orange">MEDIA &amp; UPDATES</p>
        <h2 className="section-heading">Latest from PNGUM</h2>

        <div className="updates__grid">
          <div className="updates__news">
            <h3 className="updates__subheading">News &amp; Announcements</h3>
            <ul className="news-list">
              {newsItems.map((item) => (
                <li key={item.title} className="news-item">
                  <span className={`tag ${item.categoryClass}`}>{item.category}</span>
                  <time className="news-item__date">{item.date}</time>
                  <h4 className="news-item__title">{item.title}</h4>
                  <p className="news-item__summary">{item.summary}</p>
                </li>
              ))}
            </ul>
            <a href="#" className="link-arrow">
              All news →
            </a>
          </div>

          <div className="updates__videos">
            <h3 className="updates__subheading">Featured Videos</h3>
            <article
              className="video-card video-card--large"
              style={{ backgroundImage: `url(${featuredVideo.image})` }}
              role="img"
              aria-label={`Video: ${featuredVideo.title}`}
            >
              <PlayButton />
              <p className="video-card__title">{featuredVideo.title}</p>
            </article>
            <div className="updates__video-row">
              {smallVideos.map((video) => (
                <article
                  key={video.title}
                  className="video-card"
                  style={{ backgroundImage: `url(${video.image})` }}
                  role="img"
                  aria-label={`Video: ${video.title}`}
                >
                  <PlayButton />
                  <p className="video-card__title">{video.title}</p>
                </article>
              ))}
            </div>
            <a href="#" className="link-arrow">
              View all videos on Hope Channel →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
