import { useState, useEffect } from 'react'
import {
  BarChart3, Database, Bot, Palette, Sparkles, Brain, ArrowUpRight,
  TrendingUp, Cloud, Globe, Zap,
} from 'lucide-react'

// ── Video sources ─────────────────────────────────────────────────────────────
const INTEL_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4'
// Replace STUDIO_VIDEO with a creative/design/AI themed video URL when available
const STUDIO_VIDEO = INTEL_VIDEO

const NAV_LINKS = ['Services', 'Industries', 'Insights', 'About']

// ── Intelligence content ──────────────────────────────────────────────────────
const INTEL_SERVICES = [
  { Icon: BarChart3,  title: 'BI & Analytics',         desc: 'Dashboards · KPIs · Insights'      },
  { Icon: TrendingUp, title: 'Data Strategy',           desc: 'Governance · Architecture · Scale'  },
  { Icon: Cloud,      title: 'Cloud & Infrastructure',  desc: 'Azure · AWS · GCP'                  },
  { Icon: Database,   title: 'Data Engineering',        desc: 'Databricks · Snowflake · dbt'       },
  { Icon: Brain,      title: 'Enterprise AI',           desc: 'ML models · Predictive analytics'   },
]
const INTEL_TOOLS = [
  'Power BI','Azure','Snowflake','Databricks','Tableau',
  'AWS','GCP','Python','dbt','Microsoft Fabric','Looker','BigQuery',
]

// ── Studio content ────────────────────────────────────────────────────────────
const STUDIO_SERVICES = [
  { Icon: Bot,     title: 'AI & Agentic Systems', desc: 'Autonomous workflows, LLM pipelines and intelligent agents built to scale.',  accent: '#60A5FA', rgb: '96,165,250'  },
  { Icon: Palette, title: 'Creative & Design',    desc: '3D, motion, UI/UX systems and brand identity crafted from the ground up.',    accent: '#F472B6', rgb: '244,114,182' },
  { Icon: Globe,   title: 'Web & Applications',   desc: 'React platforms, mobile apps, PWAs and enterprise-grade digital products.',   accent: '#34D399', rgb: '52,211,153'  },
  { Icon: Zap,     title: 'Growth & Marketing',   desc: 'Performance ads, SEO campaigns and conversion optimization that compounds.',  accent: '#FBBF24', rgb: '251,191,36'  },
]

// ── Mode definitions ──────────────────────────────────────────────────────────
const MODES = {
  intelligence: {
    eyebrow:           'Data Intelligence & Strategy Consulting',
    headline:          'We engineer clarity\nfrom complexity.',
    sub:               'Enterprise-grade data strategy, business intelligence, and analytics — delivered by specialists who speak both technology and the boardroom.',
    cta1:              'Book a Discovery Call',
    cta2:              'View Case Studies',
    eyebrowColor:      'rgba(147,197,253,0.9)',
    eyebrowRule:       '#93C5FD',
    ctaPrimaryBg:      '#2563EB',
    ctaPrimaryColor:   '#fff',
    ctaShadow:         'rgba(37,99,235,0.40)',
    navCtaBg:          '#2563EB',
    navCtaColor:       '#fff',
    navCtaShadow:      'rgba(37,99,235,0.44)',
    navCtaLabel:       'Book a Consultation',
    activePillText:    '#1D4ED8',
    cardChip:          'Trusted by data-driven enterprises',
    CardChipIcon:      Brain,
    cardHeadline:      'Strategy. Data.\nIntelligence.',
    stats:             [{ val:'200+', label:'Clients' }, { val:'15+', label:'Years' }, { val:'40+', label:'Sectors' }],
    gradient:          'radial-gradient(ellipse 80% 60% at 88% 6%, rgba(37,99,235,0.22) 0%, transparent 55%), linear-gradient(180deg, rgba(2,8,28,0.60) 0%, rgba(2,8,28,0.88) 100%)',
    videoFilter:       'grayscale(0.45) saturate(0.65) brightness(0.40) contrast(1.06)',
  },
  studio: {
    eyebrow:           'Creative Intelligence Studio',
    headline:          'We build experiences\nthe world remembers.',
    sub:               'From agentic AI workflows to immersive digital products — we design, build, and launch what others only imagine.',
    cta1:              'Start a Project',
    cta2:              'See Our Work',
    eyebrowColor:      'rgba(253,230,138,0.9)',
    eyebrowRule:       '#FCD34D',
    ctaPrimaryBg:      'linear-gradient(135deg,#F59E0B 0%,#F97316 100%)',
    ctaPrimaryColor:   '#000',
    ctaShadow:         'rgba(245,158,11,0.40)',
    navCtaBg:          'linear-gradient(135deg,#F59E0B 0%,#F97316 100%)',
    navCtaColor:       '#000',
    navCtaShadow:      'rgba(245,158,11,0.44)',
    navCtaLabel:       'Start a Project',
    activePillText:    '#92400E',
    cardChip:          'Creative Intelligence Studio',
    CardChipIcon:      Sparkles,
    cardHeadline:      'Design. Build.\nAutomate.',
    stats:             [{ val:'80+', label:'Products shipped' }, { val:'3x', label:'Avg. lift' }, { val:'∞', label:'Iterations' }],
    gradient:          'radial-gradient(ellipse 70% 52% at 12% 24%, rgba(245,158,11,0.18) 0%, transparent 50%), radial-gradient(ellipse 80% 60% at 90% 85%, rgba(139,92,246,0.22) 0%, transparent 55%), linear-gradient(180deg, rgba(5,3,18,0.58) 0%, rgba(5,3,18,0.86) 100%)',
    videoFilter:       'saturate(1.35) brightness(0.40) contrast(1.1) hue-rotate(-8deg)',
  },
}

// ── FadeIn ────────────────────────────────────────────────────────────────────
function FadeIn({ delay = 0, children }) {
  const [go, setGo] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setGo(true), delay)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div style={{
      opacity: go ? 1 : 0,
      transform: go ? 'translateY(0)' : 'translateY(12px)',
      transition: 'opacity 600ms ease, transform 700ms ease',
    }}>{children}</div>
  )
}

// ── AnimatedHeading ──────────────────────────────────────────────────────────
function AnimatedHeading({ text, charDelay = 22, initialDelay = 100 }) {
  const [go, setGo] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setGo(true), 50)
    return () => clearTimeout(t)
  }, [])
  const lines = text.split('\n')
  const lineBaseIdx = lines.map((_, i) => lines.slice(0, i).reduce((s, l) => s + l.length, 0))
  return (
    <h1 style={{
      fontSize: 'clamp(2.2rem, 5.5vw, 5rem)',
      fontWeight: 300,
      color: '#fff',
      letterSpacing: '-0.045em',
      lineHeight: 1.0,
      marginBottom: 24,
    }}>
      {lines.map((line, li) => {
        const words = line.split(' ')
        let wordBase = lineBaseIdx[li]
        return (
          <span key={li} style={{ display: 'block' }}>
            {words.map((word, wi) => {
              const start = wordBase
              wordBase += word.length + 1
              return (
                <span key={wi}>
                  <span style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
                    {word.split('').map((char, ci) => {
                      const idx = start + ci
                      return (
                        <span key={ci} style={{
                          display: 'inline-block',
                          opacity: go ? 1 : 0,
                          transform: go ? 'translateY(0)' : 'translateY(22px)',
                          transition: [
                            `opacity 550ms ${initialDelay + idx * charDelay}ms cubic-bezier(0.2,0.7,0.2,1)`,
                            `transform 650ms ${initialDelay + idx * charDelay}ms cubic-bezier(0.2,0.7,0.2,1)`,
                          ].join(', '),
                        }}>{char}</span>
                      )
                    })}
                  </span>
                  {wi < words.length - 1 && ' '}
                </span>
              )
            })}
          </span>
        )
      })}
    </h1>
  )
}

// ── Logo ──────────────────────────────────────────────────────────────────────
function Logo({ mode }) {
  const isIntel    = mode === 'intelligence'
  const accent     = isIntel ? '#2563EB' : '#F59E0B'
  const accentSoft = isIntel ? 'rgba(37,99,235,0.26)' : 'rgba(245,158,11,0.26)'
  const glowDot    = isIntel ? '#60A5FA' : '#FCD34D'
  const glow       = isIntel ? 'rgba(37,99,235,0.55)' : 'rgba(245,158,11,0.55)'
  const tagline    = isIntel ? 'Enterprise Data Consulting' : 'Creative Intelligence Studio'

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 11, flexShrink: 0 }}>

      {/* Animated hexagonal mark */}
      <svg width="40" height="40" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">

        {/* Outer hex */}
        <polygon points="36,4 66,20 66,52 36,68 6,52 6,20"
          fill="none" stroke="#1E3A5F" strokeWidth="1" opacity="0.5" />

        {/* Inner hex — filled dark */}
        <polygon points="36,10 60,23 60,49 36,62 12,49 12,23"
          fill="rgba(15,23,42,0.92)" stroke={accentSoft} strokeWidth="1" />

        {/* Slow-orbit dashed ring */}
        <circle cx="36" cy="36" r="31" fill="none" stroke={accentSoft} strokeWidth="0.7" strokeDasharray="2 5">
          <animateTransform attributeName="transform" type="rotate"
            from="0 36 36" to="360 36 36" dur="20s" repeatCount="indefinite" />
        </circle>

        {/* Neural connector n1→n2 */}
        <line x1="36" y1="13" x2="12" y2="31"
          stroke={accent} strokeWidth="0.8" opacity="0.45" strokeDasharray="3 3">
          <animate attributeName="stroke-dashoffset" from="0" to="-12" dur="1.6s" repeatCount="indefinite" />
        </line>

        {/* Neural connector n1→n3 */}
        <line x1="36" y1="13" x2="60" y2="31"
          stroke={accent} strokeWidth="0.8" opacity="0.45" strokeDasharray="3 3">
          <animate attributeName="stroke-dashoffset" from="0" to="-12" dur="1.6s" repeatCount="indefinite" />
        </line>

        {/* Sparkline — draws in once on mount */}
        <polyline
          points="14,44 20,38 26,42 32,34 38,40 44,30 50,35 56,26"
          fill="none" stroke={accent} strokeWidth="1.6"
          strokeLinecap="round" strokeLinejoin="round"
          opacity="0.9"
          strokeDasharray="120" strokeDashoffset="120">
          <animate attributeName="stroke-dashoffset" from="120" to="0"
            dur="1.4s" fill="freeze" begin="0.3s"
            calcMode="spline" keySplines="0.16 1 0.3 1" />
        </polyline>

        {/* Sparkline tip pulse */}
        <circle cx="56" cy="26" r="2.5" fill={glowDot}>
          <animate attributeName="r" values="2.5;4;2.5" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0.45;1" dur="2s" repeatCount="indefinite" />
        </circle>

        {/* BI bar chart — 5 bars rise in on load */}
        <rect x="17" y="54" width="5" height="6"  rx="1" fill={accent} opacity="0.35">
          <animate attributeName="height" values="0;6"   dur="0.32s" fill="freeze" begin="0.5s" />
          <animate attributeName="y"      values="60;54"  dur="0.32s" fill="freeze" begin="0.5s" />
        </rect>
        <rect x="24" y="50" width="5" height="10" rx="1" fill={accent} opacity="0.55">
          <animate attributeName="height" values="0;10"  dur="0.32s" fill="freeze" begin="0.62s" />
          <animate attributeName="y"      values="60;50"  dur="0.32s" fill="freeze" begin="0.62s" />
        </rect>
        <rect x="31" y="52" width="5" height="8"  rx="1" fill={accent} opacity="0.7">
          <animate attributeName="height" values="0;8"   dur="0.32s" fill="freeze" begin="0.74s" />
          <animate attributeName="y"      values="60;52"  dur="0.32s" fill="freeze" begin="0.74s" />
        </rect>
        <rect x="38" y="47" width="5" height="13" rx="1" fill={accent} opacity="1">
          <animate attributeName="height" values="0;13"  dur="0.32s" fill="freeze" begin="0.86s" />
          <animate attributeName="y"      values="60;47"  dur="0.32s" fill="freeze" begin="0.86s" />
        </rect>
        <rect x="45" y="50" width="5" height="10" rx="1" fill={accent} opacity="0.65">
          <animate attributeName="height" values="0;10"  dur="0.32s" fill="freeze" begin="0.98s" />
          <animate attributeName="y"      values="60;50"  dur="0.32s" fill="freeze" begin="0.98s" />
        </rect>

        {/* Neural nodes: top, mid-left, mid-right */}
        <circle cx="36" cy="13" r="3.5" fill={accent}>
          <animate attributeName="r" values="3.5;5;3.5" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0.55;1" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="12" cy="31" r="3.5" fill={accent}>
          <animate attributeName="r" values="3.5;5;3.5" dur="2.4s" begin="0.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0.55;1" dur="2.4s" begin="0.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="60" cy="31" r="3.5" fill={accent}>
          <animate attributeName="r" values="3.5;5;3.5" dur="2.4s" begin="0.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0.55;1" dur="2.4s" begin="0.8s" repeatCount="indefinite" />
        </circle>

        {/* Center data node with expanding ring */}
        <circle cx="36" cy="36" r="3.5" fill={accent}>
          <animate attributeName="r" values="3.5;5.5;3.5" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0.5;1" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="36" cy="36" r="6" fill="none" stroke={accent} strokeWidth="0.6" opacity="0.3">
          <animate attributeName="r" values="6;15;6" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.35;0;0.35" dur="3s" repeatCount="indefinite" />
        </circle>

        {/* Blinking AI cursor — top-right */}
        <rect x="61" y="5" width="6" height="6" rx="1.5" fill={glowDot}>
          <animate attributeName="opacity" values="1;0;1" dur="1.1s" calcMode="discrete" repeatCount="indefinite" />
        </rect>

      </svg>

      {/* Wordmark + micro tagline */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <span style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: 19,
          letterSpacing: '0.07em',
          color: '#fff',
          lineHeight: 1,
          userSelect: 'none',
        }}>
          BIV<span style={{
            color: accent,
            textShadow: `0 0 18px ${glow}`,
            transition: 'color 0.65s ease, text-shadow 0.65s ease',
          }}>ONIX</span>
        </span>
        <span style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 7.5,
          letterSpacing: '0.27em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.28)',
          fontWeight: 400,
          lineHeight: 1,
          whiteSpace: 'nowrap',
        }}>{tagline}</span>
      </div>

    </div>
  )
}

// ── Navbar ────────────────────────────────────────────────────────────────────
function Navbar({ mode }) {
  const m = MODES[mode]
  return (
    <header className="px-4 md:px-8 lg:px-12" style={{ paddingTop: 16 }}>
      <nav className="liquid-glass rounded-2xl" style={{
        maxWidth: 1280, margin: '0 auto',
        padding: '13px 28px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <Logo mode={mode} />
        <div className="hidden md:flex items-center" style={{ gap: 34 }}>
          {NAV_LINKS.map(l => (
            <a key={l} href="#" style={{
              fontSize: 13.5, color: 'rgba(255,255,255,0.72)',
              textDecoration: 'none', letterSpacing: '0.01em',
              transition: 'color 180ms ease',
            }}
              onMouseEnter={e => { e.target.style.color = '#fff' }}
              onMouseLeave={e => { e.target.style.color = 'rgba(255,255,255,0.72)' }}
            >{l}</a>
          ))}
        </div>
        <button style={{
          background: m.navCtaBg,
          color: m.navCtaColor,
          padding: '9px 20px', borderRadius: 8,
          fontSize: 13.5, fontWeight: 600, border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 7,
          boxShadow: `0 4px 16px ${m.navCtaShadow}`,
          transition: 'transform 150ms ease, box-shadow 150ms ease',
          whiteSpace: 'nowrap',
        }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-1px)'
            e.currentTarget.style.boxShadow = `0 8px 24px ${m.navCtaShadow}`
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = ''
            e.currentTarget.style.boxShadow = `0 4px 16px ${m.navCtaShadow}`
          }}
        >
          {m.navCtaLabel} <ArrowUpRight size={13} />
        </button>
      </nav>
    </header>
  )
}

// ── Mode Switch ───────────────────────────────────────────────────────────────
function ModeSwitch({ mode, onSwitch }) {
  const isIntel = mode === 'intelligence'
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '18px 0 8px' }}>
      <div className="liquid-glass" style={{
        display: 'inline-flex', borderRadius: 999, padding: 5, position: 'relative',
      }}>
        <div style={{
          position: 'absolute', top: 5, bottom: 5, left: 5,
          width: 'calc(50% - 5px)',
          background: '#fff',
          borderRadius: 999,
          transform: `translateX(${isIntel ? '0%' : '100%'})`,
          transition: 'transform 500ms cubic-bezier(0.22,1,0.36,1)',
          zIndex: 0,
          boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
        }} />
        {[
          { key: 'intelligence', Icon: BarChart3, label: 'Intelligence' },
          { key: 'studio',       Icon: Sparkles,  label: 'Studio'       },
        ].map(({ key, Icon, label }) => {
          const active = mode === key
          return (
            <button key={key} onClick={() => onSwitch(key)} style={{
              position: 'relative', zIndex: 1,
              display: 'flex', alignItems: 'center', gap: 7,
              padding: '9px 26px',
              fontSize: 11.5, fontWeight: 600,
              letterSpacing: '0.07em', textTransform: 'uppercase',
              background: 'none', border: 'none', cursor: 'pointer',
              color: active ? MODES[key].activePillText : 'rgba(255,255,255,0.6)',
              transition: 'color 350ms ease',
              whiteSpace: 'nowrap',
            }}>
              <Icon size={13} strokeWidth={2.5} />
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ── Intelligence left column ──────────────────────────────────────────────────
function IntelLeft({ m }) {
  return (
    <div className="lg:col-span-7">
      <FadeIn delay={0}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
          <div style={{ width: 28, height: 1, background: m.eyebrowRule, flexShrink: 0 }} />
          <span style={{
            fontSize: 10.5, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase',
            color: m.eyebrowColor,
          }}>{m.eyebrow}</span>
        </div>
      </FadeIn>

      <AnimatedHeading text={m.headline} />

      <FadeIn delay={460}>
        <p style={{
          fontSize: 'clamp(14px,1.45vw,16.5px)',
          color: '#94A3B8', maxWidth: '54ch', lineHeight: 1.78, marginBottom: 24,
        }}>{m.sub}</p>
      </FadeIn>

      {/* Service strip */}
      <FadeIn delay={640}>
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: 16, marginBottom: 14,
          display: 'flex', flexWrap: 'wrap', alignItems: 'center',
        }}>
          {INTEL_SERVICES.map((svc, i) => (
            <div key={svc.title} style={{ display: 'flex', alignItems: 'center' }}>
              {i > 0 && (
                <span style={{ color: 'rgba(255,255,255,0.14)', padding: '0 10px', fontSize: 13, lineHeight: 1 }}>|</span>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <svc.Icon size={11} color="#60A5FA" strokeWidth={2.2} />
                <span style={{ fontSize: 12, fontWeight: 500, color: 'rgba(255,255,255,0.78)', letterSpacing: '0.01em' }}>
                  {svc.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>

      {/* Tech tool badges */}
      <FadeIn delay={760}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 32 }}>
          {INTEL_TOOLS.map(tool => (
            <span key={tool} style={{
              fontSize: 10.5, color: 'rgba(255,255,255,0.38)',
              border: '1px solid rgba(255,255,255,0.10)',
              borderRadius: 4, padding: '3px 9px',
              fontWeight: 500, letterSpacing: '0.02em',
              background: 'rgba(255,255,255,0.02)',
            }}>{tool}</span>
          ))}
        </div>
      </FadeIn>

      {/* CTAs */}
      <FadeIn delay={900}>
        <CtaRow m={m} />
      </FadeIn>
    </div>
  )
}

// ── Studio left column ────────────────────────────────────────────────────────
function StudioLeft({ m }) {
  return (
    <div className="lg:col-span-7">
      <FadeIn delay={0}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
          <div style={{ width: 28, height: 1, background: m.eyebrowRule, flexShrink: 0 }} />
          <span style={{
            fontSize: 10.5, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase',
            color: m.eyebrowColor,
          }}>{m.eyebrow}</span>
        </div>
      </FadeIn>

      <AnimatedHeading text={m.headline} />

      <FadeIn delay={460}>
        <p style={{
          fontSize: 'clamp(14px,1.45vw,16.5px)',
          color: '#94A3B8', maxWidth: '54ch', lineHeight: 1.78, marginBottom: 24,
        }}>{m.sub}</p>
      </FadeIn>

      {/* 2×2 service grid */}
      <FadeIn delay={640}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9, marginBottom: 32,
        }}>
          {STUDIO_SERVICES.map(svc => (
            <div
              key={svc.title}
              style={{
                padding: '14px 16px', borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.09)',
                background: `linear-gradient(135deg, rgba(${svc.rgb},0.09) 0%, rgba(255,255,255,0.02) 100%)`,
                cursor: 'pointer',
                transition: 'border-color 220ms ease, background 220ms ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `rgba(${svc.rgb},0.42)`
                e.currentTarget.style.background = `linear-gradient(135deg, rgba(${svc.rgb},0.15) 0%, rgba(255,255,255,0.04) 100%)`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)'
                e.currentTarget.style.background = `linear-gradient(135deg, rgba(${svc.rgb},0.09) 0%, rgba(255,255,255,0.02) 100%)`
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 7 }}>
                <div style={{
                  width: 26, height: 26, borderRadius: 7, flexShrink: 0,
                  background: `rgba(${svc.rgb},0.18)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: svc.accent,
                }}>
                  <svc.Icon size={12} strokeWidth={2.2} />
                </div>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: '#fff', letterSpacing: '-0.01em' }}>
                  {svc.title}
                </span>
              </div>
              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.42)', lineHeight: 1.55 }}>{svc.desc}</p>
            </div>
          ))}
        </div>
      </FadeIn>

      <FadeIn delay={880}>
        <CtaRow m={m} />
      </FadeIn>
    </div>
  )
}

// ── Shared CTA row ────────────────────────────────────────────────────────────
function CtaRow({ m }) {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <button
        style={{
          background: m.ctaPrimaryBg,
          color: m.ctaPrimaryColor,
          padding: '13px 28px', borderRadius: 10,
          fontSize: 14, fontWeight: 600, border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 8,
          boxShadow: `0 6px 24px ${m.ctaShadow}`,
          transition: 'transform 180ms ease, box-shadow 180ms ease',
          letterSpacing: '-0.01em', whiteSpace: 'nowrap',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'translateY(-2px)'
          e.currentTarget.style.boxShadow = `0 12px 32px ${m.ctaShadow}`
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = ''
          e.currentTarget.style.boxShadow = `0 6px 24px ${m.ctaShadow}`
        }}
      >
        {m.cta1} <ArrowUpRight size={15} />
      </button>
      <button
        style={{
          background: 'transparent',
          border: '1px solid rgba(255,255,255,0.22)',
          color: 'rgba(255,255,255,0.82)',
          padding: '13px 28px', borderRadius: 10,
          fontSize: 14, fontWeight: 500, cursor: 'pointer',
          transition: 'border-color 180ms ease, color 180ms ease',
          whiteSpace: 'nowrap',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.55)'
          e.currentTarget.style.color = '#fff'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.22)'
          e.currentTarget.style.color = 'rgba(255,255,255,0.82)'
        }}
      >
        {m.cta2}
      </button>
    </div>
  )
}

// ── Right glass card ──────────────────────────────────────────────────────────
function HeroRight({ m }) {
  const { CardChipIcon, cardChip, cardHeadline, stats } = m
  return (
    <div className="lg:col-span-5">
      <FadeIn delay={620}>
        <div className="liquid-glass rounded-2xl" style={{
          border: '1px solid rgba(255,255,255,0.14)',
          padding: '28px 28px 24px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <CardChipIcon size={12} strokeWidth={2} color="rgba(255,255,255,0.5)" />
            <span style={{
              fontSize: 9.5, textTransform: 'uppercase',
              letterSpacing: '0.3em', color: 'rgba(255,255,255,0.5)',
            }}>{cardChip}</span>
          </div>

          <div style={{
            fontSize: 'clamp(1.35rem,2.4vw,2rem)',
            fontWeight: 300, color: '#fff', lineHeight: 1.28,
            marginBottom: 26, letterSpacing: '-0.03em',
          }}>
            {cardHeadline.split('\n').map((line, i) => (
              <span key={i} style={{ display: 'block' }}>{line}</span>
            ))}
          </div>

          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3,1fr)',
            borderTop: '1px solid rgba(255,255,255,0.09)', paddingTop: 20, gap: 8,
          }}>
            {stats.map(({ val, label }) => (
              <div key={label}>
                <div style={{
                  fontSize: 'clamp(1.1rem,1.9vw,1.5rem)',
                  fontWeight: 500, color: '#fff', marginBottom: 4, letterSpacing: '-0.02em',
                }}>{val}</div>
                <div style={{
                  fontSize: 9.5, textTransform: 'uppercase',
                  letterSpacing: '0.14em', color: 'rgba(255,255,255,0.46)',
                  lineHeight: 1.4,
                }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </div>
  )
}

// ── Root ──────────────────────────────────────────────────────────────────────
export default function HeroLanding() {
  const [mode, setMode] = useState('intelligence')
  const m = MODES[mode]

  return (
    <div style={{ position: 'relative', minHeight: '100dvh', overflow: 'hidden', background: '#000' }}>

      {/* Single video — CSS filter transitions between modes */}
      <video
        src={mode === 'intelligence' ? INTEL_VIDEO : STUDIO_VIDEO}
        autoPlay loop muted playsInline
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          objectFit: 'cover', zIndex: 0,
          filter: m.videoFilter,
          transition: 'filter 1.4s ease',
        }}
      />

      {/* Intelligence gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: MODES.intelligence.gradient,
        opacity: mode === 'intelligence' ? 1 : 0,
        transition: 'opacity 1.1s ease',
      }} />

      {/* Studio gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: MODES.studio.gradient,
        opacity: mode === 'studio' ? 1 : 0,
        transition: 'opacity 1.1s ease',
      }} />

      {/* Grid */}
      <div className="hero-grid" style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 10,
        minHeight: '100dvh', display: 'flex', flexDirection: 'column',
      }}>
        <Navbar mode={mode} />
        <ModeSwitch mode={mode} onSwitch={setMode} />

        <div
          className="px-6 md:px-12 lg:px-16 pb-12 md:pb-16"
          style={{ flex: 1, display: 'flex', alignItems: 'flex-end' }}
        >
          {/* key={mode} remounts → re-triggers all animations */}
          <div
            key={mode}
            className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-14 w-full"
            style={{ maxWidth: 1280, margin: '0 auto', width: '100%' }}
          >
            {mode === 'intelligence'
              ? <IntelLeft m={m} />
              : <StudioLeft m={m} />
            }
            <HeroRight m={m} />
          </div>
        </div>
      </div>
    </div>
  )
}
