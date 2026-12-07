import { APP_URL, SIGNUP_URL } from '../utils/appLinks'
import { SUPPORT_ROUTES } from '../utils/supportRoutes'

// Site footer shared by the landing page and the support pages.

const INK          = '#2A0512'
const LEMON        = '#F8F396'
const CREAM        = '#FFF8E8'
const MUTED_ON_INK = '#CDBFC2'
const SERIF = '"Lora", Georgia, serif'
const SANS  = '"DM Sans", system-ui, sans-serif'

const wrap      = { maxWidth: 1280, margin: '0 auto', padding: '0 40px', boxSizing: 'border-box' }
const btnOnDark = { fontFamily: SANS, fontSize: 16, fontWeight: 600, background: LEMON, color: INK, border: 'none', borderRadius: 999, padding: '16px 28px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, textDecoration: 'none', lineHeight: 1 }
const colHead   = { fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.08em', color: MUTED_ON_INK, marginBottom: 16, marginTop: 0 }
const list      = { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 15 }
const link      = { color: CREAM, textDecoration: 'none' }

export default function LandingFooter() {
  return (
    <footer className="lfh-footer" style={{ background: INK, borderRadius: '48px 48px 0 0', color: CREAM, padding: 'clamp(56px, 7vw, 80px) 0 48px', fontFamily: SANS }}>
      {/* the app's global CSS sets General Sans on p/li; keep the brand font here */}
      <style>{'.lfh-footer p,.lfh-footer li,.lfh-footer a{font-family:inherit}'}</style>
      <div style={wrap}>
        <div className="landing-footer-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 'clamp(24px, 3vw, 48px)', marginBottom: 56 }}>
          {/* Col 1 — Brand CTA */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p style={{ margin: 0, fontFamily: SERIF, fontSize: 'clamp(24px, 2.5vw, 32px)', lineHeight: 1.2, letterSpacing: '-0.02em', color: CREAM, fontWeight: 500 }}>
              For everything you<br /><em style={{ fontStyle: 'italic', color: LEMON }}>never said.</em>
            </p>
            <a href={APP_URL} style={{ ...btnOnDark, alignSelf: 'flex-start' }}>Write a letter</a>
          </div>
          {/* Col 2 — Write */}
          <div>
            <p style={colHead}>Write</p>
            <ul style={list}>
              <li><a href="#write" style={link}>To a stranger</a></li>
              <li><a href="#write" style={link}>To someone I know</a></li>
              <li><a href="#write" style={link}>Time capsule</a></li>
              <li><a href="#write" style={link}>Burn after writing</a></li>
            </ul>
          </div>
          {/* Col 3 — Listen */}
          <div>
            <p style={colHead}>Listen</p>
            <ul style={list}>
              <li><a href={SIGNUP_URL} style={link}>Become a listener</a></li>
              <li><a href="#moods" style={link}>Open letters</a></li>
              <li><a href="#listen" style={link}>Listener guide</a></li>
              <li><a href="#listen" style={link}>My replies</a></li>
            </ul>
          </div>
          {/* Col 4 — Support */}
          <div>
            <p style={colHead}>Support</p>
            <ul style={list}>
              <li><a href={SUPPORT_ROUTES.privacy.path} style={link}>Privacy policy</a></li>
              <li><a href={SUPPORT_ROUTES.terms.path}   style={link}>Terms of service</a></li>
              <li><a href={SUPPORT_ROUTES.contact.path} style={link}>Contact us</a></li>
              <li><a href={SUPPORT_ROUTES.refund.path}  style={link}>Refund policy</a></li>
            </ul>
          </div>
        </div>
        {/* Bottom line */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, fontSize: 13, color: MUTED_ON_INK }}>
          © 2026 Letter From Heart, powered by Twisty Designs
        </div>
      </div>
    </footer>
  )
}
