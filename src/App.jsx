import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [isInvitationOpen, setInvitationOpen] = useState(false)
  const [introStage, setIntroStage] = useState('days')
  const [galleryIndex, setGalleryIndex] = useState(0)
  const introTimersRef = useRef([])
  const galleryTrackRef = useRef(null)

  const resortGallery = [
    { src: '/gallery/sitara-7.jpg', alt: 'Sitara Resort cottages and pool from above' },
    { src: '/gallery/sitara-8.jpg', alt: 'Sitara Resort cottages and pool beside the driveway' },
    { src: '/gallery/sitara-9.jpg', alt: 'Sitara Resort pool and cottages at dusk' },
    { src: '/gallery/sitara-6.jpg', alt: 'Sitara Resort pool with the outdoor dining area' },
    { src: '/gallery/sitara-3.jpg', alt: 'Sitara Resort cottages beside the pool' },
    { src: '/gallery/sitara-10.jpg', alt: 'Sitara Resort lobby with a chandelier' },
    { src: '/gallery/sitara-1.png', alt: 'Sitara Resort lounge with a sky-lit ceiling' },
    { src: '/gallery/sitara-2.png', alt: 'Sitara Resort hallway with warm lighting' },
  ]

  const handleOpenInvitation = () => {
    introTimersRef.current.forEach((timer) => window.clearTimeout(timer))
    introTimersRef.current = []
    setIntroStage('complete')
    setInvitationOpen(true)
  }

  const moveGallery = (direction) => {
    const nextIndex = (galleryIndex + direction + resortGallery.length) % resortGallery.length
    const track = galleryTrackRef.current
    if (track) {
      track.scrollTo({ left: nextIndex * track.clientWidth, behavior: 'smooth' })
    }
    setGalleryIndex(nextIndex)
  }

  useEffect(() => {
    introTimersRef.current = [
      window.setTimeout(() => setIntroStage('for'), 1300),
      window.setTimeout(() => setIntroStage('date'), 2600),
      window.setTimeout(() => {
        setIntroStage('complete')
        setInvitationOpen(true)
      }, 4400),
    ]

    return () => {
      introTimersRef.current.forEach((timer) => window.clearTimeout(timer))
      introTimersRef.current = []
    }
  }, [])

  useEffect(() => {
    const revealItems = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.15 },
    )

    revealItems.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [isInvitationOpen])

  return (
    <div className={`wedding-page ${isInvitationOpen ? 'invitation-visible' : ''}`}>

      <div className="ornament ornament-left" aria-hidden="true" />
      <div className="ornament ornament-right" aria-hidden="true" />

      <div className={`cover-stage ${isInvitationOpen ? 'opened' : ''}`}>
        <div className="gate gate-left">
          <div className="gate-ornament">
            <span>ॐ</span>
          </div>
        </div>
        <div className="gate gate-right">
          <div className="gate-ornament">
            <span>ॐ</span>
          </div>
        </div>

        <div className="cover-card">
          <div className="sacred-mark" aria-hidden="true">
            ॐ
          </div>
          <p className="wedding-badge">शुभ विवाह</p>
          <div className="intro-sequence" aria-live="polite" aria-label="Wedding countdown introduction">
            <p className={`intro-line intro-days ${introStage === 'days' ? 'is-visible' : ''}`}>
              <strong>{Math.max(0, Math.ceil((new Date(2027, 1, 6) - new Date()) / 86400000))}</strong> <span>days</span>
            </p>
            <p className={`intro-line intro-for ${introStage === 'for' ? 'is-visible' : ''}`}>
              for
            </p>
            <p className={`intro-line intro-date ${introStage === 'date' ? 'is-visible' : ''}`}>
              6 February 2027
            </p>
          </div>
          <p className="cover-signature">Rijul <span>&amp;</span> Vanshika</p>
          <p className="cover-copy">
            A celebration of love, blessings, tradition and togetherness.
          </p>
          <button type="button" onClick={handleOpenInvitation}>
            Open Invitation
          </button>
        </div>
      </div>

      <div className={`invitation-shell ${isInvitationOpen ? 'revealed' : ''}`}>
        <nav className="site-nav" aria-label="Wedding sections">
          <div className="nav-sections">
            <a href="#save-the-date">Save the date</a>
            <a href="#invitation">Invitation</a>
            <a href="#location">Location</a>
            <a href="#events">Events</a>
            <a href="#attire">Attire</a>
            <a href="#gallery">Gallery</a>
          </div>
          <a
            className="whatsapp-link"
            href="https://chat.whatsapp.com/LEJxewC9WWV888yfmDpe7l"
            target="_blank"
            rel="noreferrer"
            aria-label="Join the WhatsApp group (opens in a new tab)"
          >
            <svg className="whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.25a9.75 9.75 0 0 0-8.42 14.67L2.25 21.75l5-1.3A9.75 9.75 0 1 0 12 2.25Zm0 1.7a8.05 8.05 0 0 1 6.98 12.07l-.24.4.74 2.82-2.88-.75-.37.22A8.05 8.05 0 1 1 12 3.95Zm-3.1 4.2c-.2 0-.52.08-.8.38-.28.3-1.08 1.05-1.08 2.57s1.1 2.98 1.25 3.18c.15.2 2.12 3.4 5.25 4.63 2.6 1.02 3.13.82 3.7.77.56-.05 1.8-.73 2.05-1.43.25-.7.25-1.3.18-1.43-.08-.12-.28-.2-.58-.35-.3-.15-1.8-.9-2.08-1-.28-.1-.48-.15-.68.15-.2.3-.78 1-.95 1.2-.18.2-.35.23-.65.08-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.63-.94-2.23-.24-.57-.5-.5-.68-.5Z" />
            </svg>
            <span>Join WhatsApp group</span>
          </a>
        </nav>

        <header className="site-header" aria-label="Jain blessings">
          <p>ॐ महावीराय नमः</p>
          <div className="mahavira-strip-art">
            <img src="/mahavira-bhagwan-cropped.png" alt="Mahaveer Bhagwan seated in meditation" />
          </div>
          <p>जय जिनेन्द्र</p>
        </header>

        <header className="hero-shell" id="save-the-date">
          <div className="video-hero reveal" style={{ animationDelay: '0.12s' }}>
            <div className="video-frame">
              <video
                className="video-backdrop"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label="Rijul and Vanshika wedding video"
              >
                <source src="/VID-20261030-WA0043.mp4" type="video/mp4" />
              </video>
              <div className="video-overlay" aria-hidden="true" />
              <div className="video-message">
                <h1 className="save-date-title">Save the date</h1>
                <h2 className="save-date-dates">
                  6th &amp; 7th February 2027 <span>Saturday &amp; Sunday</span>
                </h2>
                <p className="save-date-message">
                  We would love to celebrate with you on our special weekend.
                </p>
              </div>
            </div>
          </div>

          <div className="invite-stage reveal" id="invitation" style={{ animationDelay: '0.3s' }}>
            <div className="invitation-card">
              <div className="card-face card-front">
                <div className="card-badge">Wedding Invitation</div>
                <div className="sacred-mark small" aria-hidden="true">
                  ॐ
                </div>
                <h2>Rijul Jain</h2>
                <p className="card-family-line">S/o Mrs. Rekha Jain and Shailesh Jain<br />Brother of Sanchiti Jain</p>
                <div className="floral-divider" aria-hidden="true">
                  <span className="ornament-left">✦</span>
                  <span className="ornament-center">❀</span>
                  <span className="ornament-right">✦</span>
                </div>
                <h2>Vanshika Badkur</h2>
                <p className="card-family-line">D/o Mrs. Megha Badkur and Sandeep Badkur<br />Sister of Lakshya Badkur</p>
                <p className="invite-line">The Amritshree &amp; Badkur family warmly invite you to celebrate the wedding of Rijul &amp; Vanshika.</p>
              </div>

              <div className="card-face card-back">
                <div className="back-top">Wedding Celebration</div>
                <div className="names-panel">
                  <div className="name-block">
                    <span className="label">Groom</span>
                    <strong>Rijul Jain</strong>
                    <small>S/o Mrs. Rekha Jain<br />and Shailesh Jain</small>
                    <small>Brother of Sanchiti Jain</small>
                  </div>
                  <div className="divider">&amp;</div>
                  <div className="name-block">
                    <span className="label">Bride</span>
                    <strong>Vanshika Badkur</strong>
                    <small>D/o Mrs. Megha Badkur<br />and Sandeep Badkur</small>
                    <small>Sister of Lakshya Badkur</small>
                  </div>
                </div>

                <p className="invite-line">The Amritshree &amp; Badkur family warmly invite you to celebrate the wedding of Rijul &amp; Vanshika.</p>

                <div className="event-row">
                  <span>Haldi</span>
                  <span>Sangeet • Celebration</span>
                </div>
                <div className="event-row">
                  <span>Wedding</span>
                  <span>Reception</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="content">
          <section className="location-section reveal" id="location">
            <div className="section-heading location-heading">
              <p className="eyebrow dark">Your way to Bhojpur</p>
              <h2>Bhopal - Sitara Resort</h2>
              <p className="location-lede">
                Our celebration takes place at <strong>Sitara Resort</strong>, a peaceful retreat near
                <strong> Bhojpur Mandir</strong>, Bhopal, Madhya Pradesh.
              </p>
            </div>

            <div className="location-grid">
              <article className="venue-card">
                <span className="location-kicker">Wedding venue</span>
                <h3>Sitara Resort</h3>
                <p>Near Bhojpur Mandir<br />Bhopal, Madhya Pradesh</p>
                <div className="venue-ornament" aria-hidden="true">✦</div>
                <a
                  className="location-button"
                  href="https://maps.app.goo.gl/DWZGKaQjptPvCqv36"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open venue in Google Maps <span aria-hidden="true">↗</span>
                </a>
                <p className="venue-note">Save the live map before you leave for Bhopal.</p>
              </article>

              <div className="location-map-card">
                <div className="map-heading">
                  <div>
                    <span className="location-kicker">Guest orientation map</span>
                    <h3>Bhopal → Bhojpur</h3>
                  </div>
                  <span className="map-scale">Not to scale</span>
                </div>
                <svg
                  className="guest-map"
                  viewBox="0 0 720 440"
                  role="img"
                  aria-label="Orientation map showing Sitara Resort, Bhojeshwar Mahadev Temple, Bhojpur Jain Temple, Raja Bhoj Airport, Bhopal Junction and Rani Kamlapati railway station"
                >
                  <defs>
                    <linearGradient id="map-wash" x1="0" x2="1" y1="0" y2="1">
                      <stop offset="0" stopColor="#fbf5ec" />
                      <stop offset="1" stopColor="#efe0d2" />
                    </linearGradient>
                    <pattern id="map-grid" width="34" height="34" patternUnits="userSpaceOnUse">
                      <path d="M 34 0 L 0 0 0 34" fill="none" stroke="#a6742a" strokeOpacity="0.12" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="720" height="440" rx="22" fill="url(#map-wash)" />
                  <rect x="12" y="12" width="696" height="416" rx="18" fill="url(#map-grid)" />
                  <path className="map-water" d="M510 0 C485 80 548 118 500 177 C462 226 516 279 493 345 C477 382 500 417 520 440 L720 440 L720 0 Z" />
                  <path className="map-road map-road-main" d="M70 82 C115 110 132 136 150 160 C220 188 292 218 360 235 S450 200 535 160" />
                  <path className="map-road map-road-secondary" d="M82 145 C130 150 176 170 235 192 S315 222 360 235 S455 278 570 322" />
                  <path className="map-road map-road-secondary" d="M170 350 C230 320 285 270 360 235 S452 180 520 160" />
                  <path className="map-road map-road-secondary" d="M351 234 C398 265 426 314 448 390" />
                  <path className="map-route" d="M360 235 L520 160 M360 235 L535 300 M360 235 L145 160 M360 235 L95 98 M360 235 L175 350" />
                  <text className="map-city" x="44" y="54">BHOPAL</text>
                  <text className="map-area" x="562" y="404">BHOJPUR</text>
                  <g className="map-compass" transform="translate(650 350)">
                    <circle r="22" />
                    <path d="M0-15 L5 5 L0 2 L-5 5 Z" />
                    <text x="-3" y="-28">N</text>
                  </g>
                  <g className="map-marker venue" transform="translate(360 235)">
                    <circle r="18" />
                    <path d="M0-8 L7-1 L5 8 L-5 8 L-7-1 Z" />
                    <text x="25" y="4">Sitara Resort</text>
                    <text className="map-distance" x="25" y="20">wedding venue</text>
                  </g>
                  <g className="map-marker temple" transform="translate(520 160)">
                    <circle r="13" />
                    <text x="20" y="3">Bhojeshwar Mahadev</text>
                    <text className="map-distance" x="20" y="19">4.5 km</text>
                  </g>
                  <g className="map-marker temple" transform="translate(535 300)">
                    <circle r="13" />
                    <text x="20" y="3">Bhojpur Jain Mandir</text>
                    <text className="map-distance" x="20" y="19">5.4 km</text>
                  </g>
                  <g className="map-marker transit" transform="translate(145 160)">
                    <circle r="11" />
                    <text x="18" y="3">Bhopal Junction</text>
                    <text className="map-distance" x="18" y="19">26 km</text>
                  </g>
                  <g className="map-marker transit" transform="translate(175 350)">
                    <circle r="11" />
                    <text x="18" y="3">Rani Kamlapati</text>
                    <text className="map-distance" x="18" y="19">20 km</text>
                  </g>
                  <g className="map-marker transit" transform="translate(95 98)">
                    <circle r="11" />
                    <text x="18" y="3">Raja Bhoj Airport</text>
                    <text className="map-distance" x="18" y="19">37 km</text>
                  </g>
                </svg>
                <div className="map-legend" aria-label="Map legend">
                  <span><i className="legend-dot venue-dot" /> Venue</span>
                  <span><i className="legend-dot temple-dot" /> Temple</span>
                  <span><i className="legend-dot transit-dot" /> Arrival point</span>
                </div>
              </div>
            </div>

            <div className="arrival-grid">
              <article className="arrival-card">
                <span className="arrival-icon" aria-hidden="true">✈</span>
                <div>
                  <span className="location-kicker">Arriving by air</span>
                  <h3>Raja Bhoj Airport</h3>
                  <p><strong>37 km</strong> to the resort</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=Raja+Bhoj+Airport+Bhopal" target="_blank" rel="noreferrer">Get airport directions ↗</a>
                </div>
              </article>
              <article className="arrival-card">
                <span className="arrival-icon" aria-hidden="true">⌁</span>
                <div>
                  <span className="location-kicker">Main railway station</span>
                  <h3>Bhopal Junction</h3>
                  <p><strong>26 km</strong> to the resort</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=Bhopal+Junction+railway+station" target="_blank" rel="noreferrer">Get station directions ↗</a>
                </div>
              </article>
              <article className="arrival-card">
                <span className="arrival-icon" aria-hidden="true">⌁</span>
                <div>
                  <span className="location-kicker">Alternative railway station</span>
                  <h3>Rani Kamlapati</h3>
                  <p><strong>20 km</strong> to the resort</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=Rani+Kamlapati+railway+station+Bhopal" target="_blank" rel="noreferrer">Get station directions ↗</a>
                </div>
              </article>
            </div>

            <div className="temple-notes">
              <article className="temple-note">
                <span className="location-kicker">A nearby heritage stop</span>
                <h3><a href="https://raisen.nic.in/en/tourist-place/bhojeshwar-temple-ancient-shiva-temple-with-largest-shiva-lingam/" target="_blank" rel="noreferrer">Bhojeshwar Mahadev Temple</a></h3>
                <p>An 11th-century Shiva temple commissioned under Raja Bhoj, famed for its monumental single-stone Shiva lingam.</p>
                <a className="temple-map-link" href="https://www.google.com/maps/search/?api=1&query=Bhojeshwar+Mahadev+Temple+Bhojpur" target="_blank" rel="noreferrer">Open temple location ↗</a>
              </article>
              <article className="temple-note">
                <span className="location-kicker">A nearby Jain pilgrimage</span>
                <h3><a href="https://jainmandirbhojpur.com/history.html" target="_blank" rel="noreferrer">Bhojpur Jain Mandir</a></h3>
                <p>Shri Digamber Jain Atishay Kshetra Shantinagar is an 11th-century site with a 22.5-ft Shantinath image and a 1100–1101 inscription.</p>
                <a className="temple-map-link" href="https://www.google.com/maps/search/?api=1&query=Bhojpur+Jain+Mandir+Shantinagar" target="_blank" rel="noreferrer">Open temple location ↗</a>
              </article>
            </div>

            <aside className="travel-alert">
              <span className="travel-alert-icon" aria-hidden="true">!</span>
              <div>
                <span className="location-kicker">A little extra time, please</span>
                <p>Metro work may slow traffic near <strong>Bhopal Junction Railway Station</strong>. Allow extra time and be prepared to walk a short distance from the drop-off.</p>
              </div>
            </aside>
          </section>

          <section className="schedule reveal" id="events">
            <div className="section-heading">
              <p className="eyebrow">Celebrate with us</p>
              <h2>Event Schedule</h2>
            </div>

            <div className="event-bento" aria-label="Wedding event schedule">
              <article className="event-day event-day-left">
                <header className="event-day-header">
                  <span className="event-day-label">Saturday</span>
                  <h3>6th Feb <span>2027</span></h3>
                </header>
                <div className="event-list">
                  <div className="event-item">
                    <time>12 PM</time>
                    <div><h4>Haldi</h4><p>Carnival Theme</p></div>
                  </div>
                  <div className="event-item">
                    <time>3 PM</time>
                    <div><h4>Maayra</h4></div>
                  </div>
                  <div className="event-item">
                    <time>7 PM</time>
                    <div><h4>Sangeet</h4></div>
                  </div>
                </div>
              </article>

              <article className="event-day event-day-right">
                <header className="event-day-header">
                  <span className="event-day-label">Sunday</span>
                  <h3>7th Feb <span>2027</span></h3>
                </header>
                <div className="event-list">
                  <div className="event-item">
                    <time>9 AM</time>
                    <div><h4>Baarat</h4></div>
                  </div>
                  <div className="event-item">
                    <time>11 AM</time>
                    <div><h4>Phere</h4></div>
                  </div>
                  <div className="event-item">
                    <time>1 PM</time>
                    <div><h4>Varmaala <span>&amp; Reception</span></h4></div>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <section className="dress-code reveal" id="attire">
            <div className="section-heading center">
              <p className="eyebrow">Dress Theme</p>
              <h2>Festive Attire</h2>
            </div>

            <div className="attire-note" role="note">
              <span className="attire-note-mark" aria-hidden="true">✦</span>
              <ul>
                <li>Consider this a suggestion, not a mandatory dress code.</li>
                <li>The only mandatory thing is your presence.</li>
                <li>You’ll rock whatever you wear.</li>
              </ul>
            </div>

            <div className="attire-bento">
              <article className="attire-card attire-card-haldi">
                <span className="attire-card-kicker">Day celebration</span>
                <h3>Haldi <span>(Carnival Theme)</span></h3>
                <p className="attire-card-theme">Shades of blue</p>
                <p>It’s a day event, so light colours will look lovely. Come bright, breezy, and ready for the celebrations.</p>
              </article>

              <article className="attire-card attire-card-sangeet">
                <span className="attire-card-kicker">Evening celebration</span>
                <h3>Sangeet</h3>
                <p className="attire-card-theme">Dark shades, big party energy</p>
                <p>Black, dark blue, tuxedo, or kurta pyjama—anything works. It gets cold at night, so please plan a warm layer. And saying no to dance is not allowed!</p>
              </article>

              <article className="attire-card attire-card-wedding">
                <span className="attire-card-kicker">Day celebration</span>
                <h3>Baarat. Phere. Reception.</h3>
                <p className="attire-card-theme">Light colours and Indian tradition</p>
                <p>Wear a Sherwani, Bandhgala, Kurta Pyjama, or another traditional favourite. Let’s be proud of our Indian culture together.</p>
              </article>
            </div>
          </section>

          <section className="resort-gallery reveal" id="gallery">
            <div className="section-heading center">
              <p className="eyebrow">Gallery</p>
              <h2>Sitara Resort</h2>
              <p className="gallery-lede">A little look at where we’ll celebrate together.</p>
            </div>

            <div className="gallery-carousel" aria-label="Sitara Resort gallery">
              <button
                type="button"
                className="gallery-arrow"
                onClick={() => moveGallery(-1)}
                aria-label="Previous Sitara Resort photo"
              >
                <span aria-hidden="true">←</span>
              </button>

              <div
                className="gallery-frame"
                ref={galleryTrackRef}
                onScroll={(event) => {
                  const width = event.currentTarget.clientWidth
                  if (!width) return
                  const nextIndex = Math.round(event.currentTarget.scrollLeft / width)
                  if (nextIndex !== galleryIndex) setGalleryIndex(nextIndex)
                }}
              >
                <div className="gallery-track">
                  {resortGallery.map((photo) => (
                    <figure
                      className="gallery-slide"
                      key={photo.src}
                      style={{ backgroundImage: `url("${photo.src}")` }}
                    >
                      <img src={photo.src} alt={photo.alt} />
                    </figure>
                  ))}
                </div>
                <span className="gallery-count" aria-live="polite">
                  {galleryIndex + 1} / {resortGallery.length}
                </span>
              </div>

              <button
                type="button"
                className="gallery-arrow"
                onClick={() => moveGallery(1)}
                aria-label="Next Sitara Resort photo"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>

            <div className="gallery-dots" aria-label="Choose a Sitara Resort photo">
              {resortGallery.map((photo, index) => (
                <button
                  type="button"
                  className={`gallery-dot ${index === galleryIndex ? 'is-active' : ''}`}
                  key={photo.src}
                  onClick={() => moveGallery(index - galleryIndex)}
                  aria-label={`Show Sitara Resort photo ${index + 1}`}
                  aria-current={index === galleryIndex ? 'true' : undefined}
                />
              ))}
            </div>
          </section>

        </main>
      </div>
    </div>
  )
}

export default App
