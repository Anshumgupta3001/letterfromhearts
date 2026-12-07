// Where the new landing page (/home) and support pages send people: the hosted Letter from Heart app,
// in local dev too. Set VITE_APP_LINKS_BASE to point them somewhere else (e.g. a staging URL).
const HOSTED = 'https://my.letterfromheart.com'
const base = (import.meta.env.VITE_APP_LINKS_BASE || HOSTED).replace(/\/+$/, '')

export const APP_URL    = `${base}/`
export const LOGIN_URL  = `${base}/login`
export const SIGNUP_URL = `${base}/signup`
