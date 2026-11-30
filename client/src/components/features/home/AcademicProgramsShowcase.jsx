import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { useCMS } from '../../../context/CMSContext'
import { getProgramPath, getProgramSubNavs, slugifyText } from '../../../utils/academics'
import Reveal from '../../common/Reveal'

const ROMAN_CODES = ['I', 'II', 'III', 'IV', 'V', 'VI']

export default function AcademicProgramsShowcase() {
  const { cms } = useCMS()
  const academics = cms.academics || {}
  const header = academics.header || {}
  const programs = academics.programs || []

  const [selectedIndex, setSelectedIndex] = useState(0)
  const activeProgram = programs[selectedIndex] || programs[0]

  if (programs.length === 0) return null

  const activeImage = activeProgram?.imageUrl || ''
  const activeProgramPath = getProgramPath(activeProgram)
  const activeSubNavs = getProgramSubNavs(activeProgram)

  return (
    <section className="py-20 sm:py-28 bg-[#F3EDE0]/70 border-b border-[#0F1E36]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Masthead */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-[#0F1E36]/15">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
                <span>02</span>
                <span className="w-8 h-px bg-[#AD8944]"></span>
                <span>{header.badge || 'Academic Pathways'}</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[3rem] font-medium text-[#091326] tracking-[-0.015em] leading-[1.08]">
                {header.title || 'Academic Programs'}
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col lg:items-end justify-between gap-4">
              {header.description && (
                <p className="text-sm text-[#334155] leading-relaxed lg:text-right max-w-md">
                  {header.description}
                </p>
              )}
              <Link
                to="/academics"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#091326] border-b border-[#AD8944] pb-1 hover:text-[#1B4B3A] transition-colors shrink-0"
              >
                <span>Full Curriculum Directory</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Asymmetrical Directory + Editorial Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12 items-start">
          {/* Left 5 Columns: Interactive Program Index */}
          <div className="lg:col-span-5 border-t border-[#0F1E36]/15">
            {programs.map((prog, idx) => {
              const isSelected = idx === selectedIndex
              const roman = prog.code || ROMAN_CODES[idx] || String(idx + 1)
              return (
                <button
                  key={prog.id || idx}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`w-full text-left py-6 px-4 sm:px-5 border-b border-[#0F1E36]/15 border-l-2 transition-all cursor-pointer flex items-start justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#FBF9F4] border-l-[#AD8944]'
                      : 'border-l-transparent hover:bg-[#FBF9F4]/60'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`font-editorial text-xl italic mt-0.5 w-7 shrink-0 ${
                        isSelected ? 'text-[#8D6E32]' : 'text-[#64748B]'
                      }`}
                    >
                      {roman}.
                    </span>
                    <div>
                      <h3
                        className={`font-editorial text-2xl font-medium leading-snug transition-colors ${
                          isSelected ? 'text-[#091326]' : 'text-[#182B4B]'
                        }`}
                      >
                        {prog.level}
                      </h3>
                      {prog.subtitle && (
                        <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#64748B] mt-1">
                          {prog.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 mt-2 transition-transform ${
                      isSelected ? 'text-[#AD8944] translate-x-1' : 'text-[#64748B]/50'
                    }`}
                  />
                </button>
              )
            })}

            {/* Institutional Note below Directory */}
            <div className="mt-6 p-5 bg-[#091326] text-[#FBF9F4] border border-[#AD8944]/30 space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#C8A45D]">
                National Examination Board (NEB)
              </div>
              <p className="text-xs text-[#E5DCC9]/80 leading-relaxed">
                Morning and day academic schedules are structured with laboratory practicals, periodic assessments, and entrance guidance.
              </p>
            </div>
          </div>

          {/* Right 7 Columns: Active Program Showcase */}
          <div className="lg:col-span-7 bg-[#FBF9F4] border border-[#0F1E36]/15 p-6 sm:p-8 lg:p-10 space-y-7">
            <div className="relative aspect-[16/10] overflow-hidden border border-[#0F1E36]/12 bg-[#091326] group">
              {activeImage ? (
                <img
                  src={activeImage}
                  alt={activeProgram.level}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8A45D]">
                    {activeProgram.subtitle || 'Academic Pathway'}
                  </span>
                  <span className="font-editorial text-3xl text-[#FBF9F4]">
                    {activeProgram.level}
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0F1E36]/12 pb-3">
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#1B4B3A] font-medium">
                  Pathway {activeProgram.code || ROMAN_CODES[selectedIndex] || selectedIndex + 1} · NEB Track
                </span>
                {activeProgram.subtitle && (
                  <span className="text-[11px] font-mono text-[#64748B]">
                    {activeProgram.subtitle}
                  </span>
                )}
              </div>

              <h3 className="font-editorial text-3xl sm:text-[2.2rem] font-medium text-[#091326] leading-tight">
                {activeProgram.level}
              </h3>

              <p className="text-sm sm:text-[0.98rem] text-[#334155] leading-[1.75]">
                {activeProgram.description}
              </p>

              {activeProgram.features && activeProgram.features.length > 0 && (
                <div className="pt-3 border-t border-[#0F1E36]/12 space-y-3">
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#8D6E32]">
                    Curriculum &amp; Laboratory Highlights
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {activeProgram.features.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#182B4B]"
                      >
                        <Check className="w-4 h-4 text-[#1B4B3A] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeSubNavs.length > 0 && (
                <div className="pt-3 border-t border-[#0F1E36]/12 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#64748B] mr-1">
                    Resources:
                  </span>
                  {activeSubNavs.map((sub) => {
                    const sSlug = slugifyText(sub.slug || sub.type)
                    return (
                      <Link
                        key={sub.id || sSlug}
                        to={getProgramPath(activeProgram, sSlug)}
                        className="px-3 py-1 bg-[#F3EDE0] border border-[#0F1E36]/18 hover:border-[#AD8944] text-[11px] font-mono text-[#091326] transition-colors"
                      >
                        {sub.label}
                      </Link>
                    )
                  })}
                </div>
              )}

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  to={activeProgramPath}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#0F1E36] hover:bg-[#1B4B3A] text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>Explore {activeProgram.level}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C8A45D]" />
                </Link>
                <Link
                  to="/admissions"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-[#0F1E36]/25 hover:border-[#0F1E36] text-[#091326] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>Apply for Stream</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
