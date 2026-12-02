import {
  FileCheck,
  Inbox,
  Bell,
  Users,
  Home,
  GraduationCap,
  Image,
  Layers,
  Calendar,
  BookOpen,
  ArrowRight,
  BarChart3,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCMS } from '../../context/CMSContext'

export default function AdminDashboardPage() {
  const { cms } = useCMS()

  const applications = cms.admissions?.applications || []
  const isAdmissionsOpen = cms.admissions?.header?.isOpen ?? true
  const admissionSession = cms.admissions?.header?.session || ''

  const inquiries = cms.contact?.inquiries || []
  const notices = cms.notices?.items || []
  const events = cms.notices?.events || []
  const programs = cms.academics?.programs || []
  const faculty = cms.faculty?.items || []
  const gallery = cms.gallery?.items || []
  const heroSlides = cms.home?.heroSlides || []
  const welcomeStories = cms.home?.welcomeStories || []
  const pillars = cms.home?.aboutSection?.pillars || []
  const coreValues = cms.about?.coreValues || []

  // Derived Admissions Stats
  const statusCounts = {
    PENDING: applications.filter((a) => (a.status || 'PENDING') === 'PENDING').length,
    REVIEWED: applications.filter((a) => a.status === 'REVIEWED').length,
    ACCEPTED: applications.filter((a) => a.status === 'ACCEPTED').length,
    REJECTED: applications.filter((a) => a.status === 'REJECTED').length,
  }

  const programAppCounts = applications.reduce((acc, app) => {
    const key = app.program || 'Other'
    acc[key] = (acc[key] || 0) + 1
    return acc
  }, {})

  // Derived Inquiries & Content Stats
  const unreadInquiries = inquiries.filter((inq) => !inq.isRead).length
  const readInquiries = inquiries.length - unreadInquiries
  const importantNotices = notices.filter((n) => n.important).length
  const activeSlides = heroSlides.filter((s) => s.isActive !== false).length
  const totalSubNavs = programs.reduce(
    (sum, prog) => sum + (Array.isArray(prog.subNavs) ? prog.subNavs.filter((s) => s.isActive !== false).length : 0),
    0
  )

  const totalContentRecords =
    heroSlides.length +
    welcomeStories.length +
    pillars.length +
    coreValues.length +
    programs.length +
    notices.length +
    events.length +
    gallery.length +
    faculty.length

  const kpiCards = [
    {
      label: 'Admission Applications',
      value: applications.length,
      icon: FileCheck,
      meta: `${statusCounts.PENDING} Pending · ${statusCounts.ACCEPTED} Accepted`,
      tag: isAdmissionsOpen ? 'Intake Open' : 'Intake Closed',
    },
    {
      label: 'Contact Inquiries',
      value: inquiries.length,
      icon: Inbox,
      meta: `${unreadInquiries} Unread · ${readInquiries} Read`,
      tag: unreadInquiries > 0 ? `${unreadInquiries} New` : 'All Read',
    },
    {
      label: 'Notices & Events',
      value: notices.length + events.length,
      icon: Bell,
      meta: `${notices.length} Circulars · ${events.length} Events`,
      tag: `${importantNotices} Urgent`,
    },
    {
      label: 'Faculty & Academics',
      value: faculty.length,
      icon: Users,
      meta: `${programs.length} Streams · ${totalSubNavs} Sub-navs`,
      tag: `${gallery.length} Photos`,
    },
  ]

  const pipelineRows = [
    { key: 'PENDING', label: 'Pending Review', count: statusCounts.PENDING, barClass: 'bg-zinc-900' },
    { key: 'REVIEWED', label: 'Under Review', count: statusCounts.REVIEWED, barClass: 'bg-zinc-600' },
    { key: 'ACCEPTED', label: 'Accepted', count: statusCounts.ACCEPTED, barClass: 'bg-zinc-800' },
    { key: 'REJECTED', label: 'Declined', count: statusCounts.REJECTED, barClass: 'bg-zinc-400' },
  ]

  const contentInventory = [
    {
      label: 'Hero Banners',
      value: `${activeSlides}/${heroSlides.length}`,
      sub: 'Active slides',
      icon: Layers,
    },
    {
      label: 'Academic Streams',
      value: programs.length,
      sub: `${totalSubNavs} active sub-navs`,
      icon: GraduationCap,
    },
    {
      label: 'Photo Gallery',
      value: gallery.length,
      sub: 'Campus photos',
      icon: Image,
    },
    {
      label: 'Calendar Events',
      value: events.length,
      sub: 'Scheduled items',
      icon: Calendar,
    },
    {
      label: 'Welcome Stories',
      value: welcomeStories.length,
      sub: 'Home feature blocks',
      icon: BookOpen,
    },
    {
      label: 'Pillars & Values',
      value: pillars.length + coreValues.length,
      sub: `${pillars.length} pillars · ${coreValues.length} values`,
      icon: BarChart3,
    },
  ]

  const totalActionItems = statusCounts.PENDING + unreadInquiries

  // Only essential, high-priority operational shortcuts
  const importantShortcuts = [
    {
      name: 'Review Admissions',
      path: '/admin/pages/admissions?section=applications',
      icon: FileCheck,
      stat: `${statusCounts.PENDING} pending review`,
    },
    {
      name: 'Inquiries Inbox',
      path: '/admin/pages/contact?section=inquiries',
      icon: Inbox,
      stat: `${unreadInquiries} unread ${unreadInquiries === 1 ? 'message' : 'messages'}`,
    },
    {
      name: 'Post Notice / Event',
      path: '/admin/pages/notices',
      icon: Bell,
      stat: `${notices.length} ${notices.length === 1 ? 'notice' : 'notices'} · ${events.length} ${events.length === 1 ? 'event' : 'events'}`,
    },
    {
      name: 'Home & Hero Sliders',
      path: '/admin/pages/home?section=sliders',
      icon: Home,
      stat: `${activeSlides} active ${activeSlides === 1 ? 'slide' : 'slides'}`,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Minimal Header Banner */}
      <div className="bg-zinc-950 text-white rounded-2xl p-6 sm:p-8 border border-zinc-900 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-zinc-900 text-zinc-400 text-xs font-mono border border-zinc-800">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-400"></span>
            <span>SYSTEM DASHBOARD</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Institutional Overview &amp; Statistics
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
            Live metrics across admissions, student inquiries, campus dispatches, and published CMS content.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs">
            <div className="text-[10px] font-mono uppercase text-zinc-500">
              Admissions{admissionSession ? ` (${admissionSession})` : ''}
            </div>
            <div className="font-semibold text-white flex items-center gap-1.5 mt-0.5">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isAdmissionsOpen ? 'bg-emerald-400' : 'bg-zinc-500'
                }`}
              ></span>
              <span>{isAdmissionsOpen ? 'Open for Applications' : 'Currently Closed'}</span>
            </div>
          </div>

          <div className="px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs">
            <div className="text-[10px] font-mono uppercase text-zinc-500">Awaiting Action</div>
            <div className="font-semibold text-white font-mono mt-0.5">
              {totalActionItems} {totalActionItems === 1 ? 'Item' : 'Items'}
            </div>
          </div>
        </div>
      </div>

      {/* Primary KPI Stats */}
      <div>
        <div className="flex items-center justify-between mb-3.5">
          <h3 className="text-sm font-bold text-zinc-900">Key Metrics</h3>
          <span className="text-xs text-zinc-500 font-mono">Live CMS Data</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {kpiCards.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.label}
                className="bg-white rounded-xl border border-zinc-200 p-5 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-lg bg-zinc-100 text-zinc-700 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-600 bg-zinc-50 border border-zinc-200 px-2 py-0.5 rounded">
                    {card.tag}
                  </span>
                </div>

                <div>
                  <div className="text-2xl font-bold text-zinc-900 font-mono tracking-tight">
                    {card.value}
                  </div>
                  <div className="text-xs font-semibold text-zinc-700 mt-0.5">{card.label}</div>
                </div>

                <div className="mt-3 pt-3 border-t border-zinc-100 text-[11px] font-mono text-zinc-500">
                  {card.meta}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Detailed Stats Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        {/* Admissions Pipeline Breakdown */}
        <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
            <div>
              <h3 className="text-sm font-bold text-zinc-900">Admissions Pipeline</h3>
              <p className="text-xs text-zinc-500 mt-0.5">
                Application review progress &amp; stream distribution
              </p>
            </div>
            <span className="text-xs font-mono text-zinc-600 bg-zinc-50 border border-zinc-200 px-2.5 py-1 rounded-md">
              {applications.length} Total
            </span>
          </div>

          <div className="space-y-3">
            {pipelineRows.map((row) => {
              const pct = applications.length > 0 ? Math.round((row.count / applications.length) * 100) : 0
              return (
                <div key={row.key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-700">{row.label}</span>
                    <span className="font-mono text-zinc-600">
                      {row.count} <span className="text-zinc-400">({pct}%)</span>
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${row.barClass}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <div className="pt-3 border-t border-zinc-100">
            <div className="text-[11px] font-mono uppercase text-zinc-500 mb-2">
              Applications by Program
            </div>
            {Object.keys(programAppCounts).length === 0 ? (
              <p className="text-xs text-zinc-400">No applications submitted yet.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {Object.entries(programAppCounts).map(([programName, count]) => (
                  <span
                    key={programName}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-50 border border-zinc-200 text-xs text-zinc-700"
                  >
                    <span className="font-medium">{programName}</span>
                    <span className="font-mono text-[11px] text-zinc-500 bg-white px-1.5 rounded border border-zinc-200">
                      {count}
                    </span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* CMS Content Inventory */}
        <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
            <div>
              <h3 className="text-sm font-bold text-zinc-900">Site Content Statistics</h3>
              <p className="text-xs text-zinc-500 mt-0.5">
                Active modules and published items across the website
              </p>
            </div>
            <span className="text-xs font-mono text-zinc-600 bg-zinc-50 border border-zinc-200 px-2.5 py-1 rounded-md">
              {totalContentRecords} Records
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {contentInventory.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="p-3 rounded-lg bg-zinc-50/70 border border-zinc-200/80 space-y-1"
                >
                  <div className="flex items-center justify-between text-zinc-500">
                    <span className="text-[11px] font-medium truncate">{item.label}</span>
                    <Icon className="w-3.5 h-3.5 shrink-0 text-zinc-400" />
                  </div>
                  <div className="text-lg font-bold text-zinc-900 font-mono">{item.value}</div>
                  <div className="text-[10px] font-mono text-zinc-500 truncate">{item.sub}</div>
                </div>
              )
            })}
          </div>

          <div className="pt-3 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
            <span>
              Public bulletin: <strong className="text-zinc-800">{notices.length}</strong> circulars ({importantNotices} marked urgent)
            </span>
            <Link
              to="/admin/popup"
              className="font-mono text-[11px] hover:text-zinc-900 transition-colors"
            >
              Visitor Popup:{' '}
              <strong className={cms.popup?.enabled ? 'text-zinc-900' : 'text-zinc-400'}>
                {cms.popup?.enabled ? 'Enabled' : 'Disabled'}
              </strong>
            </Link>
          </div>
        </div>
      </div>

      {/* Important Shortcuts Only */}
      <div>
        <div className="flex items-center justify-between mb-3.5">
          <h3 className="text-sm font-bold text-zinc-900">Important Shortcuts</h3>
          <span className="text-xs text-zinc-500 font-mono">Quick Actions</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {importantShortcuts.map((shortcut) => {
            const Icon = shortcut.icon
            return (
              <Link
                key={shortcut.path}
                to={shortcut.path}
                className="bg-white rounded-xl border border-zinc-200 p-4 flex items-center justify-between gap-3 hover:border-zinc-400 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-zinc-100 text-zinc-700 flex items-center justify-center shrink-0 transition-colors group-hover:bg-zinc-900 group-hover:text-white">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-zinc-900 truncate">{shortcut.name}</div>
                    <div className="text-[11px] font-mono text-zinc-500 truncate mt-0.5">
                      {shortcut.stat}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
