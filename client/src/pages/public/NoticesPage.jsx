import { useState } from 'react'
import { Bell, FileText, Search, Calendar as CalendarIcon } from 'lucide-react'
import { useCMS } from '../../context/CMSContext'
import EventsCalendarView from '../../components/features/events/EventsCalendarView'

export default function NoticesPage() {
  const { cms } = useCMS()
  const noticesData = cms.notices || {}
  const noticesList = noticesData.items || []

  const [activeTab, setActiveTab] = useState('calendar')
  const [searchTerm, setSearchTerm] = useState('')

  const filtered = noticesList.filter(
    (n) =>
      n.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.content?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="bg-[#FBF9F4]">
      {/* Masthead */}
      <section className="bg-[#091326] text-[#FBF9F4] py-20 sm:py-24 border-b border-[#AD8944]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8A45D]">
              <span>Official Dispatch</span>
              <span className="w-8 h-px bg-[#C8A45D]/70"></span>
              <span>Academic Year 2026/2027</span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-medium text-[#FBF9F4] tracking-[-0.015em] leading-[1.06]">
              Notices &amp; Events Calendar
            </h1>
            <p className="text-sm sm:text-base text-[#E5DCC9]/80 max-w-xl leading-[1.7]">
              Official circulars, terminal examination schedules, and interactive academic calendar dates.
            </p>
          </div>

          <div className="flex items-center bg-[#0F1E36] border border-[#FBF9F4]/15 p-1 self-start md:self-auto">
            <button
              onClick={() => setActiveTab('calendar')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                activeTab === 'calendar'
                  ? 'bg-[#C8A45D] text-[#091326] font-semibold'
                  : 'text-[#E5DCC9]/80 hover:text-[#FBF9F4]'
              }`}
            >
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>Calendar</span>
            </button>
            <button
              onClick={() => setActiveTab('notices')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                activeTab === 'notices'
                  ? 'bg-[#C8A45D] text-[#091326] font-semibold'
                  : 'text-[#E5DCC9]/80 hover:text-[#FBF9F4]'
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
              <span>Notices ({noticesList.length})</span>
            </button>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {activeTab === 'calendar' && <EventsCalendarView />}

          {activeTab === 'notices' && (
            <div className="max-w-5xl mx-auto space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#0F1E36]/15 pb-5">
                <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#091326]">
                  Official Circulars Bulletin
                </h2>
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 absolute left-3.5 top-3 text-[#64748B]" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search notices..."
                    className="w-full pl-10 pr-4 py-2.5 bg-[#F3EDE0]/60 border border-[#0F1E36]/20 rounded-[2px] text-xs focus:outline-none focus:border-[#0F1E36]"
                  />
                </div>
              </div>

              {filtered.length === 0 ? (
                <div className="bg-[#F3EDE0]/60 p-12 text-center border border-[#0F1E36]/15 text-[#64748B] text-sm">
                  No notices found matching your search.
                </div>
              ) : (
                <div className="divide-y divide-[#0F1E36]/15 border-b border-[#0F1E36]/15">
                  {filtered.map((item) => (
                    <article
                      key={item.id}
                      className="py-7 flex flex-col md:flex-row md:items-center justify-between gap-6"
                    >
                      <div className="space-y-2 max-w-3xl">
                        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
                          <span className="text-[#64748B]">{item.createdAt}</span>
                          <span className="text-[#0F1E36]/25">·</span>
                          <span className="uppercase tracking-[0.16em] text-[#8D6E32] font-medium">
                            {item.category || 'General'}
                          </span>
                          {item.important && (
                            <span className="px-2 py-0.5 bg-[#1B4B3A] text-[#FBF9F4] text-[10px] uppercase tracking-[0.16em]">
                              Priority
                            </span>
                          )}
                        </div>
                        <h3 className="font-editorial text-2xl font-medium text-[#091326]">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#334155] leading-[1.7]">{item.content}</p>
                      </div>

                      {item.fileUrl && (
                        <a
                          href={item.fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] border border-[#0F1E36]/25 hover:bg-[#0F1E36] hover:text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.12em] shrink-0 transition-colors"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Download PDF</span>
                        </a>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
