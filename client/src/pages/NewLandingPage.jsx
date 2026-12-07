import { useEffect } from 'react'
import LandingNav from '../components/LandingNav'
import LandingHero from '../components/LandingHero'
import HowItWorks from '../components/HowItWorks'
import LetterWall from '../components/LetterWall'
import WriteNow from '../components/WriteNow'
import LandingFooter from '../components/LandingFooter'

const INK     = '#2A0512'
const LEMON   = '#F8F396'
const PAGE_BG = '#FAF8F6'
const SANS    = '"DM Sans", system-ui, sans-serif'

// ════════════════════════════════════════════════════════════════════════════
//  LANDING PAGE: nav → hero → how it works → letter wall → write it now → footer
// ════════════════════════════════════════════════════════════════════════════
export default function LandingPage() {
  // Arriving from another page with a section link (e.g. /#how-postcard): scroll there once rendered
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <div className="lfh-landing" style={{ fontFamily: SANS, color: INK, background: PAGE_BG }}>

      {/* Sticky navbar (sliding tabs) */}
      <LandingNav />

      {/* Lemon backdrop: the hero, plus the yellow showing behind the How-it-works rounded top corners */}
      <div style={{ background: LEMON }}>
        {/* Hero (letter pile) */}
        <LandingHero />

        {/* How it works (postcard): its rounded top is the edge the hero's letters rest on */}
        <HowItWorks />
      </div>

      {/* The letter wall: pinned letters and replies */}
      <LetterWall />

      {/* Write it now: open envelope with a letter to type */}
      <WriteNow />

      <LandingFooter />
    </div>
  )
}
