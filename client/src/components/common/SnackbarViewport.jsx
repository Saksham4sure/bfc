import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Check, AlertTriangle, Sparkles, X } from 'lucide-react'

const VARIANT_STYLES = {
  success: {
    border: 'border-[#AD8944]/50',
    topBar: 'bg-gradient-to-r from-[#1B4B3A] via-[#C8A45D] to-[#091326]',
    seal: 'bg-[#1B4B3A]/95 border-[#C8A45D]/50 text-[#E2D1AC]',
    dot: 'bg-[#23614B] border-[#C8A45D]/70',
    eyebrowText: 'text-[#C8A45D]',
    progress: 'bg-[#C8A45D]',
    defaultEyebrow: 'Dispatch · Confirmed',
    Icon: Check,
    role: 'status',
    ariaLive: 'polite',
  },
  error: {
    border: 'border-red-500/45',
    topBar: 'bg-gradient-to-r from-[#7F1D1D] via-[#C8A45D] to-[#450A0A]',
    seal: 'bg-[#7F1D1D]/90 border-red-400/40 text-red-200',
    dot: 'bg-red-500 border-red-300/60',
    eyebrowText: 'text-red-300',
    progress: 'bg-red-400/85',
    defaultEyebrow: 'Alert · Action Failed',
    Icon: AlertTriangle,
    role: 'alert',
    ariaLive: 'assertive',
  },
  info: {
    border: 'border-[#C8A45D]/40',
    topBar: 'bg-gradient-to-r from-[#0F1E36] via-[#C8A45D] to-[#182B4B]',
    seal: 'bg-[#0F1E36] border-[#C8A45D]/45 text-[#C8A45D]',
    dot: 'bg-[#C8A45D] border-[#E2D1AC]/60',
    eyebrowText: 'text-[#C8A45D]',
    progress: 'bg-[#C8A45D]',
    defaultEyebrow: 'Notice · Update',
    Icon: Sparkles,
    role: 'status',
    ariaLive: 'polite',
  },
}

function SnackbarCard({ item, onDismiss }) {
  const cardRef = useRef(null)
  const timerRef = useRef(null)
  const remainingRef = useRef(item.duration)
  const startedAtRef = useRef(0)
  const closingRef = useRef(false)
  const [isPaused, setIsPaused] = useState(false)

  const style = VARIANT_STYLES[item.type] || VARIANT_STYLES.info
  const Icon = style.Icon

  const triggerClose = () => {
    if (closingRef.current) return
    closingRef.current = true
    if (timerRef.current) clearTimeout(timerRef.current)

    const el = cardRef.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!el || reducedMotion) {
      onDismiss(item.id)
      return
    }

    gsap.killTweensOf(el)
    gsap.to(el, {
      x: 24,
      opacity: 0,
      duration: 0.22,
      ease: 'power2.in',
      onComplete: () => onDismiss(item.id),
    })
  }

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    gsap.fromTo(
      el,
      { y: 18, opacity: 0, scale: 0.98 },
      { y: 0, opacity: 1, scale: 1, duration: 0.36, ease: 'power3.out' }
    )
  }, [])

  useEffect(() => {
    if (item.duration <= 0) return undefined
    if (isPaused) {
      if (timerRef.current) clearTimeout(timerRef.current)
      const elapsed = Date.now() - startedAtRef.current
      remainingRef.current = Math.max(0, remainingRef.current - elapsed)
      return undefined
    }

    startedAtRef.current = Date.now()
    timerRef.current = setTimeout(() => {
      triggerClose()
    }, remainingRef.current)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPaused, item.duration])

  return (
    <div
      ref={cardRef}
      role={style.role}
      aria-live={style.ariaLive}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`pointer-events-auto relative overflow-hidden bg-[#091326] text-[#FBF9F4] rounded-[2px] border ${style.border} shadow-[0_24px_55px_-16px_rgba(9,19,38,0.65)]`}
    >
      <div className={`h-[2.5px] w-full ${style.topBar}`} />

      <div className="px-4 py-3.5 flex items-start gap-3">
        <div
          className={`w-8 h-8 rounded-[2px] border flex items-center justify-center shrink-0 mt-0.5 ${style.seal}`}
        >
          <Icon className="w-4 h-4" strokeWidth={1.75} />
        </div>

        <div className="grow min-w-0">
          <div className="flex items-center gap-2">
            <span className={`w-1.5 h-1.5 border shrink-0 ${style.dot}`} />
            <span className="w-4 h-px bg-[#AD8944] shrink-0" />
            <span
              className={`text-[10px] font-mono uppercase tracking-[0.2em] font-medium truncate ${style.eyebrowText}`}
            >
              {item.eyebrow || style.defaultEyebrow}
            </span>
          </div>

          {item.title && (
            <div className="font-editorial text-lg font-medium text-[#FBF9F4] leading-snug mt-0.5">
              {item.title}
            </div>
          )}

          <p className="text-xs sm:text-[13px] text-[#E5DCC9]/95 leading-relaxed mt-1 break-words">
            {item.message}
          </p>
        </div>

        <button
          type="button"
          onClick={triggerClose}
          aria-label="Dismiss notification"
          className="w-7 h-7 rounded-[2px] border border-[#FBF9F4]/15 hover:border-[#C8A45D]/60 hover:bg-[#0F1E36] text-[#E5DCC9]/65 hover:text-[#FBF9F4] flex items-center justify-center transition-colors cursor-pointer shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {item.duration > 0 && (
        <div className="h-[2px] w-full bg-[#FBF9F4]/10 overflow-hidden">
          <div
            className={`h-full w-full origin-left ${style.progress}`}
            style={{
              animation: `snackbarCountdown ${item.duration}ms linear forwards`,
              animationPlayState: isPaused ? 'paused' : 'running',
            }}
          />
        </div>
      )}
    </div>
  )
}

export default function SnackbarViewport({ items = [], onDismiss }) {
  if (!items.length) return null

  return (
    <div
      aria-label="Notifications"
      className="fixed bottom-5 right-5 z-[100] w-[calc(100vw-2.5rem)] sm:w-96 pointer-events-none flex flex-col gap-3"
    >
      {items.map((item) => (
        <SnackbarCard key={item.id} item={item} onDismiss={onDismiss} />
      ))}
    </div>
  )
}
