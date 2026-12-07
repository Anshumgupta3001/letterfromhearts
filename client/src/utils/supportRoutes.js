// The new landing page (public). The original landing page stays at "/".
export const HOME_PATH = '/home'

// Public support pages (no login needed). `legacy` keeps the old Shopify URLs working.
export const SUPPORT_ROUTES = {
  privacy: { path: '/privacy-policy',   legacy: '/policies/privacy-policy',   label: 'Privacy policy' },
  terms:   { path: '/terms-of-service', legacy: '/policies/terms-of-service', label: 'Terms of service' },
  refund:  { path: '/refund-policy',    legacy: '/policies/refund-policy',    label: 'Refund policy' },
  contact: { path: '/contact',          legacy: '/pages/contact',             label: 'Contact us' },
}

// Returns the support page key for a pathname ('privacy' | 'terms' | 'refund' | 'contact'), or null.
export function supportPageFor(pathname) {
  const p = (pathname || '').replace(/\/+$/, '') || '/'
  return Object.keys(SUPPORT_ROUTES).find(k => SUPPORT_ROUTES[k].path === p || SUPPORT_ROUTES[k].legacy === p) || null
}
