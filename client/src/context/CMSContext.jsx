import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'
import { COLLEGE_INFO } from '../utils/constants'

// Initial defaults for all pages — grounded in Bright Future School / College (Satdobato, Lalitpur)
export const DEFAULT_PAGE_DATA = {
  home: {
    heroSliderTheme: 'editorial-broadsheet',
    heroSlides: [
      {
        id: 's-1',
        badge: 'Admissions Open · Session 2026/2027',
        title: 'Where Quiet Rigor Meets Bold Ambition',
        subtitle:
          'Nurturing intellectual curiosity, personal integrity, and analytical depth from foundational schooling through +2 Science, Management, and Humanities & Law in Satdobato, Lalitpur.',
        imageUrl: '/images/campus-hero.jpg',
        buttonText: 'Explore Programs',
        buttonLink: '/academics',
        secondaryButtonText: 'Apply Now',
        secondaryButtonLink: '/admissions',
        isActive: true,
      },
    ],
    stats: [],
    aboutSection: {
      badge: `About ${COLLEGE_INFO.shortName}`,
      title: 'Committed to Academic & Personal Growth',
      description:
        'We empower learners through disciplined pedagogy, structured laboratory practicals, and attentive personal mentorship.',
      pillars: [
        {
          id: 'pil-1',
          icon: 'BookOpen',
          title: 'Structured Curriculum',
          desc: 'Rigorous National Examination Board framework across Science, Management, Humanities & Law, and foundational Grades 1–10.',
        },
        {
          id: 'pil-2',
          icon: 'Users',
          title: 'Dedicated Mentors',
          desc: 'Experienced department educators providing close academic advising and steady individual guidance.',
        },
        {
          id: 'pil-3',
          icon: 'Award',
          title: 'Science & Computing Labs',
          desc: 'Equipped practical laboratories for hands-on inquiry in Physics, Chemistry, Biology, and Computing.',
        },
        {
          id: 'pil-4',
          icon: 'ShieldCheck',
          title: 'Character & Civic Integrity',
          desc: 'Cultivating intellectual honesty, mutual respect, civic responsibility, and thoughtful leadership.',
        },
      ],
    },
    noticesSection: {
      badge: 'Official Dispatch',
      title: 'Notices & Academic Calendar',
      viewAllText: 'View full bulletin & calendar',
      maxDisplay: 3,
    },
    ctaBanner: {
      title: 'Admissions Open for Academic Session 2026/2027',
      description:
        'Submit your online application or visit our Satdobato counseling desk Sunday through Friday, 5:00 AM to 5:00 PM.',
      buttonText: 'Apply Now',
      buttonLink: '/admissions',
    },
    welcomeStories: [
      {
        id: 'story-1',
        indicator: 'Institutional Story · Satdobato, Lalitpur',
        title: 'An Enduring Sanctuary for Foundational Schooling & +2 Excellence',
        paragraphs: [
          'Located in Satdobato, Lalitpur and affiliated with the National Examination Board (NEB), Bright Future School / College brings foundational Grades 1–10 together with dedicated +2 Science, Management, and Humanities & Law streams under one cohesive academic roof.',
          'Rather than treating higher secondary study as hurried exam coaching, our classrooms emphasize clear conceptual foundations, disciplined laboratory practice, and close dialogue between students and faculty.',
        ],
        imageUrl: '/images/campus-courtyard.jpg',
        theme: 'text-left-image-right',
        buttonText: 'Read Our Story',
        buttonLink: '/about',
      },
    ],
    // Empty by default so no fabricated student testimonials are ever displayed;
    // verified student/alumni reflections can be published via Admin CMS.
    testimonials: [],
  },

  about: {
    header: {
      badge: 'About Our Institution',
      title: 'Shaping the Future with Knowledge & Values',
      description: `Founded in ${COLLEGE_INFO.established} (${COLLEGE_INFO.establishedBS}), ${COLLEGE_INFO.name} serves learners in Satdobato, Lalitpur from Grade 1 through higher secondary NEB streams.`,
    },
    vision: {
      title: 'Our Vision',
      description:
        'To be an enduring center of disciplined scholarship and ethical leadership, nurturing thoughtful graduates prepared for higher university study and civic contribution.',
    },
    mission: {
      title: 'Our Mission',
      description:
        'To deliver accessible, rigorous education uniting conceptual mastery, practical laboratory inquiry, moral uprightness, and active student engagement.',
    },
    coreValues: [
      { id: 'val-1', title: 'Academic Integrity', desc: 'Promoting honesty, originality, and intellectual rigor.' },
      { id: 'val-2', title: 'Inclusivity', desc: 'Cultivating a supportive environment for learners of all backgrounds.' },
      { id: 'val-3', title: 'Practical Inquiry', desc: 'Grounding classroom theory in laboratory work, debate, and real observation.' },
      { id: 'val-4', title: 'Civic Leadership', desc: 'Empowering students to act with empathy, accountability, and clarity.' },
    ],
  },

  academics: {
    header: {
      badge: 'Academic Pathways',
      title: 'Structured Study Across Four Core Streams',
      description:
        'Affiliated with the National Examination Board (NEB), our academic divisions bridge foundational schooling with focused pre-university scholarship.',
    },
    programs: [
      {
        id: 'prog-1',
        slug: 'school-level',
        code: 'I',
        level: 'School Level (Grades 1–10)',
        subtitle: 'Foundational & SEE Preparation',
        imageUrl: '/images/classroom-seminar.jpg',
        description:
          'Comprehensive foundational and secondary education strengthening mathematical reasoning, scientific literacy, Nepali and English composition, and civic awareness leading to the SEE.',
        features: [
          'Science & Computing practical sessions',
          'Remedial and enrichment mentoring',
          'Co-curricular sports, music, and debate',
        ],
        subNavs: [],
      },
      {
        id: 'prog-2',
        slug: 'plus-2-science',
        code: 'II',
        level: '+2 Science Stream',
        subtitle: 'Physical & Biological Sciences',
        imageUrl: '/images/science-lab.jpg',
        description:
          'Rigorous higher secondary preparation in Physics, Chemistry, Biology, and Mathematics tailored for prospective physicians, engineers, and research scholars.',
        features: [
          'Dedicated Physics, Chemistry & Biology laboratories',
          'Pre-medical & engineering entrance preparation support',
          'Faculty-guided research & STEM exhibition projects',
        ],
        subNavs: [],
      },
      {
        id: 'prog-3',
        slug: 'plus-2-management',
        code: 'III',
        level: '+2 Management Stream',
        subtitle: 'Commerce, Economics & Enterprise',
        imageUrl: '/images/library-study.jpg',
        description:
          'Analytical program in Accountancy, Economics, Business Studies, and Computer Science / Hotel Management cultivating financial fluency and organizational judgment.',
        features: [
          'Accountancy, Economics & Business Studies core',
          'Computer Science & Hotel Management lab training',
          'Industry case seminars & enterprise field visits',
        ],
        subNavs: [],
      },
      {
        id: 'prog-4',
        slug: 'plus-2-humanities-law',
        code: 'IV',
        level: '+2 Humanities & Law',
        subtitle: 'Jurisprudence, Society & Letters',
        imageUrl: '/images/campus-activity.jpg',
        description:
          'Critical inquiry in constitutional law, jurisprudence, sociology, and mass communication preparing articulate advocates, journalists, and public leaders.',
        features: [
          'Structured moot court & legal reasoning seminars',
          'Constitutional studies & civic forums',
          'Editorial writing & research paper workshops',
        ],
        subNavs: [],
      },
    ],
  },

  admissions: {
    header: {
      badge: 'Admissions 2026/2027',
      title: 'Online Admission Application',
      description: 'Begin your application to Bright Future School / College in Satdobato, Lalitpur.',
      isOpen: true,
      session: '2026/2027',
    },
    programs: [
      'School Level (Grades 1-10)',
      '+2 Science',
      '+2 Management',
      '+2 Humanities & Law',
    ],
    applications: [],
  },

  notices: {
    header: {
      badge: 'Official Bulletin',
      title: 'Notices & Circulars',
    },
    items: [],
    events: [],
  },

  gallery: {
    header: {
      badge: 'Campus Documentary Archive',
      title: 'Campus Life & Learning Spaces',
      description:
        'Moments from our courtyards, reading halls, laboratories, and student seminars in Satdobato, Lalitpur.',
    },
    items: [],
  },

  faculty: {
    header: {
      badge: 'Faculty & Academic Leadership',
      title: 'Educators & Department Chairs',
      description:
        'Experienced educators and academic advisors dedicated to intellectual rigor and individual mentorship.',
    },
    items: [],
  },

  contact: {
    header: {
      badge: 'Get In Touch',
      title: 'Visit or Write to Our Desk',
      description:
        'Have questions regarding admissions, NEB academic streams, or campus visits? Our Satdobato office is ready to assist.',
    },
    info: {
      address: COLLEGE_INFO.address,
      phone: COLLEGE_INFO.phone,
      mobilePhones: COLLEGE_INFO.mobilePhones,
      landlines: COLLEGE_INFO.landlines,
      email: COLLEGE_INFO.email,
      hours: 'Sunday – Friday: 5:00 AM – 5:00 PM',
      saturday: 'Saturday: Closed',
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
    buttonLink: '/notices',
    secondaryButtonText: '',
    secondaryButtonLink: '/admissions',
  },
}

const CMSContext = createContext(null)
const REMOTE_CMS_ENABLED = Boolean(import.meta.env.VITE_API_BASE_URL)

export function CMSProvider({ children }) {
  const [cms, setCms] = useState(() => {
    const initial = { ...DEFAULT_PAGE_DATA }
    for (const key of Object.keys(DEFAULT_PAGE_DATA)) {
      try {
        const stored = localStorage.getItem(`bfc_cms_page_${key}`)
        if (stored) {
          const parsed = JSON.parse(stored)
          initial[key] = { ...DEFAULT_PAGE_DATA[key], ...parsed }
        }
      } catch (err) {
        console.warn(`Error loading localStorage for ${key}:`, err)
      }
    }
    return initial
  })

  // Load any remote CMS data from backend on startup when an API URL is configured
  useEffect(() => {
    if (!REMOTE_CMS_ENABLED) return
    let isMounted = true
    async function fetchRemotePages() {
      try {
        const res = await api.get('/pages')
        if (isMounted && res?.data?.pages) {
          const remotePages = res.data.pages
          setCms((prev) => {
            const next = { ...prev }
            for (const [slug, content] of Object.entries(remotePages)) {
              if (content && typeof content === 'object') {
                next[slug] = { ...DEFAULT_PAGE_DATA[slug], ...content }
                localStorage.setItem(`bfc_cms_page_${slug}`, JSON.stringify(next[slug]))
              }
            }
            return next
          })
        }
      } catch {
        // Backend DB unavailable, smooth fallback to local state
      }
    }
    fetchRemotePages()
    return () => {
      isMounted = false
    }
  }, [])

  const updatePage = async (pageKey, pageContent) => {
    setCms((prev) => {
      const updated = {
        ...prev,
        [pageKey]: pageContent,
      }
      localStorage.setItem(`bfc_cms_page_${pageKey}`, JSON.stringify(pageContent))
      return updated
    })

    if (pageKey === 'popup') {
      try {
        sessionStorage.removeItem('bfc_visitor_popup_dismissed')
      } catch {
        // Ignore sessionStorage access errors
      }
    }

    if (REMOTE_CMS_ENABLED) {
      try {
        await api.put(`/pages/${pageKey}`, pageContent)
      } catch {
        // Backend may be offline, localStorage persists the update
      }
    }
  }

  const updatePageSection = async (pageKey, sectionKey, sectionData) => {
    const currentPage = cms[pageKey] || DEFAULT_PAGE_DATA[pageKey] || {}
    const updatedPage = {
      ...currentPage,
      [sectionKey]: sectionData,
    }
    await updatePage(pageKey, updatedPage)
  }

  const resetPage = async (pageKey) => {
    if (DEFAULT_PAGE_DATA[pageKey]) {
      const defaultContent = DEFAULT_PAGE_DATA[pageKey]
      await updatePage(pageKey, defaultContent)
    }
  }

  const submitAdmissionApplication = async (newApplication) => {
    const currentApps = cms.admissions?.applications || []
    const updatedApps = [
      {
        id: `app-${Date.now()}`,
        status: 'PENDING',
        createdAt: new Date().toISOString().split('T')[0],
        ...newApplication,
      },
      ...currentApps,
    ]
    await updatePageSection('admissions', 'applications', updatedApps)
  }

  const submitContactInquiry = async (newInquiry) => {
    const currentInquiries = cms.contact?.inquiries || []
    const updatedInquiries = [
      {
        id: `inq-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        isRead: false,
        ...newInquiry,
      },
      ...currentInquiries,
    ]
    await updatePageSection('contact', 'inquiries', updatedInquiries)
  }

  return (
    <CMSContext.Provider
      value={{
        cms,
        updatePage,
        updatePageSection,
        resetPage,
        submitAdmissionApplication,
        submitContactInquiry,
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
