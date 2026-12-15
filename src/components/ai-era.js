import * as React from "react"
import { Link } from "gatsby"
import "./ai-era.css"

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const SITES = [
  {
    name: "Anglo Tutors",
    url: "https://anglotutors.com",
    host: "anglotutors.com",
    image: "/ai-era/anglotutors.jpg",
    imageHeight: 2062,
    accent: "#f7bf2e",
    summary: "A tutor directory for English-speaking families in Israel.",
    // Rounded down with a "+" so they stay true as the numbers grow.
    // Monthly visitors: the Visitors number from Vercel Analytics (last 30 days),
    // rounded down. The tile stays hidden while the value is null.
    stats: [
      { value: 1000, label: "Monthly visitors" },
      { value: 120, label: "Parent contacts" },
      { value: 75, label: "Tutors signed up" },
      { value: 60, label: "Live tutor profiles" },
    ],
    statsNote: "Since launch in July 2026",
    stack: ["Next.js", "Supabase", "Tailwind CSS", "Resend", "Vercel"],
  },
  {
    name: "Our Legacy Projects",
    url: "https://www.ourlegacyprojects.com",
    host: "ourlegacyprojects.com",
    image: "/ai-era/ourlegacyprojects.jpg",
    imageHeight: 2100,
    accent: "#9cc9a3",
    summary: "Ideas and tools for leaving something of yourself behind.",
    quotes: [
      "I love it! Please thank him for this amazing resource!",
      "This is truly outstanding!",
      "What a fantastic resource!!",
      "That is a fabulous website!",
      "WOW! Outstanding.",
    ],
    quotesBy: "Practicing end-of-life doulas",
    stack: ["Next.js", "Tailwind CSS", "Google Apps Script", "Vercel"],
  },
  {
    name: "Kindred Seekers",
    url: "https://www.kindredseekers.com",
    host: "kindredseekers.com",
    image: "/ai-era/kindredseekers.jpg",
    imageHeight: 2100,
    accent: "#7fd1a8",
    summary: "A community for people on a spiritual path.",
    quotes: [
      "This all looks perfect, thank you so much again for including us on your website! It looks like a fantastic resource. All the best to you!",
      "Thank you for putting this resource together 🙏",
      "I respect your impulse to create community around spiritual practice. I wish your project success.",
    ],
    quotesBy: "People and organizations listed on the site",
    stack: ["Next.js", "Supabase", "Tailwind CSS", "Vercel"],
  },
  {
    name: "Consciousness Coaching",
    url: "https://www.meditationguidance.com",
    host: "meditationguidance.com",
    image: "/ai-era/meditationguidance.jpg",
    imageHeight: 2856,
    accent: "#f2d474",
    summary: "A guide for exploring and deepening your meditation practice.",
    offer: {
      items: ["One-on-one, in person or online", "Small groups", "At your workplace", "Therapy"],
      note: "Beginners and experienced meditators are both welcome",
      cta: "Start with a conversation",
      ctaUrl: "https://wa.me/972587853590?text=Hi%20Dovid%2C%20I%27d%20like%20to%20set%20up%20a%20first%20conversation.",
    },
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
  },
  {
    name: "LastMileDev",
    url: "https://www.lastmiledevai.com",
    host: "lastmiledevai.com",
    image: "/ai-era/lastmiledevai.jpg",
    imageHeight: 2100,
    accent: "#7f9cff",
    summary: "Getting no-code and AI projects unstuck for founders, creators and small businesses.",
    offer: {
      items: ["Fix bugs and errors", "Set up integrations", "Troubleshoot and optimize", "Get to launch"],
      note: "The first call is free",
      cta: "Message me on WhatsApp",
      ctaUrl: "https://wa.me/qr/P5WGIMHOYRVGF1",
    },
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
  },
]

const ROLES = [
  {
    years: "2026",
    title: "Senior Full Stack Developer and Researcher",
    org: "Atier",
    line: "Built AI-powered semantic search and the Elasticsearch pipeline behind a digital Torah library.",
    more: [
      "Developed the library across the full stack with React, Node.js, MongoDB and Elasticsearch.",
      "Built the semantic search to surface relevant texts and sources beyond keyword matches.",
      "Optimized AI language models for transcription and translation of complex texts, improving output accuracy.",
      "Delivered React UI improvements based on user needs, improving navigation, search and reading.",
    ],
    stack: ["React", "Node.js", "MongoDB", "Elasticsearch", "GraphDB", "OpenAI API", "Claude API", "Lovable", "PM2"],
  },
  {
    years: "2024-2025",
    title: "Senior Full Stack Developer",
    org: "Nodeside",
    line: "Architected video processing infrastructure, cutting processing time by 75% and improving reliability by 90%.",
    more: [
      "Built an analytics platform: an enhanced Elasticsearch implementation, admin interfaces and automated tooling that replaced manual processes and cut analyst investigation time.",
      "Built and maintained enterprise-grade facial recognition software.",
    ],
    stack: ["JavaScript", "Node.js", "AWS", "Oracle Cloud", "Elasticsearch", "Vector DBs", "FFmpeg", "PM2"],
  },
  {
    years: "2024",
    title: "Generative AI Associate",
    org: "Innodata",
    line: "Evaluated LLM responses and wrote the reports used to refine AI language models.",
    more: [
      "Analyzed linguistic data to find patterns in how LLMs communicate, contributing to more responsible AI language models.",
      "Kept inter-rater reliability high, so the evaluation data stayed consistent for AI development.",
    ],
  },
  {
    years: "2023-2024",
    title: "Project and Systems Manager",
    org: "Doctorpedia",
    line: "Co-led a team of 70+ writers and editors and led the templating of 4,000+ videos for a major client.",
    more: [
      "Oversaw onboarding, training, check-ins and progress tracking for 50+ direct reports.",
      "Moved up from content writer to manager, stepping into new roles as they were needed.",
    ],
  },
  {
    years: "2022",
    title: "Full Stack Developer",
    org: "CauseMatch",
    line: "Replaced duplicated components with shared, reusable ones, shrinking the codebase and unifying the UI.",
    more: [
      "Found and fixed styling errors that had gone unnoticed for years.",
      "Pushed for more faithful implementation of UI designs, aligning the product with the design.",
      "Proposed changes to PR reviews, feature branching and professional development that improved how the team worked.",
    ],
    stack: ["React", "Redux", "Material UI", "Node.js", "SQL", "Lit"],
  },
  {
    years: "2019-2021",
    title: "Frontend Developer",
    org: "GrocerKey",
    line: "Single-handedly migrated the company's codebase from JavaScript to TypeScript.",
    more: [
      "Designed and built features with the product team, like offering alternatives when a product is out of stock.",
      "Built pixel-perfect, responsive, cross-platform components from UI/UX designs.",
      "Became proficient in Aurelia, a rarely used framework similar to Vue, with no prior experience.",
    ],
    stack: ["TypeScript", "Aurelia", "SCSS", "LESS", "Webpack"],
  },
  {
    years: "2018-2019",
    title: "Full Stack Developer, ZoneAlarm team",
    org: "Check Point",
    line: "Built landing pages and web pages from scratch to production under tight deadlines.",
    more: [
      "Reviewed and edited existing website code, including third-party sources.",
      "Worked closely with the web designer to deliver pixel-perfect UI.",
    ],
  },
  {
    years: "2017-2018",
    title: "Full Stack Developer",
    org: "Nodeside",
    line: "Built a web app on the Dropbox API for uploading, searching and sorting audio files.",
    stack: ["React", "Redux", "Node.js", "Express", "MongoDB"],
  },
]

const EDUCATION = [
  { degree: "Master of Social Work", honor: "Honors", school: "Wurzweiler School of Social Work", years: "2013-2016" },
  { degree: "BA in Psychology", honor: "Cum Laude", school: "Lander College for Men", years: "2009-2012" },
]

// The first three groups share the top row, the last two the row below.
const SKILLS = [
  {
    group: "Frontend",
    hue: 330,
    items: ["JavaScript", "TypeScript", "React", "Redux", "Next.js", "Gatsby", "HTML", "Storybook"],
  },
  {
    group: "CSS and UI",
    hue: 40,
    items: ["CSS", "Sass", "Tailwind CSS", "CSS-in-JS", "styled-components", "Material UI", "Headless UI"],
  },
  {
    group: "Backend and data",
    hue: 160,
    items: ["Node.js", "Express", "MongoDB", "SQL", "Supabase", "Elasticsearch", "Vector DBs", "GraphDB", "FFmpeg"],
  },
  {
    group: "Cloud and tools",
    hue: 195,
    items: ["AWS", "Oracle Cloud", "Vercel", "Netlify", "PM2", "Webpack", "Git"],
  },
  {
    group: "AI",
    hue: 265,
    items: [
      "Claude Code",
      "Cursor",
      "Lovable",
      "Claude API",
      "OpenAI API",
      "Semantic search",
      "LLM evaluation",
      "Facial recognition",
    ],
  },
]

const CONTACT = {
  photo: "/ai-era/david.jpg",
  email: "schwartzdavid2@gmail.com",
  whatsapp: "https://wa.me/972587853590",
  linkedin: "https://www.linkedin.com/in/schwartzdavids",
  github: "https://github.com/DavidSSchwartz",
}

// Velvet in the jewel tones of the glow below; the last curtain is iridescent.
// fx shifts the fold pattern so no two curtains hang the same way.
const CURTAINS = [
  { word: "I", cloth: "#c2185b", ink: "gold", serif: true, gather: 0.1, fx: -40 },
  { word: "built", cloth: "#6a2bd0", ink: "gold", gather: 0.15, fx: -330 },
  { word: "with", cloth: "#0a87a8", ink: "gold", gather: 0.2, fx: -610 },
  {
    word: "AI.",
    cloth:
      "linear-gradient(rgba(16, 6, 30, 0.3), rgba(16, 6, 30, 0.3)), linear-gradient(100deg, #ff3d7f, #ffb800 24%, #3ddc97 48%, #00c2ff 72%, #a259ff)",
    ink: "pearl",
    gather: 0.25,
    fx: -900,
  },
]
const OPEN_AT = [0.05, 0.22, 0.39, 0.56] // scroll progress where each curtain starts opening
const OPEN_LEN = 0.17

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"]

const NOTES = [
  { g: "♪", x: 5, y: 3, s: 2.6, h: 330, d: 0.45 },
  { g: "✦", x: 88, y: 6, s: 1.6, h: 50, d: 0.2 },
  { g: "♫", x: 70, y: 14, s: 3.2, h: 190, d: 0.6 },
  { g: "★", x: 14, y: 22, s: 1.4, h: 280, d: -0.15 },
  { g: "♬", x: 93, y: 31, s: 2.4, h: 20, d: 0.35 },
  { g: "✦", x: 3, y: 40, s: 2, h: 160, d: 0.55 },
  { g: "♪", x: 48, y: 47, s: 1.6, h: 300, d: -0.2 },
  { g: "♫", x: 8, y: 58, s: 2.8, h: 45, d: 0.3 },
  { g: "★", x: 90, y: 63, s: 2, h: 210, d: 0.5 },
  { g: "♬", x: 60, y: 74, s: 2.2, h: 340, d: 0.15 },
  { g: "✦", x: 22, y: 83, s: 1.5, h: 120, d: -0.1 },
  { g: "♪", x: 80, y: 90, s: 3, h: 260, d: 0.4 },
]

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
const lerp = (a, b, t) => a + (b - a) * t
const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

function seeded(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Irregular folds across one curtain half, as a repeating gradient FOLD_W px wide:
// each fold goes from a dark crease up to a lit crest and back. Seeded, so the
// server and the browser draw the same folds.
const FOLD_W = 1500
function folds(seed) {
  const rand = seeded(seed)
  const widths = []
  let sum = 0
  while (sum < FOLD_W) {
    const w = 46 + rand() * 70
    widths.push(w)
    sum += w
  }
  const k = FOLD_W / sum // stretch so the pattern tiles without a seam
  const hex = a => Math.round(clamp(a) * 255).toString(16).padStart(2, "0")
  const stops = []
  let x = 0
  let first = 0
  widths.forEach((raw, i) => {
    const w = raw * k
    const crease = 0.42 + rand() * 0.2
    const crest = 0.08 + rand() * 0.18
    if (i === 0) first = crease
    const at = f => `${Math.round(x + w * f)}px`
    stops.push(
      `#000000${hex(crease)} ${at(0)}`,
      `#000000${hex(crease * 0.3)} ${at(0.17)}`,
      `#fff2e0${hex(crest)} ${at(0.38 + rand() * 0.16)}`,
      `#000000${hex(crease * 0.22)} ${at(0.8)}`
    )
    x += w
  })
  stops.push(`#000000${hex(first)} ${FOLD_W}px`)
  return `linear-gradient(90deg,${stops.join(",")})`
}
const FOLDS = { "--ae-folds-l": folds(11), "--ae-folds-r": folds(29) }

/* ------------------------------------------------------------------ */
/*  Party music: a small house groove synthesized with Web Audio       */
/*  (no audio files). Instruments join as each curtain opens.          */
/* ------------------------------------------------------------------ */

const BPM = 124
const BEAT = 60 / BPM
const STEP = BEAT / 4
const PROGRESSION = [
  { bass: 33, chord: [57, 60, 64, 67] }, // Am7
  { bass: 29, chord: [53, 57, 60, 64] }, // Fmaj7
  { bass: 36, chord: [55, 60, 64, 67] }, // C
  { bass: 31, chord: [55, 59, 62, 67] }, // G
]
const ARP = [0, 1, 2, 3, 2, 1, 2, 3, 0, 2, 1, 3, 2, 3, 1, 2]
const mtof = m => 440 * Math.pow(2, (m - 69) / 12)

function createEngine() {
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return null
  const ctx = new AC()

  const out = ctx.createGain()
  out.gain.value = 0
  const comp = ctx.createDynamicsCompressor()
  comp.threshold.value = -16
  comp.knee.value = 8
  comp.ratio.value = 4
  comp.attack.value = 0.003
  comp.release.value = 0.2
  // "Behind the curtain" filter: muffled at first, wide open after the reveal
  const curtain = ctx.createBiquadFilter()
  curtain.type = "lowpass"
  curtain.frequency.value = 420
  curtain.Q.value = 0.9
  curtain.connect(comp)
  comp.connect(out)
  out.connect(ctx.destination)

  const drums = ctx.createGain()
  drums.gain.value = 0.9
  drums.connect(curtain)
  const duck = ctx.createGain() // sidechain pump on every kick
  duck.connect(curtain)
  const music = ctx.createGain()
  music.gain.value = 0.8
  music.connect(duck)

  const delay = ctx.createDelay(1)
  delay.delayTime.value = BEAT * 0.75
  const feedback = ctx.createGain()
  feedback.gain.value = 0.32
  const wet = ctx.createGain()
  wet.gain.value = 0.25
  const delayTone = ctx.createBiquadFilter()
  delayTone.type = "lowpass"
  delayTone.frequency.value = 3200
  delay.connect(delayTone)
  delayTone.connect(feedback)
  feedback.connect(delay)
  delayTone.connect(wet)
  wet.connect(duck)

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  const data = noise.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1

  const env = (g, t, peak, attack, decay) => {
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(peak, t + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay)
  }

  function kick(t) {
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.frequency.setValueAtTime(150, t)
    o.frequency.exponentialRampToValueAtTime(46, t + 0.1)
    env(g, t, 1, 0.003, 0.38)
    o.connect(g)
    g.connect(drums)
    o.start(t)
    o.stop(t + 0.45)
    duck.gain.setValueAtTime(0.3, t)
    duck.gain.linearRampToValueAtTime(1, t + 0.22)
  }

  function hiss(t, type, freq, q, peak, decay) {
    const s = ctx.createBufferSource()
    s.buffer = noise
    const f = ctx.createBiquadFilter()
    f.type = type
    f.frequency.value = freq
    f.Q.value = q
    const g = ctx.createGain()
    env(g, t, peak, 0.002, decay)
    s.connect(f)
    f.connect(g)
    g.connect(drums)
    s.start(t, Math.random() * 0.5)
    s.stop(t + decay + 0.05)
  }

  function clap(t) {
    hiss(t, "bandpass", 1400, 1.1, 0.45, 0.03)
    hiss(t + 0.012, "bandpass", 1300, 1.1, 0.45, 0.03)
    hiss(t + 0.024, "bandpass", 1200, 0.9, 0.55, 0.2)
  }

  function bass(t, m) {
    const f = mtof(m)
    const saw = ctx.createOscillator()
    saw.type = "sawtooth"
    saw.frequency.value = f
    const sub = ctx.createOscillator()
    sub.frequency.value = f
    const lp = ctx.createBiquadFilter()
    lp.type = "lowpass"
    lp.Q.value = 5
    lp.frequency.setValueAtTime(1500, t)
    lp.frequency.exponentialRampToValueAtTime(240, t + 0.16)
    const g = ctx.createGain()
    env(g, t, 0.28, 0.005, 0.2)
    saw.connect(lp)
    lp.connect(g)
    sub.connect(g)
    g.connect(music)
    saw.start(t)
    sub.start(t)
    saw.stop(t + 0.3)
    sub.stop(t + 0.3)
  }

  function stab(t, notes) {
    const lp = ctx.createBiquadFilter()
    lp.type = "lowpass"
    lp.Q.value = 2
    lp.frequency.setValueAtTime(3800, t)
    lp.frequency.exponentialRampToValueAtTime(700, t + 0.2)
    const g = ctx.createGain()
    env(g, t, 0.14, 0.004, 0.22)
    lp.connect(g)
    g.connect(music)
    g.connect(delay)
    notes.forEach(m =>
      [-7, 7].forEach(cents => {
        const o = ctx.createOscillator()
        o.type = "sawtooth"
        o.frequency.value = mtof(m)
        o.detune.value = cents
        o.connect(lp)
        o.start(t)
        o.stop(t + 0.3)
      })
    )
  }

  function pluck(t, m) {
    const o = ctx.createOscillator()
    o.type = "square"
    o.frequency.value = mtof(m)
    const lp = ctx.createBiquadFilter()
    lp.type = "lowpass"
    lp.frequency.setValueAtTime(5000, t)
    lp.frequency.exponentialRampToValueAtTime(900, t + 0.1)
    const g = ctx.createGain()
    env(g, t, 0.05, 0.003, 0.11)
    o.connect(lp)
    lp.connect(g)
    g.connect(music)
    g.connect(delay)
    o.start(t)
    o.stop(t + 0.16)
  }

  let level = 0
  let step = 0
  let next = 0
  let timer = 0
  let playing = false
  let startedAt = 0

  function play(s, t) {
    const i = s % 16
    const chord = PROGRESSION[Math.floor(s / 16) % 4]
    if (i % 4 === 0) kick(t)
    if (i % 2 === 0) bass(t, chord.bass + (i % 4 === 2 ? 24 : 12))
    if (level >= 1) {
      if (i === 4 || i === 12) clap(t)
      if (i % 4 === 2) hiss(t, "highpass", 7000, 0.7, 0.14, 0.14)
      else hiss(t, "highpass", 9000, 0.7, i % 2 ? 0.04 : 0.07, 0.035)
    }
    if (level >= 2 && i % 4 === 2) stab(t, chord.chord)
    if (level >= 3) pluck(t, chord.chord[ARP[i]] + 12)
  }

  function tick() {
    while (next < ctx.currentTime + 0.12) {
      play(step, next)
      next += STEP
      step = (step + 1) % 64
    }
  }

  return {
    get playing() {
      return playing
    },
    async start() {
      if (ctx.state !== "running") {
        await Promise.race([
          ctx.resume().catch(() => {}),
          new Promise(r => setTimeout(r, 300)),
        ])
      }
      if (ctx.state !== "running") return false
      if (!playing) {
        playing = true
        step = 0
        next = ctx.currentTime + 0.06
        startedAt = next
        tick()
        timer = setInterval(tick, 25)
      }
      const now = ctx.currentTime
      out.gain.cancelScheduledValues(now)
      out.gain.setValueAtTime(out.gain.value, now)
      out.gain.linearRampToValueAtTime(0.55, now + 1.2)
      return true
    },
    stop() {
      if (!playing) return
      playing = false
      clearInterval(timer)
      const now = ctx.currentTime
      out.gain.cancelScheduledValues(now)
      out.gain.setValueAtTime(out.gain.value, now)
      out.gain.linearRampToValueAtTime(0, now + 0.3)
      setTimeout(() => {
        if (!playing) ctx.suspend()
      }, 400)
    },
    // depth: 0 = fully behind the curtain, 1 = wide open. lvl: curtains opened (0-4)
    setScene(depth, lvl) {
      if (playing && lvl >= 4 && level < 4) {
        hiss(ctx.currentTime + 0.01, "highpass", 5000, 0.5, 0.3, 1.8)
      }
      level = lvl
      const f = lvl >= 4 ? 20000 : 420 * Math.pow(40, clamp(depth))
      curtain.frequency.setTargetAtTime(f, ctx.currentTime, 0.1)
    },
    beat() {
      return playing ? (ctx.currentTime - startedAt) / BEAT : null
    },
    close() {
      clearInterval(timer)
      playing = false
      ctx.close()
    },
  }
}

/* ------------------------------------------------------------------ */
/*  Confetti                                                           */
/* ------------------------------------------------------------------ */

function createConfetti(canvas) {
  const c2d = canvas.getContext("2d")
  let parts = []
  let raf = 0
  let last = 0
  let w = 0
  let h = 0

  function resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    w = window.innerWidth
    h = window.innerHeight
    canvas.width = w * dpr
    canvas.height = h * dpr
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  function loop(now) {
    const dt = Math.min(3, (now - last) / 16.67 || 1)
    last = now
    c2d.clearRect(0, 0, w, h)
    parts = parts.filter(p => p.life < p.max && p.y < h + 40)
    for (const p of parts) {
      p.life += dt
      p.vx *= Math.pow(0.985, dt)
      p.vy = p.vy * Math.pow(0.985, dt) + 0.28 * dt
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.rot += p.vr * dt
      c2d.save()
      c2d.translate(p.x, p.y)
      c2d.rotate(p.rot)
      c2d.scale(1, Math.cos(p.life * 0.12))
      c2d.globalAlpha = Math.min(1, (p.max - p.life) / 40)
      c2d.fillStyle = p.color
      if (p.round) {
        c2d.beginPath()
        c2d.arc(0, 0, p.w / 2, 0, Math.PI * 2)
        c2d.fill()
      } else c2d.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
      c2d.restore()
    }
    if (parts.length) raf = requestAnimationFrame(loop)
    else {
      raf = 0
      canvas.style.display = "none"
    }
  }

  return {
    burst(count = 170) {
      resize()
      for (let i = 0; i < count; i++) {
        const fromLeft = i % 2 === 0
        parts.push({
          x: fromLeft ? -10 : w + 10,
          y: h * (0.55 + Math.random() * 0.3),
          vx: (fromLeft ? 1 : -1) * (5 + Math.random() * 10),
          vy: -(8 + Math.random() * 11),
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.3,
          w: 6 + Math.random() * 7,
          h: 9 + Math.random() * 9,
          round: Math.random() < 0.2,
          color: `hsl(${(Math.random() * 360) | 0},95%,60%)`,
          life: 0,
          max: 200 + Math.random() * 90,
        })
      }
      canvas.style.display = "block"
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(loop)
      }
    },
    destroy() {
      cancelAnimationFrame(raf)
    },
  }
}

/* ------------------------------------------------------------------ */
/*  Crowd silhouettes                                                  */
/* ------------------------------------------------------------------ */

function Crowd({ seed, count, scale, base, className, innerRef }) {
  const people = React.useMemo(() => {
    const rand = seeded(seed)
    return Array.from({ length: count }, (_, i) => {
      const r = rand()
      return {
        x: ((i + 0.5) * 1600) / count + (rand() - 0.5) * 34,
        s: scale * (0.86 + rand() * 0.28),
        arms: r < 0.25 ? "both" : r < 0.5 ? "one" : "none",
        side: rand() < 0.5 ? -1 : 1,
        phone: rand() < 0.45,
        delay: [0, -0.24, -0.48][Math.floor(rand() * 3)],
      }
    })
  }, [seed, count, scale])
  const glow = `ae-glow-${seed}`

  return (
    <svg
      ref={innerRef}
      className={className}
      viewBox="0 0 1600 300"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={glow}>
          <stop offset="0" stopColor="#dff4ff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#7fc8ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {people.map((p, i) => {
        const arm = dir => (
          <line
            x1={p.x + dir * 28 * p.s}
            y1={base + 6 * p.s}
            x2={p.x + dir * 54 * p.s}
            y2={base - 96 * p.s}
            strokeWidth={15 * p.s}
            strokeLinecap="round"
          />
        )
        const handX = p.x + p.side * 54 * p.s
        const handY = base - 96 * p.s
        return (
          <g key={i} className="ae-person" style={{ animationDelay: `${p.delay}s` }}>
            <ellipse cx={p.x} cy={base + 62 * p.s} rx={44 * p.s} ry={70 * p.s} />
            <circle cx={p.x} cy={base - 30 * p.s} r={23 * p.s} />
            {p.arms === "both" && (
              <>
                {arm(-1)}
                {arm(1)}
              </>
            )}
            {p.arms === "one" && arm(p.side)}
            {p.arms === "one" && p.phone && (
              <>
                <circle cx={handX} cy={handY - 14 * p.s} r={34 * p.s} fill={`url(#${glow})`} />
                <rect
                  x={handX - 6 * p.s}
                  y={handY - 26 * p.s}
                  width={12 * p.s}
                  height={20 * p.s}
                  rx={2 * p.s}
                  fill="#e9f7ff"
                />
              </>
            )}
          </g>
        )
      })}
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  The section                                                        */
/* ------------------------------------------------------------------ */

const AiEra = () => {
  const rootRef = React.useRef(null)
  const lineZoneRef = React.useRef(null)
  const partyRef = React.useRef(null)
  const lightsRef = React.useRef(null)
  const trackRef = React.useRef(null)
  const stageRef = React.useRef(null)
  const backwallRef = React.useRef(null)
  const discoRef = React.useRef(null)
  const marqueeRef = React.useRef(null)
  const crowdBackRef = React.useRef(null)
  const crowdFrontRef = React.useRef(null)
  const curtainRefs = React.useRef([])
  const confettiCanvasRef = React.useRef(null)
  const confettiRef = React.useRef(null)
  const timelineRef = React.useRef(null)
  const musicRef = React.useRef({ engine: null, state: "idle", muted: false, autoPaused: false })
  const [music, setMusic] = React.useState("idle") // idle | blocked | on | off
  const [partyOn, setPartyOn] = React.useState(false)
  const [openRoles, setOpenRoles] = React.useState([]) // indexes of expanded experience cards

  const setMusicState = React.useCallback(s => {
    musicRef.current.state = s
    setMusic(s)
  }, [])

  const startMusic = React.useCallback(async () => {
    const m = musicRef.current
    if (!m.engine) m.engine = createEngine()
    if (!m.engine) return false
    const ok = await m.engine.start()
    setMusicState(ok ? "on" : "blocked")
    return ok
  }, [setMusicState])

  const toggleMusic = () => {
    const m = musicRef.current
    if (m.engine && m.engine.playing) {
      m.engine.stop()
      m.muted = true
      setMusicState("off")
      return
    }
    const firstTime = m.state !== "off"
    m.muted = false
    startMusic().then(ok => {
      if (ok && firstTime && !m.reduce) confettiRef.current?.burst(120)
    })
  }

  const tilt = e => {
    if (e.pointerType !== "mouse") return
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(1100px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`
  }
  const untilt = e => {
    e.currentTarget.style.transform = ""
  }

  React.useEffect(() => {
    const root = rootRef.current
    const party = partyRef.current
    const lights = lightsRef.current
    const lctx = lights.getContext("2d")
    const m = musicRef.current
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    m.reduce = reduce
    root.classList.add("ae-js")
    confettiRef.current = createConfetti(confettiCanvasRef.current)

    const plx = Array.from(root.querySelectorAll("[data-ae-depth]")).map(el => ({
      el,
      k: parseFloat(el.dataset.aeDepth),
      y: 0,
    }))
    const specks = Array.from({ length: 90 }, () => ({
      a: Math.random() * Math.PI * 2,
      r: 0.12 + Math.random() * 0.95,
      s: 1 + Math.random() * 2.2,
      hue: Math.random() < 0.55 ? -1 : Math.random() * 360,
      tw: Math.random() * 6,
    }))

    let rootVisible = false
    let partyVisible = false
    let raf = 0
    let armed = true
    let lightsLevel = 0
    let ballIn = 0
    let onStage = true

    /* ---- scroll-driven scene ---- */
    function update() {
      const vh = window.innerHeight
      const tr = trackRef.current.getBoundingClientRect()
      const p = clamp(-tr.top / (tr.height - vh))

      let opened = 0
      curtainRefs.current.forEach((el, i) => {
        if (!el) return
        const t = ease(clamp((p - OPEN_AT[i]) / OPEN_LEN))
        if (t > 0.6) opened++
        const s = 1 - t * (1 - CURTAINS[i].gather)
        el.style.setProperty("--s", s.toFixed(4))
        el.style.setProperty("--inv", (1 / s).toFixed(4))
        el.style.setProperty("--wo", clamp(1 - t * 2.6).toFixed(3))
      })

      const reveal = ease(clamp((p - 0.62) / 0.16))
      marqueeRef.current.style.transform = `translate3d(0, ${((1 - reveal) * 9).toFixed(2)}vh, 0) scale(${(0.86 + 0.14 * reveal).toFixed(4)})`
      stageRef.current.classList.toggle("ae-lit", reveal > 0.5)

      ballIn = ease(clamp(p / 0.2))
      discoRef.current.style.transform = `translate3d(0, ${((ballIn - 1) * 160).toFixed(1)}%, 0)`
      if (!reduce) {
        backwallRef.current.style.transform = `translate3d(0, ${(-p * 8).toFixed(2)}vh, 0)`
        crowdBackRef.current.style.transform = `translate3d(0, ${((1 - p) * 4).toFixed(2)}vh, 0)`
        crowdFrontRef.current.style.transform = `translate3d(0, ${((1 - p) * 10).toFixed(2)}vh, 0)`
      }

      // Lights fade out as the stage scrolls away, so the sites are shown without them
      const pastStage = clamp((vh - tr.bottom) / (vh * 0.6))
      onStage = tr.bottom > vh * 0.35
      lightsLevel = tr.top > 0 ? 0.3 : lerp(0.35 + 0.65 * clamp(p / 0.2), 0, pastStage)

      const tl = timelineRef.current
      if (tl) {
        const r = tl.getBoundingClientRect()
        if (r.top < vh && r.bottom > 0) {
          tl.style.setProperty("--fill", clamp((vh * 0.7 - r.top) / r.height).toFixed(4))
        }
      }

      if (p > 0.72 && armed && tr.bottom > vh * 0.5) {
        armed = false
        if (!reduce) confettiRef.current.burst()
      }
      if (p < 0.5) armed = true

      if (m.engine) {
        const level = tr.bottom < vh ? 4 : opened
        const depth = tr.top > 0 ? 0 : p / 0.73
        m.engine.setScene(depth, level)
      }

      if (!reduce) {
        for (const it of plx) {
          const r = it.el.getBoundingClientRect()
          const center = r.top + r.height / 2 - it.y
          if (center < -vh || center > vh * 2) continue
          it.y = (vh / 2 - center) * it.k
          it.el.style.transform = `translate3d(0, ${it.y.toFixed(1)}px, 0)`
        }
      }
    }

    /* ---- rainbow spotlights, disco speckles, floor pools ---- */
    function drawLights(now) {
      const W = lights.clientWidth
      const H = lights.clientHeight
      if (lights.width !== W || lights.height !== H) {
        lights.width = W
        lights.height = H
      }
      lctx.globalCompositeOperation = "source-over"
      lctx.clearRect(0, 0, W, H)
      if (lightsLevel <= 0.01) return
      lctx.globalCompositeOperation = "lighter"

      const t = reduce ? 1.3 : now / 1000
      const audioBeat = m.engine && m.engine.beat()
      const beat = audioBeat != null ? audioBeat : t / BEAT
      const pulse = reduce ? 0.3 : Math.exp(-(beat % 1) * 4)
      const L = lightsLevel

      // beams
      const beams = W < 700 ? 4 : 6
      const len = H * 1.4
      for (let i = 0; i < beams; i++) {
        const x0 = (W * (i + 0.5)) / beams
        const y0 = -20
        const ang = Math.sin(t * (0.45 + i * 0.07) + i * 1.7) * 0.62
        const spread = 0.12 + 0.03 * Math.sin(t * 0.8 + i)
        const hue = ((i * 360) / beams + t * 36) % 360
        const a = L * (0.085 + 0.07 * pulse)
        const g = lctx.createLinearGradient(x0, y0, x0 + Math.sin(ang) * len, y0 + Math.cos(ang) * len)
        g.addColorStop(0, `hsla(${hue},100%,66%,${a})`)
        g.addColorStop(0.7, `hsla(${hue},100%,60%,${a * 0.35})`)
        g.addColorStop(1, `hsla(${hue},100%,60%,0)`)
        lctx.fillStyle = g
        for (const k of [1, 0.62, 0.32]) {
          const s = spread * k
          lctx.beginPath()
          lctx.moveTo(x0, y0)
          lctx.lineTo(x0 + Math.sin(ang - s) * len, y0 + Math.cos(ang - s) * len)
          lctx.lineTo(x0 + Math.sin(ang + s) * len, y0 + Math.cos(ang + s) * len)
          lctx.closePath()
          lctx.fill()
        }
      }

      // pools of light on the stage floor
      if (onStage) {
        for (let i = 0; i < 3; i++) {
          const cx = W * (0.5 + 0.36 * Math.sin(t * (0.5 + i * 0.13) + i * 2.1))
          const cy = H * 0.84
          const rx = Math.max(W * 0.17, 140)
          const hue = (i * 120 + t * 50) % 360
          lctx.save()
          lctx.translate(cx, cy)
          lctx.scale(1, 0.32)
          const g = lctx.createRadialGradient(0, 0, 0, 0, 0, rx)
          g.addColorStop(0, `hsla(${hue},100%,62%,${L * (0.28 + 0.2 * pulse)})`)
          g.addColorStop(1, `hsla(${hue},100%,60%,0)`)
          lctx.fillStyle = g
          lctx.fillRect(-rx, -rx, rx * 2, rx * 2)
          lctx.restore()
        }
      }

      // disco ball speckles
      const sp = ballIn * L
      if (sp > 0.02) {
        let cx = W / 2
        let cy = H * 0.2
        if (onStage) {
          const b = discoRef.current.getBoundingClientRect()
          cx = b.left + b.width / 2
          cy = b.top + b.height / 2
        }
        const spin = t * 0.22
        for (let i = 0; i < specks.length; i++) {
          const d = specks[i]
          const a = d.a + spin
          const x = cx + Math.cos(a) * d.r * W * 0.75
          const y = cy + Math.sin(a) * d.r * H * 0.95
          if (x < -10 || x > W + 10 || y < -10 || y > H + 10) continue
          const alpha = sp * (0.35 + 0.35 * Math.sin(t * 3 + d.tw) + 0.3 * pulse)
          if (alpha <= 0) continue
          lctx.fillStyle =
            d.hue < 0 ? `rgba(255,255,255,${alpha})` : `hsla(${(d.hue + t * 40) % 360},100%,72%,${alpha})`
          lctx.beginPath()
          lctx.arc(x, y, d.s, 0, Math.PI * 2)
          lctx.fill()
        }
      }
    }

    function frame(now) {
      raf = 0
      update()
      if (partyVisible) drawLights(now)
      if (rootVisible && !reduce) raf = requestAnimationFrame(frame)
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }

    /* ---- music on/off as the party scrolls in and out ---- */
    function autoStart() {
      if (m.muted || (m.engine && m.engine.playing)) return
      const ua = navigator.userActivation
      if (reduce || (ua && !ua.hasBeenActive)) {
        if (m.state === "idle") setMusicState("blocked")
        return
      }
      startMusic()
    }

    // If the browser blocked autoplay, the first tap anywhere in the party starts it
    const onPartyClick = e => {
      if (m.state === "blocked" && !e.target.closest("a, button")) startMusic()
    }
    party.addEventListener("click", onPartyClick)

    // Stats count up from zero the first time their act scrolls in
    const countUp = el => {
      if (reduce) return
      el.querySelectorAll("[data-ae-count]").forEach(n => {
        const target = Number(n.dataset.aeCount)
        const t0 = performance.now()
        const step = now => {
          const t = clamp((now - t0) / 1600)
          n.textContent = Math.round(target * (1 - Math.pow(1 - t, 3))).toLocaleString("en-US")
          if (t < 1) requestAnimationFrame(step)
        }
        n.textContent = "0"
        requestAnimationFrame(step)
      })
    }

    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.target === root) {
          rootVisible = e.isIntersecting
          if (rootVisible) kick()
        } else if (e.target === party) {
          partyVisible = e.isIntersecting
          setPartyOn(partyVisible)
          if (partyVisible) {
            m.autoPaused = false
            autoStart()
          } else if (m.engine && m.engine.playing) {
            m.engine.stop()
            m.autoPaused = true
          }
          kick()
        } else if (e.isIntersecting && !e.target.classList.contains("ae-in")) {
          e.target.classList.add("ae-in")
          countUp(e.target)
        }
      }
    }, { threshold: [0, 0.2] })
    io.observe(root)
    io.observe(party)
    io.observe(lineZoneRef.current)
    root.querySelectorAll(".ae-act, .ae-reveal").forEach(el => io.observe(el))

    const onVisibility = () => {
      if (document.hidden && m.engine && m.engine.playing) {
        m.engine.stop()
        m.autoPaused = true
      } else if (!document.hidden && m.autoPaused && partyVisible && !m.muted) {
        m.autoPaused = false
        startMusic()
      }
    }
    const onScroll = () => {
      if (reduce) kick()
    }
    document.addEventListener("visibilitychange", onVisibility)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", kick)
    kick()

    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      party.removeEventListener("click", onPartyClick)
      document.removeEventListener("visibilitychange", onVisibility)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", kick)
      confettiRef.current && confettiRef.current.destroy()
      if (m.engine) {
        m.engine.close()
        m.engine = null
      }
    }
  }, [startMusic, setMusicState])

  return (
    <section className="ae" ref={rootRef} aria-label="Built with AI">
      <div className="ae-line-zone" ref={lineZoneRef}>
        <p className="ae-before" data-ae-depth="0.12">
          Everything above this line, I built before AI existed
        </p>
        <div className="ae-line" role="presentation" />
        <p className="ae-after" data-ae-depth="-0.12">
          and everything beneath it
          <span className="ae-dots" aria-hidden="true">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
          <span className="ae-sr"> I built with AI.</span>
        </p>
      </div>

      <div className="ae-party" ref={partyRef}>
        <div className="ae-lights" aria-hidden="true">
          <canvas ref={lightsRef} />
        </div>

        <div className="ae-dusk" aria-hidden="true" />

        <div className="ae-track" ref={trackRef}>
          <div className="ae-stage" ref={stageRef} style={FOLDS}>
            <div className="ae-backwall" ref={backwallRef} aria-hidden="true" />

            <div className="ae-marquee" ref={marqueeRef}>
              <div className="ae-sign">
                <div className="ae-bulbs" aria-hidden="true">
                  {Array.from({ length: 36 }, (_, i) => {
                    let x
                    let y
                    if (i < 14) [x, y] = [(i / 13) * 100, 0]
                    else if (i < 28) [x, y] = [((i - 14) / 13) * 100, 100]
                    else if (i < 32) [x, y] = [0, ((i - 27) / 5) * 100]
                    else [x, y] = [100, ((i - 31) / 5) * 100]
                    return (
                      <i key={i} className={`ae-bulb ae-bulb-${i % 3}`} style={{ left: `${x}%`, top: `${y}%` }} />
                    )
                  })}
                </div>
                <h2 className="ae-sign-title">
                  <span className="ae-now">Now showing</span>
                  <span className="ae-count">{SITES.length} live sites</span>
                </h2>
              </div>
            </div>

            {CURTAINS.map((c, i) => (
              <div
                key={c.word}
                className={`ae-curtain ae-ink-${c.ink}`}
                style={{ zIndex: 10 - i, "--cloth": c.cloth, "--fx": `${c.fx}px` }}
                ref={el => (curtainRefs.current[i] = el)}
                aria-hidden="true"
              >
                {["l", "r"].map(side => (
                  <div key={side} className={`ae-half ae-half-${side}`}>
                    <span className={`ae-word${c.serif ? " ae-word-serif" : ""}`}>{c.word}</span>
                    <i className="ae-drape" />
                  </div>
                ))}
              </div>
            ))}

            <div className="ae-disco" ref={discoRef} aria-hidden="true">
              <div className="ae-ball" />
            </div>

            <div className="ae-valance" aria-hidden="true" />

            <Crowd
              seed={7}
              count={24}
              scale={0.68}
              base={205}
              className="ae-crowd ae-crowd-back"
              innerRef={crowdBackRef}
            />
            <Crowd
              seed={21}
              count={15}
              scale={1.08}
              base={255}
              className="ae-crowd ae-crowd-front"
              innerRef={crowdFrontRef}
            />
          </div>
        </div>

        <div className="ae-show">
          <div className="ae-notes" aria-hidden="true">
            {NOTES.map((n, i) => (
              <span
                key={i}
                className="ae-note"
                data-ae-depth={n.d}
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
              >
                <span
                  style={{
                    fontSize: `${n.s}rem`,
                    color: `hsl(${n.h},95%,65%)`,
                    animationDelay: `${-i * 0.7}s`,
                  }}
                >
                  {n.g}
                </span>
              </span>
            ))}
          </div>

          {SITES.map((s, i) => (
            <article
              key={s.host}
              className={`ae-act${i % 2 ? " ae-act-flip" : ""}`}
              style={{ "--accent": s.accent }}
            >
              <span className="ae-numeral" data-ae-depth="0.3" aria-hidden="true">
                {ROMAN[i]}
              </span>
              <div className="ae-shot" data-ae-depth="-0.05">
                <div className="ae-shot-in">
                  <a
                    className="ae-frame"
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    aria-hidden="true"
                    onPointerMove={tilt}
                    onPointerLeave={untilt}
                  >
                    <span className="ae-bar">
                      <i />
                      <i />
                      <i />
                      <span className="ae-addr">{s.host}</span>
                    </span>
                    <span className="ae-view">
                      <img src={s.image} alt="" loading="lazy" width="1200" height={s.imageHeight} />
                    </span>
                  </a>
                </div>
              </div>
              <div className="ae-copy" data-ae-depth="0.06">
                <p className="ae-act-label">Act {ROMAN[i]}</p>
                <h3 className="ae-name">{s.name}</h3>
                <p className="ae-summary">{s.summary}</p>
                <ul className="ae-stack">
                  {s.stack.map(t => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <a className="ae-visit" href={s.url} target="_blank" rel="noopener noreferrer">
                  Visit {s.host}
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M5 11L11 5M6 5h5v5" />
                  </svg>
                </a>
              </div>
              <div className="ae-proof ae-reveal">
                {s.stats && (
                  <div className="ae-stats-wrap">
                    <ul className="ae-stats">
                      {s.stats.filter(st => st.value != null).map(st => (
                        <li key={st.label}>
                          <span className="ae-stat-num">
                            <span data-ae-count={st.value}>{st.value.toLocaleString("en-US")}</span>+
                          </span>
                          <span className="ae-stat-label">{st.label}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="ae-stats-note">{s.statsNote}</p>
                  </div>
                )}
                {s.quotes && (
                  <figure className="ae-quotes" style={{ "--qn": s.quotes.length }}>
                    {s.quotes.map((q, qi) => (
                      <blockquote
                        key={q}
                        className="ae-quote"
                        style={{ "--qi": qi }}
                      >
                        <p>“{q}”</p>
                      </blockquote>
                    ))}
                    <figcaption className="ae-quotes-by">{s.quotesBy}</figcaption>
                  </figure>
                )}
                {s.offer && (
                  <div className="ae-offer">
                    <p className="ae-offer-sign">Now open</p>
                    <ul className="ae-offer-items">
                      {s.offer.items.map((it, qi) => (
                        <li key={it} style={{ "--qi": qi }}>
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <path d="M3.5 8.5l3 3 6-7" />
                          </svg>
                          {it}
                        </li>
                      ))}
                    </ul>
                    <div className="ae-offer-end">
                      <p className="ae-offer-note">{s.offer.note}</p>
                      <a className="ae-offer-cta" href={s.offer.ctaUrl} target="_blank" rel="noopener noreferrer">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M20.5 12a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.2-4.3A8.5 8.5 0 1 1 20.5 12z" />
                          <path d="M9.3 8.4c.3-.4.8-.4 1 0l.7 1.4c.1.3 0 .6-.2.8l-.5.5a5 5 0 0 0 2.6 2.6l.5-.5c.2-.2.5-.3.8-.2l1.4.7c.4.2.4.7 0 1-.7.7-1.7 1-2.6.6a8 8 0 0 1-4.3-4.3c-.4-.9-.1-1.9.6-2.6z" />
                        </svg>
                        {s.offer.cta}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}

          {/* The last act is the visitor's own site: the website offer, linking to /websites */}
          <article
            className={`ae-act ae-act-yours${SITES.length % 2 ? " ae-act-flip" : ""}`}
            style={{ "--accent": "#ffd36e" }}
          >
            <span className="ae-numeral" data-ae-depth="0.3" aria-hidden="true">
              {ROMAN[SITES.length]}
            </span>
            <div className="ae-shot" data-ae-depth="-0.05">
              <div className="ae-shot-in">
                <Link
                  className="ae-frame"
                  to="/websites"
                  tabIndex={-1}
                  aria-hidden="true"
                  onPointerMove={tilt}
                  onPointerLeave={untilt}
                >
                  <span className="ae-bar">
                    <i />
                    <i />
                    <i />
                    <span className="ae-addr">your-site.com</span>
                  </span>
                  <span className="ae-view ae-wipe">
                    <img src="/websites/soulful-before.jpg" alt="" loading="lazy" width="1440" height="900" />
                    <img className="ae-wipe-after" src="/websites/soulful-after.jpg" alt="" loading="lazy" width="1440" height="900" />
                    <span className="ae-wipe-line" />
                  </span>
                </Link>
              </div>
            </div>
            <div className="ae-copy" data-ae-depth="0.06">
              <p className="ae-act-label">Act {ROMAN[SITES.length]}</p>
              <h3 className="ae-name">Your website</h3>
              <p className="ae-offer-sign ae-casting">Now casting</p>
              <p className="ae-summary">
                New sites and makeovers, designed and built. Here’s one I did for Soulful Passage.
              </p>
              <Link className="ae-visit" to="/websites">
                See the makeover
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
            </div>
          </article>
        </div>
      </div>

      <div className="ae-credits">
        <header className="ae-end-head ae-reveal">
          <p className="ae-eyebrow">The credits</p>
          <h2 className="ae-end-title">Experience</h2>
        </header>

        <ol className="ae-timeline" ref={timelineRef}>
          {ROLES.map((r, i) => {
            const open = openRoles.includes(i)
            return (
              <li
                key={`${r.org}-${r.years}`}
                className={`ae-role ae-reveal${i % 2 ? " ae-role-r" : ""}`}
                style={{ "--hue": (i * 47 + 320) % 360 }}
              >
                <span className="ae-role-dot" aria-hidden="true" />
                {/* the className never changes here: the scroll reveal adds .ae-in to the li by hand */}
                {/* clicking anywhere on the card is a mouse shortcut; keyboard users use the More button inside */}
                {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
                <div
                  className="ae-role-card"
                  data-open={open ? "true" : "false"}
                  onClick={() => setOpenRoles(o => (o.includes(i) ? o.filter(n => n !== i) : [...o, i]))}
                >
                  <p className="ae-role-years">{r.years}</p>
                  <h3 className="ae-role-title">{r.title}</h3>
                  <p className="ae-role-org">{r.org}</p>
                  <p className="ae-role-line">{r.line}</p>
                  <div className="ae-role-more" id={`ae-role-more-${i}`}>
                    <div>
                      {r.more && (
                        <ul className="ae-role-points">
                          {r.more.map(m => (
                            <li key={m}>{m}</li>
                          ))}
                        </ul>
                      )}
                      {r.stack && (
                        <ul className="ae-role-stack">
                          {r.stack.map(t => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="ae-role-toggle"
                    aria-expanded={open}
                    aria-controls={`ae-role-more-${i}`}
                  >
                    {open ? "Less" : "More"}
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M4 6l4 4 4-4" />
                    </svg>
                  </button>
                </div>
              </li>
            )
          })}
        </ol>

        <div className="ae-edu-wrap ae-reveal">
          <h3 className="ae-sub-title">Education</h3>
          <ul className="ae-edu">
            {EDUCATION.map(e => (
              <li key={e.degree} className="ae-diploma">
                <span className="ae-diploma-seal" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M2.5 9.5L12 5l9.5 4.5L12 14z" />
                    <path d="M6.5 11.5v4c0 1.4 2.5 2.8 5.5 2.8s5.5-1.4 5.5-2.8v-4M21.5 9.5v5" />
                  </svg>
                </span>
                <span className="ae-diploma-honor">{e.honor}</span>
                <p className="ae-diploma-degree">{e.degree}</p>
                <p className="ae-diploma-school">{e.school}</p>
                <p className="ae-diploma-years">{e.years}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="ae-skills">
        <header className="ae-end-head ae-reveal">
          <p className="ae-eyebrow">The repertoire</p>
          <h2 className="ae-end-title">Skills</h2>
        </header>
        <div className="ae-skill-groups">
          {SKILLS.map((g, gi) => (
            <section key={g.group} className="ae-skill-group ae-reveal" style={{ "--hue": g.hue, "--qi": gi }}>
              <h3 className="ae-skill-name">{g.group}</h3>
              <ul>
                {g.items.map((t, ti) => (
                  <li key={t} style={{ "--ti": ti }}>
                    {t}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <div className="ae-contact">
        <div className="ae-cta ae-reveal">
          <div className="ae-cta-photo">
            <img src={CONTACT.photo} alt="David Schwartz" width="440" height="440" loading="lazy" />
          </div>
          <div className="ae-cta-body">
            <p className="ae-eyebrow">Stage door</p>
            <h2 className="ae-end-title">{"Let's build something."}</h2>
            <p className="ae-cta-text">
              I’m ready to co-found a company, lead a team, or join one as a senior engineer. I do my
              best work collaborating on ambitious projects that make a real difference. And if your
              project is stuck short of launch, I’ll take it the last mile.
            </p>
            <ul className="ae-cta-links">
              <li>
                <a className="ae-cta-main" href={`mailto:${CONTACT.email}`}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
                  </svg>
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.5 12a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.2-4.3A8.5 8.5 0 1 1 20.5 12z" />
                    <path d="M9.3 8.4c.3-.4.8-.4 1 0l.7 1.4c.1.3 0 .6-.2.8l-.5.5a5 5 0 0 0 2.6 2.6l.5-.5c.2-.2.5-.3.8-.2l1.4.7c.4.2.4.7 0 1-.7.7-1.7 1-2.6.6a8 8 0 0 1-4.3-4.3c-.4-.9-.1-1.9.6-2.6z" />
                  </svg>
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="3" />
                    <path d="M8 10.5V17M8 7.2v.1M12 17v-6.5M12 13.2c0-1.6 1-2.7 2.4-2.7s2.1 1 2.1 2.7V17" />
                  </svg>
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.5 2.6 5.4 2.9 5.4 2.9a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.3c0 4.6 2.8 5.6 5.5 6a3 3 0 0 0-.8 2.2V21" />
                  </svg>
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="ae-copyright">© {new Date().getFullYear()} David Schwartz</p>
      </div>

      <canvas className="ae-confetti" ref={confettiCanvasRef} aria-hidden="true" />

      <button
        type="button"
        className={`ae-music ae-music-${music}${partyOn ? " ae-music-show" : ""}`}
        onClick={toggleMusic}
        aria-pressed={music === "on"}
        tabIndex={partyOn ? 0 : -1}
      >
        {music === "on" ? (
          <>
            <span className="ae-eq" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            Mute
          </>
        ) : music === "off" ? (
          <>♫ Play music</>
        ) : (
          <>▶ Start the party</>
        )}
      </button>
    </section>
  )
}

export default AiEra
