import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  Menu,
  X,
  PhoneCall,
  Clock,
  ChevronDown,
  ChevronRight,
  ArrowUpRight,
  MapPin,
} from 'lucide-react'
import { COLLEGE_INFO, STATIC_NAV_LINKS } from '../../utils/constants'
import { useCMS } from '../../context/CMSContext'
import {
  getProgramPath,
  getProgramSlug,
  getProgramSubNavs,
  slugifyText,
} from '../../utils/academics'

export default function Navbar() {
  const { cms } = useCMS()
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [hoveredAcademicId, setHoveredAcademicId] = useState(null)
  const [mobileExpanded, setMobileExpanded] = useState({})
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const dropdownRef = useRef(null)

  const academicPrograms = cms.academics?.programs || []
  const navItems = STATIC_NAV_LINKS

  useEffect(() => {
    setIsOpen(false)
    setOpenDropdown(null)
    setHoveredAcademicId(null)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null)
        setHoveredAcademicId(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleMobileSub = (id) => {
    setMobileExpanded((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#FBF9F4]/96 backdrop-blur-md shadow-[0_6px_24px_-16px_rgba(9,19,38,0.18)]'
          : 'bg-[#FBF9F4]'
      }`}
    >
      {/* Top Scholarly Information Ribbon */}
      <div className="bg-[#091326] text-[#E5DCC9]/85 text-[11px] py-2 px-4 border-b border-[#AD8944]/25">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4 sm:gap-5">
            <span className="flex items-center gap-1.5 tracking-wide">
              <MapPin className="w-3 h-3 text-[#C8A45D]" />
              <span>{COLLEGE_INFO.address}</span>
            </span>
            <span className="hidden sm:inline text-[#FBF9F4]/20">|</span>
            <a
              href="tel:015434319"
              className="flex items-center gap-1.5 hover:text-[#FBF9F4] transition-colors font-mono text-[11px]"
            >
              <PhoneCall className="w-3 h-3 text-[#C8A45D]" />
              <span>{COLLEGE_INFO.phone}</span>
            </a>
            <span className="hidden lg:inline text-[#FBF9F4]/20">|</span>
            <span className="hidden lg:flex items-center gap-1.5 text-[#E5DCC9]/70">
              <Clock className="w-3 h-3 text-[#C8A45D]" />
              <span>Sun–Fri · {COLLEGE_INFO.openingHours}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline text-[10px] uppercase tracking-[0.18em] text-[#C8A45D]">
              Est. {COLLEGE_INFO.establishedBS} · NEB Affiliated
            </span>
            <Link
              to="/admissions"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#FBF9F4] hover:text-[#C8A45D] transition-colors"
            >
              <span className="w-1.5 h-1.5 bg-[#23614B] ring-2 ring-[#23614B]/40"></span>
              <span>Admissions Open 2026/27</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Masthead Navigation */}
      <nav
        ref={dropdownRef}
        className="border-b border-[#0F1E36]/12"
        aria-label="Primary Navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Institutional Crest & Wordmark */}
            <Link to="/" className="flex items-center gap-3.5 group shrink-0">
              <img
                src="/bfc.png"
                alt="Bright Future College Crest"
                className="w-12 h-12 object-contain shrink-0 transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="border-l border-[#0F1E36]/15 pl-3.5">
                <span className="block font-editorial text-xl sm:text-[1.4rem] font-semibold tracking-[-0.01em] text-[#091326] leading-none">
                  {COLLEGE_INFO.shortName}
                </span>
                <span className="block text-[10px] font-semibold text-[#64748B] uppercase tracking-[0.2em] mt-1">
                  School &amp; College · Lalitpur
                </span>
              </div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const isAcademicsItem = item.path === '/academics'
                const isDropdownActive = openDropdown === item.id

                if (isAcademicsItem) {
                  const isRouteInAcademics = location.pathname.startsWith('/academics')
                  return (
                    <div
                      key={item.id}
                      className="relative"
                      onMouseEnter={() => setOpenDropdown(item.id)}
                      onMouseLeave={() => {
                        setOpenDropdown(null)
                        setHoveredAcademicId(null)
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setOpenDropdown(isDropdownActive ? null : item.id)
                          setHoveredAcademicId(null)
                        }}
                        className={`relative flex items-center gap-1 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                          isRouteInAcademics || isDropdownActive
                            ? 'text-[#091326] after:content-[""] after:absolute after:left-3.5 after:right-3.5 after:bottom-0 after:h-[1.5px] after:bg-[#AD8944]'
                            : 'text-[#334155] hover:text-[#091326]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isDropdownActive ? 'rotate-180 text-[#AD8944]' : 'text-[#64748B]'
                          }`}
                        />
                      </button>

                      {/* Dynamic Academics Dropdown with Nested Sub-Nav Flyouts */}
                      {isDropdownActive && (
                        <div className="absolute left-0 top-full pt-2 w-80 z-50">
                          <div className="bg-[#FBF9F4] border border-[#0F1E36]/18 shadow-[0_20px_45px_-20px_rgba(9,19,38,0.28)] p-2">
                            <div className="px-3 py-2 border-b border-[#0F1E36]/10 mb-1 flex items-center justify-between">
                              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#8D6E32]">
                                Academic Pathways
                              </span>
                              <Link
                                to="/academics"
                                className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#091326] hover:text-[#1B4B3A] border-b border-[#AD8944]/70"
                              >
                                View All
                              </Link>
                            </div>

                            <div className="divide-y divide-[#0F1E36]/8">
                              {academicPrograms.map((prog, pIdx) => {
                                const progKey = prog.id || getProgramSlug(prog) || String(pIdx)
                                const subNavs = getProgramSubNavs(prog)
                                const hasSubNavs = subNavs.length > 0
                                const isSubOpen = hoveredAcademicId === progKey

                                return (
                                  <div
                                    key={progKey}
                                    className="relative"
                                    onMouseEnter={() => setHoveredAcademicId(progKey)}
                                  >
                                    <Link
                                      to={getProgramPath(prog)}
                                      onFocus={() => setHoveredAcademicId(progKey)}
                                      className={`flex items-center justify-between gap-3 px-3 py-2.5 border-l-2 transition-all text-[#0F1E36] ${
                                        isSubOpen
                                          ? 'bg-[#F3EDE0] border-[#AD8944]'
                                          : 'border-transparent hover:bg-[#F3EDE0] hover:border-[#AD8944]'
                                      }`}
                                    >
                                      <div className="min-w-0">
                                        <div className="text-xs font-semibold tracking-tight truncate">
                                          {prog.level}
                                        </div>
                                        {prog.subtitle && (
                                          <div className="text-[11px] text-[#64748B] mt-0.5 truncate">
                                            {prog.subtitle}
                                          </div>
                                        )}
                                      </div>
                                      {hasSubNavs && (
                                        <ChevronRight className="w-3.5 h-3.5 text-[#8D6E32] shrink-0" />
                                      )}
                                    </Link>

                                    {/* Nested Sub-Nav Flyout — ONLY visible when admin added Syllabus / Notes / Course Detail */}
                                    {hasSubNavs && isSubOpen && (
                                      <div className="absolute left-full top-0 pl-1.5 w-60 z-50">
                                        <div className="bg-[#FBF9F4] border border-[#0F1E36]/18 shadow-[0_20px_45px_-20px_rgba(9,19,38,0.28)] p-2">
                                          <div className="px-3 py-1.5 border-b border-[#0F1E36]/10 mb-1">
                                            <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#1B4B3A] block truncate">
                                              {prog.level}
                                            </span>
                                          </div>
                                          <div className="divide-y divide-[#0F1E36]/8">
                                            {subNavs.map((sub) => {
                                              const sSlug = slugifyText(sub.slug || sub.type)
                                              return (
                                                <Link
                                                  key={sub.id || sSlug}
                                                  to={getProgramPath(prog, sSlug)}
                                                  className="block px-3 py-2 text-xs font-medium text-[#0F1E36] hover:bg-[#F3EDE0] border-l-2 border-transparent hover:border-[#AD8944] transition-all"
                                                >
                                                  {sub.label}
                                                </Link>
                                              )
                                            })}
                                          </div>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                }

                return (
                  <NavLink
                    key={item.id || item.path}
                    to={item.path || '/'}
                    className={({ isActive }) =>
                      `relative px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                        isActive
                          ? 'text-[#091326] after:content-[""] after:absolute after:left-3.5 after:right-3.5 after:bottom-0 after:h-[1.5px] after:bg-[#AD8944]'
                          : 'text-[#334155] hover:text-[#091326]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              })}
            </div>

            {/* Primary Masthead Action */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FBF9F4] bg-[#0F1E36] hover:bg-[#1B4B3A] border border-[#0F1E36] transition-colors"
              >
                <span>Apply Now</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A45D]" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 border border-[#0F1E36]/15 rounded-[2px] text-[#0F1E36] hover:bg-[#F3EDE0] transition-colors cursor-pointer"
                aria-label="Toggle navigation"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {isOpen && (
            <div className="lg:hidden border-t border-[#0F1E36]/12 py-4 space-y-1 bg-[#FBF9F4]">
              {navItems.map((item) => {
                const isAcademicsItem = item.path === '/academics'
                const isExpanded = mobileExpanded[item.id]

                if (isAcademicsItem) {
                  return (
                    <div key={item.id} className="border-b border-[#0F1E36]/8 pb-1">
                      <button
                        type="button"
                        onClick={() => toggleMobileSub(item.id)}
                        className="w-full flex items-center justify-between px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F1E36] hover:bg-[#F3EDE0]"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#64748B] transition-transform ${
                            isExpanded ? 'rotate-180 text-[#AD8944]' : ''
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="pl-4 pr-2 py-1.5 space-y-1 border-l border-[#AD8944]/60 ml-3">
                          <Link
                            to="/academics"
                            onClick={() => setIsOpen(false)}
                            className="block px-2.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#8D6E32]"
                          >
                            All Academic Programs
                          </Link>

                          {academicPrograms.map((prog, pIdx) => {
                            const progKey = prog.id || getProgramSlug(prog) || String(pIdx)
                            const subNavs = getProgramSubNavs(prog)
                            const hasSubNavs = subNavs.length > 0
                            const isSubExpanded = mobileExpanded[`prog-${progKey}`]

                            return (
                              <div key={progKey} className="space-y-0.5">
                                <div className="flex items-center justify-between">
                                  <Link
                                    to={getProgramPath(prog)}
                                    onClick={() => setIsOpen(false)}
                                    className="grow px-2.5 py-1.5 text-xs font-semibold text-[#0F1E36] hover:text-[#1B4B3A]"
                                  >
                                    {prog.level}
                                  </Link>
                                  {hasSubNavs && (
                                    <button
                                      type="button"
                                      onClick={() => toggleMobileSub(`prog-${progKey}`)}
                                      className="p-1.5 text-[#64748B] hover:text-[#091326]"
                                      aria-label={`Toggle ${prog.level} resources`}
                                    >
                                      <ChevronDown
                                        className={`w-3.5 h-3.5 transition-transform ${
                                          isSubExpanded ? 'rotate-180 text-[#AD8944]' : ''
                                        }`}
                                      />
                                    </button>
                                  )}
                                </div>

                                {hasSubNavs && isSubExpanded && (
                                  <div className="pl-3 ml-2.5 border-l border-[#0F1E36]/15 space-y-0.5 pb-1">
                                    {subNavs.map((sub) => {
                                      const sSlug = slugifyText(sub.slug || sub.type)
                                      return (
                                        <Link
                                          key={sub.id || sSlug}
                                          to={getProgramPath(prog, sSlug)}
                                          onClick={() => setIsOpen(false)}
                                          className="block px-2 py-1 text-[11px] font-medium text-[#475569] hover:text-[#091326]"
                                        >
                                          {sub.label}
                                        </Link>
                                      )
                                    })}
                                  </div>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )
                }

                return (
                  <NavLink
                    key={item.id || item.path}
                    to={item.path || '/'}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `block px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border-b border-[#0F1E36]/8 ${
                        isActive
                          ? 'text-[#091326] bg-[#F3EDE0] border-l-2 border-l-[#AD8944]'
                          : 'text-[#334155] hover:bg-[#F3EDE0]/60'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              })}

              <div className="pt-3 px-2">
                <Link
                  to="/admissions"
                  onClick={() => setIsOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[2px] text-xs font-semibold uppercase tracking-[0.14em] text-[#FBF9F4] bg-[#0F1E36] hover:bg-[#1B4B3A]"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A45D]" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}
