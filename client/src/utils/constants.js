export const COLLEGE_INFO = {
  name: 'Bright Future School / College',
  shortName: 'Bright Future',
  logo: '/bfc.png',
  themeColor: '#1B4B3A',
}

// Static top-level route navigation (dynamic Academic pathways come from database)
export const STATIC_NAV_LINKS = [
  { id: '1', label: 'Home', path: '/' },
  { id: '2', label: 'About', path: '/about' },
  { id: '3', label: 'Academics', path: '/academics' },
  { id: '4', label: 'Admissions', path: '/admissions' },
  { id: '5', label: 'Notices & Events', path: '/notices' },
  { id: '6', label: 'Campus Life', path: '/gallery' },
  { id: '7', label: 'Contact', path: '/contact' },
]

export const DEFAULT_NAV_LINKS = STATIC_NAV_LINKS
