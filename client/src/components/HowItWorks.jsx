import { useState } from 'react'
import { APP_URL } from '../utils/appLinks'

// "How it works" postcard section, directly below the landing hero.
// The postcard is a fixed 620×420 drawing scaled as one unit with --s.
// The section carries `lfh-hero-next` (from LandingHero) for the rounded top the letter pile rests on.

const STEPS = [
  { n: 1, key: 'address',  title: 'The address',  body: "Choose who it's for: a caring stranger, someone you know, or nobody at all.",                       pin: [560, 236] },
  { n: 2, key: 'message',  title: 'The message',  body: 'Start with “Dear…”. Vent, celebrate, say thank you or goodbye. Not just for dark days.', pin: [286, 60] },
  { n: 3, key: 'stamp',    title: 'The stamp',    body: 'No return address. Fully anonymous: no names, no profiles, never sold, no algorithms.',               pin: [586, 32] },
  { n: 4, key: 'postmark', title: 'The postmark', body: 'Read by a person. A real listener reads every word, one letter at a time, and writes back.',          pin: [334, 150] },
]

const HEART_PATH = 'M12 21C5 16 1 12 1 7a5.5 5.5 0 0 1 11-1 5.5 5.5 0 0 1 11 1c0 5-4 9-11 14Z'

function StepCard({ step, active, onSelect }) {
  return (
    <button type="button" className={'how-card' + (active ? ' is-active' : '')} aria-pressed={active} onClick={() => onSelect(step.n)}>
      <span className="how-num" aria-hidden="true">{step.n}</span>
      <span className="how-card-title">{step.title}</span>
      <span className="how-card-body">{step.body}</span>
    </button>
  )
}

function Postmark() {
  return (
    <svg className="pc-postmark" viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
      <defs>
        <path id="lfh-pm-arc" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
      </defs>
      <g fill="none" stroke="#2A0512" opacity=".58">
        <circle cx="60" cy="60" r="56" strokeWidth="2" />
        <circle cx="60" cy="60" r="34" strokeWidth="1.5" />
      </g>
      <g fill="#2A0512" opacity=".58">
        <text fontFamily="'DM Sans', system-ui, sans-serif" fontSize="9.5" fontWeight="700" letterSpacing="1.2">
          <textPath href="#lfh-pm-arc" textLength="266" lengthAdjust="spacing">READ BY A PERSON · LETTER FROM HEART ·</textPath>
        </text>
        <text x="60" y="66" textAnchor="middle" fontFamily="'Lora', Georgia, serif" fontStyle="italic" fontSize="17">today</text>
      </g>
    </svg>
  )
}

function Sunburst() {
  const rays = []
  for (let i = 0; i < 18; i++) {
    const a1 = (i * 20) * Math.PI / 180
    const a2 = (i * 20 + 10) * Math.PI / 180
    rays.push(`M310 190 L${310 + 600 * Math.cos(a1)} ${190 + 600 * Math.sin(a1)} L${310 + 600 * Math.cos(a2)} ${190 + 600 * Math.sin(a2)} Z`)
  }
  return (
    <svg className="pc-rays" viewBox="0 0 620 420" width="620" height="420" aria-hidden="true">
      <path d={rays.join(' ')} fill="#2A0512" opacity=".12" />
      <svg x="226" y="104" width="168" height="154" viewBox="0 0 24 22"><path d={HEART_PATH} fill="#2A0512" /></svg>
    </svg>
  )
}

function FlipCorner({ onFlip, label, hidden }) {
  return (
    <button type="button" className="pc-corner" onClick={onFlip} aria-label={label} tabIndex={hidden ? -1 : 0}>
      <span className="pc-corner-label" aria-hidden="true">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 4v7h-7" /></svg>
        FLIP
      </span>
    </button>
  )
}

export default function HowItWorks() {
  const [active, setActive]   = useState(1)
  const [flipped, setFlipped] = useState(false)

  function selectFromCard(n) { setActive(n); setFlipped(false) }

  return (
    <section id="how-postcard" className="lfh-hero-next lfh-how" aria-labelledby="lfh-how-title">
      <style>{HOW_CSS}</style>
      <div className="how-inner">
        <header className="how-head">
          <p className="how-eyebrow">How it works</p>
          <h2 id="lfh-how-title">It works like a postcard. <em>A very private one.</em></h2>
          <p className="how-hint">Tap the numbers. Peel the corner to flip it.</p>
          <div className="how-cta">
            <a href={APP_URL} className="how-btn">Write your letter</a>
          </div>
        </header>

        <div className="how-layout">
          <div className="how-col">
            {STEPS.slice(0, 2).map(s => <StepCard key={s.n} step={s} active={active === s.n} onSelect={selectFromCard} />)}
          </div>

          <div className="pc-box">
            <div className="pc-scale">
              <div className="pc-tilt">
                <div className={'pc-card' + (flipped ? ' is-flipped' : '')}>

                  {/* Writing side */}
                  <div className="pc-face pc-back" aria-hidden={flipped}>
                    <span className="pc-divider" />
                    <p className="pc-dear">Dear Mom,</p>
                    <p className="pc-message">I never thanked you for driving me to every practice in that old car. I notice it now, every time I drive my own kids.</p>

                    <svg className="pc-wavy" viewBox="0 0 100 40" width="100" height="40" aria-hidden="true">
                      <g fill="none" stroke="#2A0512" strokeWidth="1.6" opacity=".5">
                        <path d="M0 8 q5 -5 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0" />
                        <path d="M0 20 q5 -5 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0" />
                        <path d="M0 32 q5 -5 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0" />
                      </g>
                    </svg>
                    <span className="pc-stamp" aria-hidden="true">
                      <span className="pc-stamp-inner">
                        <svg width="26" height="24" viewBox="0 0 24 22"><path d={HEART_PATH} fill="#2A0512" /></svg>
                        <span>NO RETURN<br />ADDRESS</span>
                      </span>
                    </span>
                    <Postmark />

                    <div className="pc-address">
                      <span className="pc-to">TO</span>
                      <span className="pc-line pc-line-name">a caring stranger</span>
                      <span className="pc-line" />
                      <span className="pc-line" />
                    </div>

                    {STEPS.map(s => (
                      <button
                        key={s.n}
                        type="button"
                        className={'pc-pin' + (active === s.n ? ' is-active' : '')}
                        style={{ left: s.pin[0] - 22, top: s.pin[1] - 22 }}
                        onClick={() => setActive(s.n)}
                        aria-label={`Step ${s.n}: ${s.title}`}
                        aria-pressed={active === s.n}
                        tabIndex={flipped ? -1 : 0}
                      >{s.n}</button>
                    ))}

                    <FlipCorner onFlip={() => setFlipped(true)} label="Flip the postcard" hidden={flipped} />
                  </div>

                  {/* Picture side */}
                  <div className="pc-face pc-front" aria-hidden={!flipped}>
                    <Sunburst />
                    <p className="pc-greetings">Greetings from Letter from Heart</p>
                    <FlipCorner onFlip={() => setFlipped(false)} label="Flip back to the writing side" hidden={!flipped} />
                  </div>

                </div>
              </div>
            </div>
          </div>

          <div className="how-col">
            {STEPS.slice(2).map(s => <StepCard key={s.n} step={s} active={active === s.n} onSelect={selectFromCard} />)}
          </div>
        </div>
      </div>
    </section>
  )
}

const HOW_CSS = `
.lfh-how{--s:1;--ink:#2A0512;--lemon:#F8F396;--cream:#FFF8E8;--muted:#6B5B5F;
  padding:112px 48px 120px;color:var(--ink);font-family:'DM Sans',system-ui,sans-serif}
.lfh-how *{box-sizing:border-box}
/* the app's global CSS sets General Sans on these elements; keep the brand font here */
.lfh-how p,.lfh-how li,.lfh-how label,.lfh-how button,.lfh-how input,.lfh-how textarea{font-family:inherit}
.lfh-how button{font-family:inherit;color:inherit;cursor:pointer}
.lfh-how button:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.lfh-how .how-inner{max-width:1320px;margin:0 auto}

.lfh-how .how-head{text-align:center;margin-bottom:64px}
.lfh-how .how-eyebrow{margin:0;font-size:14px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.lfh-how h2{font-family:'Lora',Georgia,serif;font-weight:500;font-size:56px;line-height:1.05;letter-spacing:-.02em;max-width:820px;margin:16px auto 0}
.lfh-how h2 em{font-style:italic}
.lfh-how .how-hint{margin:18px 0 0;font-size:18px;color:var(--muted)}

/* layout: [cards 1–2] [postcard] [cards 3–4] */
.lfh-how .how-layout{display:grid;grid-template-columns:1fr auto 1fr;gap:36px;align-items:center}
.lfh-how .how-col{display:flex;flex-direction:column;gap:20px}

/* step cards */
.lfh-how .how-card{display:flex;flex-direction:column;align-items:flex-start;gap:12px;width:100%;text-align:left;
  border-radius:24px;padding:26px 28px;background:#fff;border:1px solid #EFE7E3;color:var(--ink);
  transition:transform .2s ease,background .2s ease,color .2s ease,border-color .2s ease}
.lfh-how .how-card:hover{transform:translateY(-3px)}
.lfh-how .how-card.is-active{background:var(--ink);border-color:var(--ink);color:var(--cream)}
.lfh-how .how-num{width:34px;height:34px;border-radius:50%;background:var(--lemon);color:var(--ink);display:grid;place-items:center;font-size:15px;font-weight:700;flex-shrink:0}
.lfh-how .how-card-title{font-family:'Lora',Georgia,serif;font-size:24px;font-weight:500;letter-spacing:-.01em;line-height:1.2}
.lfh-how .how-card-body{font-size:16px;line-height:1.55}

/* postcard: fixed 620×420 drawing, scaled by --s; the box reserves the scaled size */
.lfh-how .pc-box{width:calc(620px * var(--s));height:calc(420px * var(--s));justify-self:center}
.lfh-how .pc-scale{width:620px;height:420px;transform:scale(var(--s));transform-origin:0 0}
.lfh-how .pc-tilt{width:620px;height:420px;transform:rotate(-2deg);perspective:1800px}
.lfh-how .pc-card{position:relative;width:620px;height:420px;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.lfh-how .pc-card.is-flipped{transform:rotateY(180deg)}
.lfh-how .pc-face{position:absolute;inset:0;border-radius:18px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;
  box-shadow:0 40px 70px -36px rgba(42,5,18,.5),inset 0 0 0 1px rgba(42,5,18,.05)}
.lfh-how .pc-back{background:#FFFDF6}
.lfh-how .pc-front{background:var(--lemon);transform:rotateY(180deg)}

/* writing side */
.lfh-how .pc-divider{position:absolute;left:310px;top:36px;bottom:36px;width:1.5px;background:rgba(42,5,18,.15)}
.lfh-how .pc-dear{position:absolute;left:36px;top:40px;margin:0;font-family:'Lora',Georgia,serif;font-size:26px;font-weight:500;letter-spacing:-.01em}
.lfh-how .pc-message{position:absolute;left:36px;top:92px;width:246px;min-height:270px;margin:0;
  font-family:'Lora',Georgia,serif;font-style:italic;font-size:17px;line-height:30px;
  background-image:linear-gradient(to bottom,transparent 29px,rgba(42,5,18,.1) 29px);background-size:100% 30px}
.lfh-how .pc-wavy{position:absolute;left:322px;top:120px}
.lfh-how .pc-stamp{position:absolute;left:496px;top:26px;width:84px;height:100px;transform:rotate(3deg);
  background:radial-gradient(circle,transparent 3.5px,#FCE8EC 4px) -5.25px -5px / 10.5px 10px;
  filter:drop-shadow(0 2px 3px rgba(42,5,18,.18))}
.lfh-how .pc-stamp-inner{position:absolute;inset:6px;background:#FCE8EC;border:1.5px solid var(--ink);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;
  font-size:7.5px;font-weight:700;letter-spacing:.08em;line-height:1.3;text-align:center}
.lfh-how .pc-postmark{position:absolute;left:406px;top:62px}
.lfh-how .pc-address{position:absolute;left:336px;right:110px;top:222px;display:flex;flex-direction:column}
.lfh-how .pc-to{font-size:11px;font-weight:700;letter-spacing:.16em}
.lfh-how .pc-line{display:block;height:38px;border-bottom:1.5px solid rgba(42,5,18,.22)}
.lfh-how .pc-line-name{font-family:'Lora',Georgia,serif;font-style:italic;font-size:22px;line-height:44px;white-space:nowrap}

/* numbered pins */
.lfh-how .pc-pin{position:absolute;z-index:3;width:44px;height:44px;border-radius:50%;padding:0;
  background:var(--lemon);color:var(--ink);border:3px solid var(--ink);font-size:17px;font-weight:700;display:grid;place-items:center;
  transition:background .2s ease,color .2s ease,transform .2s ease}
.lfh-how .pc-pin:hover{transform:scale(1.08)}
.lfh-how .pc-pin.is-active{background:var(--ink);color:var(--lemon);animation:lfh-pin-pulse 1.6s ease-out infinite}
@keyframes lfh-pin-pulse{0%{box-shadow:0 0 0 0 rgba(42,5,18,.4)}100%{box-shadow:0 0 0 18px rgba(42,5,18,0)}}

/* picture side */
.lfh-how .pc-rays{position:absolute;inset:0}
.lfh-how .pc-greetings{position:absolute;left:36px;right:116px;bottom:30px;margin:0;text-align:center;white-space:nowrap;
  font-family:'Lora',Georgia,serif;font-style:italic;font-size:28px;font-weight:500;letter-spacing:-.01em}

/* peeled corner = the flip control */
.lfh-how .pc-corner{position:absolute;right:0;bottom:0;z-index:4;width:92px;height:92px;padding:0;border:0;border-radius:0 0 18px 0;
  transform-origin:100% 100%;animation:lfh-peel 3.2s ease-in-out infinite;transition:width .25s ease,height .25s ease;
  filter:drop-shadow(-2px -2px 3px rgba(42,5,18,.12))}
.lfh-how .pc-back .pc-corner{background:linear-gradient(315deg,#FAF8F6 0 47%,rgba(42,5,18,.22) 48.5%,#F8F396 50%,#FFFBD6 100%)}
.lfh-how .pc-front .pc-corner{background:linear-gradient(315deg,#FAF8F6 0 47%,rgba(42,5,18,.22) 48.5%,#FFFDF6 50%,#FFF6E6 100%)}
.lfh-how .pc-corner:hover,.lfh-how .pc-corner:focus-visible{width:112px;height:112px}
.lfh-how .pc-corner-label{position:absolute;left:31%;top:31%;transform:translate(-50%,-50%) rotate(-45deg);
  display:flex;align-items:center;gap:4px;font-size:11px;font-weight:700;letter-spacing:.12em;color:var(--ink);white-space:nowrap}
@keyframes lfh-peel{0%,70%,100%{transform:scale(1)}80%{transform:scale(1.14)}90%{transform:scale(1)}}

/* CTA */
.lfh-how .how-cta{display:flex;justify-content:center;margin-top:28px}
.lfh-how .how-btn{display:inline-block;text-decoration:none;background:var(--ink);color:#fff;border:0;border-radius:999px;padding:16px 28px;font-size:17px;font-weight:600;line-height:1.2}
.lfh-how .how-btn:hover{background:#4A1024}
.lfh-how a:focus-visible{outline:3px solid var(--ink);outline-offset:3px}

/* responsive */
@media (max-width:1300px){.lfh-how{--s:.86}}
@media (max-width:1100px){
  .lfh-how{--s:.9}
  .lfh-how .how-layout{grid-template-columns:1fr 1fr;gap:20px}
  .lfh-how .how-col{display:contents}
  .lfh-how .pc-box{order:-1;grid-column:1 / -1;margin-bottom:28px}
}
@media (max-width:700px){
  .lfh-how{--s:.8;padding:80px 20px 88px}
  .lfh-how h2{font-size:36px}
  .lfh-how .how-head{margin-bottom:48px}
  .lfh-how .how-layout{grid-template-columns:1fr}
}
@media (max-width:560px){.lfh-how{--s:.6}}
@media (max-width:420px){.lfh-how{--s:.52} .lfh-how h2{font-size:32px}}
@media (max-width:360px){.lfh-how{--s:.48}}

@media (prefers-reduced-motion:reduce){
  .lfh-how .pc-pin.is-active,.lfh-how .pc-corner{animation:none}
  .lfh-how .pc-card{transition:none}
  .lfh-how .how-card{transition:none}
}
`
