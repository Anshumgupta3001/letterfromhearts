import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import LandingNav from '../components/LandingNav'
import LandingFooter from '../components/LandingFooter'
import { POLICIES, SUPPORT_EMAIL } from '../data/supportContent'
import { HOME_PATH, SUPPORT_ROUTES } from '../utils/supportRoutes'

// Public support pages: Privacy policy, Terms of service, Refund policy, Contact us.
// Same shell as the landing page (sticky nav, lemon header, rounded sheet, footer).
// Policy text lives in data/supportContent.js and is shown word for word.

const HEART_PATH = 'M12 21C5 16 1 12 1 7a5.5 5.5 0 0 1 11-1 5.5 5.5 0 0 1 11 1c0 5-4 9-11 14Z'

const PAGE_META = {
  privacy: {
    title: 'Privacy policy', em: 'policy',
    lede: 'How Letter From Heart collects, uses and protects your personal information.',
    // quick links into the policy (not a summary of it)
    jumps: [
      ['What we collect', 'personal-information-we-collect-or-process'],
      ['How we use it', 'how-we-use-your-personal-information'],
      ['Your rights and choices', 'your-rights-and-choices'],
      ['How to reach us', 'contact'],
    ],
  },
  terms: {
    title: 'Terms of service', em: 'service',
    lede: 'The terms that apply when you use Letter From Heart and its services.',
    jumps: [
      ['Orders', 'orders'],
      ['Prices and billing', 'prices-and-billing'],
      ['Prohibited uses', 'prohibited-uses'],
      ['Contact information', 'contact-information'],
    ],
  },
  refund: {
    title: 'Refund policy', em: 'policy',
    lede: 'Returns, exchanges and refunds for orders from Letter From Heart.',
    // each figure is taken directly from the policy text below
    facts: [
      ['30 days', 'to request a return after you receive your item'],
      ['10 business days', 'for an approved refund to reach your original payment method'],
      ['14 days', 'in the EU to cancel or return for any reason'],
      ['Ask first', "returns sent without requesting one first aren't accepted"],
    ],
  },
  contact: {
    title: 'Get in touch', em: 'touch',
    // verbatim from the existing contact page
    lede: "We'd love to hear from you. Send us a message and we'll respond within 24 hours.",
  },
}

const SWITCHER = ['privacy', 'terms', 'refund', 'contact']

// ── inline text: [label](url), **bold**, and plain email addresses ─────────────
const INLINE_RE = /\[([^\]]+)\]\(([^)]+)\)|\*\*(.+?)\*\*|([\w.+-]+@[\w-]+\.[\w.]*\w)/g
function Rich({ text }) {
  const out = []
  let last = 0, m, k = 0
  INLINE_RE.lastIndex = 0
  while ((m = INLINE_RE.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[1]) {
      const external = /^https?:/.test(m[2])
      out.push(<a key={k++} href={m[2]} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{m[1]}</a>)
    } else if (m[3]) {
      out.push(<strong key={k++}>{m[3]}</strong>)
    } else if (m[4]) {
      out.push(<a key={k++} href={`mailto:${m[4]}`}>{m[4]}</a>)
    }
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return <>{out}</>
}

function Blocks({ blocks }) {
  return blocks.map((b, i) => {
    if (b[0] === 'p') return <p key={i}><Rich text={b[1]} /></p>
    const List = b[0] === 'ol' ? 'ol' : 'ul'
    return <List key={i}>{b[1].map((li, j) => <li key={j}><Rich text={li} /></li>)}</List>
  })
}

const sectionId = id => `sec-${id}`
const wordCount = blocks => blocks.reduce((n, b) => n + (b[0] === 'p' ? b[1] : b[1].join(' ')).split(/\s+/).length, 0)

// ── shared header ──────────────────────────────────────────────────────────────
function SupportHeader({ page, meta, children }) {
  const words = meta.title.split(' ')
  return (
    <header className="sp-head">
      <nav className="sp-crumbs" aria-label="Breadcrumb">
        <a href={HOME_PATH}>Home</a><span aria-hidden="true">/</span><span>Support</span><span aria-hidden="true">/</span><span aria-current="page">{SUPPORT_ROUTES[page].label}</span>
      </nav>
      <h1>{words.map((w, i) => <Fragment key={i}>{i > 0 && ' '}{w === meta.em ? <em>{w}</em> : w}</Fragment>)}</h1>
      <p className="sp-lede">{meta.lede}</p>
      {children}
      <nav className="sp-switch" aria-label="Support pages">
        {SWITCHER.map(k => (
          <a key={k} href={SUPPORT_ROUTES[k].path} className={k === page ? 'is-on' : ''} aria-current={k === page ? 'page' : undefined}>{SUPPORT_ROUTES[k].label}</a>
        ))}
      </nav>
    </header>
  )
}

// ── policy pages ───────────────────────────────────────────────────────────────
function PolicyPage({ page }) {
  const meta = PAGE_META[page]
  const { intro, sections, updated } = POLICIES[page]
  const [active, setActive] = useState(sections[0]?.id)
  const tocRef = useRef(null)

  // keep the current entry visible in the (scrollable) sticky contents list
  useEffect(() => {
    const box = tocRef.current
    const a = box?.querySelector('a.is-on')
    if (!box || !a || box.scrollHeight <= box.clientHeight) return
    const top = a.offsetTop, bottom = top + a.offsetHeight
    if (top < box.scrollTop + 40 || bottom > box.scrollTop + box.clientHeight - 40) box.scrollTop = top - box.clientHeight / 2
  }, [active])

  const minutes = useMemo(() => {
    const w = wordCount(intro) + sections.reduce((n, s) => n + wordCount(s.blocks), 0)
    return Math.max(1, Math.round(w / 220))
  }, [intro, sections])

  // contents list follows the section being read
  useEffect(() => {
    function onScroll() {
      let cur = sections[0]?.id
      for (const s of sections) {
        const el = document.getElementById(sectionId(s.id))
        if (el && el.getBoundingClientRect().top <= 140) cur = s.id
      }
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [sections])

  const toc = (
    <ol className="sp-toc-list">
      {sections.map(s => (
        <li key={s.id}>
          <a href={`#${sectionId(s.id)}`} className={active === s.id ? 'is-on' : ''} aria-current={active === s.id ? 'true' : undefined}>
            {s.num != null && <span className="sp-toc-num">{s.num}</span>}{s.title}
          </a>
        </li>
      ))}
    </ol>
  )

  return (
    <>
      <SupportHeader page={page} meta={meta}>
        <ul className="sp-meta">
          {updated && <li>Last updated {updated}</li>}
          <li>{minutes} min read</li>
          <li>{sections.length} sections</li>
        </ul>
      </SupportHeader>

      <main className="sp-sheet">
        {meta.facts && (
          <section className="sp-glance" aria-labelledby="sp-glance-title">
            <h2 id="sp-glance-title" className="sp-eyebrow">At a glance</h2>
            <div className="sp-facts">
              {meta.facts.map(([big, small]) => (
                <div key={big} className="sp-fact"><strong>{big}</strong><span>{small}</span></div>
              ))}
            </div>
            <p className="sp-glance-note">A quick summary. The full policy below is what applies.</p>
          </section>
        )}
        {meta.jumps && (
          <section className="sp-glance" aria-labelledby="sp-jump-title">
            <h2 id="sp-jump-title" className="sp-eyebrow">Jump to</h2>
            <div className="sp-jumps">
              {meta.jumps.map(([label, id]) => (
                <a key={id} href={`#${sectionId(id)}`} className="sp-jump">
                  {label}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
                </a>
              ))}
            </div>
          </section>
        )}

        <div className="sp-layout">
          <aside className="sp-toc" aria-label="On this page" ref={tocRef}>
            <p className="sp-eyebrow">On this page</p>
            {toc}
          </aside>

          <details className="sp-toc-mobile">
            <summary>On this page <span>{sections.length} sections</span></summary>
            {toc}
          </details>

          <div className="sp-content">
            {intro.length > 0 && (
              <div className="sp-card sp-intro"><Blocks blocks={intro} /></div>
            )}
            {sections.map(s => (
              <section key={s.id} id={sectionId(s.id)} className="sp-card" aria-labelledby={`${sectionId(s.id)}-t`}>
                <h2 id={`${sectionId(s.id)}-t`}>
                  {s.num != null && <span className="sp-num" aria-hidden="true">{s.num}</span>}
                  {s.num != null && <span className="sr-only">Section {s.num}: </span>}
                  {s.title}
                </h2>
                <Blocks blocks={s.blocks} />
              </section>
            ))}

            <aside className="sp-help">
              <div>
                <p className="sp-help-title">Still have a question?</p>
                <p className="sp-help-text">Write to us and a real person will get back to you.</p>
              </div>
              <div className="sp-help-actions">
                <a href={`mailto:${SUPPORT_EMAIL}`} className="sp-btn sp-btn-lemon">{SUPPORT_EMAIL}</a>
                <a href={SUPPORT_ROUTES.contact.path} className="sp-btn sp-btn-line">Contact us</a>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </>
  )
}

// ── contact page ───────────────────────────────────────────────────────────────
function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', comment: '' })
  const [error, setError] = useState('')
  const [opened, setOpened] = useState(false)
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  // No public contact endpoint exists yet, so the message opens in the visitor's email app, addressed to support.
  // TODO: post to a server endpoint (with spam protection) instead, so nothing depends on a local email app.
  function submit(e) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) { setError('Please enter a valid email address so we can reply.'); return }
    setError('')
    const subject = `Message from ${form.name.trim() || 'the website'}`
    const body = [
      form.comment.trim(),
      '',
      '—',
      `Name: ${form.name.trim() || '-'}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim() || '-'}`,
    ].join('\n')
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <>
      <SupportHeader page="contact" meta={PAGE_META.contact} />

      <main className="sp-sheet">
        <div className="sp-contact">
          <form className="sp-form" onSubmit={submit} noValidate>
            <h2 className="sp-form-title">Send us a message</h2>
            <div className="sp-row">
              <label className="sp-field">
                <span>Name</span>
                <input type="text" name="name" autoComplete="name" value={form.name} onChange={set('name')} />
              </label>
              <label className="sp-field">
                <span>Email <b aria-hidden="true">*</b></span>
                <input type="email" name="email" autoComplete="email" required aria-required="true"
                  aria-invalid={error ? 'true' : undefined} aria-describedby={error ? 'sp-email-err' : undefined}
                  value={form.email} onChange={set('email')} />
              </label>
            </div>
            <label className="sp-field">
              <span>Phone</span>
              <input type="tel" name="phone" autoComplete="tel" value={form.phone} onChange={set('phone')} />
            </label>
            <label className="sp-field">
              <span>Comment</span>
              <textarea name="comment" rows={6} value={form.comment} onChange={set('comment')} />
            </label>
            {error && <p className="sp-error" id="sp-email-err" role="alert">{error}</p>}
            <div className="sp-form-foot">
              <p className="sp-req"><b aria-hidden="true">*</b> Required</p>
              <button type="submit" className="sp-btn sp-btn-ink">
                Send message
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 2L11 13" /><path d="M22 2l-7 20-4-9-9-4 20-7z" /></svg>
              </button>
            </div>
            {opened && (
              <p className="sp-sent" role="status">
                Your email app should now be open with this message to {SUPPORT_EMAIL}. Press send there to deliver it.
                If nothing opened, email us directly at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
              </p>
            )}
          </form>

          <aside className="sp-side">
            <div className="sp-side-card sp-side-ink">
              <span className="sp-side-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2A0512" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6l8.5 7 8.5-7" /></svg>
              </span>
              <p className="sp-side-title">Email us directly</p>
              <a href={`mailto:${SUPPORT_EMAIL}`} className="sp-side-email">{SUPPORT_EMAIL}</a>
            </div>
            <div className="sp-side-card sp-side-lemon">
              <span className="sp-side-icon sp-side-icon-ink" aria-hidden="true">
                <svg width="18" height="17" viewBox="0 0 24 22" fill="#F8F396"><path d={HEART_PATH} /></svg>
              </span>
              <p className="sp-side-title">We reply within 24 hours</p>
              <p className="sp-side-text">A real person reads every message.</p>
            </div>
            <div className="sp-side-card">
              <p className="sp-side-title">Looking for a policy?</p>
              <ul className="sp-side-links">
                {['privacy', 'terms', 'refund'].map(k => (
                  <li key={k}><a href={SUPPORT_ROUTES[k].path}>{SUPPORT_ROUTES[k].label}<span aria-hidden="true">→</span></a></li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </>
  )
}

export default function SupportPage({ page }) {
  useEffect(() => {
    document.title = `${SUPPORT_ROUTES[page].label} – Letter from Heart`
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [page])

  return (
    <div className="lfh-landing lfh-support">
      <style>{SUPPORT_CSS}</style>
      <LandingNav />
      <div className="sp-lemon">
        {page === 'contact' ? <ContactPage /> : <PolicyPage page={page} />}
      </div>
      <LandingFooter />
    </div>
  )
}

const SUPPORT_CSS = `
.lfh-support{--ink:#2A0512;--lemon:#F8F396;--paper:#FAF8F6;--muted:#6B5B5F;--body:#3E2A30;--line:#EFE7E3;
  background:var(--paper);color:var(--ink);font-family:'DM Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.lfh-support *{box-sizing:border-box}
/* the app's global CSS sets General Sans on these elements; keep the brand font here */
.lfh-support p,.lfh-support li,.lfh-support label,.lfh-support button,.lfh-support input,.lfh-support textarea{font-family:inherit}
.lfh-support a:focus-visible,.lfh-support button:focus-visible,.lfh-support summary:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.lfh-support .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.lfh-support .sp-lemon{background:var(--lemon)}
.lfh-support .sp-eyebrow{margin:0;font-family:'DM Sans',system-ui,sans-serif;font-size:13px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}

/* header (on lemon) */
.lfh-support .sp-head{max-width:1200px;margin:0 auto;padding:40px 40px 72px;text-align:center}
.lfh-support .sp-crumbs{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;font-size:14px;color:#4A3A3E}
.lfh-support .sp-crumbs a{color:#4A3A3E;text-decoration:underline;text-underline-offset:3px}
.lfh-support .sp-crumbs [aria-current]{color:var(--ink);font-weight:600}
.lfh-support h1{font-family:'Lora',Georgia,serif;font-weight:500;font-size:72px;line-height:1.02;letter-spacing:-.03em;margin:20px 0 0}
.lfh-support h1 em{font-style:italic}
.lfh-support .sp-lede{max-width:600px;margin:18px auto 0;font-size:19px;line-height:1.55;color:#4A3A3E}
.lfh-support .sp-meta{list-style:none;padding:0;margin:24px 0 0;display:flex;justify-content:center;flex-wrap:wrap;gap:8px}
.lfh-support .sp-meta li{padding:8px 14px;border-radius:999px;background:rgba(255,255,255,.6);font-size:14px;font-weight:600}
.lfh-support .sp-switch{display:inline-flex;flex-wrap:wrap;justify-content:center;gap:4px;margin-top:32px;padding:5px;border-radius:999px;background:var(--ink)}
.lfh-support .sp-switch a{padding:10px 18px;border-radius:999px;color:#FFF8E8;font-size:15px;font-weight:600;text-decoration:none;white-space:nowrap;min-height:44px;display:inline-flex;align-items:center}
.lfh-support .sp-switch a.is-on{background:var(--lemon);color:var(--ink)}
.lfh-support .sp-switch a:not(.is-on):hover{background:rgba(255,248,232,.1)}
.lfh-support .sp-switch a:focus-visible{outline:2px solid var(--lemon);outline-offset:2px}

/* rounded sheet (sits on the lemon, like the landing sections) */
.lfh-support .sp-sheet{display:block;background:var(--paper);border-radius:48px 48px 0 0;padding:64px 40px 112px}

/* at a glance / jump to */
.lfh-support .sp-glance{max-width:1200px;margin:0 auto 48px}
.lfh-support .sp-facts,.lfh-support .sp-jumps{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:16px}
.lfh-support .sp-fact{background:#fff;border:1px solid var(--line);border-radius:24px;padding:24px;display:flex;flex-direction:column;gap:8px}
.lfh-support .sp-fact strong{font-family:'Lora',Georgia,serif;font-weight:500;font-size:30px;letter-spacing:-.02em;line-height:1.1}
.lfh-support .sp-fact span{font-size:15px;line-height:1.5;color:var(--muted)}
.lfh-support .sp-fact:first-child{background:var(--lemon);border-color:var(--lemon)}
.lfh-support .sp-fact:first-child span{color:#4A3A3E}
.lfh-support .sp-glance-note{margin:12px 0 0;font-size:14px;color:var(--muted)}
.lfh-support .sp-jump{display:flex;align-items:center;justify-content:space-between;gap:12px;background:#fff;border:1px solid var(--line);border-radius:20px;
  padding:20px 22px;color:var(--ink);text-decoration:none;font-family:'Lora',Georgia,serif;font-style:italic;font-size:20px;transition:transform .2s ease,border-color .2s ease}
.lfh-support .sp-jump:hover{transform:translateY(-2px);border-color:#D9CCC7}

/* contents + content */
.lfh-support .sp-layout{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:260px minmax(0,1fr);gap:48px;align-items:start}
.lfh-support .sp-toc{position:sticky;top:110px;max-height:calc(100vh - 140px);overflow:auto;padding-right:4px}
.lfh-support .sp-toc-list{list-style:none;margin:14px 0 0;padding:0;display:flex;flex-direction:column;gap:2px}
.lfh-support .sp-toc-list a{display:flex;gap:10px;align-items:baseline;padding:9px 14px;border-radius:14px;color:var(--muted);text-decoration:none;font-size:15px;line-height:1.35;transition:background .2s ease,color .2s ease}
.lfh-support .sp-toc-list a:hover{color:var(--ink);background:rgba(42,5,18,.04)}
.lfh-support .sp-toc-list a.is-on{background:var(--ink);color:#FFF8E8}
.lfh-support .sp-toc-num{flex-shrink:0;min-width:18px;font-weight:700;font-size:13px}
.lfh-support .sp-toc-mobile{display:none}

.lfh-support .sp-content{display:flex;flex-direction:column;gap:20px;min-width:0}
.lfh-support .sp-card{background:#fff;border:1px solid var(--line);border-radius:28px;padding:36px 40px}
.lfh-support .sp-intro{background:#FFFDF6}
.lfh-support .sp-card h2{display:flex;align-items:center;gap:14px;margin:0 0 16px;font-family:'Lora',Georgia,serif;font-weight:500;font-size:28px;line-height:1.2;letter-spacing:-.015em}
.lfh-support .sp-num{flex-shrink:0;width:38px;height:38px;border-radius:50%;background:var(--lemon);display:grid;place-items:center;font-family:'DM Sans',system-ui,sans-serif;font-size:15px;font-weight:700}
.lfh-support .sp-card p{margin:0 0 14px;font-size:17px;line-height:1.75;color:var(--body)}
.lfh-support .sp-card p:last-child{margin-bottom:0}
.lfh-support .sp-card ul,.lfh-support .sp-card ol{margin:4px 0 16px;padding:0;list-style:none;display:flex;flex-direction:column;gap:10px}
.lfh-support .sp-card ul:last-child,.lfh-support .sp-card ol:last-child{margin-bottom:0}
.lfh-support .sp-card li{position:relative;padding:14px 16px 14px 42px;border-radius:16px;background:var(--paper);font-size:16.5px;line-height:1.65;color:var(--body)}
.lfh-support .sp-card li::before{content:"";position:absolute;left:18px;top:24px;width:9px;height:9px;border-radius:50%;background:var(--lemon);box-shadow:0 0 0 1.5px var(--ink)}
.lfh-support .sp-card strong{color:var(--ink);font-weight:700}
.lfh-support .sp-card a{color:var(--ink);font-weight:600;text-decoration:underline;text-decoration-color:rgba(42,5,18,.35);text-underline-offset:3px;overflow-wrap:anywhere}
.lfh-support .sp-card a:hover{text-decoration-color:var(--ink)}

/* "still have a question" */
.lfh-support .sp-help{display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap;margin-top:12px;
  background:var(--ink);color:#FFF8E8;border-radius:28px;padding:32px 36px}
.lfh-support .sp-help-title{margin:0;font-family:'Lora',Georgia,serif;font-size:28px;font-weight:500;letter-spacing:-.015em}
.lfh-support .sp-help-text{margin:6px 0 0;font-size:16px;color:#CDBFC2}
.lfh-support .sp-help-actions{display:flex;flex-wrap:wrap;gap:12px}
.lfh-support .sp-help a:focus-visible{outline-color:var(--lemon)}

/* buttons */
.lfh-support .sp-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:44px;padding:14px 24px;border-radius:999px;
  font-size:16px;font-weight:600;line-height:1.2;text-decoration:none;white-space:nowrap;border:0;cursor:pointer}
.lfh-support .sp-btn-lemon{background:var(--lemon);color:var(--ink)}
.lfh-support .sp-btn-line{background:transparent;color:#FFF8E8;box-shadow:inset 0 0 0 1px rgba(255,248,232,.6)}
.lfh-support .sp-btn-line:hover{background:rgba(255,248,232,.08)}
.lfh-support .sp-btn-ink{background:var(--ink);color:#fff;font-size:17px;padding:16px 28px}
.lfh-support .sp-btn-ink:hover{background:#4A1024}

/* contact */
.lfh-support .sp-contact{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,.9fr);gap:32px;align-items:start}
.lfh-support .sp-form{background:#fff;border:1px solid var(--line);border-radius:32px;padding:40px;display:flex;flex-direction:column;gap:18px}
.lfh-support .sp-form-title{margin:0 0 4px;font-family:'Lora',Georgia,serif;font-weight:500;font-size:32px;letter-spacing:-.02em}
.lfh-support .sp-row{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.lfh-support .sp-field{display:flex;flex-direction:column;gap:8px;min-width:0}
.lfh-support .sp-field>span{font-size:14px;font-weight:600}
.lfh-support .sp-field b,.lfh-support .sp-req b{color:#B4233F}
.lfh-support .sp-field input,.lfh-support .sp-field textarea{width:100%;border:1px solid #E4DAD6;border-radius:16px;background:var(--paper);padding:14px 16px;
  font-size:16px;color:var(--ink);outline:none;transition:border-color .2s ease,box-shadow .2s ease,background .2s ease}
.lfh-support .sp-field textarea{resize:vertical;min-height:150px;font-family:'Lora',Georgia,serif;font-size:18px;line-height:1.6}
.lfh-support .sp-field input:focus,.lfh-support .sp-field textarea:focus{border-color:var(--ink);background:#fff;box-shadow:0 0 0 3px rgba(42,5,18,.12)}
.lfh-support .sp-field input[aria-invalid="true"]{border-color:#B4233F}
.lfh-support .sp-error{margin:-6px 0 0;font-size:14px;font-weight:600;color:#B4233F}
.lfh-support .sp-form-foot{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:4px}
.lfh-support .sp-req{margin:0;font-size:14px;color:var(--muted)}
.lfh-support .sp-sent{margin:0;padding:16px 18px;border-radius:16px;background:#FFFDE8;border:1px solid #EDE58A;font-size:15px;line-height:1.55;color:#4A3A3E}
.lfh-support .sp-sent a{color:var(--ink);font-weight:600}

.lfh-support .sp-side{display:flex;flex-direction:column;gap:16px}
.lfh-support .sp-side-card{background:#fff;border:1px solid var(--line);border-radius:28px;padding:28px}
.lfh-support .sp-side-ink{background:var(--ink);border-color:var(--ink);color:#FFF8E8}
.lfh-support .sp-side-lemon{background:var(--lemon);border-color:var(--lemon)}
.lfh-support .sp-side-icon{width:44px;height:44px;border-radius:50%;background:var(--lemon);display:grid;place-items:center;margin-bottom:16px}
.lfh-support .sp-side-icon-ink{background:var(--ink)}
.lfh-support .sp-side-title{margin:0;font-family:'Lora',Georgia,serif;font-size:24px;font-weight:500;letter-spacing:-.01em}
.lfh-support .sp-side-text{margin:6px 0 0;font-size:16px;color:#4A3A3E}
.lfh-support .sp-side-email{display:inline-block;margin-top:8px;color:var(--lemon);font-size:17px;font-weight:600;text-decoration:underline;text-underline-offset:4px;overflow-wrap:anywhere}
.lfh-support .sp-side-ink a:focus-visible{outline-color:var(--lemon)}
.lfh-support .sp-side-links{list-style:none;margin:14px 0 0;padding:0;display:flex;flex-direction:column}
.lfh-support .sp-side-links a{display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-top:1px solid var(--line);color:var(--ink);text-decoration:none;font-weight:600;font-size:16px}
.lfh-support .sp-side-links li:first-child a{border-top:0}
.lfh-support .sp-side-links a:hover span{transform:translateX(3px)}
.lfh-support .sp-side-links span{transition:transform .2s ease}

/* responsive */
@media (max-width:1100px){
  .lfh-support .sp-facts,.lfh-support .sp-jumps{grid-template-columns:repeat(2,1fr)}
  .lfh-support .sp-layout{grid-template-columns:220px minmax(0,1fr);gap:32px}
}
@media (max-width:900px){
  .lfh-support h1{font-size:52px}
  .lfh-support .sp-head{padding:28px 16px 56px}
  .lfh-support .sp-sheet{border-radius:32px 32px 0 0;padding:40px 16px 80px}
  .lfh-support .sp-layout{grid-template-columns:1fr;gap:16px}
  .lfh-support .sp-toc{display:none}
  .lfh-support .sp-toc-mobile{display:block;background:#fff;border:1px solid var(--line);border-radius:20px;padding:4px 8px}
  .lfh-support .sp-toc-mobile summary{display:flex;justify-content:space-between;align-items:center;min-height:48px;padding:0 10px;cursor:pointer;font-weight:700;font-size:15px;list-style:none}
  .lfh-support .sp-toc-mobile summary::-webkit-details-marker{display:none}
  .lfh-support .sp-toc-mobile summary span{font-weight:500;color:var(--muted);font-size:14px}
  .lfh-support .sp-toc-mobile .sp-toc-list{margin:0 0 8px}
  .lfh-support .sp-contact{grid-template-columns:1fr}
}
@media (max-width:640px){
  .lfh-support h1{font-size:40px}
  .lfh-support .sp-lede{font-size:17px}
  .lfh-support .sp-switch{display:grid;grid-template-columns:1fr 1fr;border-radius:24px;width:100%}
  .lfh-support .sp-switch a{justify-content:center;border-radius:20px;font-size:14px;padding:10px 8px}
  .lfh-support .sp-facts,.lfh-support .sp-jumps{grid-template-columns:1fr}
  .lfh-support .sp-card{padding:24px 20px;border-radius:24px}
  .lfh-support .sp-card h2{font-size:23px;gap:12px}
  .lfh-support .sp-num{width:34px;height:34px;font-size:14px}
  .lfh-support .sp-card p{font-size:16px;line-height:1.7}
  .lfh-support .sp-card li{font-size:15.5px;padding:12px 14px 12px 36px}
  .lfh-support .sp-card li::before{left:15px;top:21px}
  .lfh-support .sp-help{padding:26px 22px}
  .lfh-support .sp-help-actions,.lfh-support .sp-help-actions .sp-btn{width:100%}
  .lfh-support .sp-btn{white-space:normal;overflow-wrap:anywhere}
  .lfh-support .sp-form{padding:26px 20px;border-radius:24px}
  .lfh-support .sp-row{grid-template-columns:1fr}
  .lfh-support .sp-form-foot .sp-btn{width:100%}
}
@media (prefers-reduced-motion:reduce){.lfh-support *{transition:none !important}}
`
