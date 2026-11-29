import { useState, useMemo, useEffect } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  X,
  ExternalLink,
  Calendar as CalendarIcon,
} from 'lucide-react'
import { useCMS } from '../../../context/CMSContext'

const CATEGORY_STYLES = {
  Academic: {
    dot: 'bg-[#0F1E36]',
    tag: 'bg-[#0F1E36]/8 text-[#0F1E36] border-[#0F1E36]/20',
    chip: 'bg-[#F3EDE0] text-[#0F1E36] border-[#0F1E36]/20',
  },
  Examination: {
    dot: 'bg-[#8D6E32]',
    tag: 'bg-[#E2D1AC]/40 text-[#8D6E32] border-[#AD8944]/40',
    chip: 'bg-[#E2D1AC]/35 text-[#091326] border-[#AD8944]/40',
  },
  Sports: {
    dot: 'bg-[#1B4B3A]',
    tag: 'bg-[#E5EFEA] text-[#133529] border-[#1B4B3A]/30',
    chip: 'bg-[#E5EFEA] text-[#133529] border-[#1B4B3A]/30',
  },
  Events: {
    dot: 'bg-[#233B63]',
    tag: 'bg-[#0F1E36]/10 text-[#182B4B] border-[#182B4B]/25',
    chip: 'bg-[#F3EDE0] text-[#182B4B] border-[#182B4B]/25',
  },
  Holiday: {
    dot: 'bg-[#AD8944]',
    tag: 'bg-[#F3EDE0] text-[#8D6E32] border-[#AD8944]/35',
    chip: 'bg-[#F3EDE0] text-[#8D6E32] border-[#AD8944]/35',
  },
}

export default function EventsCalendarView() {
  const { cms } = useCMS()

  const today = new Date()
  const [currentYear, setCurrentYear] = useState(today.getFullYear())
  const [currentMonth, setCurrentMonth] = useState(today.getMonth())
  const [selectedDateModal, setSelectedDateModal] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('All')

  const rawEvents = cms.notices?.events || []

  const calendarEvents = useMemo(() => {
    const list = [...rawEvents]
    const defaultList = [
      {
        id: 'ev-1',
        title: 'Terminal Examination Routine & Admit Cards Distribution',
        category: 'Examination',
        date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-08`,
        timeRange: '10:00 AM - 01:00 PM',
        location: 'Department Desks & Exam Cell',
        description: 'Students of Grade XI & XII verify exam routines and collect admit cards.',
      },
      {
        id: 'ev-2',
        title: 'Science & Robotics Project Exhibition',
        category: 'Academic',
        date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-12`,
        timeRange: '11:00 AM - 03:00 PM',
        location: 'Auditorium Hall A & Labs',
        description: 'Interactive STEM exhibits, laboratory demonstrations, and faculty evaluations.',
      },
      {
        id: 'ev-3',
        title: 'Inter-College Basketball & Athletic Meet',
        category: 'Sports',
        date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-16`,
        timeRange: '08:30 AM - 04:00 PM',
        location: 'Campus Courtyard & Sports Grounds',
        description: 'Annual track, field, and court tournament.',
      },
      {
        id: 'ev-4',
        title: 'Parent–Faculty Academic Consultation',
        category: 'Academic',
        date: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-20`,
        timeRange: '09:00 AM - 02:00 PM',
        location: 'Classroom Block 2',
        description: 'One-on-one consultations covering student progress and exam readiness.',
      },
    ]
    return list.length >= 4 ? list : defaultList
  }, [rawEvents, currentYear, currentMonth])

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear((y) => y - 1)
    } else {
      setCurrentMonth((m) => m - 1)
    }
  }

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear((y) => y + 1)
    } else {
      setCurrentMonth((m) => m + 1)
    }
  }

  const goToToday = () => {
    setCurrentYear(today.getFullYear())
    setCurrentMonth(today.getMonth())
  }

  const monthName = new Date(currentYear, currentMonth, 1).toLocaleString('default', {
    month: 'long',
  })
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay()
  const startOffset = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()

  const calendarCells = useMemo(() => {
    const cells = []
    for (let i = 0; i < startOffset; i++) {
      cells.push({ isCurrentMonth: false, dayNumber: null })
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(
        d
      ).padStart(2, '0')}`
      const isToday =
        today.getFullYear() === currentYear &&
        today.getMonth() === currentMonth &&
        today.getDate() === d
      const dayEvents = calendarEvents.filter((ev) => {
        if (!ev.date) return false
        return ev.date === dateStr || ev.date.endsWith(`-${String(d).padStart(2, '0')}`)
      })
      cells.push({
        isCurrentMonth: true,
        dayNumber: d,
        dateStr,
        isToday,
        events: dayEvents,
      })
    }
    return cells
  }, [currentYear, currentMonth, startOffset, daysInMonth, calendarEvents, today])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedDateModal(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleDateClick = (cell) => {
    if (!cell.isCurrentMonth || !cell.dayNumber) return
    setSelectedDateModal({
      dayNumber: cell.dayNumber,
      monthName,
      year: currentYear,
      dateStr: cell.dateStr,
      events: cell.events || [],
    })
  }

  const handleGoogleCalendarSync = (event) => {
    const title = encodeURIComponent(event.title)
    const details = encodeURIComponent(event.description || 'Bright Future College Event')
    const location = encodeURIComponent(event.location || 'Satdobato, Lalitpur')
    window.open(
      `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`,
      '_blank'
    )
  }

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Editorial Calendar Masthead */}
      <div className="bg-[#F3EDE0]/80 p-6 border border-[#0F1E36]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 bg-[#091326] text-[#C8A45D] flex items-center justify-center shrink-0">
            <CalendarIcon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#091326] leading-none">
              {monthName} {currentYear}
            </h2>
            <p className="text-xs text-[#64748B] mt-1">
              Select any date to inspect scheduled campus events.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={goToToday}
            className="px-3.5 py-2 border border-[#0F1E36]/20 bg-[#FBF9F4] text-xs font-mono uppercase tracking-[0.12em] text-[#091326] hover:bg-[#091326] hover:text-[#FBF9F4] transition-colors cursor-pointer"
          >
            Today
          </button>
          <div className="flex items-center border border-[#0F1E36]/20 bg-[#FBF9F4]">
            <button
              onClick={prevMonth}
              className="p-2 hover:bg-[#F3EDE0] text-[#091326] transition-colors cursor-pointer"
              aria-label="Previous Month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="w-px h-4 bg-[#0F1E36]/15"></span>
            <button
              onClick={nextMonth}
              className="p-2 hover:bg-[#F3EDE0] text-[#091326] transition-colors cursor-pointer"
              aria-label="Next Month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {['All', 'Examination', 'Academic', 'Sports', 'Events', 'Holiday'].map((cat) => {
          const isSelected = selectedCategory === cat
          const style = CATEGORY_STYLES[cat]
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 border transition-colors cursor-pointer text-[11px] font-mono uppercase tracking-[0.12em] ${
                isSelected
                  ? 'bg-[#091326] border-[#091326] text-[#FBF9F4]'
                  : 'bg-[#FBF9F4] border-[#0F1E36]/18 text-[#334155] hover:border-[#0F1E36]'
              }`}
            >
              {style && <span className={`w-1.5 h-1.5 ${style.dot}`}></span>}
              <span>{cat}</span>
            </button>
          )
        })}
      </div>

      {/* Calendar Grid */}
      <div className="bg-[#FBF9F4] border border-[#0F1E36]/18 overflow-hidden">
        <div className="grid grid-cols-7 border-b border-[#0F1E36]/15 bg-[#091326] text-center text-[11px] font-mono uppercase tracking-[0.16em] text-[#C8A45D] py-3">
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
          <span>Sun</span>
        </div>

        <div className="grid grid-cols-7 divide-x divide-y divide-[#0F1E36]/12 text-xs">
          {calendarCells.map((cell, idx) => {
            if (!cell.isCurrentMonth) {
              return <div key={idx} className="min-h-[92px] sm:min-h-[112px] bg-[#F3EDE0]/35 p-2" />
            }

            const displayEvents =
              selectedCategory === 'All'
                ? cell.events
                : cell.events.filter((ev) => ev.category === selectedCategory)

            return (
              <div
                key={idx}
                onClick={() => handleDateClick(cell)}
                className={`min-h-[92px] sm:min-h-[112px] p-2 flex flex-col justify-between transition-colors cursor-pointer group ${
                  cell.isToday
                    ? 'bg-[#F3EDE0]'
                    : 'bg-[#FBF9F4] hover:bg-[#F3EDE0]/55'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center justify-center w-6 h-6 text-xs font-mono ${
                      cell.isToday
                        ? 'bg-[#091326] text-[#C8A45D] font-semibold'
                        : 'text-[#091326]'
                    }`}
                  >
                    {cell.dayNumber}
                  </span>
                  {displayEvents.length > 0 && (
                    <span className="w-1.5 h-1.5 bg-[#AD8944]"></span>
                  )}
                </div>

                <div className="space-y-1 my-1 overflow-hidden">
                  {displayEvents.slice(0, 2).map((ev) => {
                    const style = CATEGORY_STYLES[ev.category] || CATEGORY_STYLES.Events
                    return (
                      <div
                        key={ev.id}
                        className={`px-1.5 py-0.5 text-[10px] font-medium truncate border ${style.chip}`}
                      >
                        {ev.title}
                      </div>
                    )
                  })}
                  {displayEvents.length > 2 && (
                    <div className="text-[10px] text-[#64748B] font-mono pl-1">
                      +{displayEvents.length - 2} more
                    </div>
                  )}
                </div>

                <div className="text-[10px] font-mono text-[#8D6E32] opacity-0 group-hover:opacity-100 transition-opacity">
                  Inspect &rarr;
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Date Modal */}
      {selectedDateModal && (
        <div
          onClick={() => setSelectedDateModal(null)}
          className="fixed inset-0 bg-[#091326]/70 backdrop-blur-[2px] flex items-center justify-center p-4 z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FBF9F4] max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#AD8944]/40 space-y-5"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#0F1E36]/15">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
                  Campus Schedule
                </span>
                <h3 className="font-editorial text-2xl font-medium text-[#091326]">
                  {selectedDateModal.monthName} {selectedDateModal.dayNumber}, {selectedDateModal.year}
                </h3>
              </div>
              <button
                onClick={() => setSelectedDateModal(null)}
                className="p-1.5 text-[#64748B] hover:text-[#091326] border border-[#0F1E36]/15 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 max-h-[380px] overflow-y-auto custom-scrollbar pr-1">
              {selectedDateModal.events && selectedDateModal.events.length > 0 ? (
                selectedDateModal.events.map((ev) => {
                  const style = CATEGORY_STYLES[ev.category] || CATEGORY_STYLES.Events
                  return (
                    <div
                      key={ev.id}
                      className="p-4 bg-[#F3EDE0]/65 border border-[#0F1E36]/15 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-block px-2.5 py-0.5 text-[10px] font-mono uppercase border ${style.tag}`}
                        >
                          {ev.category}
                        </span>
                        <div className="text-xs font-mono text-[#64748B] flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#AD8944]" />
                          <span>{ev.timeRange || 'All Day'}</span>
                        </div>
                      </div>

                      <h4 className="font-editorial text-xl font-medium text-[#091326] leading-snug">
                        {ev.title}
                      </h4>

                      {ev.location && (
                        <div className="flex items-center gap-1.5 text-xs text-[#334155]">
                          <MapPin className="w-3.5 h-3.5 text-[#1B4B3A] shrink-0" />
                          <span>{ev.location}</span>
                        </div>
                      )}

                      {ev.description && (
                        <p className="text-xs text-[#334155] leading-relaxed pt-2 border-t border-[#0F1E36]/10">
                          {ev.description}
                        </p>
                      )}

                      <div className="pt-1 flex justify-end">
                        <button
                          onClick={() => handleGoogleCalendarSync(ev)}
                          className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-[0.12em] text-[#091326] hover:text-[#1B4B3A] cursor-pointer"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Add to Google Calendar</span>
                        </button>
                      </div>
                    </div>
                  )
                })
              ) : (
                <div className="py-8 text-center text-[#64748B] space-y-2">
                  <CalendarIcon className="w-6 h-6 mx-auto text-[#AD8944]" />
                  <div className="text-sm font-medium text-[#091326]">
                    No special events scheduled on this date.
                  </div>
                  <p className="text-xs max-w-xs mx-auto">
                    Regular classes and laboratory practicals proceed according to standard schedule.
                  </p>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[#0F1E36]/15 flex justify-end">
              <button
                onClick={() => setSelectedDateModal(null)}
                className="px-5 py-2 bg-[#091326] hover:bg-[#1B4B3A] text-[#FBF9F4] text-xs font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
