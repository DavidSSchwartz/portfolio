import * as React from "react"
import { Link } from "gatsby"
import { Helmet } from "react-helmet"

import Seo from "../components/seo"
import "../components/websites.css"

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const WHATSAPP =
  "https://wa.me/972587853590?text=Hi%20David%2C%20I%27d%20like%20to%20talk%20about%20a%20website."
const EMAIL = "schwartzdavid2@gmail.com"

// Each client makeover gets one entry. The first one is shown in full.
const MAKEOVERS = [
  {
    label: "Website makeover",
    name: "Soulful",
    nameAccent: "Passage",
    about: "End-of-life doula training, run by Chanie Mandel.",
    url: "https://soulfulpassage.com/",
    before: { desktop: "/websites/soulful-before.jpg", phone: "/websites/soulful-before-phone.jpg" },
    after: { desktop: "/websites/soulful-after.jpg", phone: "/websites/soulful-after-phone.jpg" },
    video: "/websites/soulful-passage-makeover.mp4",
    poster: "/websites/soulful-passage-makeover-poster.jpg",
    beforePoints: ["Everything hidden behind tabs"],
    afterPoints: [
      "A calm, clear first impression",
      "Real faces, real community",
      "Built for the phone in your hand",
    ],
    // Chanie's words go here once she sends them: { text: "...", by: "Chanie Mandel" }.
    // Nothing shows while it's null.
    quote: null,
  },
]

const INCLUDED = [
  { title: "A design made for your work", text: "Built from scratch around what you do, not a template." },
  { title: "Clear wording", text: "Your content edited so it reads cleanly and gets to the point." },
  { title: "Made for phones", text: "Most visitors arrive on a phone, so every page is designed for one." },
  { title: "Easy to reach you", text: "Registration, contact forms or WhatsApp, whichever suits your work." },
  { title: "Live on your domain", text: "Hosting set up and your address moved over, ready to share." },
]

const STEPS = [
  { title: "We talk", text: "What you do, who it’s for, and what your current site isn’t doing." },
  { title: "You see designs", text: "You choose a direction before anything is final." },
  { title: "I build it", text: "You review it as it comes together and ask for changes." },
  { title: "It goes live", text: "On your domain, ready to share." },
]

const OTHER_SITES = [
  { name: "Anglo Tutors", host: "anglotutors.com", url: "https://anglotutors.com", image: "/ai-era/anglotutors.jpg" },
  { name: "Our Legacy Projects", host: "ourlegacyprojects.com", url: "https://ourlegacyprojects.com", image: "/ai-era/ourlegacyprojects.jpg" },
  { name: "Kindred Seekers", host: "kindredseekers.com", url: "https://kindredseekers.com", image: "/ai-era/kindredseekers.jpg" },
  { name: "Consciousness Coaching", host: "meditationguidance.com", url: "https://www.meditationguidance.com", image: "/ai-era/meditationguidance.jpg" },
  { name: "LastMileDev", host: "lastmiledevai.com", url: "https://www.lastmiledevai.com", image: "/ai-era/lastmiledevai.jpg" },
]

/* ------------------------------------------------------------------ */
/*  Before / after slider                                              */
/* ------------------------------------------------------------------ */

const Compare = ({ before, after, name }) => {
  const [pos, setPos] = React.useState(50)
  const boxRef = React.useRef(null)
  const dragging = React.useRef(false)

  const moveTo = clientX => {
    const box = boxRef.current.getBoundingClientRect()
    const p = ((clientX - box.left) / box.width) * 100
    setPos(Math.min(100, Math.max(0, p)))
  }

  return (
    <div
      className="ws-compare"
      ref={boxRef}
      style={{ "--pos": `${pos}%` }}
      onPointerDown={e => {
        dragging.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
        moveTo(e.clientX)
      }}
      onPointerMove={e => dragging.current && moveTo(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <picture className="ws-compare-after">
        <source media="(max-width: 700px)" srcSet={after.phone} />
        <img src={after.desktop} alt={`${name} after the makeover`} draggable="false" />
      </picture>
      <picture className="ws-compare-before">
        <source media="(max-width: 700px)" srcSet={before.phone} />
        <img src={before.desktop} alt={`${name} before the makeover`} draggable="false" />
      </picture>
      <span className="ws-compare-tag ws-compare-tag-before">Before</span>
      <span className="ws-compare-tag ws-compare-tag-after">After</span>
      <span className="ws-compare-handle" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
        </svg>
      </span>
      <input
        className="ws-compare-range"
        type="range"
        min="0"
        max="100"
        value={Math.round(pos)}
        onChange={e => setPos(Number(e.target.value))}
        aria-label="Drag to compare before and after"
      />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Video in a phone frame: plays muted while on screen                */
/* ------------------------------------------------------------------ */

const PhoneVideo = ({ src, poster, label }) => {
  const ref = React.useRef(null)

  React.useEffect(() => {
    const video = ref.current
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.5 }
    )
    io.observe(video)
    return () => io.disconnect()
  }, [])

  return (
    <div className="ws-phone">
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        controls
        preload="metadata"
        aria-label={label}
      />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Small pieces                                                       */
/* ------------------------------------------------------------------ */

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.5 12a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.2-4.3A8.5 8.5 0 1 1 20.5 12z" />
    <path d="M9.3 8.4c.3-.4.8-.4 1 0l.7 1.4c.1.3 0 .6-.2.8l-.5.5a5 5 0 0 0 2.6 2.6l.5-.5c.2-.2.5-.3.8-.2l1.4.7c.4.2.4.7 0 1-.7.7-1.7 1-2.6.6a8 8 0 0 1-4.3-4.3c-.4-.9-.1-1.9.6-2.6z" />
  </svg>
)

const Reveal = ({ as: Tag = "div", className = "", children, ...rest }) => {
  const ref = React.useRef(null)
  React.useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("ws-in")
          io.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`ws-reveal ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

const WebsitesPage = () => {
  const m = MAKEOVERS[0]

  return (
    <div className="ws">
      <Seo
        title="Websites, designed and built"
        description="Website design and makeovers by David Schwartz. See the Soulful Passage before and after."
      />
      <Helmet>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600&display=swap"
        />
      </Helmet>

      <header className="ws-bar">
        <Link to="/" className="ws-bar-name">
          <span className="ws-mark" aria-hidden="true">
            D
          </span>
          David Schwartz
        </Link>
        <a className="ws-btn ws-btn-small" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          Message me
        </a>
      </header>

      <div className="ws-stage">
      <section className="ws-hero">
        <p className="ws-eyebrow">David Schwartz</p>
        <h1 className="ws-h1">
          Websites, <span className="ws-outline">designed</span> and <em>built.</em>
        </h1>
        <p className="ws-lead">
          New websites, and makeovers of ones that no longer do your work justice. For small
          businesses, practices and courses.
        </p>
        <div className="ws-actions">
          <a className="ws-btn" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            Message me on WhatsApp
          </a>
          <a className="ws-btn ws-btn-ghost" href="#makeover">
            See a makeover
          </a>
        </div>
      </section>

      <section className="ws-makeover" id="makeover">
        <Reveal className="ws-makeover-head">
          <p className="ws-pill">{m.label}</p>
          <h2 className="ws-h2">
            {m.name} <em>{m.nameAccent}</em>
          </h2>
          <p className="ws-sub">{m.about}</p>
        </Reveal>

        <Reveal className="ws-makeover-show">
          <Compare before={m.before} after={m.after} name={`${m.name} ${m.nameAccent}`} />
          <PhoneVideo src={m.video} poster={m.poster} label={`${m.name} ${m.nameAccent} makeover video`} />
        </Reveal>

        <Reveal className="ws-points">
          <div className="ws-points-col ws-points-before">
            <p className="ws-points-title">Before</p>
            <ul>
              {m.beforePoints.map(p => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div className="ws-points-col ws-points-after">
            <p className="ws-points-title">After</p>
            <ul>
              {m.afterPoints.map(p => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <a className="ws-visit" href={m.url} target="_blank" rel="noopener noreferrer">
            Visit soulfulpassage.com <span aria-hidden="true">→</span>
          </a>
        </Reveal>

        {m.quote && (
          <Reveal as="figure" className="ws-quote">
            <blockquote>{m.quote.text}</blockquote>
            <figcaption>{m.quote.by}</figcaption>
          </Reveal>
        )}
      </section>
      </div>

      <section className="ws-section">
        <Reveal as="h2" className="ws-h2 ws-center">
          What you <em>get</em>
        </Reveal>
        <ul className="ws-included">
          {INCLUDED.map((it, i) => (
            <Reveal as="li" key={it.title} style={{ "--i": i }}>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="ws-section ws-section-tint">
        <Reveal as="h2" className="ws-h2 ws-center">
          How it <em>works</em>
        </Reveal>
        <ol className="ws-steps">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} style={{ "--i": i }}>
              <span className="ws-step-num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="ws-section">
        <Reveal as="h2" className="ws-h2 ws-center">
          More sites <em>I’ve built</em>
        </Reveal>
        <ul className="ws-sites">
          {OTHER_SITES.map((s, i) => (
            <Reveal as="li" key={s.host} style={{ "--i": i }}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                <span className="ws-site-shot">
                  <span className="ws-site-bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <img src={s.image} alt={s.name} loading="lazy" />
                </span>
                <span className="ws-site-name">{s.name}</span>
                <span className="ws-site-host">{s.host}</span>
              </a>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="ws-closing">
        <Reveal>
          <h2 className="ws-h2 ws-closing-title">
            Ready for your <em>after?</em>
          </h2>
          <p className="ws-lead">Tell me about your work and the website you have now.</p>
          <div className="ws-actions">
            <a className="ws-btn" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Message me on WhatsApp
            </a>
            <a className="ws-btn ws-btn-ghost" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </div>
        </Reveal>
      </section>

      <footer className="ws-foot">
        <span>© {new Date().getFullYear()} David Schwartz</span>
        <Link to="/">imdavidschwartz.com</Link>
      </footer>
    </div>
  )
}

export default WebsitesPage
