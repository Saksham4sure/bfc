import { COLLEGE_INFO } from '../../../utils/constants'
import Reveal from '../../common/Reveal'

export default function StatisticsLedgerSection({ stats = [] }) {
  if (!stats || stats.length === 0) return null

  return (
    <section className="bg-[#091326] text-[#FBF9F4] py-20 sm:py-24 border-y border-[#AD8944]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Editorial Thesis */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-[#FBF9F4]/12">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8A45D]">
                <span>04</span>
                <span className="w-8 h-px bg-[#C8A45D]/70"></span>
                <span>Institutional Record</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.9rem] font-medium text-[#FBF9F4] leading-[1.1]">
                Enduring Standards Measured Across{' '}
                <span className="italic font-normal text-[#E2D1AC]">Cohorts &amp; Disciplines</span>
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2">
              {[
                `Est. ${COLLEGE_INFO.establishedBS}`,
                'NEB Affiliated',
                'Grades 1–10 & +2',
                'Satdobato, Lalitpur',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-[2px] border border-[#FBF9F4]/15 bg-[#0F1E36] text-[11px] font-mono uppercase tracking-[0.14em] text-[#E5DCC9]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Architectural Ruled Tabular Ledger */}
        <Reveal delay={80}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#FBF9F4]/15">
            {stats.map((stat, idx) => (
              <div
                key={stat.id || idx}
                className="p-8 sm:p-10 border-r border-b border-[#FBF9F4]/15 flex flex-col justify-between gap-6 hover:bg-[#0F1E36]/75 transition-colors"
              >
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#E5DCC9]/45">
                  <span>Metric {String(idx + 1).padStart(2, '0')}</span>
                  <span className="w-1.5 h-1.5 bg-[#C8A45D]"></span>
                </div>

                <div>
                  <div className="font-editorial text-5xl sm:text-6xl font-medium text-[#C8A45D] tracking-tight tabular-nums leading-none">
                    {stat.number}
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF9F4]/90 mt-4">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
