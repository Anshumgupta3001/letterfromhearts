// "The letter wall": a full-bleed burgundy pinboard of letters and replies.
// Sits on the landing page after "How it works".

const WHITE = '#FFFFFF', LEMON = '#F8F396', PINK = '#FCE8EC', CREAM = '#FFF6E6'

// PLACEHOLDER COPY: replace with real letters whose writers (and repliers) agreed to share them, anonymised.
// The Letter model has no share/consent flag yet, so nothing is pulled from the database.
// Shape: { text, reply, bg, tilt (deg), offset (px) }
const WALL_NOTES = [
  { text: 'Dear Mom, I never thanked you for driving me to every practice in that old car.', reply: 'She noticed too. Every single drive.',            bg: WHITE, tilt: -2,   offset: 0 },
  { text: 'Dear universe, I got the job. After 63 applications, I got the job.',           reply: 'Grinning at my screen for you. You earned this.', bg: LEMON, tilt: 2,    offset: 24 },
  { text: 'Dad, I still call your number sometimes just to hear the voicemail.',           reply: "That's love with nowhere to go. Keep calling.",   bg: PINK,  tilt: -1.5, offset: 8 },
  { text: "We haven't spoken in four years. I still save your seat.",                      reply: 'Maybe they save yours too. Say hi.',              bg: CREAM, tilt: 1.5,  offset: 30 },
  { text: "I'm tired of being the strong one. Just once, I want someone to ask.",          reply: "I'm asking. How are you, really?",                bg: WHITE, tilt: 2.5,  offset: 0 },
  { text: 'You make ordinary Tuesdays feel like something worth remembering.',             reply: 'Tell them that exact sentence. Today.',           bg: PINK,  tilt: -2.5, offset: 0 },
  { text: 'To the nurse on night shift: you held my hand when no one else could.',         reply: 'Nurses remember those hands too.',                bg: LEMON, tilt: -1,   offset: 0 },
  { text: "She said yes. I haven't told anyone yet. Now I've told you.",                   reply: "Congratulations! I'm honoured to be first.",      bg: WHITE, tilt: 1,    offset: 0 },
]

// Push-pin colours cycle: white→pink, lemon, white→grey
const PINS = [
  ['#FFFFFF', '#E9A9B8'],
  ['#FFFBD0', '#D9C24A'],
  ['#FFFFFF', '#CFC3C6'],
]

// Room above each note for its pin, so the pin never splits across a CSS column break.
const PIN_ROOM = 14

const HEART_PATH = 'M12 21C5 16 1 12 1 7a5.5 5.5 0 0 1 11-1 5.5 5.5 0 0 1 11 1c0 5-4 9-11 14Z'

export default function LetterWall() {
  return (
    <section className="lfh-wall" aria-labelledby="lfh-wall-title">
      <style>{WALL_CSS}</style>

      <header className="wall-head">
        <p className="wall-eyebrow">The letter wall</p>
        <h2 id="lfh-wall-title">Not just for dark days. <em>See for yourself.</em></h2>
        <p className="wall-sub">A few letters, and the replies real people wrote back.</p>
      </header>

      <div className="wall-band">
        <span className="wall-curve wall-curve-top" aria-hidden="true" />
        <span className="wall-curve wall-curve-bottom" aria-hidden="true" />

        <svg className="wall-doodle wall-doodle-heart" width="60" height="56" viewBox="0 0 24 22" fill="none" stroke="#F8F396" strokeWidth="1.2" strokeLinejoin="round" aria-hidden="true">
          <path d={HEART_PATH} />
        </svg>
        <svg className="wall-doodle wall-doodle-env" width="70" height="50" viewBox="0 0 28 20" fill="none" stroke="#F8F396" strokeWidth="1.1" strokeLinejoin="round" aria-hidden="true">
          <rect x="1" y="1" width="26" height="18" rx="2" />
          <path d="M1.5 2l12.5 9.5L26.5 2" />
        </svg>

        <div className="wall-notes">
          {WALL_NOTES.map((n, i) => {
            const [pinLight, pinDark] = PINS[i % PINS.length]
            return (
              <div className="wall-slot" key={i} style={{ paddingTop: PIN_ROOM + n.offset }}>
                <article className="wall-note" style={{ background: n.bg, '--tilt': `${n.tilt}deg` }}>
                  <span className="wall-pin" aria-hidden="true" style={{ background: `radial-gradient(circle at 35% 30%, ${pinLight} 0 18%, ${pinDark} 70%)` }} />
                  <p className="wall-text">{n.text}</p>
                  <hr className="wall-divider" />
                  <div className="wall-reply">
                    <svg width="14" height="13" viewBox="0 0 24 22" aria-hidden="true"><path d={HEART_PATH} fill="#2A0512" /></svg>
                    <p>{n.reply}</p>
                  </div>
                </article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const WALL_CSS = `
.lfh-wall{background:#FAF8F6;padding:24px 0 96px;color:#2A0512;font-family:'DM Sans',system-ui,sans-serif}
.lfh-wall *{box-sizing:border-box}
/* the app's global CSS sets General Sans on these elements; keep the brand font here */
.lfh-wall p,.lfh-wall li,.lfh-wall label,.lfh-wall button,.lfh-wall input,.lfh-wall textarea{font-family:inherit}

.lfh-wall .wall-head{max-width:1200px;margin:0 auto 24px;padding:0 48px;text-align:center}
.lfh-wall .wall-eyebrow{margin:0;font-size:14px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6B5B5F}
.lfh-wall h2{font-family:'Lora',Georgia,serif;font-weight:500;font-size:56px;line-height:1.05;letter-spacing:-.02em;max-width:820px;margin:16px auto 0}
.lfh-wall h2 em{font-style:italic}
.lfh-wall .wall-sub{margin:18px auto 0;max-width:520px;font-size:18px;line-height:1.55;color:#6B5B5F}

/* full-bleed cork band */
.lfh-wall .wall-band{position:relative;overflow:hidden;padding:150px 0 170px;
  background:
    radial-gradient(rgba(255,248,232,.07) 1px,transparent 1.6px) 0 0/14px 14px,
    radial-gradient(rgba(255,248,232,.05) 1px,transparent 1.6px) 5px 7px/11px 11px,
    linear-gradient(180deg,#3D0A1C,#2A0512)}
.lfh-wall .wall-curve{position:absolute;left:-10%;width:120%;height:220px;border-radius:50%;background:#FAF8F6;z-index:1;pointer-events:none}
.lfh-wall .wall-curve-top{top:-150px}
.lfh-wall .wall-curve-bottom{bottom:-160px}
.lfh-wall .wall-doodle{position:absolute;opacity:.18;z-index:0;pointer-events:none}
.lfh-wall .wall-doodle-heart{left:4%;top:34%}
.lfh-wall .wall-doodle-env{right:5%;top:58%}

/* pinned letters */
.lfh-wall .wall-notes{position:relative;z-index:2;max-width:1280px;margin:0 auto;padding:0 40px;columns:4 250px;column-gap:36px}
.lfh-wall .wall-slot{break-inside:avoid;-webkit-column-break-inside:avoid;margin-bottom:40px}
.lfh-wall .wall-note{position:relative;border-radius:6px;padding:32px 24px 22px;
  box-shadow:0 20px 30px -14px rgba(0,0,0,.55);transform:rotate(var(--tilt));
  transition:transform .3s ease,box-shadow .3s ease}
.lfh-wall .wall-note:hover{transform:translateY(-6px) rotate(0deg);box-shadow:0 30px 44px -16px rgba(0,0,0,.65)}
.lfh-wall .wall-pin{position:absolute;top:-10px;left:50%;width:24px;height:24px;margin-left:-12px;border-radius:50%;
  box-shadow:0 3px 5px rgba(0,0,0,.4),inset 0 -2px 3px rgba(0,0,0,.12)}
.lfh-wall .wall-text{margin:0;font-family:'Lora',Georgia,serif;font-size:19px;line-height:1.5;color:#2A0512}
.lfh-wall .wall-divider{border:0;border-top:1px dashed rgba(42,5,18,.25);margin:18px 0 14px}
.lfh-wall .wall-reply{display:flex;align-items:flex-start;gap:10px}
.lfh-wall .wall-reply svg{flex-shrink:0;margin-top:5px}
.lfh-wall .wall-reply p{margin:0;font-family:'Lora',Georgia,serif;font-style:italic;font-size:16px;line-height:1.45;color:#4A3A3E}

@media (max-width:900px){
  .lfh-wall .wall-band{padding:110px 0 130px}
  .lfh-wall .wall-curve{height:150px}
  .lfh-wall .wall-curve-top{top:-104px}
  .lfh-wall .wall-curve-bottom{bottom:-112px}
  .lfh-wall .wall-notes{padding:0 20px;column-gap:22px}
}
@media (max-width:700px){
  .lfh-wall .wall-head{padding:0 20px}
  .lfh-wall h2{font-size:36px}
  .lfh-wall .wall-doodle{display:none}
}
@media (prefers-reduced-motion:reduce){.lfh-wall .wall-note{transition:none}}
`
