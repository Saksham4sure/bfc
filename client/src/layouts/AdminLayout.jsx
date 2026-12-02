import { useState, useEffect, useMemo, useRef } from 'react'
import { Link, NavLink, Outlet, useNavigate, useLocation, useSearchParams } from 'react-router-dom'
import {
  LogOut,
  ExternalLink,
  ChevronRight,
  ChevronDown,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useCMS } from '../context/CMSContext'
import { useSnackbar } from '../context/SnackbarContext'
import { buildAdminMenuGroups } from '../utils/adminNav'

function matchesItemPath(pathname, itemPath) {
  return (
    pathname === itemPath ||
    (itemPath !== '/admin/dashboard' && pathname.startsWith(itemPath))
  )
}

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const { cms } = useCMS()
  const { showInfo } = useSnackbar()
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const mainRef = useRef(null)

  const menuGroups = useMemo(() => buildAdminMenuGroups(cms), [cms])
  const activeSectionParam = searchParams.get('section')

  const [prevPathname, setPrevPathname] = useState(location.pathname)
  const [expandedMenus, setExpandedMenus] = useState(() => {
    const initial = {}
    for (const group of menuGroups) {
      for (const item of group.items) {
        if (item.subItems?.length && matchesItemPath(location.pathname, item.path)) {
          initial[item.path] = true
        }
      }
    }
    return initial
  })

  // Auto-expand the matching dropdown whenever the route pathname changes
  if (prevPathname !== location.pathname) {
    setPrevPathname(location.pathname)
    for (const group of menuGroups) {
      const matched = group.items.find(
        (item) => item.subItems?.length && matchesItemPath(location.pathname, item.path)
      )
      if (matched) {
        if (!expandedMenus[matched.path]) {
          setExpandedMenus((prev) => ({ ...prev, [matched.path]: true }))
        }
        break
      }
    }
  }

  // Reset main scroll position when switching between admin pages
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = 0
    }
  }, [location.pathname])

  const handleLogout = () => {
    logout()
    showInfo('You have been signed out of the Admin Portal.', {
      eyebrow: 'Session · Ended',
    })
    navigate('/admin/login')
  }

  const toggleMenu = (path) => {
    setExpandedMenus((prev) => ({ ...prev, [path]: !prev[path] }))
  }

  const isSubItemActive = (item, sub) => {
    if (!matchesItemPath(location.pathname, item.path)) return false
    if (activeSectionParam) {
      return activeSectionParam === sub.sectionKey
    }
    return Boolean(sub.isDefault)
  }

  const handleSubItemClick = (sub, isAlreadyActive) => {
    if (!isAlreadyActive || !sub.sectionKey) return
    const target = document.getElementById(`section-${sub.sectionKey}`)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  // Find active parent and sub-nav item for header breadcrumb & live view link
  let currentItem = null
  let currentSubItem = null
  for (const group of menuGroups) {
    for (const item of group.items) {
      if (matchesItemPath(location.pathname, item.path)) {
        currentItem = item
        if (item.subItems?.length) {
          currentSubItem = item.subItems.find((sub) => isSubItemActive(item, sub)) || null
        }
        break
      }
    }
    if (currentItem) break
  }

  const livePublicUrl = currentSubItem?.publicUrl || currentItem?.publicUrl

  return (
    <div className="h-screen overflow-hidden bg-zinc-50 text-zinc-900 flex">
      {/* Sidebar - Minimal Monochrome Design (Fixed Viewport Height) */}
      <aside className="w-64 h-full bg-zinc-950 text-zinc-400 flex flex-col shrink-0 border-r border-zinc-900 select-none overflow-hidden">
        <div className="h-16 px-6 flex items-center gap-3 border-b border-zinc-900 shrink-0">
          <img
            src="/bfc.png"
            alt="BFC Logo"
            className="w-9 h-9 object-contain rounded-lg bg-zinc-900 p-0.5 border border-zinc-800 shrink-0"
          />
          <div>
            <div className="text-sm font-bold text-white tracking-tight leading-tight">Bright Future</div>
            <div className="text-[11px] text-zinc-500 font-medium">Content Management</div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-3.5 space-y-6 grow min-h-0 overflow-y-auto custom-scrollbar" aria-label="Admin Navigation">
          {menuGroups.map((group) => (
            <div key={group.title} className="space-y-1">
              <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1.5">
                {group.title}
              </div>
              {group.items.map((item) => {
                const Icon = item.icon
                const hasSubItems = Boolean(item.subItems?.length)

                if (!hasSubItems) {
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                          isActive
                            ? 'bg-zinc-800 text-white font-semibold shadow-xs'
                            : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4 shrink-0 text-zinc-400" />
                      <span className="grow truncate">{item.name}</span>
                      {item.publicUrl && (
                        <ChevronRight className="w-3 h-3 opacity-30 shrink-0" />
                      )}
                    </NavLink>
                  )
                }

                const isParentActive = matchesItemPath(location.pathname, item.path)
                const isExpanded = Boolean(expandedMenus[item.path])

                return (
                  <div key={item.path}>
                    <button
                      type="button"
                      onClick={() => toggleMenu(item.path)}
                      aria-expanded={isExpanded}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer text-left ${
                        isParentActive
                          ? 'bg-zinc-900 text-white font-semibold border border-zinc-800/80'
                          : isExpanded
                          ? 'text-zinc-200 bg-zinc-900/60'
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${isParentActive ? 'text-white' : 'text-zinc-400'}`} />
                      <span className="grow truncate">{item.name}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-zinc-200' : 'text-zinc-500'
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="mt-1 ml-4 pl-2.5 border-l border-zinc-800 space-y-0.5">
                        {item.subItems.map((sub, subIdx) => {
                          const SubIcon = sub.icon
                          const isSubActive = isSubItemActive(item, sub)
                          return (
                            <Link
                              key={`${sub.path}-${subIdx}`}
                              to={sub.path}
                              onClick={() => handleSubItemClick(sub, isSubActive)}
                              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[11px] transition-all ${
                                isSubActive
                                  ? 'bg-zinc-800 text-white font-semibold shadow-xs'
                                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/80 font-medium'
                              }`}
                            >
                              {SubIcon && (
                                <SubIcon
                                  className={`w-3.5 h-3.5 shrink-0 ${
                                    isSubActive ? 'text-white' : 'text-zinc-500'
                                  }`}
                                />
                              )}
                              <span className="grow truncate">{sub.label}</span>
                              {sub.count !== undefined && (
                                <span
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono leading-none shrink-0 ${
                                    isSubActive
                                      ? 'bg-zinc-700 text-zinc-100'
                                      : 'bg-zinc-900 text-zinc-500'
                                  }`}
                                >
                                  {sub.count}
                                </span>
                              )}
                            </Link>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </nav>

        {/* Quick Link to Website & User Profile */}
        <div className="p-3.5 border-t border-zinc-900 space-y-2 shrink-0">
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-between px-3 py-2 text-xs text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 rounded-lg transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Public Site</span>
            </span>
            <span className="text-[10px] font-mono text-zinc-600">/</span>
          </Link>

          <div className="px-3 py-2.5 bg-zinc-900/70 border border-zinc-850 rounded-xl flex items-center justify-between">
            <div className="min-w-0 pr-2">
              <div className="text-xs font-semibold text-zinc-200 truncate">
                {user?.name || 'Administrator'}
              </div>
              <div className="text-[11px] text-zinc-500 truncate">
                {user?.username || user?.email || 'Admin'}
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-zinc-800 transition-colors cursor-pointer"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="grow flex flex-col min-w-0 h-full overflow-hidden">
        {/* Minimal Header */}
        <header className="h-16 shrink-0 bg-white border-b border-zinc-200 px-6 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <h1 className="text-sm sm:text-base font-bold text-zinc-900 truncate">
              {currentItem?.name ? currentItem.name : 'Admin Portal'}
            </h1>
            {currentSubItem && (
              <>
                <ChevronRight className="w-4 h-4 text-zinc-400 shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-zinc-600 truncate">
                  {currentSubItem.label}
                </span>
              </>
            )}
            {livePublicUrl && (
              <a
                href={livePublicUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-zinc-100 text-zinc-600 hover:text-zinc-900 text-xs font-medium transition-colors shrink-0"
              >
                <span>Live View ({livePublicUrl})</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-xs font-medium text-zinc-600 bg-zinc-100 px-3 py-1 rounded-full border border-zinc-200 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-400"></span>
              <span>Minimal CMS Mode</span>
            </div>
          </div>
        </header>

        <main ref={mainRef} className="p-6 sm:p-8 grow min-h-0 overflow-y-auto custom-scrollbar">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
