import { useRef } from 'react'
import { APP_URL, SIGNUP_URL } from '../utils/appLinks'

// Landing hero: lemon first screen with a pile of "fallen" envelopes resting on
// the rounded top of the next section. Ported from the lfh-hero-letter-pile design.
// Give the section right after this hero the `lfh-hero-next` class (rounded top); currently HowItWorks.
// The navbar lives in LandingNav (sticky, above the hero); with --navh, nav + hero fill the first screen exactly.

const INK = '#2A0512', LEMON = '#F8F396', CREAM = '#FFF6E6', PINK = '#FCE8EC', WHITE = '#FFFFFF', SAND = '#E9DCC1'

/* p = position across the width (0 = flush left … 1 = flush right), m = same on phones (letters without m are hidden on phones),
   b = bottom (px, scaled), w = width (px, scaled), r = tilt, d = drop delay */
const PILE = [
  // floor layer, edge to edge
  { t: 'thank you',        p: 0,     b: 0,  w: 240, r: -5,  m: 0,    bg: CREAM, fg: INK,   s: LEMON, d: 0.00 },
  { t: 'sorry',            p: 0.125, b: 0,  w: 200, r: 6,            bg: WHITE, fg: INK,   s: PINK,  d: 0.10 },
  { t: 'I miss you',       p: 0.25,  b: 0,  w: 250, r: -2,  m: 0.5,  bg: PINK,  fg: INK,   s: LEMON, d: 0.05 },
  { t: 'good news!',       p: 0.375, b: 0,  w: 220, r: 4,            bg: WHITE, fg: INK,   s: PINK,  d: 0.15 },
  { t: 'goodbye',          p: 0.5,   b: 0,  w: 210, r: -3,           bg: INK,   fg: LEMON, s: PINK,  d: 0.08 },
  { t: "I'm proud of you", p: 0.625, b: 0,  w: 260, r: 2,   m: 1,    bg: CREAM, fg: INK,   s: LEMON, d: 0.18 },
  { t: 'you matter',       p: 0.75,  b: 0,  w: 220, r: -5,           bg: PINK,  fg: INK,   s: LEMON, d: 0.12 },
  { t: 'I love you',       p: 0.875, b: 0,  w: 230, r: 3,            bg: WHITE, fg: INK,   s: PINK,  d: 0.22 },
  { t: 'it gets better',   p: 1,     b: 0,  w: 230, r: -4,           bg: CREAM, fg: INK,   s: LEMON, d: 0.03 },
  // second layer, also spread out
  { t: 'dear mom,',        p: 0.04,  b: 72, w: 210, r: 13,  m: 0.03, bg: WHITE, fg: INK,   s: LEMON, d: 0.40, seal: true },
  { t: 'congrats!',        p: 0.26,  b: 84, w: 200, r: -11, m: 0.5,  bg: INK,   fg: LEMON, s: PINK,  d: 0.48 },
  { t: 'for you',          p: 0.43,  b: 74, w: 180, r: 9,            bg: SAND,  fg: INK,   s: PINK,  d: 0.56 },
  { t: 'happy birthday',   p: 0.62,  b: 86, w: 220, r: -8,           bg: PINK,  fg: INK,   s: LEMON, d: 0.44 },
  { t: 'welcome home',     p: 0.8,   b: 70, w: 210, r: 12,           bg: INK,   fg: LEMON, s: PINK,  d: 0.52 },
  { t: 'miss you, dad',    p: 0.97,  b: 80, w: 210, r: -13, m: 0.97, bg: PINK,  fg: INK,   s: LEMON, d: 0.60 },
]

const HEART_PATH = 'M12 21C5 16 1 12 1 7a5.5 5.5 0 0 1 11-1 5.5 5.5 0 0 1 11 1c0 5-4 9-11 14Z'

function Envelope({ L }) {
  const ref = useRef(null)
  const h    = Math.round(L.w * 0.6)
  const font = Math.round(L.w * (L.t.length > 12 ? 0.125 : 0.155))
  // lift each letter by how far its tilted bottom corner would dip, so nothing sinks behind the next section
  const lift = Math.round(Math.sin(Math.abs(L.r) * Math.PI / 180) * L.w / 2) + 1
  const fold = L.bg === INK ? 'rgba(255,248,232,.16)' : 'rgba(42,5,18,.13)'

  // tap a letter to toss it up and let it fall back down
  function toss() {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--d', '0s')
    el.classList.remove('fall'); void el.offsetWidth; el.classList.add('fall')
  }

  return (
    <div
      ref={ref}
      className={'drop fall' + (L.m === undefined ? ' mhide' : '')}
      onClick={toss}
      style={{
        '--w': `calc(${L.w}px * var(--ps))`,
        '--p': L.p,
        '--pm': L.m === undefined ? L.p : L.m,
        '--r': `${L.r}deg`,
        '--d': `${L.d}s`,
        bottom: `calc(${L.b + lift}px * var(--ps))`,
        height: `calc(${h}px * var(--ps))`,
      }}
    >
      <div className="env" style={{ background: L.bg, '--fold': fold }}>
        <span className="stamp" style={{ background: L.s }} />
        {L.seal && (
          <span className="seal">
            <svg viewBox="0 0 24 22" fill={LEMON}><path d={HEART_PATH} /></svg>
          </span>
        )}
        <span className="word" style={{ color: L.fg, fontSize: `calc(${font}px * var(--ps))` }}>{L.t}</span>
      </div>
    </div>
  )
}

export default function LandingHero() {
  return (
    <section className="lfh-hero" aria-label="Letter from Heart">
      <style>{HERO_CSS}</style>

      <div className="body">
        <div className="copy wrap">
          <span className="eyebrow">For everything you never said</span>
          <h1>The people who changed your life don't know it yet. <em>Tell them.</em></h1>
          <p className="lede">Write an anonymous letter, for a good day or a hard one. A real person opens it and writes back.</p>
          <div className="ctas">
            <a href={APP_URL} className="btn btn-ink">
              Write a letter
              <svg aria-hidden="true" width="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <a href={SIGNUP_URL} className="btn btn-line">Become a listener</a>
          </div>
        </div>

        {/* the pile of unsent letters, resting on the next section (decorative) */}
        <div className="pile" aria-hidden="true">
          {PILE.map(L => <Envelope key={L.t} L={L} />)}
        </div>
      </div>
    </section>
  )
}

// Scoped copy of the design file's CSS: :root vars live on .lfh-hero, every rule is prefixed.
const HERO_CSS = `
.lfh-hero{
  --ink:#2A0512; --lemon:#F8F396; --muted:#4A3A3E;
  --peek:0px; --psw:.85; --psh:1; /* --peek: how much of the next section shows on the first screen */
  --ps:min(var(--psw),var(--psh));
  --pileH:calc(240px * var(--ps));
  --gap:6px;
  --navh:var(--lfh-navh,90px); /* real height of the sticky LandingNav (set by LandingNav), with a fallback */
  height:calc(100vh - var(--peek) - var(--navh));height:calc(100svh - var(--peek) - var(--navh));min-height:430px;
  display:flex;flex-direction:column;overflow:hidden;position:relative;z-index:2;
  background:var(--lemon);color:var(--ink);font-family:'DM Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased;
}
.lfh-hero *{box-sizing:border-box}
/* the app's global CSS sets General Sans on these elements; keep the brand font here */
.lfh-hero p,.lfh-hero li,.lfh-hero label,.lfh-hero button,.lfh-hero input,.lfh-hero textarea{font-family:inherit}
.lfh-hero a{color:var(--ink)}
.lfh-hero button{font-family:inherit;border:0;background:none;cursor:pointer;color:var(--ink)}
.lfh-hero .wrap{width:100%;max-width:1360px;margin:0 auto;padding:0 40px}

.lfh-hero .btn{display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-weight:600;border-radius:999px;white-space:nowrap;line-height:1.2}
.lfh-hero .btn-ink{background:var(--ink);color:#fff}
.lfh-hero .btn-ink:hover{background:#4A1024;color:#fff}
.lfh-hero .btn-line{border:1px solid var(--ink);color:var(--ink)}
.lfh-hero .btn-line:hover{background:rgba(42,5,18,.06)}

.lfh-hero .body{flex:1;min-height:0;position:relative}
.lfh-hero .copy{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;
  padding-top:8px;padding-bottom:calc(var(--pileH) + var(--gap) + 12px);position:relative;z-index:4}
.lfh-hero .eyebrow{font-size:14px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
.lfh-hero h1{font-family:'Lora',serif;font-weight:500;font-size:84px;line-height:1.02;letter-spacing:-.03em;margin:16px 0 0;max-width:1040px}
.lfh-hero h1 em{font-style:italic}
.lfh-hero .lede{font-size:20px;line-height:1.55;color:var(--muted);max-width:560px;margin:22px 0 0}
.lfh-hero .ctas{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:30px}
.lfh-hero .ctas .btn{font-size:17px;padding:16px 28px}
.lfh-hero .ctas .btn-line{padding:15px 27px}

.lfh-hero .pile{position:absolute;left:calc(28px * var(--ps));right:calc(28px * var(--ps));bottom:var(--gap);height:var(--pileH);z-index:3;pointer-events:none}
.lfh-hero .drop{position:absolute;width:var(--w);left:calc((100% - var(--w)) * var(--p));transform-origin:50% 100%;transform:rotate(var(--r));pointer-events:auto}
.lfh-hero .drop.fall{animation:lfh-fall 1.05s cubic-bezier(.3,.6,.3,1) var(--d) both}
@keyframes lfh-fall{
  0%  {transform:translateY(-130vh) rotate(calc(var(--r) - 30deg))}
  62% {transform:translateY(3px) rotate(var(--r))}
  78% {transform:translateY(-12px) rotate(calc(var(--r) + 2deg))}
  90% {transform:translateY(2px) rotate(var(--r))}
  100%{transform:translateY(0) rotate(var(--r))}
}
.lfh-hero .env{position:relative;width:100%;height:100%;border-radius:calc(10px * var(--ps));cursor:pointer;
  box-shadow:0 12px 22px -12px rgba(42,5,18,.45),0 0 0 3px var(--lemon);transition:transform .25s cubic-bezier(.2,.8,.2,1)}
.lfh-hero .env:hover{transform:translateY(-10px)}
.lfh-hero .env::before{content:"";position:absolute;inset:0;border-radius:inherit;
  background:linear-gradient(152deg,transparent 49.2%,var(--fold) 50%,transparent 50.8%),linear-gradient(208deg,transparent 49.2%,var(--fold) 50%,transparent 50.8%)}
.lfh-hero .env .stamp{position:absolute;right:7%;top:9%;width:11%;aspect-ratio:5/6;border:1.5px dashed rgba(42,5,18,.35);border-radius:2px}
.lfh-hero .env .word{position:absolute;left:0;right:0;bottom:13%;text-align:center;font-family:'Caveat',cursive;font-weight:700;line-height:1;white-space:nowrap}
.lfh-hero .env .seal{position:absolute;left:50%;top:50%;width:22%;aspect-ratio:1;transform:translate(-50%,-62%);border-radius:50%;
  background:radial-gradient(circle at 35% 30%,#6A2036,#2A0512 70%);display:grid;place-items:center;box-shadow:0 4px 8px rgba(42,5,18,.4)}
.lfh-hero .env .seal svg{width:45%}

/* next section: rounded top the letters rest on (sits on the lemon page background) */
.lfh-hero-next{position:relative;z-index:1;background:#FAF8F6;border-radius:48px 48px 0 0}

/* height steps */
@media (max-height:880px){.lfh-hero h1{font-size:76px}}
@media (max-height:800px){.lfh-hero{--psh:.78} .lfh-hero h1{font-size:66px}}
@media (max-height:720px){.lfh-hero{--psh:.68} .lfh-hero h1{font-size:56px} .lfh-hero .lede{display:none}}
@media (max-height:640px){.lfh-hero{--psh:.58} .lfh-hero h1{font-size:48px} .lfh-hero .eyebrow{display:none}}
/* width steps */
@media (max-width:1100px){.lfh-hero{--psw:.78} .lfh-hero h1{font-size:68px}}
@media (max-width:900px){
  .lfh-hero .wrap{padding:0 16px}
  .lfh-hero .copy{padding-left:20px;padding-right:20px}
  .lfh-hero h1{font-size:60px}
  .lfh-hero-next{border-radius:32px 32px 0 0}
  /* narrow screens: still the whole first screen, but the copy sits near the top (not floating mid-screen)
     and the letters rest at the bottom; grows instead of clipping if the copy is taller than the screen */
  .lfh-hero{height:auto;min-height:calc(100vh - var(--navh));min-height:calc(100svh - var(--navh))}
  .lfh-hero .body{flex:1 0 auto;display:flex;flex-direction:column}
  .lfh-hero .copy{flex:1 0 auto;height:auto;justify-content:flex-start;padding-top:clamp(32px,6svh,80px);
    padding-bottom:calc(var(--pileH) + var(--gap) + 20px)} /* .wrap's padding shorthand above would zero this */
}
@media (max-width:960px){.lfh-hero{--navh:var(--lfh-navh,72px)}}
@media (max-width:900px) and (min-height:1000px){
  /* tall tablets: bigger type so the full-screen hero isn't mostly empty lemon (pile at the design file's 1x) */
  .lfh-hero{--psw:1}
  .lfh-hero h1{font-size:72px}
  .lfh-hero .lede{font-size:20px}
  .lfh-hero .copy{padding-top:10svh}
}
/* phones: fewer, larger letters with their own spacing so the words stay readable */
@media (max-width:700px){.lfh-hero .drop{left:calc((100% - var(--w)) * var(--pm))} .lfh-hero .drop.mhide{display:none}}
@media (max-width:700px){.lfh-hero{--psw:.72} .lfh-hero h1{font-size:44px} .lfh-hero .lede{font-size:17px} .lfh-hero .ctas .btn{font-size:16px;padding:14px 22px} .lfh-hero .ctas .btn-line{padding:13px 21px}}
@media (max-width:480px){.lfh-hero{--psw:.64} .lfh-hero h1{font-size:36px} .lfh-hero .lede{font-size:16px}}
@media (max-width:900px) and (max-height:700px){.lfh-hero .lede{display:none}}
@media (max-width:480px) and (max-height:800px){.lfh-hero .lede{display:none}}
@media (max-width:480px) and (max-height:640px){.lfh-hero .eyebrow{display:none}}
/* short phones: shrink the pile too */
@media (max-width:480px) and (max-height:780px){.lfh-hero{--psh:.54}}
@media (max-width:480px) and (max-height:680px){.lfh-hero{--psh:.46} .lfh-hero h1{font-size:30px}}
@media (max-width:480px) and (max-height:600px){.lfh-hero{--psh:.34} .lfh-hero h1{font-size:28px} .lfh-hero .ctas{margin-top:18px}}
@media (max-width:400px){.lfh-hero h1{font-size:34px}}

@media (prefers-reduced-motion:reduce){.lfh-hero .drop.fall{animation:none} .lfh-hero .env{transition:none}}
`
