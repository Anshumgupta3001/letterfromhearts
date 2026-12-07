import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import GoogleLoginBtn from '../components/auth/GoogleLoginBtn'
import {
  trackLoginPageViewed,
  trackSignupPageViewed,
  trackLoginSuccess,
  trackLoginFailed,
  trackSignupSuccess,
  trackSignupFailed,
  identifyUser,
} from '../utils/mixpanel'

// ── Terms & Conditions Modal ───────────────────────────────────────────────────
const TERMS_SECTIONS = [
  {
    title: '1. Introduction',
    body: 'This platform allows users to write and share personal letters. By using the service, you agree to use it respectfully and responsibly. Letter from Heart is a quiet space designed to support emotional expression and connection.',
  },
  {
    title: '2. User Responsibility',
    body: 'You are solely responsible for the content you write and share. You must not use the platform to send harmful, abusive, threatening, or illegal content. Content that violates these terms may be removed without notice.',
  },
  {
    title: '3. Privacy',
    body: "We respect your privacy. Letters are handled securely and shared only as intended within the platform's features. Personal information is not sold or shared with third parties for advertising purposes.",
  },
  {
    title: '4. Content Usage',
    body: 'By using the platform, you grant permission for the system to process your content solely for delivery and functionality purposes. We do not claim ownership of the content you write.',
  },
  {
    title: '5. Communication',
    body: 'Emails sent through the platform are delivered using third-party SMTP services. Delivery, open tracking, and click tracking may vary based on recipient email client settings and spam filters.',
  },
  {
    title: '6. Limitation of Liability',
    body: 'We are not responsible for how recipients interpret, respond to, or act upon letters sent through the platform. The platform is provided as-is without warranties of any kind.',
  },
  {
    title: '7. Changes to Terms',
    body: 'We may update these terms from time to time to reflect changes to the platform or applicable laws. Continued use of the service after changes constitutes acceptance of the updated terms.',
  },
]

function TermsModal({ onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ background: 'rgba(40,3,15,0.45)', backdropFilter: 'blur(4px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="relative w-full max-w-[560px] rounded-[20px] overflow-hidden"
        style={{
          background: 'var(--paper)',
          border: '0.5px solid rgba(40,3,15,0.1)',
          boxShadow: '0 24px 64px rgba(40,3,15,0.18)',
          maxHeight: '82vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-7 py-5 flex-shrink-0"
          style={{ borderBottom: '0.5px solid rgba(40,3,15,0.08)' }}
        >
          <div>
            <div className="font-lora text-[18px] font-normal tracking-[-0.03em]" style={{ color: 'var(--ink)' }}>Terms &amp; Conditions</div>
            <div className="text-[12px] mt-0.5 font-light" style={{ color: 'var(--ink-muted)' }}>Last updated April 2025</div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full transition-colors duration-150"
            style={{ background: 'rgba(40,3,15,0.06)', color: 'var(--ink-soft)', border: 'none', cursor: 'pointer', fontSize: 16 }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(40,3,15,0.11)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(40,3,15,0.06)'}
          >
            ✕
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-7 py-5 flex flex-col gap-5" style={{ flex: 1 }}>
          <p className="text-[13px] font-light leading-[1.75]" style={{ color: 'var(--ink-muted)' }}>
            Please read these terms carefully. By creating an account, you acknowledge that you have read and understood the following.
          </p>

          {TERMS_SECTIONS.map(s => (
            <div key={s.title}>
              <div className="text-[13px] font-semibold mb-1.5" style={{ color: 'var(--tc)' }}>
                {s.title}
              </div>
              <p className="text-[13px] font-light leading-[1.75]" style={{ color: 'var(--ink-soft)' }}>
                {s.body}
              </p>
            </div>
          ))}

          <div
            className="rounded-[12px] px-4 py-3.5 mt-1"
            style={{ background: 'rgba(40,3,15,0.05)', border: '0.5px solid rgba(40,3,15,0.15)' }}
          >
            <p className="text-[12px] font-light leading-[1.7] italic" style={{ color: 'var(--ink-muted)' }}>
              For questions or concerns, please contact us at{' '}
              <span className="font-medium not-italic" style={{ color: 'var(--tc)' }}>support@letterfromheart.com</span>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div
          className="px-7 py-4 flex-shrink-0 flex justify-end"
          style={{ borderTop: '0.5px solid rgba(40,3,15,0.08)' }}
        >
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-pill font-sans text-[13px] font-medium border-none cursor-pointer transition-all duration-200 hover:-translate-y-px"
            style={{ background: 'var(--ink)', color: 'var(--cream)', boxShadow: '0 4px 12px rgba(40,3,15,0.15)' }}
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  )
}

const ROLES = [
  {
    id:          'both',
    short:       'Both',
    label:       'Seeker + Listener',
    desc:        'I want to write and listen — give words and receive them.',
    recommended: true,
  },
  {
    id:    'seeker',
    short: 'Write',
    label: 'Seeker',
    desc:  'I want to write letters — to myself, a stranger, or someone I know.',
  },
  {
    id:    'listener',
    short: 'Listen',
    label: 'Listener',
    desc:  'I want to read letters and show up for people who need to be heard.',
  },
]

// ── Icon components ───────────────────────────────────────────────────────────
function IconPerson() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  )
}
function IconMail() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  )
}
function IconLock() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  )
}
function IconEye({ open }) {
  return open ? (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  ) : (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  )
}


// ── Field components ──────────────────────────────────────────────────────────
const FIELD_LABEL = 'text-[11px] uppercase tracking-[1.2px] font-medium'
const fieldBorder = focused => `1px solid ${focused ? 'var(--ink)' : 'rgba(40,3,15,0.14)'}`
const fieldRing   = focused => (focused ? '0 0 0 3px rgba(40,3,15,0.08)' : 'none')

function FieldInput({ label, type = 'text', value, onChange, placeholder, hint, icon, autoComplete }) {
  const [focused, setFocused] = useState(false)
  return (
    <label className="flex flex-col gap-1.5">
      {label && <span className={FIELD_LABEL} style={{ color: 'var(--ink-muted)' }}>{label}</span>}
      <div className="relative">
        {icon && (
          <span
            className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: focused ? 'var(--ink)' : 'var(--ink-muted)' }}
          >
            {icon}
          </span>
        )}
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full py-[11px] rounded-[10px] font-sans text-[14px] text-ink outline-none transition-all duration-200"
          style={{
            paddingLeft: icon ? '40px' : '14px',
            paddingRight: '14px',
            background: 'var(--cream)',
            border: fieldBorder(focused),
            boxShadow: fieldRing(focused),
            boxSizing: 'border-box',
          }}
        />
      </div>
      {hint && <span className="text-[11px] font-light" style={{ color: 'var(--ink-muted)' }}>{hint}</span>}
    </label>
  )
}

function PasswordInput({ label, value, onChange, placeholder, autoComplete = 'current-password' }) {
  const [focused, setFocused] = useState(false)
  const [showPw,  setShowPw]  = useState(false)
  return (
    <label className="flex flex-col gap-1.5">
      <span className={FIELD_LABEL} style={{ color: 'var(--ink-muted)' }}>{label}</span>
      <div className="relative">
        <span
          className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ color: focused ? 'var(--ink)' : 'var(--ink-muted)' }}
        >
          <IconLock />
        </span>
        <input
          type={showPw ? 'text' : 'password'}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full py-[11px] rounded-[10px] font-sans text-[14px] text-ink outline-none transition-all duration-200"
          style={{
            paddingLeft: '40px',
            paddingRight: '44px',
            background: 'var(--cream)',
            border: fieldBorder(focused),
            boxShadow: fieldRing(focused),
            boxSizing: 'border-box',
          }}
        />
        <button
          type="button"
          onClick={() => setShowPw(v => !v)}
          aria-label={showPw ? 'Hide password' : 'Show password'}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded transition-colors duration-150"
          style={{ color: 'var(--ink-muted)', background: 'none', border: 'none', cursor: 'pointer' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--ink)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--ink-muted)'}
        >
          <IconEye open={showPw} />
        </button>
      </div>
    </label>
  )
}

// ── Layout: 45% illustration panel (left) / 55% form (right) ──────────────────
const PANEL_INK   = '#2A0512'
const PANEL_CREAM = '#FFF6E6'
const STAMP_PINK  = '#F7C9D6'
const SERIF = '"Gambetta", Georgia, serif'
const SANS  = '"General Sans", sans-serif'

const AUTH_LAYOUT_CSS = `
.lfh-auth {
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 45fr) minmax(0, 55fr);
}
.lfh-auth-form  { grid-column: 2; grid-row: 1; }
.lfh-auth-panel {
  grid-column: 1; grid-row: 1;
  margin: 12px 0 12px 12px;
  border-radius: 28px;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  container-type: inline-size;
  background: linear-gradient(160deg, #FBF7B4 0%, #F8F396 52%, #EEE57A 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 128px 40px 48px;
  box-sizing: border-box;
}
.lfh-auth-panel::before {
  content: '';
  position: absolute; inset: 0; z-index: -1;
  background-image: radial-gradient(rgba(42,5,18,0.09) 1px, transparent 1px);
  background-size: 22px 22px;
  pointer-events: none;
}
.lfh-auth-heart { position: absolute; top: 28px; left: 30px; width: 78px; transform: rotate(-12deg); }
.lfh-auth-note  {
  position: absolute; top: 58px; left: 50%;
  transform: translateX(-50%) rotate(-2deg);
  font-family: 'Caveat', cursive; font-size: 26px; font-weight: 500;
  color: ${PANEL_INK}; opacity: 0.8; white-space: nowrap; margin: 0;
}
@container (max-width: 520px) {
  .lfh-auth-heart { width: 56px; top: 20px; left: 20px; }
  .lfh-auth-note  { top: 84px; }
  .lfh-auth-panel { padding-top: 140px; }
}
@media (max-width: 899px) {
  .lfh-auth { grid-template-columns: minmax(0, 1fr); }
  .lfh-auth-form  { grid-column: 1; grid-row: 1; }
  .lfh-auth-panel { display: none; }
}
`

function HandHeart({ className }) {
  return (
    <svg className={className} viewBox="0 0 80 72" fill="none" stroke={PANEL_INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M40 65C27 55 6 42 6 24C6 12 15 5 25 6C32 7 37 12 40 19C43 11 49 5 57 5C68 5 75 14 74 25C73 42 55 55 42 66" />
      <path d="M37 63C40 66 44 65 47 61" />
    </svg>
  )
}

function Sparkle({ size, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={PANEL_INK} aria-hidden="true" style={{ position: 'absolute', ...style }}>
      <path d="M12 1C13 8 16 11 23 12C16 13 13 16 12 23C11 16 8 13 1 12C8 11 11 8 12 1Z" />
    </svg>
  )
}

function SmallHeart({ size = 12, fill = PANEL_INK }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} aria-hidden="true">
      <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.6.1.2.3.2.4 0 .7-1.4 2.2-2.6 4.3-2.6 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/>
    </svg>
  )
}

function AuthIllustrationPanel() {
  return (
    <aside className="lfh-auth-panel" aria-label="Example letter">
      {/* Doodles */}
      <HandHeart className="lfh-auth-heart" />
      <Sparkle size={26} style={{ top: 34, right: 40 }} />
      <Sparkle size={15} style={{ top: 72, right: 78 }} />
      <p className="lfh-auth-note" aria-hidden="true">real words, real people ♡</p>

      {/* Card stack */}
      <div style={{ position: 'relative', width: '100%', maxWidth: 470 }}>
        <div style={{ position: 'relative' }}>
          {/* Back layer — envelope */}
          <div aria-hidden="true" style={{
            position: 'absolute', inset: '-16px 6px 18px -6px', borderRadius: 22,
            background: PANEL_CREAM, transform: 'rotate(5deg)', overflow: 'hidden',
            boxShadow: '0 14px 30px -12px rgba(150,138,30,0.45)',
          }}>
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
              <path d="M0 0 L50 52 L100 0" fill="none" stroke={PANEL_INK} strokeOpacity="0.12" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
              <path d="M0 100 L42 48 M100 100 L58 48" fill="none" stroke={PANEL_INK} strokeOpacity="0.07" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
            </svg>
            <span style={{ position: 'absolute', top: 10, left: 20, fontFamily: SANS, fontSize: 9, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: PANEL_INK, opacity: 0.5 }}>
              Sealed with care
            </span>
          </div>

          {/* Main letter card */}
          <article style={{
            position: 'relative', background: '#FFFFFF', borderRadius: 22,
            padding: '34px 30px 32px 56px', boxSizing: 'border-box',
            transform: 'rotate(-1.2deg)',
            boxShadow: '0 26px 50px -16px rgba(170,155,30,0.5), 0 4px 14px rgba(42,5,18,0.06)',
            backgroundImage: `linear-gradient(to right, transparent 0 38px, rgba(232,140,165,0.55) 38px 39px, transparent 39px),
                              repeating-linear-gradient(to bottom, transparent 0 37px, rgba(42,5,18,0.07) 37px 38px)`,
          }}>
            <span style={{ position: 'absolute', top: -16, right: 22, background: 'var(--ink)', color: 'var(--paper)', borderRadius: 69, padding: '8px 14px', fontSize: 13, fontWeight: 500, transform: 'rotate(3deg)' }}>Written by a person</span>

            {/* Postage stamp */}
            <div aria-hidden="true" style={{
              position: 'absolute', top: 30, right: 24, width: 44, height: 52,
              background: STAMP_PINK, borderRadius: 4, border: `1.5px dashed rgba(42,5,18,0.35)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: 'rotate(6deg)',
            }}>
              <SmallHeart size={18} />
            </div>

            <p style={{ margin: 0, paddingRight: 56, fontFamily: SERIF, fontSize: 30, letterSpacing: '-0.03em', color: 'var(--ink)' }}>Dear Mom,</p>
            <p style={{ margin: '12px 0 0', fontFamily: SERIF, letterSpacing: '-0.03em', fontSize: 22, lineHeight: 1.5, color: 'var(--ink)' }}>
              I never thanked you for driving me to every practice in that old car. I notice it now, every time I drive my own kids.
            </p>
            <p style={{ margin: '14px 0 40px', fontFamily: SANS, fontSize: 17, color: 'var(--ink-muted)' }}>— Sarah</p>
          </article>
        </div>

        {/* Reply card — overlaps bottom-right of the letter */}
        <div style={{
          position: 'relative', width: '78%', marginLeft: 'auto', marginTop: -44, marginRight: -10,
          background: PANEL_INK, color: PANEL_CREAM, borderRadius: 18,
          padding: '16px 20px 18px', boxSizing: 'border-box',
          transform: 'rotate(2deg)',
          boxShadow: '0 18px 36px -14px rgba(42,5,18,0.45)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: SANS, fontSize: 13, fontWeight: 500 }}>
            <span style={{ width: 22, height: 22, borderRadius: '50%', background: '#F8F396', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <SmallHeart size={11} />
            </span>
            A stranger wrote back
          </div>
          <p style={{ margin: '10px 0 0', fontFamily: SERIF, fontStyle: 'italic', fontSize: 19, lineHeight: 1.4, letterSpacing: '-0.02em' }}>
            She noticed too, Sarah. Every single drive.
          </p>
        </div>
      </div>

      {/* Chips */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginTop: 36 }}>
        {['Free to write', 'Private until you send it', 'No ads, never sold'].map(t => (
          <span key={t} style={{ fontSize: 14, fontWeight: 500, background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)', color: 'var(--ink)', borderRadius: 8, padding: '9px 12px' }}>{t}</span>
        ))}
      </div>
    </aside>
  )
}

function getEmailFromUrl() {
  return new URLSearchParams(window.location.search).get('email') || ''
}
function getReplyFromUrl() {
  return new URLSearchParams(window.location.search).get('reply') || ''
}

export default function AuthPage({ initialMode = 'signup', onBack }) {
  const { login } = useApp()
  const emailFromUrl = getEmailFromUrl()
  const replyFromUrl = getReplyFromUrl()
  const hasDraft = (() => { try { return !!localStorage.getItem('lfh_draft') } catch { return false } })()
  // Priority: ?reply → login (existing user), ?email → signup (invite), initialMode (URL-driven)
  const [mode, setMode] = useState(() => {
    if (replyFromUrl) return 'login'
    if (emailFromUrl) return 'signup'
    return initialMode
  })

  const [name,            setName]            = useState('')
  const [email,           setEmail]           = useState(() => emailFromUrl)
  const [password,        setPassword]        = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role,            setRole]            = useState('both')
  const [source,          setSource]          = useState('')
  const [otherSource,     setOtherSource]     = useState('')

  const [loading,   setLoading]   = useState(false)
  const [error,     setError]     = useState('')
  const [termsOpen, setTermsOpen] = useState(false)

  // Belt-and-suspenders: lazy initializer above handles the common case;
  // this effect catches any edge case where the initializer ran before the
  // URL was stable (StrictMode double-invoke, auth redirect timing, etc.)
  useEffect(() => {
    const emailParam = new URLSearchParams(window.location.search).get('email')
    if (emailParam) {
      setEmail(decodeURIComponent(emailParam))
      setMode('signup')
    }
  }, [])

  // Track page views — fires on mount and on tab switch between Login / Signup
  useEffect(() => {
    if (mode === 'login') trackLoginPageViewed()
    else trackSignupPageViewed()
  }, [mode])

  function reset() {
    setError(''); setName(''); setEmail(''); setPassword(''); setConfirmPassword(''); setRole('both'); setSource(''); setOtherSource('')
  }
  function switchMode(m) {
    reset()
    setMode(m)
    window.history.replaceState({}, '', m === 'login' ? '/login' : '/signup')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (mode === 'signup') {
      if (password.length < 6) {
        setError('Password must be at least 6 characters.')
        return
      }
      if (!name.trim()) {
        setError('Please add your name.')
        return
      }
    }

    setLoading(true)
    try {
      const url  = mode === 'signup' ? '/api/auth/signup' : '/api/auth/login'
      const body = mode === 'signup'
        ? { name, email, password, role, source: source === 'Other' && !otherSource.trim() ? '' : source, otherSource }
        : { email, password }
      const res  = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const json = await res.json()
      if (!res.ok) {
        const errMsg = json.error || 'Something went wrong.'
        setError(errMsg)
        if (mode === 'login') trackLoginFailed(errMsg)
        else trackSignupFailed(errMsg)
        return
      }
      if (mode === 'login') {
        trackLoginSuccess('email')
      } else {
        trackSignupSuccess('email', role)
      }
      identifyUser(json.user)
      await login(json.token, json.user)
    } catch (e) {
      const errMsg = e.message || 'Network error.'
      setError(errMsg)
      if (mode === 'login') trackLoginFailed(errMsg)
      else trackSignupFailed(errMsg)
    } finally {
      setLoading(false)
    }
  }

  const isSignup = mode === 'signup'

  return (
    <div className="lfh-auth" style={{ background: 'var(--cream)' }}>
      <style>{AUTH_LAYOUT_CSS}</style>

      {/* ── RIGHT — form (first on mobile) ──────────────────────────────── */}
      <div className="lfh-auth-form flex flex-col" style={{ minWidth: 0 }}>
        <div className="flex-1 flex flex-col items-center justify-center" style={{ padding: '28px 20px 40px' }}>
          <div style={{ width: '100%', maxWidth: 400 }}>

            {/* Logo — centred */}
            <div className="flex items-center justify-center" style={{ gap: 10, marginBottom: 24 }}>
              <span style={{ width: 30, height: 30, borderRadius: '50%', background: 'var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--lemon)" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.6.1.2.3.2.4 0 .7-1.4 2.2-2.6 4.3-2.6 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>
              </span>
              <span style={{ fontFamily: '"Gambetta", Georgia, serif', fontSize: 22, letterSpacing: '-0.03em', color: 'var(--ink)' }}>Letter from Heart</span>
            </div>

            {/* Card */}
            <div
              className="rounded-[20px] px-8 py-7"
              style={{
                background: 'var(--paper)',
                border: '0.5px solid rgba(40,3,15,0.1)',
                boxShadow: '0 16px 48px rgba(40,3,15,0.09)',
              }}
            >
              {/* Heading + Back */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h1 className="font-lora text-[22px] font-medium" style={{ margin: 0, color: 'var(--ink)', letterSpacing: '-0.02em' }}>
                    {isSignup ? 'Create account' : 'Welcome back'}
                  </h1>
                  <p className="text-[13px] font-light mt-1" style={{ margin: '4px 0 0', color: 'var(--ink-muted)' }}>
                    {isSignup ? 'Join and start writing today.' : 'Sign in to continue writing.'}
                  </p>
                </div>
                {onBack && (
                  <button
                    type="button"
                    onClick={onBack}
                    className="flex items-center gap-1.5 flex-shrink-0 px-3.5 py-2 rounded-[10px] font-sans text-[13px] cursor-pointer transition-colors duration-150"
                    style={{ background: 'var(--cream)', border: '1px solid rgba(40,3,15,0.1)', color: 'var(--ink-muted)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--ink)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--ink-muted)'}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                    Back
                  </button>
                )}
              </div>

              {/* Contextual banners */}
              {hasDraft && isSignup && (
                <div className="mb-5" style={{ padding: '11px 14px', borderRadius: 12, background: 'var(--lemon)', fontSize: 13, lineHeight: 1.55, color: 'var(--ink)' }}>
                  Your letter is saved. Create your account and we’ll take you straight back to it.
                </div>
              )}
              {replyFromUrl && (
                <div className="mb-5" style={{ padding: '11px 14px', borderRadius: 12, background: 'var(--lemon)', fontSize: 13, lineHeight: 1.55, color: 'var(--ink)' }}>
                  Someone sent you a letter. Log in to read it, or create an account if you're new.
                </div>
              )}
              {emailFromUrl && isSignup && !replyFromUrl && (
                <div className="mb-5" style={{ padding: '11px 14px', borderRadius: 12, background: 'var(--lemon)', fontSize: 13, lineHeight: 1.55, color: 'var(--ink)' }}>
                  Someone wrote you a letter. Create an account to read it and write back.
                </div>
              )}

              {/* Mode switcher */}
              <div className="flex gap-1 p-1 rounded-[11px] mb-6" style={{ background: 'var(--cream)' }} role="tablist" aria-label="Log in or sign up">
                {['login', 'signup'].map(m => (
                  <button
                    key={m}
                    type="button"
                    role="tab"
                    aria-selected={mode === m}
                    onClick={() => { if (mode !== m) switchMode(m) }}
                    className="flex-1 py-2 rounded-[9px] font-sans text-[13px] font-medium cursor-pointer transition-all duration-200 border-none"
                    style={mode === m
                      ? { background: 'var(--ink)', color: 'var(--cream)', boxShadow: '0 2px 8px rgba(40,3,15,0.15)' }
                      : { background: 'transparent', color: 'var(--ink-muted)' }}
                  >
                    {m === 'login' ? 'Log In' : 'Sign Up'}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {isSignup && (
                  <FieldInput label="Your name" value={name} onChange={setName} placeholder="First name is fine" autoComplete="given-name" icon={<IconPerson />} />
                )}
                <FieldInput label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" autoComplete="email" icon={<IconMail />} />
                <PasswordInput
                  label="Password"
                  value={password}
                  onChange={setPassword}
                  placeholder={isSignup ? 'At least 6 characters' : 'Your password'}
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                />

                {isSignup && (
                  <div role="group" aria-label="How do you want to use Letter from Heart?" className="flex flex-col gap-1.5">
                    <span className={FIELD_LABEL} style={{ color: 'var(--ink-muted)' }}>I want to…</span>
                    <div className="flex gap-1 p-1 rounded-[11px]" style={{ background: 'var(--cream)' }}>
                      {ROLES.map(r => {
                        const active = role === r.id
                        return (
                          <button key={r.id} type="button" onClick={() => setRole(r.id)} aria-pressed={active} title={r.desc}
                            className="flex-1 py-2 px-1 rounded-[9px] font-sans text-[13px] font-medium cursor-pointer transition-all duration-200 border-none"
                            style={active
                              ? { background: 'var(--ink)', color: 'var(--cream)', boxShadow: '0 2px 8px rgba(40,3,15,0.15)' }
                              : { background: 'transparent', color: 'var(--ink-muted)' }}>
                            <span className="flex flex-col items-center" style={{ gap: 1, lineHeight: 1.25 }}>
                              {r.short}
                              {r.recommended && <span style={{ fontSize: 10, fontWeight: 400, opacity: 0.75 }}>Recommended</span>}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                    <span className="text-[12px] font-light" style={{ color: 'var(--ink-muted)', lineHeight: 1.45 }}>{ROLES.find(r => r.id === role)?.desc}</span>
                  </div>
                )}

                {isSignup && (
                  <div className="flex flex-col gap-1.5">
                    <span className={FIELD_LABEL} style={{ color: 'var(--ink-muted)' }}>
                      Where did you hear about us? <span style={{ textTransform: 'none', letterSpacing: 0, fontWeight: 400 }}>(optional)</span>
                    </span>
                    <select
                      value={source}
                      onChange={e => { setSource(e.target.value); setOtherSource('') }}
                      aria-label="Where did you hear about us?"
                      style={{
                        width: '100%', padding: '11px 36px 11px 14px', borderRadius: 10, boxSizing: 'border-box',
                        background: 'var(--cream)', border: '1px solid rgba(40,3,15,0.14)',
                        fontFamily: '"General Sans", sans-serif', fontSize: 14, color: source ? 'var(--ink)' : 'var(--ink-muted)',
                        outline: 'none', cursor: 'pointer', appearance: 'none',
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2328030F' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center',
                      }}
                    >
                      <option value="">Choose one</option>
                      {['Instagram', 'TikTok', 'Twitter (X)', 'Friend / Referral', 'Google Search', 'LinkedIn', 'Other'].map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    {source === 'Other' && (
                      <FieldInput label="" value={otherSource} onChange={setOtherSource} placeholder="Tell us where" />
                    )}
                  </div>
                )}

                {error && (
                  <div role="alert" className="text-[13px] px-3 py-2.5 rounded-[9px] font-sans" style={{ background: 'var(--warm)', color: 'var(--ink)' }}>
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-[13px] rounded-pill font-sans text-[14px] font-medium border-none cursor-pointer transition-all duration-200 hover:-translate-y-px disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-1"
                  style={{ background: 'var(--ink)', color: 'var(--cream)', boxShadow: '0 4px 14px rgba(40,3,15,0.18)' }}
                >
                  {loading && (
                    <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25"/>
                      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                    </svg>
                  )}
                  {loading
                    ? (isSignup ? 'Creating your account…' : 'Logging in…')
                    : (isSignup ? 'Create Account →' : 'Log In →')}
                </button>

                <p className="text-center text-[12px] font-light" style={{ margin: '4px 0 0', color: 'var(--ink-muted)' }}>
                  {isSignup ? '🔒 Your information is private and securely protected.' : '🔐 Secure login. Your data is protected.'}
                </p>
              </form>

              {/* OR divider */}
              <div className="flex items-center gap-3 my-4">
                <div className="flex-1 h-px" style={{ background: 'rgba(40,3,15,0.1)' }} />
                <span className="text-[12px] font-light tracking-wide" style={{ color: 'var(--ink-muted)' }}>or</span>
                <div className="flex-1 h-px" style={{ background: 'rgba(40,3,15,0.1)' }} />
              </div>

              <GoogleLoginBtn mode={mode} />
            </div>

            <p className="text-center text-[12px] font-light leading-[1.6]" style={{ margin: '20px 0 0', color: 'var(--ink-muted)' }}>
              Your letters stay private. No ads. No judgment.
            </p>
            <div className="text-center mt-3">
              <button
                type="button"
                onClick={() => setTermsOpen(true)}
                className="text-[12px] font-light border-none bg-transparent cursor-pointer transition-colors duration-150 underline underline-offset-2"
                style={{ color: 'var(--ink-muted)', textDecorationColor: 'rgba(40,3,15,0.25)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--ink)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--ink-muted)'}
              >
                View Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── LEFT — lemon illustration panel (below form on mobile) ─────── */}
      <AuthIllustrationPanel />

      {termsOpen && <TermsModal onClose={() => setTermsOpen(false)} />}
    </div>
  )
}
