// HeroSection.jsx
// Main file — imports CarSVG and ContentSection
// All scroll animation logic lives here

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import CarSVG from './CarSVG'
import ContentSection from './ContentSection'

const stats = [
  { num: '58%', desc: 'Increase in pick-up point use' },
  { num: '23%', desc: 'Decreased customer phone calls' },
  { num: '27%', desc: 'Increase in pick-up point use' },
  { num: '40%', desc: 'Decreased customer phone calls' },
]

export default function HeroSection() {
  const carRef      = useRef(null)
  const heroRef     = useRef(null)
  const headlineRef = useRef(null)
  const subRef      = useRef(null)
  const statsRef    = useRef(null)
  const hintRef     = useRef(null)
  const blobRef     = useRef(null)
  const progressRef = useRef(null)
  const rafId       = useRef(null)

  useEffect(() => {

    // ─────────────────────────────────────
    // PART 1: Page load intro animation
    // ─────────────────────────────────────
    const timer = setTimeout(() => {
      const chars     = document.querySelectorAll('.char')
      const statItems = document.querySelectorAll('.stat-item')
      const statDivs  = document.querySelectorAll('.stat-divider')

      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .to(chars,            { opacity: 1, y: 0, duration: 0.6, stagger: 0.055 })
        .to(subRef.current,   { opacity: 1, y: 0, duration: 0.7 }, '-=0.2')
        .from(carRef.current, { y: 50, opacity: 0, duration: 1.0, ease: 'power4.out' }, '-=0.5')
        .to(statItems,        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, '-=0.4')
        .to(statDivs,         { opacity: 1, duration: 0.4 }, '-=0.5')
        .to(hintRef.current,  { opacity: 1, duration: 0.5 }, '-=0.2')
    }, 150)

    // ─────────────────────────────────────
    // PART 2: Scroll-driven animation
    // ─────────────────────────────────────
    const SCROLL_ZONE = window.innerHeight * 2.5

    const handleScroll = () => {
      if (rafId.current) cancelAnimationFrame(rafId.current)
      rafId.current = requestAnimationFrame(() => {
        const p = Math.min(window.scrollY / SCROLL_ZONE, 1)

        if (progressRef.current)
          progressRef.current.style.transform = `scaleX(${p})`

        if (carRef.current)
          carRef.current.style.transform = `translateY(${p * 80}px)`

        if (headlineRef.current) {
          headlineRef.current.style.opacity   = Math.max(0, 1 - p / 0.35)
          headlineRef.current.style.transform = `translateY(${p * -60}px)`
        }

        if (subRef.current)
          subRef.current.style.opacity = Math.max(0, 1 - p / 0.28)

        if (statsRef.current)
          statsRef.current.style.opacity = Math.max(0, 1 - p / 0.22)

        if (hintRef.current)
          hintRef.current.style.opacity = Math.max(0, 1 - p / 0.12)

        if (blobRef.current)
          blobRef.current.style.transform = `translate(-50%, -50%) scale(${1 + p * 0.5})`
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', handleScroll)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [])

  return (
    <>
      {/* Progress bar */}
      <div ref={progressRef} style={{ position:'fixed', top:0, left:0, height:'2px', width:'100%', background:'var(--accent)', zIndex:200, transformOrigin:'left', transform:'scaleX(0)' }} />

      {/* Side labels */}
      <span style={{ position:'fixed', left:'1.5rem', bottom:'30vh', zIndex:50, fontFamily:"'Space Mono',monospace", fontSize:'0.58rem', letterSpacing:'0.2em', color:'var(--muted)', textTransform:'uppercase', writingMode:'vertical-lr' }}>Scroll to explore</span>
      <span style={{ position:'fixed', right:'1.5rem', bottom:'30vh', zIndex:50, fontFamily:"'Space Mono',monospace", fontSize:'0.58rem', letterSpacing:'0.2em', color:'var(--muted)', textTransform:'uppercase', writingMode:'vertical-lr', transform:'rotate(180deg)' }}>2024 Edition</span>

      {/* Navbar */}
      <nav style={{ position:'fixed', top:0, left:0, right:0, zIndex:100, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'1.5rem 3rem' }}>
        <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'1.6rem', letterSpacing:'0.15em', color:'var(--accent)' }}>ITZFIZZ</div>
        <ul style={{ display:'flex', gap:'2.5rem', listStyle:'none' }}>
          {['Home','About','Services','Contact'].map(l => (
            <li key={l}><a href="#" style={{ fontFamily:"'Space Mono',monospace", fontSize:'0.72rem', letterSpacing:'0.12em', color:'var(--muted)', textDecoration:'none', textTransform:'uppercase' }}>{l}</a></li>
          ))}
        </ul>
        <button style={{ fontFamily:"'Space Mono',monospace", fontSize:'0.72rem', letterSpacing:'0.12em', textTransform:'uppercase', padding:'0.55rem 1.4rem', border:'1px solid var(--accent)', color:'var(--accent)', background:'transparent', cursor:'pointer' }}>Get Started</button>
      </nav>

      {/* Hero — position fixed so it never disappears */}
      <section ref={heroRef} style={{ position:'fixed', top:0, left:0, width:'100%', height:'100vh', display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', overflow:'hidden', zIndex:1 }}>

        {/* Grid bg */}
        <div style={{ position:'absolute', inset:0, zIndex:0, backgroundImage:'linear-gradient(rgba(232,255,71,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(232,255,71,0.04) 1px,transparent 1px)', backgroundSize:'60px 60px', maskImage:'radial-gradient(ellipse 80% 80% at 50% 50%,black 40%,transparent 100%)', WebkitMaskImage:'radial-gradient(ellipse 80% 80% at 50% 50%,black 40%,transparent 100%)' }} />

        {/* Glow blob */}
        <div ref={blobRef} style={{ position:'absolute', zIndex:1, width:'520px', height:'520px', borderRadius:'50%', background:'radial-gradient(circle,rgba(232,255,71,0.07) 0%,transparent 70%)', top:'50%', left:'50%', transform:'translate(-50%,-50%)', pointerEvents:'none' }} />

        {/* Car — from CarSVG.jsx */}
        <div style={{ position:'absolute', inset:0, zIndex:2, display:'flex', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
          <div ref={carRef} style={{ width:'min(32vw,360px)', filter:'drop-shadow(0 0 40px rgba(232,255,71,0.2)) drop-shadow(0 20px 60px rgba(0,0,0,0.95))', willChange:'transform' }}>
            <CarSVG />
          </div>
        </div>

        {/* Headline */}
        <div style={{ position:'relative', zIndex:10, display:'flex', flexDirection:'column', alignItems:'center', pointerEvents:'none', marginBottom:'10rem' }}>
          <h1 ref={headlineRef} style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'clamp(4rem,11vw,13rem)', lineHeight:0.88, letterSpacing:'0.22em', color:'var(--text)', display:'flex', gap:'0.06em', willChange:'transform,opacity' }}>
            {'WELCOME'.split('').map((c,i) => (
              <span key={i} className="char" style={{ display:'inline-block', opacity:0, transform:'translateY(40px)' }}>{c}</span>
            ))}
          </h1>
          <p ref={subRef} style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'clamp(1.5rem,4vw,5rem)', letterSpacing:'0.5em', color:'var(--accent)', marginTop:'0.05em', opacity:0, transform:'translateY(20px)', willChange:'opacity' }}>ITZFIZZ</p>
        </div>

        {/* Stats */}
        <div ref={statsRef} style={{ position:'absolute', bottom:'3rem', left:0, right:0, zIndex:10, display:'flex', justifyContent:'center', gap:'3rem', padding:'0 3rem', willChange:'opacity' }}>
          {stats.map((s,i) => (
            <>
              {i > 0 && <div key={`d${i}`} className="stat-divider" style={{ width:'1px', height:'50px', background:'linear-gradient(to bottom,transparent,var(--muted),transparent)', alignSelf:'center', opacity:0 }} />}
              <div key={`s${i}`} className="stat-item" style={{ display:'flex', flexDirection:'column', gap:'0.3rem', opacity:0, transform:'translateY(24px)' }}>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:'clamp(2rem,4vw,3.5rem)', lineHeight:1, color:'var(--accent)' }}>{s.num}</div>
                <div style={{ fontFamily:"'Space Mono',monospace", fontSize:'0.6rem', letterSpacing:'0.08em', color:'var(--muted)', textTransform:'uppercase', maxWidth:'130px', lineHeight:1.5 }}>{s.desc}</div>
              </div>
            </>
          ))}
        </div>

        {/* Scroll hint */}
        <div ref={hintRef} style={{ position:'absolute', bottom:'2rem', right:'3rem', zIndex:20, display:'flex', flexDirection:'column', alignItems:'center', gap:'0.5rem', opacity:0 }}>
          <span style={{ fontFamily:"'Space Mono',monospace", fontSize:'0.6rem', letterSpacing:'0.2em', color:'var(--muted)', textTransform:'uppercase', writingMode:'vertical-lr' }}>Scroll</span>
          <div style={{ width:'1px', height:'50px', background:'linear-gradient(to bottom,var(--muted),transparent)', animation:'scrollPulse 1.8s ease-in-out infinite' }} />
        </div>
      </section>

      {/* Creates scroll height */}
      <div style={{ height:'350vh' }} />

      {/* Content section — from ContentSection.jsx */}
      <ContentSection />

      <style>{`
        @keyframes scrollPulse {
          0%,100%{transform:scaleY(1);opacity:0.5}
          50%{transform:scaleY(0.6);opacity:1}
        }
      `}</style>
    </>
  )
}
