import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { useCMS } from '../../context/CMSContext'
import { getProgramPath, getProgramSlug, getProgramSubNavs, slugifyText } from '../../utils/academics'

function AnimatedCollapse({ isOpen, children }) {
  const containerRef = useRef(null)
  const hasMountedRef = useRef(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      if (isOpen) {
        gsap.set(el, { display: 'block', height: 'auto', opacity: 1, overflow: 'visible' })
      } else {
        gsap.set(el, { display: 'none', height: 0, opacity: 0, overflow: 'hidden' })
      }
      return
    }

    gsap.killTweensOf(el)

    if (isOpen) {
      gsap.set(el, { display: 'block', overflow: 'hidden' })
      if (reducedMotion) {
        gsap.set(el, { height: 'auto', opacity: 1, overflow: 'visible' })
        return
      }
      gsap.fromTo(
        el,
        { height: 0, opacity: 0 },
        {
          height: 'auto',
          opacity: 1,
          duration: 0.38,
          ease: 'power3.out',
          clearProps: 'height,overflow',
        }
      )
    } else {
      if (reducedMotion) {
        gsap.set(el, { display: 'none', height: 0, opacity: 0, overflow: 'hidden' })
        return
      }
      gsap.set(el, { overflow: 'hidden' })
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.28,
        ease: 'power2.inOut',
        onComplete: () => {
          gsap.set(el, { display: 'none' })
        },
      })
    }
  }, [isOpen])

  return <div ref={containerRef}>{children}</div>
}

export default function MobileNavDrawer({
  isOpen,
  onClose,
  navItems,
  academicPrograms,
  mobileExpanded,
  onToggleSub,
}) {
  const rootRef = useRef(null)
  const { cms } = useCMS()
  const siteAddress = cms.contact?.info?.address || cms.settings?.address || ''
  const siteAccreditation = cms.settings?.accreditation || ''
  const backdropRef = useRef(null)
  const panelRef = useRef(null)
  const ruleRef = useRef(null)
  const eyebrowRef = useRef(null)
  const footerRef = useRef(null)
  const tlRef = useRef(null)
  const hasOpenedOnceRef = useRef(false)

  // Initial hidden state before first open
  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    gsap.set(root, { visibility: 'hidden', pointerEvents: 'none' })
    gsap.set(backdropRef.current, { opacity: 0 })
    gsap.set(panelRef.current, { clipPath: 'inset(0% 0% 100% 0%)' })
    gsap.set(ruleRef.current, { scaleX: 0, transformOrigin: 'left center' })
    gsap.set(eyebrowRef.current, { opacity: 0, y: 10 })
    gsap.set(footerRef.current, { opacity: 0, y: 16 })
    const items = panelRef.current?.querySelectorAll('[data-mobile-nav-item]')
    if (items?.length) {
      gsap.set(items, { opacity: 0, y: 20 })
    }
  }, [])

  // Run open / close GSAP choreography
  useEffect(() => {
    const root = rootRef.current
    const backdrop = backdropRef.current
    const panel = panelRef.current
    const rule = ruleRef.current
    const eyebrow = eyebrowRef.current
    const footer = footerRef.current
    if (!root || !backdrop || !panel) return

    const items = panel.querySelectorAll('[data-mobile-nav-item]')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (isOpen) {
      hasOpenedOnceRef.current = true
      tlRef.current?.kill()

      gsap.set(root, { visibility: 'visible', pointerEvents: 'auto' })

      if (reducedMotion) {
        gsap.set(backdrop, { opacity: 1 })
        gsap.set(panel, { clipPath: 'inset(0% 0% 0% 0%)' })
        gsap.set(rule, { scaleX: 1 })
        gsap.set([eyebrow, footer], { opacity: 1, y: 0 })
        gsap.set(items, { opacity: 1, y: 0 })
        return
      }

      const tl = gsap.timeline()
      tlRef.current = tl

      tl.to(backdrop, {
        opacity: 1,
        duration: 0.42,
        ease: 'power2.out',
      }, 0)
        .fromTo(
          panel,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.62,
            ease: 'expo.out',
          },
          0
        )
        .fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.55,
            ease: 'power3.out',
          },
          0.08
        )
        .fromTo(
          eyebrow,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            ease: 'power3.out',
          },
          0.12
        )
        .fromTo(
          items,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.045,
            ease: 'power3.out',
          },
          0.16
        )
        .fromTo(
          footer,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            ease: 'power3.out',
          },
          0.32
        )
    } else if (hasOpenedOnceRef.current) {
      tlRef.current?.kill()

      if (reducedMotion) {
        gsap.set(root, { visibility: 'hidden', pointerEvents: 'none' })
        gsap.set(backdrop, { opacity: 0 })
        gsap.set(panel, { clipPath: 'inset(0% 0% 100% 0%)' })
        return
      }

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(root, { visibility: 'hidden', pointerEvents: 'none' })
        },
      })
      tlRef.current = tl

      tl.to(
        [footer, ...Array.from(items).reverse(), eyebrow],
        {
          opacity: 0,
          y: -8,
          duration: 0.18,
          stagger: 0.015,
          ease: 'power2.in',
        },
        0
      )
        .to(
          rule,
          {
            scaleX: 0,
            duration: 0.25,
            ease: 'power2.in',
          },
          0.06
        )
        .to(
          panel,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.42,
            ease: 'power3.inOut',
          },
          0.08
        )
        .to(
          backdrop,
          {
            opacity: 0,
            duration: 0.34,
            ease: 'power2.out',
          },
          0.14
        )
    }
  }, [isOpen])

  // Cleanup active timeline on unmount
  useEffect(() => {
    return () => {
      tlRef.current?.kill()
    }
  }, [])

  return (
    <div
      ref={rootRef}
      id="mobile-navigation-drawer"
      aria-hidden={!isOpen}
      className="lg:hidden absolute inset-x-0 top-full z-40"
    >
      {/* Atmospheric Backdrop Scrim */}
      <div
        ref={backdropRef}
        onClick={onClose}
        className="absolute inset-x-0 top-0 h-screen bg-[#091326]/55 backdrop-blur-[3px]"
      />

      {/* Editorial Curtain Drawer Panel */}
      <div
        ref={panelRef}
        className="relative z-10 bg-[#FBF9F4] border-b border-[#AD8944]/40 shadow-[0_28px_60px_-15px_rgba(9,19,38,0.38)] max-h-[calc(100dvh-7.25rem)] overflow-y-auto custom-scrollbar"
      >
        {/* Animated Gold Accent Rule */}
        <div
          ref={ruleRef}
          className="h-[2px] w-full bg-gradient-to-r from-[#091326] via-[#C8A45D] to-[#1B4B3A]"
        />

        <div className="px-4 sm:px-6 py-5">
          {/* Editorial Index Header */}
          <div
            ref={eyebrowRef}
            className="flex items-center justify-between pb-3 mb-2 border-b border-[#0F1E36]/12"
          >
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#1B4B3A] border border-[#C8A45D]/70" />
              <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#8D6E32]">
                Navigation Directory
              </span>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#64748B]">
              {navItems.length} Sections
            </span>
          </div>

          {/* Navigation Items */}
          <div className="divide-y divide-[#0F1E36]/10">
            {navItems.map((item, idx) => {
              const isAcademicsItem = item.path === '/academics'
              const isExpanded = Boolean(mobileExpanded[item.id])
              const indexNum = String(idx + 1).padStart(2, '0')

              if (isAcademicsItem) {
                return (
                  <div key={item.id} data-mobile-nav-item className="py-1">
                    <button
                      type="button"
                      onClick={() => onToggleSub(item.id)}
                      className="w-full flex items-center justify-between px-2 py-2.5 text-left text-[#0F1E36] hover:bg-[#F3EDE0]/70 transition-colors cursor-pointer"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="text-[10px] font-mono text-[#8D6E32] tracking-[0.16em]">
                          {indexNum}
                        </span>
                        <span className="font-editorial text-[1.4rem] font-medium tracking-[-0.01em] text-[#091326] leading-tight">
                          {item.label}
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#64748B] transition-transform duration-300 ${
                          isExpanded ? 'rotate-180 text-[#AD8944]' : ''
                        }`}
                      />
                    </button>

                    <AnimatedCollapse isOpen={isExpanded}>
                      <div className="pl-4 pr-2 py-2 mb-2 space-y-1 border-l border-[#AD8944]/60 ml-4">
                        <Link
                          to="/academics"
                          onClick={onClose}
                          className="block px-2.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#8D6E32] hover:text-[#1B4B3A]"
                        >
                          All Academic Programs
                        </Link>

                        {academicPrograms.length === 0 ? (
                          <div className="px-2.5 py-1.5 text-xs text-[#64748B]">
                            No academic programs published yet.
                          </div>
                        ) : (
                          academicPrograms.map((prog, pIdx) => {
                          const progKey = prog.id || getProgramSlug(prog) || String(pIdx)
                          const subNavs = getProgramSubNavs(prog)
                          const hasSubNavs = subNavs.length > 0
                          const isSubExpanded = Boolean(mobileExpanded[`prog-${progKey}`])

                          return (
                            <div key={progKey} className="space-y-0.5">
                              <div className="flex items-center justify-between">
                                <Link
                                  to={getProgramPath(prog)}
                                  onClick={onClose}
                                  className="grow px-2.5 py-1.5 text-xs font-semibold text-[#0F1E36] hover:text-[#1B4B3A]"
                                >
                                  {prog.level}
                                </Link>
                                {hasSubNavs && (
                                  <button
                                    type="button"
                                    onClick={() => onToggleSub(`prog-${progKey}`)}
                                    className="p-1.5 text-[#64748B] hover:text-[#091326] cursor-pointer"
                                    aria-label={`Toggle ${prog.level} resources`}
                                  >
                                    <ChevronDown
                                      className={`w-3.5 h-3.5 transition-transform duration-300 ${
                                        isSubExpanded ? 'rotate-180 text-[#AD8944]' : ''
                                      }`}
                                    />
                                  </button>
                                )}
                              </div>

                              {hasSubNavs && (
                                <AnimatedCollapse isOpen={isSubExpanded}>
                                  <div className="pl-3 ml-2.5 border-l border-[#0F1E36]/15 space-y-0.5 pb-1">
                                    {subNavs.map((sub) => {
                                      const sSlug = slugifyText(sub.slug || sub.type)
                                      return (
                                        <Link
                                          key={sub.id || sSlug}
                                          to={getProgramPath(prog, sSlug)}
                                          onClick={onClose}
                                          className="block px-2 py-1 text-[11px] font-medium text-[#475569] hover:text-[#091326]"
                                        >
                                          {sub.label}
                                        </Link>
                                      )
                                    })}
                                  </div>
                                </AnimatedCollapse>
                              )}
                            </div>
                          )
                          })
                        )}
                      </div>
                    </AnimatedCollapse>
                  </div>
                )
              }

              return (
                <div key={item.id || item.path} data-mobile-nav-item className="py-1">
                  <NavLink
                    to={item.path || '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-2 py-2.5 transition-colors ${
                        isActive
                          ? 'bg-[#F3EDE0] border-l-2 border-l-[#AD8944] text-[#091326]'
                          : 'text-[#0F1E36] hover:bg-[#F3EDE0]/60'
                      }`
                    }
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="text-[10px] font-mono text-[#8D6E32] tracking-[0.16em]">
                        {indexNum}
                      </span>
                      <span className="font-editorial text-[1.4rem] font-medium tracking-[-0.01em] leading-tight">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#AD8944]/80 shrink-0" />
                  </NavLink>
                </div>
              )
            })}
          </div>

          {/* Primary Action & Campus Colophon */}
          <div ref={footerRef} className="mt-5 pt-4 border-t border-[#0F1E36]/15 space-y-3">
            <Link
              to="/admissions"
              onClick={onClose}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-[2px] text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF9F4] bg-[#0F1E36] hover:bg-[#1B4B3A] transition-colors"
            >
              <span>Apply Now</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A45D]" />
            </Link>

            {(siteAddress || siteAccreditation) && (
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-[#64748B] px-0.5 gap-2">
                <span className="truncate">{siteAddress}</span>
                <span className="truncate">{siteAccreditation}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
