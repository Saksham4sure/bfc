import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../../common/Reveal'

/**
 * Institutional Story & Leadership Perspectives section.
 * Supports CMS welcomeStories themes with Modern Editorial × Premium Academia layout.
 */
export default function WelcomeStoriesSection({ stories = [] }) {
  if (!stories || stories.length === 0) return null

  return (
    <section className="py-20 sm:py-28 bg-[#FBF9F4] border-b border-[#0F1E36]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {stories.map((story, index) => {
          const theme = story.theme || 'text-left-image-right'
          const paragraphs = Array.isArray(story.paragraphs)
            ? story.paragraphs
            : typeof story.paragraphs === 'string'
            ? story.paragraphs.split('\n\n').filter(Boolean)
            : []

          const figureIndex = String(index + 1).padStart(2, '0')
          const imgSrc = story.imageUrl || ''

          // THEME: Executive / Principal's Desk Quote Spread
          if (theme === 'quote-executive') {
            return (
              <Reveal key={story.id || index}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center border-t border-[#0F1E36]/15 pt-14">
                  {/* Editorial Portrait Frame */}
                  {imgSrc && (
                    <div className="lg:col-span-4 space-y-3">
                      <div className="relative overflow-hidden border border-[#0F1E36]/15 bg-[#F3EDE0] aspect-[3/4] max-w-xs mx-auto lg:mx-0 group">
                        <img
                          src={imgSrc}
                          alt={story.title}
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="max-w-xs mx-auto lg:mx-0 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#64748B] pt-1">
                        <span>FIG. {figureIndex}</span>
                        <span>Academic Leadership</span>
                      </div>
                    </div>
                  )}

                  {/* Indented Broadsheet Quote Column */}
                  <div className={`${imgSrc ? 'lg:col-span-8 lg:border-l lg:border-[#AD8944]/40 lg:pl-12' : 'lg:col-span-12'} space-y-6`}>
                    {story.indicator && (
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#1B4B3A]">
                          {story.indicator}
                        </span>
                      </div>
                    )}

                    <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#091326] tracking-[-0.015em] leading-[1.12]">
                      {story.title}
                    </h2>

                    <blockquote className="space-y-4 font-editorial text-xl sm:text-[1.4rem] italic text-[#182B4B] leading-[1.55]">
                      {paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>&ldquo;{p}&rdquo;</p>
                      ))}
                    </blockquote>

                    {story.buttonText && (
                      <div className="pt-2">
                        <Link
                          to={story.buttonLink || '/about'}
                          className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#091326] border-b border-[#AD8944] pb-1 hover:text-[#1B4B3A] transition-colors"
                        >
                          <span>{story.buttonText}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            )
          }

          // THEME: Dark Editorial Feature Band
          if (theme === 'dark-hero-card') {
            return (
              <Reveal key={story.id || index}>
                <div className="bg-[#091326] text-[#FBF9F4] p-8 sm:p-12 lg:p-14 border border-[#AD8944]/30">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    <div className={imgSrc ? 'lg:col-span-7 space-y-5' : 'lg:col-span-12 space-y-5'}>
                      {story.indicator && (
                        <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8A45D]">
                          <span className="w-6 h-px bg-[#C8A45D]"></span>
                          <span>{story.indicator}</span>
                        </div>
                      )}

                      <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.8rem] font-medium text-[#FBF9F4] leading-[1.1]">
                        {story.title}
                      </h2>

                      <div className="space-y-4 text-[#E5DCC9]/80 text-sm sm:text-base leading-[1.75]">
                        {paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>

                      {story.buttonText && (
                        <div className="pt-2">
                          <Link
                            to={story.buttonLink || '/about'}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#C8A45D] hover:bg-[#AD8944] text-[#091326] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                          >
                            <span>{story.buttonText}</span>
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      )}
                    </div>

                    {imgSrc && (
                      <div className="lg:col-span-5">
                        <div className="overflow-hidden aspect-[4/3] border border-[#FBF9F4]/15 group">
                          <img
                            src={imgSrc}
                            alt={story.title}
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            )
          }

          // THEME: Panoramic Spotlight
          if (theme === 'centered-spotlight') {
            return (
              <Reveal key={story.id || index}>
                <div className="space-y-8 border-t border-[#0F1E36]/15 pt-12">
                  {imgSrc && (
                    <div className="aspect-[21/9] w-full relative overflow-hidden border border-[#0F1E36]/15 group">
                      <img
                        src={imgSrc}
                        alt={story.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-5 space-y-3">
                      {story.indicator && (
                        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8D6E32] block">
                          {story.indicator}
                        </span>
                      )}
                      <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#091326] leading-[1.12]">
                        {story.title}
                      </h2>
                    </div>
                    <div className="lg:col-span-7 space-y-4 text-[#334155] text-sm sm:text-base leading-[1.75]">
                      {paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                      {story.buttonText && (
                        <div className="pt-2">
                          <Link
                            to={story.buttonLink || '/about'}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#0F1E36] hover:bg-[#1B4B3A] text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                          >
                            <span>{story.buttonText}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          }

          // DEFAULT & ASYMMETRIC INSTITUTIONAL MONOGRAPH (text-left-image-right / image-left-text-right)
          const imageFirst = theme === 'image-left-text-right'
          return (
            <Reveal key={story.id || index}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                {/* Editorial Narrative Column */}
                <div
                  className={`${imgSrc ? 'lg:col-span-6' : 'lg:col-span-12'} space-y-6 ${
                    imgSrc && imageFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-[#8D6E32] tracking-[0.18em]">
                      {figureIndex}
                    </span>
                    <span className="w-8 h-px bg-[#0F1E36]/25"></span>
                    {story.indicator && (
                      <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#1B4B3A] font-medium">
                        {story.indicator}
                      </span>
                    )}
                  </div>

                  <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-medium text-[#091326] tracking-[-0.015em] leading-[1.1]">
                    {story.title}
                  </h2>

                  <div className="space-y-4 text-[#334155] text-sm sm:text-[1.0125rem] leading-[1.78]">
                    {paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className={pIdx === 0 ? 'editorial-dropcap' : ''}>
                        {p}
                      </p>
                    ))}
                  </div>

                  {story.buttonText && (
                    <div className="pt-3 flex items-center gap-6">
                      <Link
                        to={story.buttonLink || '/about'}
                        className="inline-flex items-center gap-2.5 px-6 py-3 rounded-[2px] bg-[#0F1E36] hover:bg-[#1B4B3A] text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                      >
                        <span>{story.buttonText}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#C8A45D]" />
                      </Link>
                    </div>
                  )}
                </div>

                {/* Documentary Photograph Column with Archival Caption */}
                {imgSrc && (
                  <div
                    className={`lg:col-span-6 ${
                      imageFirst ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <figure className="space-y-3 group">
                      <div className="relative overflow-hidden border border-[#0F1E36]/15 bg-[#F3EDE0] aspect-[4/3]">
                        <img
                          src={imgSrc}
                          alt={story.title}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <figcaption className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#64748B] border-t border-[#0F1E36]/10 pt-2.5">
                        <span>FIG. {figureIndex}</span>
                        <span>{story.indicator || story.title}</span>
                      </figcaption>
                    </figure>
                  </div>
                )}
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
