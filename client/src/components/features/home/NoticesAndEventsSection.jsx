import { Link } from 'react-router-dom'
import { ArrowRight, Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react'
import { useCMS } from '../../../context/CMSContext'
import Reveal from '../../common/Reveal'
import OptionalImage from '../../common/OptionalImage'
import { parseAdDateString, adToBs } from '../../../utils/nepaliDate'
import { getCategoryStyle, normalizeEventCategory } from '../../../utils/calendarCategories'

function formatEventDate(dateStr = '') {
  const parsed = parseAdDateString(dateStr)
  if (!parsed) {
    return { month: 'TBD', day: '--', bs: null }
  }
  return {
    month: parsed.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
    day: String(parsed.getDate()).padStart(2, '0'),
    bs: adToBs(parsed),
  }
}

export default function NoticesAndEventsSection() {
  const { cms } = useCMS()
  const homeNotices = cms.home?.noticesSection || {}
  const noticesData = cms.notices || {}
  const maxDisplay = homeNotices.maxDisplay || 3
  const latestNotices = (noticesData.items || []).slice(0, maxDisplay)
  const upcomingEvents = (noticesData.events || []).slice(0, 4)

  return (
    <section className="py-20 sm:py-28 bg-[#FBF9F4] border-b border-[#0F1E36]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Masthead */}
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#0F1E36]/15">
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
                <span>07</span>
                <span className="w-8 h-px bg-[#AD8944]"></span>
                <span>{homeNotices.badge || 'Official Dispatch'}</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.9rem] font-medium text-[#091326] tracking-[-0.015em] leading-[1.08]">
                {homeNotices.title || 'Notices, Circulars & Academic Events'}
              </h2>
            </div>

            <Link
              to="/notices"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#091326] border-b border-[#AD8944] pb-1 hover:text-[#1B4B3A] transition-colors self-start sm:self-auto"
            >
              <span>{homeNotices.viewAllText || 'View full bulletin & calendar'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>

        {/* Asymmetrical Broadsheet Dispatch: Left Notices (7 cols) + Right Events Ledger (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10">
          {/* Official Notices Broadsheet List */}
          <Reveal className="lg:col-span-7">
            <div className="flex items-center justify-between pb-4 border-b border-[#0F1E36]/12">
              <h3 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#64748B]">
                Recent Circulars &amp; Bulletins
              </h3>
              <span className="text-[11px] font-mono text-[#64748B]">
                {latestNotices.length} Published
              </span>
            </div>

            <div className="divide-y divide-[#0F1E36]/12">
              {latestNotices.length === 0 ? (
                <div className="py-10 text-xs sm:text-sm text-[#64748B]">
                  No official circulars have been published yet.
                </div>
              ) : (
                latestNotices.map((item, idx) => (
                  <article
                    key={item.id || idx}
                    className="py-7 group flex flex-col gap-3"
                  >
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
                      <span className="text-[#64748B]">{item.createdAt}</span>
                      <span className="text-[#0F1E36]/25">·</span>
                      <span className="uppercase tracking-[0.14em] text-[#8D6E32] font-medium">
                        {item.category || 'General'}
                      </span>
                      {item.important && (
                        <span className="px-2 py-0.5 bg-[#1B4B3A] text-[#FBF9F4] text-[10px] uppercase tracking-[0.16em]">
                          Priority
                        </span>
                      )}
                    </div>

                    <h4 className="font-editorial text-2xl sm:text-[1.7rem] font-medium text-[#091326] group-hover:text-[#1B4B3A] transition-colors leading-snug">
                      <Link to="/notices">{item.title}</Link>
                    </h4>

                    <p className="text-xs sm:text-sm text-[#334155] leading-[1.7] line-clamp-2">
                      {item.content}
                    </p>

                    <div>
                      <Link
                        to="/notices"
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#091326] hover:text-[#AD8944] transition-colors"
                      >
                        <span>Read Circular</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </article>
                ))
              )}
            </div>
          </Reveal>

          {/* Upcoming Academic Calendar Ledger */}
          <Reveal delay={90} className="lg:col-span-5">
            <div className="bg-[#091326] text-[#FBF9F4] border border-[#AD8944]/30">
              <div className="px-6 py-5 border-b border-[#FBF9F4]/12 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <CalendarIcon className="w-4 h-4 text-[#C8A45D]" />
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8A45D]">
                    Upcoming Campus Calendar
                  </span>
                </div>
                <Link
                  to="/notices"
                  className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#E5DCC9]/70 hover:text-[#FBF9F4]"
                >
                  Full Grid &rarr;
                </Link>
              </div>

              <div className="divide-y divide-[#FBF9F4]/10">
                {upcomingEvents.length === 0 ? (
                  <div className="p-6 text-xs text-[#E5DCC9]/65">
                    No upcoming campus events scheduled.
                  </div>
                ) : (
                  upcomingEvents.map((ev, idx) => {
                    const { month, day, bs } = formatEventDate(ev.date)
                    const categoryLabel = normalizeEventCategory(ev.category)
                    const style = getCategoryStyle(categoryLabel)
                    return (
                      <div
                        key={ev.id || idx}
                        className="p-5 sm:px-6 flex items-start gap-4 hover:bg-[#0F1E36]/75 transition-colors"
                      >
                        <div className={`w-12 shrink-0 border text-center py-1.5 ${style.darkDateBox}`}>
                          <span className="block text-[9px] font-mono uppercase tracking-[0.16em] text-[#C8A45D]">
                            {month}
                          </span>
                          <span className="block font-editorial text-2xl font-medium text-[#FBF9F4] leading-none mt-0.5">
                            {day}
                          </span>
                          {bs && (
                            <span className="block text-[9px] text-[#E5DCC9]/80 mt-0.5 leading-none">
                              {bs.dayNp} {bs.monthNameNp}
                            </span>
                          )}
                        </div>

                        <div className="space-y-1.5 min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2 py-0.5 border text-[9px] font-mono uppercase tracking-[0.14em] ${style.darkBadge}`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                              {categoryLabel}
                            </span>
                            {bs && (
                              <span className="text-[11px] text-[#E5DCC9]/70">
                                {bs.formattedNp} ({bs.formattedEn})
                              </span>
                            )}
                          </div>
                          <h4 className="text-sm font-semibold text-[#FBF9F4] leading-snug">
                            {ev.title}
                          </h4>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#E5DCC9]/70">
                            {ev.timeRange && (
                              <span className="inline-flex items-center gap-1 font-mono">
                                <Clock className="w-3 h-3 text-[#C8A45D]" />
                                {ev.timeRange}
                              </span>
                            )}
                            {ev.location && (
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-[#C8A45D]" />
                                {ev.location}
                              </span>
                            )}
                          </div>
                        </div>

                        <OptionalImage
                          src={ev.imageUrl}
                          alt={ev.title || 'Event image'}
                          className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 overflow-hidden border border-[#FBF9F4]/20 bg-[#0F1E36]"
                          imgClassName="w-full h-full object-cover"
                        />
                      </div>
                    )
                  })
                )}
              </div>

              <div className="px-6 py-4 bg-[#0F1E36] border-t border-[#FBF9F4]/12">
                <Link
                  to="/notices"
                  className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#C8A45D] hover:text-[#FBF9F4] transition-colors"
                >
                  <span>Explore Interactive Events Calendar</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
