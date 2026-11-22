import * as React from "react"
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
    detail:
      "Parents search by subject and region, compare rates and experience, and contact tutors directly. Tutors manage their own profiles, and every listing is reviewed before it goes live.",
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
    detail:
      "67 legacy project ideas, and 52 of them can be made right on the site: letters, voice and video recordings, a family tree, an obituary builder and printable keepsakes.",
    stack: ["Next.js", "Tailwind CSS", "Google Apps Script", "Vercel"],
  },
  {
    name: "Kindred Seekers",
    url: "https://www.kindredseekers.com",
    host: "kindredseekers.com",
    image: "/ai-era/kindredseekers.jpg",
    imageHeight: 675,
    accent: "#7fd1a8",
    summary: "A community for people on a spiritual path.",
    detail:
      "Members share books, talks, articles, quotes and events, and ask each other about teachers and practices. Events have a calendar view with filters, and every post has threaded discussion.",
    stack: ["Next.js", "Supabase", "Tailwind CSS", "Vercel"],
  },
]

const CURTAINS = [
  { word: "was", cloth: "#b0122d", ink: "gold", gather: 0.1 },
  { word: "built", cloth: "#5d1fb0", ink: "gold", gather: 0.15 },
  { word: "with", cloth: "#0a7896", ink: "gold", gather: 0.2 },
  { word: "AI.", cloth: "#e3a514", ink: "plum", gather: 0.25 },
]
const OPEN_AT = [0.05, 0.22, 0.39, 0.56] // scroll progress where each curtain starts opening
const OPEN_LEN = 0.17

const ROMAN = ["I", "II", "III"]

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
  const musicRef = React.useRef({ engine: null, state: "idle", muted: false, autoPaused: false })
  const [music, setMusic] = React.useState("idle") // idle | blocked | on | off
  const [partyOn, setPartyOn] = React.useState(false)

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

      const pastStage = clamp((vh - tr.bottom) / vh)
      onStage = tr.bottom > vh * 0.35
      lightsLevel = tr.top > 0 ? 0.3 : lerp(0.35 + 0.65 * clamp(p / 0.2), 0.6, pastStage)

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
        } else if (e.isIntersecting) {
          e.target.classList.add("ae-in")
        }
      }
    }, { threshold: [0, 0.2] })
    io.observe(root)
    io.observe(party)
    io.observe(lineZoneRef.current)
    root.querySelectorAll(".ae-act").forEach(el => io.observe(el))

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
          Everything above this line was created before AI existed
        </p>
        <div className="ae-line" role="presentation" />
        <p className="ae-after" data-ae-depth="-0.12">
          and everything beneath it
          <span className="ae-dots" aria-hidden="true">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
          <span className="ae-sr"> was built with AI. (Only one prompt)</span>
        </p>
      </div>

      <div className="ae-party" ref={partyRef}>
        <div className="ae-lights" aria-hidden="true">
          <canvas ref={lightsRef} />
        </div>

        <div className="ae-dusk" aria-hidden="true" />

        <div className="ae-track" ref={trackRef}>
          <div className="ae-stage" ref={stageRef}>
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
                  <span className="ae-count">3 live sites</span>
                </h2>
              </div>
            </div>

            {CURTAINS.map((c, i) => (
              <div
                key={c.word}
                className={`ae-curtain ae-ink-${c.ink}`}
                style={{ zIndex: 10 - i, "--cloth": c.cloth }}
                ref={el => (curtainRefs.current[i] = el)}
                aria-hidden="true"
              >
                <div className="ae-half ae-half-l">
                  <span className="ae-word">{c.word}</span>
                </div>
                <div className="ae-half ae-half-r">
                  <span className="ae-word">{c.word}</span>
                </div>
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
                <p className="ae-detail">{s.detail}</p>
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
            </article>
          ))}
        </div>

        <div className="ae-outro" aria-hidden="true" />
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
