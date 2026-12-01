import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import api from '../services/api'
import { useAuth } from './AuthContext'

// Clean empty structure — all content managed in the Admin Panel is pulled from the database.
export const EMPTY_PAGE_DATA = {
  home: {
    heroSliderTheme: 'editorial-broadsheet',
    heroSlides: [],
    stats: [],
    aboutSection: {
      badge: '',
      title: '',
      description: '',
      pillars: [],
    },
    noticesSection: {
      badge: '',
      title: '',
      viewAllText: '',
      maxDisplay: 3,
    },
    ctaBanner: {
      title: '',
      description: '',
      buttonText: '',
      buttonLink: '',
    },
    welcomeStories: [],
    testimonials: [],
  },

  about: {
    header: {
      badge: '',
      title: '',
      description: '',
    },
    vision: {
      title: '',
      description: '',
    },
    mission: {
      title: '',
      description: '',
    },
    coreValues: [],
  },

  academics: {
    header: {
      badge: '',
      title: '',
      description: '',
    },
    programs: [],
  },

  admissions: {
    header: {
      badge: '',
      title: '',
      description: '',
      isOpen: true,
      session: '',
    },
    programs: [],
    applications: [],
  },

  notices: {
    header: {
      badge: '',
      title: '',
    },
    items: [],
    events: [],
  },

  gallery: {
    header: {
      badge: '',
      title: '',
      description: '',
    },
    items: [],
  },

  faculty: {
    header: {
      badge: '',
      title: '',
      description: '',
    },
    items: [],
  },

  contact: {
    header: {
      badge: '',
      title: '',
      description: '',
    },
    info: {
      address: '',
      phone: '',
      phones: [],
      mobilePhones: [],
      landlines: [],
      email: '',
      hours: '',
      saturday: '',
    },
    inquiries: [],
  },

  popup: {
    enabled: false,
    showOncePerSession: true,
    badge: '',
    title: '',
    subtitle: '',
    description: '',
    eventDate: '',
    eventTime: '',
    eventLocation: '',
    highlightTag: '',
    imageUrl: '',
    buttonText: '',
    buttonLink: '',
    secondaryButtonText: '',
    secondaryButtonLink: '',
  },

  settings: {
    name: '',
    tagline: '',
    email: '',
    phone: '',
    phones: [],
    address: '',
    accreditation: '',
    openingHours: '',
    admissionsOpen: true,
  },
}

export const DEFAULT_PAGE_DATA = EMPTY_PAGE_DATA

const PAGE_KEYS = Object.keys(EMPTY_PAGE_DATA)
const CMSContext = createContext(null)
const REMOTE_CMS_ENABLED = Boolean(import.meta.env.VITE_API_BASE_URL)
const LOCAL_KEY_PREFIX = 'bfc_cms_page_'

function buildPageState(sourcePages = {}) {
  const next = {}
  for (const key of PAGE_KEYS) {
    const emptySection = EMPTY_PAGE_DATA[key]
    const incoming = sourcePages[key]
    if (incoming && typeof incoming === 'object') {
      next[key] = { ...emptySection, ...incoming }
    } else {
      next[key] = { ...emptySection }
    }
  }
  return next
}

function clearLocalCMSCache() {
  for (const key of PAGE_KEYS) {
    try {
      localStorage.removeItem(`${LOCAL_KEY_PREFIX}${key}`)
    } catch {
      // Ignore storage access failures
    }
  }
}

export function CMSProvider({ children }) {
  const { isAuthenticated } = useAuth()
  const [cmsLoading, setCmsLoading] = useState(REMOTE_CMS_ENABLED)
  const [cmsError, setCmsError] = useState('')

  const [cms, setCms] = useState(() => {
    if (REMOTE_CMS_ENABLED) {
      clearLocalCMSCache()
      return buildPageState()
    }

    const localPages = {}
    for (const key of PAGE_KEYS) {
      try {
        const stored = localStorage.getItem(`${LOCAL_KEY_PREFIX}${key}`)
        if (stored) {
          const parsed = JSON.parse(stored)
          if (parsed && typeof parsed === 'object') {
            localPages[key] = parsed
          }
        }
      } catch (err) {
        console.warn(`Error loading localStorage for ${key}:`, err)
      }
    }
    return buildPageState(localPages)
  })

  const refreshPages = useCallback(async () => {
    if (!REMOTE_CMS_ENABLED) return
    setCmsLoading(true)
    try {
      const res = await api.get('/pages')
      const remotePages = res?.data?.pages || {}
      setCms(buildPageState(remotePages))
      setCmsError('')
    } catch (err) {
      setCmsError(err?.message || 'Unable to load CMS data from database.')
    } finally {
      setCmsLoading(false)
    }
  }, [])

  // Fetch public CMS content from database on mount when API URL is configured
  useEffect(() => {
    if (!REMOTE_CMS_ENABLED) return
    let isMounted = true

    async function loadInitialPages() {
      try {
        const res = await api.get('/pages')
        if (!isMounted) return
        const remotePages = res?.data?.pages || {}
        setCms(buildPageState(remotePages))
        setCmsError('')
      } catch (err) {
        if (isMounted) {
          setCmsError(err?.message || 'Unable to load CMS data from database.')
        }
      } finally {
        if (isMounted) setCmsLoading(false)
      }
    }

    loadInitialPages()
    return () => {
      isMounted = false
    }
  }, [])

  // Fetch protected admissions & inquiries collections when admin is authenticated
  useEffect(() => {
    if (!REMOTE_CMS_ENABLED || !isAuthenticated) return
    let isMounted = true

    async function fetchAdminSubmissions() {
      const [appsResult, inqResult] = await Promise.allSettled([
        api.get('/admissions'),
        api.get('/inquiries'),
      ])

      if (!isMounted) return

      setCms((prev) => {
        const next = { ...prev }
        if (appsResult.status === 'fulfilled') {
          const applications = appsResult.value?.data?.applications || []
          next.admissions = {
            ...prev.admissions,
            applications: applications.map((app) => ({
              ...app,
              createdAt: app.createdAt ? String(app.createdAt).split('T')[0] : '',
            })),
          }
        }
        if (inqResult.status === 'fulfilled') {
          const inquiries = inqResult.value?.data?.inquiries || []
          next.contact = {
            ...prev.contact,
            inquiries: inquiries.map((inq) => ({
              ...inq,
              date: inq.createdAt ? String(inq.createdAt).split('T')[0] : '',
            })),
          }
        }
        return next
      })
    }

    fetchAdminSubmissions()
    return () => {
      isMounted = false
    }
  }, [isAuthenticated])

  const updatePage = async (pageKey, pageContent) => {
    if (REMOTE_CMS_ENABLED) {
      await api.put(`/pages/${pageKey}`, pageContent)
    } else {
      localStorage.setItem(`${LOCAL_KEY_PREFIX}${pageKey}`, JSON.stringify(pageContent))
    }

    setCms((prev) => ({
      ...prev,
      [pageKey]: pageContent,
    }))

    if (pageKey === 'popup') {
      try {
        sessionStorage.removeItem('bfc_visitor_popup_dismissed')
      } catch {
        // Ignore sessionStorage access errors
      }
    }
  }

  const updatePageSection = async (pageKey, sectionKey, sectionData) => {
    const currentPage = cms[pageKey] || EMPTY_PAGE_DATA[pageKey] || {}
    const updatedPage = {
      ...currentPage,
      [sectionKey]: sectionData,
    }
    await updatePage(pageKey, updatedPage)
  }

  const resetPage = async (pageKey) => {
    if (EMPTY_PAGE_DATA[pageKey]) {
      await updatePage(pageKey, { ...EMPTY_PAGE_DATA[pageKey] })
    }
  }

  const submitAdmissionApplication = async (newApplication) => {
    if (REMOTE_CMS_ENABLED) {
      const res = await api.post('/admissions/apply', newApplication)
      const saved = res?.data?.application
      if (saved) {
        setCms((prev) => ({
          ...prev,
          admissions: {
            ...prev.admissions,
            applications: [
              {
                ...saved,
                createdAt: saved.createdAt ? String(saved.createdAt).split('T')[0] : '',
              },
              ...(prev.admissions?.applications || []),
            ],
          },
        }))
      }
      return saved
    }

    const currentApps = cms.admissions?.applications || []
    const localRecord = {
      id: `app-${Date.now()}`,
      status: 'PENDING',
      createdAt: new Date().toISOString().split('T')[0],
      ...newApplication,
    }
    await updatePageSection('admissions', 'applications', [localRecord, ...currentApps])
    return localRecord
  }

  const updateAdmissionApplicationStatus = async (appId, status) => {
    if (REMOTE_CMS_ENABLED) {
      await api.patch(`/admissions/${appId}/status`, { status })
      setCms((prev) => ({
        ...prev,
        admissions: {
          ...prev.admissions,
          applications: (prev.admissions?.applications || []).map((app) =>
            app.id === appId ? { ...app, status } : app
          ),
        },
      }))
      return
    }

    const updated = (cms.admissions?.applications || []).map((app) =>
      app.id === appId ? { ...app, status } : app
    )
    await updatePageSection('admissions', 'applications', updated)
  }

  const submitContactInquiry = async (newInquiry) => {
    if (REMOTE_CMS_ENABLED) {
      const res = await api.post('/inquiries', newInquiry)
      const saved = res?.data?.inquiry
      if (saved) {
        setCms((prev) => ({
          ...prev,
          contact: {
            ...prev.contact,
            inquiries: [
              {
                ...saved,
                date: saved.createdAt ? String(saved.createdAt).split('T')[0] : '',
              },
              ...(prev.contact?.inquiries || []),
            ],
          },
        }))
      }
      return saved
    }

    const currentInquiries = cms.contact?.inquiries || []
    const localRecord = {
      id: `inq-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      isRead: false,
      ...newInquiry,
    }
    await updatePageSection('contact', 'inquiries', [localRecord, ...currentInquiries])
    return localRecord
  }

  const toggleInquiryReadStatus = async (inqId) => {
    if (REMOTE_CMS_ENABLED) {
      await api.patch(`/inquiries/${inqId}/read`)
      setCms((prev) => ({
        ...prev,
        contact: {
          ...prev.contact,
          inquiries: (prev.contact?.inquiries || []).map((inq) =>
            inq.id === inqId ? { ...inq, isRead: true } : inq
          ),
        },
      }))
      return
    }

    const updated = (cms.contact?.inquiries || []).map((inq) =>
      inq.id === inqId ? { ...inq, isRead: !inq.isRead } : inq
    )
    await updatePageSection('contact', 'inquiries', updated)
  }

  return (
    <CMSContext.Provider
      value={{
        cms,
        cmsLoading,
        cmsError,
        isRemoteCMS: REMOTE_CMS_ENABLED,
        refreshPages,
        updatePage,
        updatePageSection,
        resetPage,
        submitAdmissionApplication,
        updateAdmissionApplicationStatus,
        submitContactInquiry,
        toggleInquiryReadStatus,
      }}
    >
      {children}
    </CMSContext.Provider>
  )
}

export function useCMS() {
  const context = useContext(CMSContext)
  if (!context) {
    throw new Error('useCMS must be used within a CMSProvider')
  }
  return context
}

export default CMSContext
