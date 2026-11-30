import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Navigation } from 'swiper/modules'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useCMS } from '../../../context/CMSContext'

/**
 * Formats an editorial headline so its closing two words receive
 * Cormorant Garamond italic emphasis in muted gold.
 */
function EditorialHeadline({ title = '', className = '' }) {
  const words = String(title).trim().split(/\s+/)
  if (words.length <= 2) {
    return <h1 className={className}>{title}</h1>
  }
  const lead = words.slice(0, -2).join(' ')
  const accent = words.slice(-2).join(' ')
  return (
    <h1 className={className}>
      {lead}{' '}
      <span className="italic font-normal text-[#E2D1AC]">{accent}</span>
    </h1>
  )
}

export default function HeroSlider({ customSlides, themeOverride, inPreview = false }) {
  const { cms } = useCMS()

  const rawSlides = customSlides || cms.home?.heroSlides || []
  const activeSlides = rawSlides.filter((s) => s.isActive !== false)
  const slides = activeSlides.length > 0 ? activeSlides : rawSlides

  const theme = themeOverride || cms.home?.heroSliderTheme || 'editorial-broadsheet'

  const [activeIndex, setActiveIndex] = useState(0)
  const [progressKey, setProgressKey] = useState(0)

  const prevRef = useRef(null)
  const nextRef = useRef(null)

  const AUTOPLAY_DELAY = 7500

  useEffect(() => {
    setProgressKey((prev) => prev + 1)
  }, [activeIndex])

  if (!slides || slides.length === 0) {
    return (
      <div className="h-96 w-full bg-[#091326] flex items-center justify-center text-[#E5DCC9]/60 text-sm">
        No hero slides published yet.
      </div>
    )
  }

  const formatIndex = (idx) => String(idx + 1).padStart(2, '0')

  const containerHeightClass = inPreview
    ? 'h-[480px] sm:h-[520px]'
    : 'min-h-[600px] h-[86vh] max-h-[820px]'

  return (
    <section
      aria-label="Campus Highlights"
      className={`relative w-full overflow-hidden bg-[#091326] select-none ${containerHeightClass}`}
    >
      <Swiper
        modules={[Autoplay, EffectFade, Navigation]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1100}
        autoplay={{
          delay: AUTOPLAY_DELAY,
          disableOnInteraction: false,
        }}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current
          swiper.params.navigation.nextEl = nextRef.current
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex)
        }}
        loop={slides.length > 1}
        className="w-full h-full"
      >
        {slides.map((slide, index) => {
          const isCurrent = activeIndex === index
          const primaryLink = slide.buttonLink || '/academics'
          const primaryText = slide.buttonText || 'Explore Programs'
          const secondaryLink = slide.secondaryButtonLink || '/admissions'
          const secondaryText = slide.secondaryButtonText || 'Apply Now'

          // THEME: SPLIT EDITORIAL
          if (theme === 'split-editorial') {
            return (
              <SwiperSlide key={slide.id || index} className="relative w-full h-full bg-[#091326] overflow-hidden">
                <div className="max-w-7xl mx-auto h-full px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-10">
                  <div className="lg:col-span-7 space-y-6 z-10">
                    <div className="editorial-hero-eyebrow flex items-center gap-3">
                      <span className="text-[11px] font-mono text-[#C8A45D] tracking-[0.2em]">
                        {formatIndex(index)} / {formatIndex(slides.length - 1)}
                      </span>
                      <span className="w-8 h-px bg-[#C8A45D]/50"></span>
                      {slide.badge && (
                        <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#E5DCC9]/80">
                          {slide.badge}
                        </span>
                      )}
                    </div>

                    <EditorialHeadline
                      title={slide.title}
                      className="editorial-hero-title font-editorial text-4xl sm:text-5xl lg:text-[4rem] font-medium text-[#FBF9F4] tracking-[-0.015em] leading-[1.04]"
                    />

                    {slide.subtitle && (
                      <p className="editorial-hero-sub text-sm sm:text-base text-[#E5DCC9]/80 leading-relaxed max-w-xl">
                        {slide.subtitle}
                      </p>
                    )}

                    <div className="editorial-hero-actions flex flex-wrap items-center gap-3.5 pt-2">
                      <Link
                        to={primaryLink}
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-[2px] bg-[#C8A45D] hover:bg-[#AD8944] text-[#091326] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                      >
                        <span>{primaryText}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        to={secondaryLink}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[2px] border border-[#FBF9F4]/35 hover:border-[#FBF9F4] hover:bg-[#FBF9F4] hover:text-[#091326] text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                      >
                        <span>{secondaryText}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-5 h-[260px] sm:h-[360px] lg:h-[520px] relative overflow-hidden border border-[#FBF9F4]/15 bg-[#091326]">
                    {slide.imageUrl && (
                      <img
                        src={slide.imageUrl}
                        alt={slide.title}
                        className={`w-full h-full object-cover ${isCurrent ? 'editorial-hero-zoom' : 'scale-100'}`}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#091326]/55 via-transparent to-transparent" />
                  </div>
                </div>
              </SwiperSlide>
            )
          }

          // THEME: MINIMAL LUXURY
          if (theme === 'minimal-luxury') {
            return (
              <SwiperSlide key={slide.id || index} className="relative w-full h-full overflow-hidden bg-[#091326]">
                <div className="absolute inset-0 z-0 bg-[#091326]">
                  {slide.imageUrl && (
                    <img
                      src={slide.imageUrl}
                      alt={slide.title}
                      className={`w-full h-full object-cover ${isCurrent ? 'editorial-hero-zoom' : 'scale-100'}`}
                    />
                  )}
                  <div className="absolute inset-0 bg-[#091326]/65" />
                </div>

                <div className="relative z-10 max-w-4xl mx-auto h-full px-6 flex flex-col justify-center text-center items-center space-y-6">
                  {slide.badge && (
                    <div className="editorial-hero-eyebrow flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8A45D]">
                      <span className="w-6 h-px bg-[#C8A45D]/70"></span>
                      <span>{slide.badge}</span>
                      <span className="w-6 h-px bg-[#C8A45D]/70"></span>
                    </div>
                  )}

                  <EditorialHeadline
                    title={slide.title}
                    className="editorial-hero-title font-editorial text-4xl sm:text-6xl lg:text-[4.4rem] font-medium tracking-[-0.015em] text-[#FBF9F4] leading-[1.04]"
                  />

                  {slide.subtitle && (
                    <p className="editorial-hero-sub text-sm sm:text-base text-[#E5DCC9]/85 max-w-2xl leading-relaxed">
                      {slide.subtitle}
                    </p>
                  )}

                  <div className="editorial-hero-actions pt-2 flex flex-wrap items-center justify-center gap-3.5">
                    <Link
                      to={primaryLink}
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[2px] bg-[#C8A45D] hover:bg-[#AD8944] text-[#091326] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                    >
                      <span>{primaryText}</span>
                    </Link>
                    <Link
                      to={secondaryLink}
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[2px] border border-[#FBF9F4]/40 text-[#FBF9F4] hover:bg-[#FBF9F4] hover:text-[#091326] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                    >
                      <span>{secondaryText}</span>
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            )
          }

          // THEME: EDITORIAL BROADSHEET (Default, plus clean upgrade for legacy theme ids)
          return (
            <SwiperSlide key={slide.id || index} className="relative w-full h-full overflow-hidden bg-[#091326]">
              {/* Full-bleed Campus Documentary Photography */}
              <div className="absolute inset-0 z-0 overflow-hidden bg-[#091326]">
                {slide.imageUrl && (
                  <img
                    src={slide.imageUrl}
                    alt={slide.title}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding={index === 0 ? 'sync' : 'async'}
                    className={`w-full h-full object-cover object-center ${
                      isCurrent ? 'editorial-hero-zoom' : 'scale-100'
                    }`}
                  />
                )}
                {/* Directional Midnight Navy Scrim for crisp serif legibility without muting architecture */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(96deg, rgba(9,19,38,0.92) 0%, rgba(9,19,38,0.74) 44%, rgba(9,19,38,0.22) 100%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#091326]/90 via-[#091326]/35 to-transparent" />
              </div>

              {/* Asymmetrical Editorial Text Composition */}
              <div className="relative z-10 max-w-7xl mx-auto h-full px-6 sm:px-10 lg:px-12 flex items-center">
                <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 pt-6">
                  <div className="lg:col-span-8 space-y-6">
                    {/* Eyebrow with Forest Green & Gold Hairline */}
                    {slide.badge && (
                      <div className="editorial-hero-eyebrow flex items-center gap-3">
                        <span className="w-2 h-2 bg-[#23614B] border border-[#C8A45D]/60 shrink-0"></span>
                        <span className="w-8 h-px bg-[#C8A45D]/70 shrink-0"></span>
                        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E2D1AC]">
                          {slide.badge}
                        </span>
                      </div>
                    )}

                    {/* Expressive Cormorant Garamond Headline */}
                    <EditorialHeadline
                      title={slide.title}
                      className="editorial-hero-title font-editorial text-4xl sm:text-6xl lg:text-[4.55rem] font-medium text-[#FBF9F4] tracking-[-0.015em] leading-[1.02] max-w-3xl"
                    />

                    {/* Concise Supporting Prose */}
                    {slide.subtitle && (
                      <p className="editorial-hero-sub text-sm sm:text-base lg:text-[1.0625rem] text-[#E5DCC9]/88 leading-[1.7] max-w-xl border-l border-[#C8A45D]/50 pl-4">
                        {slide.subtitle}
                      </p>
                    )}

                    {/* Two Clear Calls to Action: Explore Programs & Apply Now */}
                    <div className="editorial-hero-actions flex flex-wrap items-center gap-3.5 pt-2">
                      <Link
                        to={primaryLink}
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-[2px] bg-[#C8A45D] hover:bg-[#AD8944] text-[#091326] text-xs font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer"
                      >
                        <span>{primaryText}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>

                      <Link
                        to={secondaryLink}
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-[2px] bg-[#091326]/55 hover:bg-[#FBF9F4] text-[#FBF9F4] hover:text-[#091326] border border-[#FBF9F4]/45 hover:border-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer"
                      >
                        <span>{secondaryText}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Subtle Right-Column Folio Note on Desktop */}
                  {(cms.settings?.address || cms.settings?.tagline) && (
                    <div className="hidden lg:flex lg:col-span-4 justify-end">
                      <div className="border-l border-[#FBF9F4]/20 pl-5 py-1 text-right space-y-1.5 max-w-[240px]">
                        {cms.settings?.address && (
                          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D]">
                            {cms.settings.address}
                          </div>
                        )}
                        {cms.settings?.tagline && (
                          <p className="text-xs text-[#E5DCC9]/80 leading-relaxed">
                            {cms.settings.tagline}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </SwiperSlide>
          )
        })}

        {/* Refined Bottom Colophon & Slide Controls */}
        {slides.length > 1 && (
          <div className="absolute bottom-0 inset-x-0 z-20 border-t border-[#FBF9F4]/12 bg-[#091326]/50 backdrop-blur-[2px]">
            <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 h-14 flex items-center justify-between gap-4">
              {/* Slide Counter & Progress Rule */}
              <div className="flex items-center gap-3.5 text-[11px] font-mono text-[#E5DCC9]">
                <span className="font-medium text-[#FBF9F4]">{formatIndex(activeIndex)}</span>
                <div className="w-20 sm:w-28 h-[1.5px] bg-[#FBF9F4]/20 overflow-hidden relative">
                  <div
                    key={progressKey}
                    className="h-full bg-[#C8A45D] origin-left"
                    style={{
                      animation: `editorialLineProgress ${AUTOPLAY_DELAY}ms linear forwards`,
                    }}
                  />
                </div>
                <span className="text-[#E5DCC9]/55">{formatIndex(slides.length - 1)}</span>
              </div>

              <div className="hidden md:flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#E5DCC9]/65">
                <span>{cms.settings?.name || 'Bright Future School / College'}</span>
              </div>

              {/* Minimal Square Hairline Controls */}
              <div className="flex items-center gap-1.5">
                <button
                  ref={prevRef}
                  aria-label="Previous slide"
                  className="w-9 h-9 rounded-[2px] border border-[#FBF9F4]/25 hover:border-[#C8A45D] hover:bg-[#C8A45D] hover:text-[#091326] text-[#FBF9F4] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  ref={nextRef}
                  aria-label="Next slide"
                  className="w-9 h-9 rounded-[2px] border border-[#FBF9F4]/25 hover:border-[#C8A45D] hover:bg-[#C8A45D] hover:text-[#091326] text-[#FBF9F4] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </Swiper>
    </section>
  )
}
