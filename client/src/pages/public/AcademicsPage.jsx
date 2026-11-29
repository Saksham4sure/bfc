import { Link } from 'react-router-dom'
import { Check, ArrowUpRight } from 'lucide-react'
import { useCMS } from '../../context/CMSContext'
import Reveal from '../../components/common/Reveal'

const DEFAULT_PROGRAM_IMAGES = [
  '/images/classroom-seminar.jpg',
  '/images/science-lab.jpg',
  '/images/library-study.jpg',
  '/images/campus-activity.jpg',
]

export default function AcademicsPage() {
  const { cms } = useCMS()
  const academics = cms.academics || {}
  const header = academics.header || {}
  const programs = academics.programs || []

  return (
    <div className="bg-[#FBF9F4]">
      {/* Masthead */}
      <section className="bg-[#091326] text-[#FBF9F4] py-20 sm:py-24 border-b border-[#AD8944]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8A45D]">
            <span>{header.badge || 'Academic Pathways'}</span>
            <span className="w-8 h-px bg-[#C8A45D]/70"></span>
            <span>NEB Affiliated</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-medium text-[#FBF9F4] tracking-[-0.015em] leading-[1.06] max-w-4xl">
            {header.title || 'Structured Study Across Four Core Streams'}
          </h1>
          {header.description && (
            <p className="text-sm sm:text-base text-[#E5DCC9]/80 leading-[1.75] max-w-2xl">
              {header.description}
            </p>
          )}
        </div>
      </section>

      {/* Asymmetrical Alternating Program Monographs */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {programs.map((prog, idx) => {
            const isReversed = idx % 2 === 1
            const imgSrc =
              prog.imageUrl || DEFAULT_PROGRAM_IMAGES[idx % DEFAULT_PROGRAM_IMAGES.length]

            return (
              <Reveal key={prog.id || idx}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center border-t border-[#0F1E36]/15 pt-12">
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <figure className="space-y-2.5 group">
                      <div className="overflow-hidden border border-[#0F1E36]/15 aspect-[16/10] bg-[#F3EDE0]">
                        <img
                          src={imgSrc}
                          alt={prog.level}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <figcaption className="flex justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#64748B]">
                        <span>PATHWAY {String(idx + 1).padStart(2, '0')}</span>
                        <span>{prog.subtitle || 'NEB Curriculum'}</span>
                      </figcaption>
                    </figure>
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-editorial text-2xl italic text-[#8D6E32]">
                        {prog.code || String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span className="h-px w-8 bg-[#0F1E36]/20"></span>
                      <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#1B4B3A]">
                        {prog.subtitle || 'Academic Track'}
                      </span>
                    </div>

                    <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#091326] leading-[1.12]">
                      {prog.level}
                    </h2>

                    <p className="text-sm sm:text-base text-[#334155] leading-[1.75]">
                      {prog.description}
                    </p>

                    {prog.features && prog.features.length > 0 && (
                      <div className="pt-4 border-t border-[#0F1E36]/12 space-y-2.5">
                        <h3 className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#8D6E32]">
                          Key Highlights &amp; Practical Training
                        </h3>
                        <ul className="space-y-2">
                          {prog.features.map((feature, fIdx) => (
                            <li
                              key={fIdx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-[#182B4B]"
                            >
                              <Check className="w-4 h-4 text-[#1B4B3A] shrink-0 mt-0.5" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pt-3">
                      <Link
                        to="/admissions"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#0F1E36] hover:bg-[#1B4B3A] text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                      >
                        <span>Apply for {prog.level}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A45D]" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>
    </div>
  )
}
