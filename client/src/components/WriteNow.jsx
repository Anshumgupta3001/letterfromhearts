import { useRef, useState } from 'react'
import { APP_URL } from '../utils/appLinks'

// "Write it now": first-line prompts + an open envelope with a letter the visitor can type into, after the letter wall.
// The envelope lays itself out from its own width (container queries), not the viewport.

const HEART_PATH = 'M12 21C5 16 1 12 1 7a5.5 5.5 0 0 1 11-1 5.5 5.5 0 0 1 11 1c0 5-4 9-11 14Z'
// First-line prompts (left column, desktop only). Tapping one starts the letter with it.
const PROMPTS = ['Dear Mom,', 'I never told you this, but', 'Thank you for', 'I still think about', 'I got some good news:', "I'm sorry that"]
const starterFor = p => p + (p.endsWith(',') ? '\n' : ' ')

export default function WriteNow() {
  const [text, setText]     = useState('')
  const [prompt, setPrompt] = useState(null)
  const taRef = useRef(null)

  // Start the letter with a prompt. Replaces the text only if nothing beyond a prompt has been typed;
  // otherwise adds the prompt on a new line so the visitor's writing is never lost.
  function applyPrompt(p) {
    const untouched = !text.trim() || PROMPTS.some(q => text === starterFor(q))
    const next = untouched ? starterFor(p) : `${text.replace(/\s+$/, '')}\n${starterFor(p)}`
    setText(next)
    setPrompt(p)
    requestAnimationFrame(() => {
      const ta = taRef.current
      if (!ta) return
      ta.focus()
      ta.setSelectionRange(next.length, next.length)
      ta.scrollTop = ta.scrollHeight
    })
  }

  // Hand the letter to the app's existing draft mechanism: WritePage restores `lfh_draft` after sign-in.
  // TODO: this only carries over when the landing page is served from my.letterfromheart.com (same origin).
  // If the landing page moves to another domain, the app needs to accept the draft another way (e.g. a query param).
  function saveDraft() {
    if (!text.trim()) return
    try {
      localStorage.setItem('lfh_draft', JSON.stringify({ mode: 'stranger', body: text.trim() }))
    } catch { /* storage unavailable: just navigate */ }
  }

  return (
    <section className="lfh-writenow" aria-labelledby="lfh-writenow-title">
      <style>{WRITENOW_CSS}</style>
      <header className="wn-head">
        <p className="wn-eyebrow">Write it now</p>
        <h2 id="lfh-writenow-title">Don't know how to start? <em>Borrow a first line.</em></h2>
      </header>

      <div className="wn-grid">

        <div className="wn-prompts">
          <p className="wn-eyebrow" id="lfh-writenow-prompts">Tap one to begin</p>
          <div className="wn-prompt-list" role="group" aria-labelledby="lfh-writenow-prompts">
            {PROMPTS.map(p => (
              <button key={p} type="button" className={'wn-prompt' + (prompt === p ? ' is-active' : '')} aria-pressed={prompt === p} onClick={() => applyPrompt(p)}>
                <span>{p}…</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </button>
            ))}
          </div>
        </div>

        <div className="wn-panel">
          <div className="wn-env">
            <div className="wn-back" aria-hidden="true" />

            <div className="wn-paper">
              <label className="wn-label" htmlFor="lfh-writenow-letter">YOUR LETTER</label>
              <textarea
                ref={taRef}
                id="lfh-writenow-letter"
                className="wn-textarea"
                rows={6}
                placeholder="Dear…"
                value={text}
                onChange={e => setText(e.target.value)}
              />
            </div>

            <div className="wn-front">
              <div className="wn-address">
                <span className="wn-to">TO</span>
                <span className="wn-name">a caring stranger</span>
              </div>
              <a href={APP_URL} className="wn-send" onClick={saveDraft}>
                <span className="wn-send-icon" aria-hidden="true">
                  <svg width="11" height="10" viewBox="0 0 24 22"><path d={HEART_PATH} fill="#2A0512" /></svg>
                </span>
                Send this letter
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

const WRITENOW_CSS = `
.lfh-writenow{background:#FAF8F6;padding:24px 48px 120px;color:#2A0512;font-family:'DM Sans',system-ui,sans-serif}
.lfh-writenow *{box-sizing:border-box}
/* the app's global CSS sets General Sans on these elements; keep the brand font here */
.lfh-writenow p,.lfh-writenow li,.lfh-writenow label,.lfh-writenow button,.lfh-writenow input,.lfh-writenow textarea{font-family:inherit}
.lfh-writenow .wn-grid{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:.85fr 1.15fr;gap:64px;align-items:center}

/* centred heading */
.lfh-writenow .wn-head{max-width:820px;margin:0 auto 56px;text-align:center}
.lfh-writenow .wn-eyebrow{margin:0;font-size:14px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6B5B5F}
.lfh-writenow h2{font-family:'Lora',Georgia,serif;font-weight:500;font-size:54px;line-height:1.05;letter-spacing:-.02em;margin:16px 0 0}
.lfh-writenow h2 em{font-style:italic}

/* first-line prompts (left column) */
.lfh-writenow .wn-prompts{min-width:0}
.lfh-writenow .wn-prompt-list{display:flex;flex-direction:column;gap:14px;margin-top:18px}
.lfh-writenow .wn-prompt{display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;text-align:left;cursor:pointer;
  background:#fff;border:1px solid #EFE7E3;border-radius:20px;padding:20px 24px;color:#2A0512;
  font-family:'Lora',Georgia,serif;font-style:italic;font-size:22px;line-height:1.3;
  transition:transform .2s ease,background .2s ease,color .2s ease,border-color .2s ease}
.lfh-writenow .wn-prompt:hover{transform:translateY(-2px);border-color:#D9CCC7}
.lfh-writenow .wn-prompt svg{flex-shrink:0}
.lfh-writenow .wn-prompt.is-active{background:#2A0512;border-color:#2A0512;color:#F8F396}
.lfh-writenow .wn-prompt.is-active svg{color:#fff}
.lfh-writenow .wn-prompt:focus-visible{outline:3px solid #2A0512;outline-offset:3px}

/* envelope panel */
.lfh-writenow .wn-panel{background:#F8F396;border-radius:40px;padding:48px 40px 0;overflow:hidden;min-width:0}
.lfh-writenow .wn-env{--fh:250px;--overlap:112px;--dip:42%;
  position:relative;max-width:580px;margin:0 auto;container-type:inline-size}
.lfh-writenow .wn-back{position:absolute;left:0;right:0;bottom:0;height:var(--fh);background:#E9DCC1;border-radius:16px 16px 0 0}
.lfh-writenow .wn-paper{position:relative;z-index:1;margin:0 24px;background:#fff;border-radius:12px 12px 0 0;
  padding:28px 30px calc(var(--overlap) + 20px);box-shadow:0 20px 40px -20px rgba(42,5,18,.4)}
.lfh-writenow .wn-paper:focus-within{box-shadow:0 20px 40px -20px rgba(42,5,18,.4),0 0 0 3px #2A0512}
.lfh-writenow .wn-label{display:block;margin-bottom:10px;font-size:12px;font-weight:700;letter-spacing:.12em;color:#6B5B5F}
.lfh-writenow .wn-textarea{display:block;width:100%;height:216px;margin:0;padding:0;border:0;outline:none;resize:none;
  font-family:'Lora',Georgia,serif;font-size:21px;line-height:36px;color:#2A0512;
  background:transparent repeating-linear-gradient(to bottom,transparent 0 35px,rgba(42,5,18,.08) 35px 36px);background-attachment:local}
.lfh-writenow .wn-textarea::placeholder{color:rgba(42,5,18,.4)}
.lfh-writenow .wn-textarea:focus{box-shadow:none}
.lfh-writenow .wn-front{position:relative;z-index:2;margin-top:calc(var(--overlap) * -1);height:var(--fh);
  background:linear-gradient(180deg,#FFF6E6,#F6E9D0);border-radius:16px 16px 0 0;
  clip-path:polygon(0 0,50% var(--dip),100% 0,100% 100%,0 100%);
  padding:0 28px 26px;display:flex;justify-content:space-between;align-items:flex-end;gap:16px}
.lfh-writenow .wn-address{display:flex;flex-direction:column;gap:4px;min-width:0}
.lfh-writenow .wn-to{font-size:11px;font-weight:700;letter-spacing:.16em;color:#6B5B5F}
.lfh-writenow .wn-name{font-family:'Lora',Georgia,serif;font-style:italic;font-size:22px;line-height:1.25;white-space:nowrap}

/* button */
.lfh-writenow .wn-send{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:44px;padding:16px 26px;
  border-radius:999px;background:#2A0512;color:#fff;text-decoration:none;font-size:17px;font-weight:600;line-height:1.2;white-space:nowrap;flex-shrink:0}
.lfh-writenow .wn-send:hover{background:#4A1024}
.lfh-writenow .wn-send:focus-visible{outline:3px solid #2A0512;outline-offset:3px}
.lfh-writenow .wn-send-icon{width:22px;height:22px;border-radius:50%;background:#F8F396;display:grid;place-items:center;flex-shrink:0}

/* envelope responds to its own width */
@container (max-width:470px){
  .lfh-writenow .wn-back,.lfh-writenow .wn-paper,.lfh-writenow .wn-front{--fh:272px;--overlap:104px;--dip:38%}
  .lfh-writenow .wn-paper{margin:0 14px;padding-left:22px;padding-right:22px}
  .lfh-writenow .wn-textarea{font-size:19px}
  .lfh-writenow .wn-front{flex-direction:column;justify-content:flex-end;align-items:stretch;gap:14px;padding:0 20px 22px}
  .lfh-writenow .wn-address{align-items:center;text-align:center}
  .lfh-writenow .wn-send{width:100%}
}
@container (max-width:300px){
  .lfh-writenow .wn-back,.lfh-writenow .wn-paper,.lfh-writenow .wn-front{--fh:264px}
  .lfh-writenow .wn-name{font-size:19px}
  .lfh-writenow .wn-send{font-size:16px;padding:14px 16px}
  .lfh-writenow .wn-paper{margin:0 10px;padding-left:16px;padding-right:16px}
}

/* responsive: below 1000px the prompts go away and the envelope sits alone, centred */
@media (max-width:1200px){
  .lfh-writenow .wn-grid{gap:40px}
  .lfh-writenow h2{font-size:46px}
  .lfh-writenow .wn-panel{padding:40px 28px 0}
  .lfh-writenow .wn-prompt{font-size:20px;padding:18px 20px}
}
@media (max-width:1000px){
  .lfh-writenow .wn-head{margin-bottom:40px}
  .lfh-writenow h2{font-size:48px;max-width:640px;margin-left:auto;margin-right:auto}
  .lfh-writenow .wn-grid{grid-template-columns:1fr}
  .lfh-writenow .wn-prompts{display:none}
  .lfh-writenow .wn-panel{width:100%;max-width:680px;margin:0 auto}
}
@media (max-width:700px){
  .lfh-writenow{padding:16px 16px 88px}
  .lfh-writenow .wn-head{margin-bottom:32px}
  .lfh-writenow h2{font-size:36px}
  .lfh-writenow .wn-panel{padding:28px 14px 0;border-radius:28px}
}
@media (max-width:380px){
  .lfh-writenow h2{font-size:32px}
  .lfh-writenow .wn-panel{padding:22px 10px 0}
}
@media (prefers-reduced-motion:reduce){.lfh-writenow .wn-prompt{transition:none}}
`
