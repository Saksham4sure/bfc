import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Calendar, Clock, MapPin, X } from 'lucide-react'
import { useCMS } from '../../context/CMSContext'

const SESSION_KEY = 'bfc_visitor_popup_dismissed'

function parseLocalDate(dateStr = '') {
  if (!dateStr || typeof dateStr !== 'string') return null
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr.trim())
  if (isoMatch) {
    const [, y, m, d] = isoMatch.map(Number)
    const dt = new Date(y, m - 1, d)
    if (!Number.isNaN(dt.getTime())) return dt
  }
  const parsed = new Date(dateStr)
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

function formatDateParts(dateStr = '') {
  const dt = parseLocalDate(dateStr)
  if (!dt) return null
  return {
    month: dt.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
    day: String(dt.getDate()).padStart(2, '0'),
    year: String(dt.getFullYear()),
    full: dt.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
  }
}

function ActionLink({ to, children, className, onAction, previewMode }) {
  const href = (to || '/').trim()
  const isExternal = /^https?:\/\//i.test(href)

  if (previewMode) {
    return (
      <span className={className} role="button" tabIndex={-1}>
        {children}
      </span>
    )
  }

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        onClick={onAction}
        className={className}
      >
        {children}
      </a>
    )
  }

  return (
    <Link to={href} onClick={onAction} className={className}>
      {children}
    </Link>
  )
}

export function VisitorPopupCard({ data = {}, onClose, previewMode = false }) {
  const hasImage = Boolean(data.imageUrl && String(data.imageUrl).trim())
  const dateParts = formatDateParts(data.eventDate)
  const hasMeta = Boolean(data.eventDate || data.eventTime || data.eventLocation)

  return (
    <div className="relative w-full max-w-3xl bg-[#FBF9F4] text-[#0F1E36] border border-[#AD8944]/45 shadow-[0_28px_70px_-15px_rgba(9,19,38,0.55)] overflow-hidden">
      {/* Top hairline gold accent */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#091326] via-[#C8A45D] to-[#1B4B3A]" />

      <div className={`grid grid-cols-1 ${hasImage ? 'md:grid-cols-12' : ''}`}>
        {/* Left Documentary Photo Column */}
        {hasImage && (
          <div className="md:col-span-5 relative bg-[#091326] h-48 sm:h-56 md:h-auto md:min-h-[380px] overflow-hidden">
            <img
              src={data.imageUrl}
              alt={data.title || 'Campus Event'}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#091326]/92 via-[#091326]/30 to-[#091326]/20" />

            {/* Subtle Top Seal Stamp */}
            <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-2.5 py-1 bg-[#091326]/85 border border-[#C8A45D]/40 backdrop-blur-[2px]">
              <span className="w-1.5 h-1.5 bg-[#C8A45D]" />
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#E5DCC9]">
                Bright Future · Dispatch
              </span>
            </div>

            {/* Bottom Date Plate & Tag */}
            {(dateParts || data.highlightTag) && (
              <div className="absolute inset-x-4 bottom-4 flex items-end gap-3">
                {dateParts && (
                  <div className="border border-[#C8A45D]/55 bg-[#091326]/92 px-3 py-2 text-center shrink-0">
                    <span className="block text-[9px] font-mono uppercase tracking-[0.18em] text-[#C8A45D]">
                      {dateParts.month}
                    </span>
                    <span className="block font-editorial text-2xl font-medium text-[#FBF9F4] leading-none mt-0.5">
                      {dateParts.day}
                    </span>
                    <span className="block text-[9px] font-mono text-[#E5DCC9]/60 mt-0.5">
                      {dateParts.year}
                    </span>
                  </div>
                )}

                {data.highlightTag && (
                  <div className="min-w-0 pb-0.5">
                    <span className="inline-block px-2.5 py-1 bg-[#1B4B3A]/95 border border-[#C8A45D]/35 text-[10px] font-mono uppercase tracking-[0.14em] text-[#FBF9F4]">
                      {data.highlightTag}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Right Editorial Content Column */}
        <div
          className={`${
            hasImage ? 'md:col-span-7' : ''
          } p-6 sm:p-8 flex flex-col justify-between bg-[#FBF9F4]`}
        >
          <div>
            {/* Eyebrow & Close */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5 pt-1">
                <span className="w-2 h-2 bg-[#1B4B3A] border border-[#C8A45D]/70 shrink-0" />
                <span className="w-6 h-px bg-[#AD8944] shrink-0" />
                <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] text-[#8D6E32] font-medium">
                  {data.badge || 'Official Event Notice'}
                </span>
              </div>

              <button
                type="button"
                onClick={previewMode ? undefined : onClose}
                aria-label="Close popup"
                className="w-8 h-8 rounded-[2px] border border-[#0F1E36]/15 hover:border-[#091326] hover:bg-[#091326] text-[#091326] hover:text-[#FBF9F4] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Headline & Subtitle */}
            <div className="mt-4">
              <h2 className="font-editorial text-2xl sm:text-[2rem] font-medium text-[#091326] tracking-[-0.015em] leading-[1.1]">
                {data.title || 'Upcoming Campus Event'}
              </h2>

              {data.subtitle && (
                <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#1B4B3A] font-medium mt-2.5">
                  {data.subtitle}
                </p>
              )}
            </div>

            {/* Hairline Rule & Description */}
            <div className="w-12 h-px bg-[#AD8944] my-4" />

            {data.description && (
              <p className="text-xs sm:text-sm text-[#334155] leading-[1.7]">
                {data.description}
              </p>
            )}

            {/* Structured Event Ledger */}
            {hasMeta && (
              <div className="mt-5 bg-[#F3EDE0]/65 border border-[#0F1E36]/12 p-3.5 space-y-2 text-xs text-[#0F1E36]">
                {data.eventDate && (
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-3.5 h-3.5 text-[#8D6E32] shrink-0" />
                    <span className="font-mono text-[11px]">
                      {dateParts ? dateParts.full : data.eventDate}
                    </span>
                  </div>
                )}
                {data.eventTime && (
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-3.5 h-3.5 text-[#8D6E32] shrink-0" />
                    <span className="font-mono text-[11px]">{data.eventTime}</span>
                  </div>
                )}
                {data.eventLocation && (
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-3.5 h-3.5 text-[#8D6E32] shrink-0" />
                    <span className="text-xs text-[#334155]">{data.eventLocation}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* CTA Footer */}
          <div className="mt-6 pt-4 border-t border-[#0F1E36]/12 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {data.buttonText && (
                <ActionLink
                  to={data.buttonLink || '/notices'}
                  onAction={onClose}
                  previewMode={previewMode}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#0F1E36] hover:bg-[#1B4B3A] text-[#FBF9F4] text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  <span>{data.buttonText}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A45D]" />
                </ActionLink>
              )}

              {data.secondaryButtonText && (
                <ActionLink
                  to={data.secondaryButtonLink || '/admissions'}
                  onAction={onClose}
                  previewMode={previewMode}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-[2px] border border-[#0F1E36]/25 hover:border-[#0F1E36] text-[#091326] text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  <span>{data.secondaryButtonText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </ActionLink>
              )}
            </div>

            {!hasImage && data.highlightTag && (
              <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#8D6E32]">
                {data.highlightTag}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function VisitorPopup() {
  const { cms } = useCMS()
  const popup = cms.popup || {}

  const [dismissed, setDismissed] = useState(() => {
    if (popup.showOncePerSession === false) return false
    try {
      return sessionStorage.getItem(SESSION_KEY) === '1'
    } catch {
      return false
    }
  })

  const isOpen = Boolean(popup.enabled) && !dismissed

  const handleClose = useCallback(() => {
    setDismissed(true)
    if (popup.showOncePerSession !== false) {
      try {
        sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        // Ignore sessionStorage errors
      }
    }
  }, [popup.showOncePerSession])

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, handleClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[60] bg-[#091326]/72 backdrop-blur-[3px] flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-[pageFadeIn_0.25s_ease-out]"
      role="dialog"
      aria-modal="true"
      aria-label={popup.title || 'Campus Event Announcement'}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose()
        }
      }}
    >
      <div className="my-auto w-full max-w-3xl max-h-[92vh] overflow-y-auto custom-scrollbar animate-[editorialFadeUp_0.35s_cubic-bezier(0.22,1,0.36,1)]">
        <VisitorPopupCard data={popup} onClose={handleClose} />
      </div>
    </div>
  )
}
