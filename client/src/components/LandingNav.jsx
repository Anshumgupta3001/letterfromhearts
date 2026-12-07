import { useEffect, useRef, useState } from 'react'
import { APP_URL, LOGIN_URL } from '../utils/appLinks'
import { HOME_PATH } from '../utils/supportRoutes'

// Sticky "sliding tabs" navbar for the landing page.
// Sits on the lemon hero; a lemon pill slides behind the active (or hovered) tab.

// Links that point at a section on this page become active while that section is in view.
const TABS = [
  { label: 'How it works', href: `${HOME_PATH}#how-postcard` },
  { label: 'Listen',       href: '#listen' },
  { label: 'About',        href: '#story' },
  { label: 'Blogs',        href: '#moods' },
]

const HEART_PATH = 'M12 21C5 16 1 12 1 7a5.5 5.5 0 0 1 11-1 5.5 5.5 0 0 1 11 1c0 5-4 9-11 14Z'

export default function LandingNav() {
  const [active, setActive]   = useState(null) // index of the tab whose section is in view
  const [preview, setPreview] = useState(null) // index of the hovered tab
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const barRef = useRef(null)

  // Scroll spy: the active tab follows the section under the bar
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 4)
      const line = (barRef.current?.offsetHeight || 80) + 40
      let found = null
      TABS.forEach((t, i) => {
        const hash = t.href.split('#')[1]
        if (!hash) return
        const el = document.getElementById(hash)
        if (!el) return
        const r = el.getBoundingClientRect()
        if (r.top <= line && r.bottom > line) found = i
      })
      setActive(found)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])

  // Publish the bar's real height so the hero can fill exactly the rest of the first screen
  useEffect(() => {
    const el = barRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty('--lfh-navh', `${el.offsetHeight}px`))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Mobile menu: close on Escape and on outside click
  useEffect(() => {
    if (!open) return
    const onKey = e => { if (e.key === 'Escape') setOpen(false) }
    const onDown = e => { if (barRef.current && !barRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown) }
  }, [open])

  const shown = preview ?? active

  return (
    <header className={'lfh-nav' + (scrolled ? ' is-scrolled' : '')} ref={barRef}>
      <style>{NAV_CSS}</style>
      <div className="nav-bar">
        <a href={HOME_PATH} className="nav-brand">
          <span className="nav-mark">
            <svg aria-hidden="true" width="18" height="17" viewBox="0 0 24 22" fill="#F8F396"><path d={HEART_PATH} /></svg>
          </span>
          Letter from Heart
        </a>

        <nav aria-label="Main" className="nav-tabs" onMouseLeave={() => setPreview(null)}>
          <span className={'nav-slider' + (shown === null ? ' is-hidden' : '')} aria-hidden="true"
            style={{ transform: `translateX(${(shown ?? 0) * 100}%)` }} />
          {TABS.map((t, i) => (
            <a key={t.label} href={t.href}
              className={'nav-tab' + (shown === i ? ' is-on' : '')}
              aria-current={active === i ? 'page' : undefined}
              onMouseEnter={() => setPreview(i)}
              onFocus={() => setPreview(i)}
              onBlur={() => setPreview(null)}
              onClick={() => { setActive(i); setPreview(null) }}
            >{t.label}</a>
          ))}
        </nav>

        <div className="nav-actions">
          <a href={LOGIN_URL} className="nav-signin">Sign in</a>
          <a href={APP_URL} className="nav-write">Write a letter</a>
          <button type="button" className="nav-menu-btn" aria-label="Menu" aria-expanded={open} aria-controls="lfh-nav-menu" onClick={() => setOpen(o => !o)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F8F396" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="nav-menu" id="lfh-nav-menu">
          {TABS.map((t, i) => (
            <a key={t.label} href={t.href} className={'nav-menu-link' + (active === i ? ' is-on' : '')}
              aria-current={active === i ? 'page' : undefined} onClick={() => { setActive(i); setOpen(false) }}>{t.label}</a>
          ))}
          <a href={LOGIN_URL} className="nav-menu-link" onClick={() => setOpen(false)}>Sign in</a>
          <a href={APP_URL} className="nav-menu-write" onClick={() => setOpen(false)}>Write a letter</a>
        </div>
      )}
    </header>
  )
}

const NAV_CSS = `
.lfh-nav{--col:128px;position:sticky;top:0;z-index:50;background:#F8F396;font-family:'DM Sans',system-ui,sans-serif;color:#2A0512;
  transition:box-shadow .25s ease}
.lfh-nav.is-scrolled{box-shadow:0 10px 24px -18px rgba(42,5,18,.45)}
.lfh-nav *{box-sizing:border-box}
.lfh-nav button{font-family:inherit}
.lfh-nav a:focus-visible,.lfh-nav button:focus-visible{outline:3px solid #2A0512;outline-offset:3px}
.lfh-nav .nav-bar{max-width:1360px;margin:0 auto;padding:18px 40px;display:flex;align-items:center;justify-content:space-between;gap:24px}

.lfh-nav .nav-brand{display:flex;align-items:center;gap:12px;white-space:nowrap;text-decoration:none;color:#2A0512;
  font-family:'Lora',Georgia,serif;font-size:24px;font-weight:500;flex-shrink:0}
.lfh-nav .nav-mark{width:40px;height:40px;border-radius:50%;background:#2A0512;display:grid;place-items:center;flex-shrink:0}

/* tabs capsule */
.lfh-nav .nav-tabs{position:relative;display:grid;grid-template-columns:repeat(4,var(--col));padding:5px;border-radius:999px;background:#2A0512;flex-shrink:0}
.lfh-nav .nav-slider{position:absolute;top:5px;bottom:5px;left:5px;width:var(--col);border-radius:999px;background:#F8F396;
  transition:transform .45s cubic-bezier(.2,.8,.2,1),opacity .2s ease}
.lfh-nav .nav-slider.is-hidden{opacity:0}
.lfh-nav .nav-tab{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;min-height:44px;padding:11px 0;border-radius:999px;
  font-size:15px;font-weight:600;color:#FFF8E8;text-decoration:none;white-space:nowrap;transition:color .3s ease}
.lfh-nav .nav-tab.is-on{color:#2A0512}
.lfh-nav .nav-tabs .nav-tab:focus-visible{outline:2px solid #F8F396;outline-offset:2px}

/* actions */
.lfh-nav .nav-actions{display:flex;align-items:center;gap:20px;flex-shrink:0}
.lfh-nav .nav-signin{font-size:16px;font-weight:500;color:#2A0512;text-decoration:none;white-space:nowrap}
.lfh-nav .nav-write{display:inline-flex;align-items:center;padding:13px 22px;border-radius:999px;background:#2A0512;color:#fff;
  font-size:15px;font-weight:600;line-height:1.2;text-decoration:none;white-space:nowrap}
.lfh-nav .nav-write:hover{background:#4A1024}
.lfh-nav .nav-menu-btn{display:none;width:44px;height:44px;border-radius:50%;border:0;background:#2A0512;cursor:pointer;place-items:center;padding:0;flex-shrink:0}

/* mobile dropdown */
.lfh-nav .nav-menu{position:absolute;top:100%;left:12px;right:12px;z-index:60;display:flex;flex-direction:column;gap:4px;
  background:#2A0512;border-radius:24px;padding:10px;box-shadow:0 24px 40px -20px rgba(42,5,18,.5)}
.lfh-nav .nav-menu-link{display:flex;align-items:center;min-height:44px;padding:14px 18px;border-radius:999px;
  font-size:17px;font-weight:600;color:#FFF8E8;text-decoration:none}
.lfh-nav .nav-menu-link.is-on{background:#F8F396;color:#2A0512}
.lfh-nav .nav-menu-write{display:flex;align-items:center;justify-content:center;padding:14px;border-radius:999px;background:#F8F396;color:#2A0512;
  font-size:16px;font-weight:600;text-decoration:none;margin-top:4px}
.lfh-nav .nav-menu a:focus-visible{outline:2px solid #F8F396;outline-offset:2px}

@media (max-width:1100px){.lfh-nav{--col:108px} .lfh-nav .nav-bar{padding-left:28px;padding-right:28px} .lfh-nav .nav-brand{font-size:22px}}
@media (max-width:960px){
  .lfh-nav .nav-bar{padding:14px 16px}
  .lfh-nav .nav-tabs,.lfh-nav .nav-signin{display:none}
  .lfh-nav .nav-brand{font-size:20px;gap:10px}
  .lfh-nav .nav-actions{gap:10px}
  .lfh-nav .nav-menu-btn{display:grid}
}
@media (min-width:961px){.lfh-nav .nav-menu{display:none}}
@media (max-width:400px){.lfh-nav .nav-write{display:none}}
@media (prefers-reduced-motion:reduce){.lfh-nav .nav-slider,.lfh-nav .nav-tab,.lfh-nav{transition:none}}

/* sections reached from the nav stop below the sticky bar */
.lfh-landing [id]{scroll-margin-top:96px}
`
