import {
  LayoutDashboard,
  Home,
  Info,
  GraduationCap,
  FileCheck,
  Bell,
  Image,
  Users,
  Phone,
  Settings,
  Megaphone,
  Layers,
  Sparkles,
  BarChart3,
  BookOpen,
  Quote,
  Calendar,
  Target,
  MapPin,
  Inbox,
} from 'lucide-react'
import { getProgramPath, getProgramSectionKey, getProgramSubNavs } from './academics'

/**
 * Tab definitions shared between AdminLayout sub-navigation and EditHomePage.
 */
export const HOME_SECTIONS = [
  { id: 'sliders', label: 'Hero Sliders', icon: Layers, getCount: (home) => home?.heroSlides?.length },
  { id: 'stories', label: 'Welcome Stories', icon: Sparkles, getCount: (home) => home?.welcomeStories?.length },
  { id: 'stats', label: 'Key Statistics', icon: BarChart3, getCount: (home) => home?.stats?.length },
  { id: 'pillars', label: 'Academic Pillars', icon: BookOpen, getCount: (home) => home?.aboutSection?.pillars?.length },
  { id: 'notices', label: 'Notices Feed', icon: Bell },
  { id: 'testimonials', label: 'Student Voices', icon: Quote, getCount: (home) => home?.testimonials?.length || 0 },
  { id: 'cta', label: 'CTA Banner', icon: Megaphone },
]

export const VALID_HOME_SECTIONS = new Set(HOME_SECTIONS.map((item) => item.id))

/**
 * Tab definitions shared between AdminLayout sub-navigation and EditNoticesPage.
 */
export const NOTICE_SECTIONS = [
  { id: 'events', label: 'Calendar Events', icon: Calendar, getCount: (notices) => (notices?.events || []).length },
  { id: 'notices', label: 'Official Circulars', icon: Bell, getCount: (notices) => (notices?.items || []).length },
]

export const VALID_NOTICE_SECTIONS = new Set(NOTICE_SECTIONS.map((item) => item.id))

const ABOUT_SECTIONS = [
  { id: 'header', label: 'Header & Intro', icon: Info },
  { id: 'vision-mission', label: 'Vision & Mission', icon: Target },
  { id: 'core-values', label: 'Core Values', icon: Sparkles, getCount: (about) => (about?.coreValues || []).length },
]

const ADMISSIONS_SECTIONS = [
  { id: 'settings', label: 'Settings & Deadlines', icon: FileCheck },
  { id: 'applications', label: 'Student Applications', icon: Users, getCount: (admissions) => (admissions?.applications || []).length },
]

const CONTACT_SECTIONS = [
  { id: 'info', label: 'Campus Info & Hotlines', icon: MapPin },
  { id: 'inquiries', label: 'User Inquiries', icon: Inbox, getCount: (contact) => (contact?.inquiries || []).length },
]

function buildSectionSubItems(basePath, sections, pageData, defaultSection = null) {
  return sections.map((sec) => ({
    sectionKey: sec.id,
    label: sec.label,
    path: `${basePath}?section=${sec.id}`,
    icon: sec.icon,
    count: sec.getCount ? sec.getCount(pageData) : undefined,
    isDefault: defaultSection === sec.id,
  }))
}

function buildAcademicSubItems(academicsData) {
  const programs = Array.isArray(academicsData?.programs) ? academicsData.programs : []
  const items = [
    {
      sectionKey: 'header',
      label: 'Overview Header',
      path: '/admin/pages/academics?section=header',
      icon: GraduationCap,
      publicUrl: '/academics',
    },
    {
      sectionKey: 'programs',
      label: 'Academic Programs',
      path: '/admin/pages/academics?section=programs',
      icon: Layers,
      publicUrl: '/academics',
      count: programs.length,
    },
  ]

  programs.forEach((prog, index) => {
    const subCount = getProgramSubNavs(prog).length
    const sectionKey = getProgramSectionKey(prog, index)
    items.push({
      sectionKey,
      label: prog.level?.trim() || `Program #${index + 1}`,
      path: `/admin/pages/academics?section=${encodeURIComponent(sectionKey)}`,
      icon: BookOpen,
      publicUrl: getProgramPath(prog),
      count: subCount > 0 ? subCount : undefined,
    })
  })

  return items
}

/**
 * Builds the sidebar menu groups for AdminLayout, attaching dynamic sub-navs
 * for CMS pages that expose internal tabs or scrollable sections.
 */
export function buildAdminMenuGroups(cms = {}) {
  return [
    {
      title: 'Overview',
      items: [
        { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
      ],
    },
    {
      title: 'Page CMS (Live Editor)',
      items: [
        {
          name: 'Home Page',
          path: '/admin/pages/home',
          icon: Home,
          publicUrl: '/',
          subItems: buildSectionSubItems('/admin/pages/home', HOME_SECTIONS, cms.home, 'sliders'),
        },
        {
          name: 'About Us Page',
          path: '/admin/pages/about',
          icon: Info,
          publicUrl: '/about',
          subItems: buildSectionSubItems('/admin/pages/about', ABOUT_SECTIONS, cms.about),
        },
        {
          name: 'Academics Page',
          path: '/admin/pages/academics',
          icon: GraduationCap,
          publicUrl: '/academics',
          subItems: buildAcademicSubItems(cms.academics),
        },
        {
          name: 'Admissions Page',
          path: '/admin/pages/admissions',
          icon: FileCheck,
          publicUrl: '/admissions',
          subItems: buildSectionSubItems('/admin/pages/admissions', ADMISSIONS_SECTIONS, cms.admissions),
        },
        {
          name: 'Notices & News',
          path: '/admin/pages/notices',
          icon: Bell,
          publicUrl: '/notices',
          subItems: buildSectionSubItems('/admin/pages/notices', NOTICE_SECTIONS, cms.notices, 'events'),
        },
        { name: 'Photo Gallery', path: '/admin/pages/gallery', icon: Image, publicUrl: '/gallery' },
        { name: 'Faculty & Staff', path: '/admin/pages/faculty', icon: Users, publicUrl: '/about' },
        {
          name: 'Contact Page',
          path: '/admin/pages/contact',
          icon: Phone,
          publicUrl: '/contact',
          subItems: buildSectionSubItems('/admin/pages/contact', CONTACT_SECTIONS, cms.contact),
        },
      ],
    },
    {
      title: 'Configuration',
      items: [
        { name: 'Visitor Popup', path: '/admin/popup', icon: Megaphone, publicUrl: '/' },
        { name: 'Site Settings', path: '/admin/settings', icon: Settings },
      ],
    },
  ]
}
