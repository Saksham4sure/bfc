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
import OptionalImage from '../../common/OptionalImage'
import {
  MIN_BS_YEAR,
  MAX_BS_YEAR,
  NEPALI_MONTHS_EN,
  NEPALI_MONTHS_NP,
  WEEKDAYS,
  toNepaliDigits,
  formatAdDateKey,
  normalizeEventDateKey,
  adToBs,
  bsToAd,
  getDaysInBsMonth,
  getBsSpanForAdMonth,
  getAdSpanForBsMonth,
} from '../../../utils/nepaliDate'
import {
  CALENDAR_CATEGORY_ORDER,
  CATEGORY_STYLES,
  getCategoryStyle,
  getPrimaryCategoryForEvents,
  getUniqueCategoriesForEvents,
} from '../../../utils/calendarCategories'

function buildGoogleCalendarUrl(event, dateStr) {
  const title = encodeURIComponent(event.title || 'Campus Event')
  const details = encodeURIComponent(event.description || 'Bright Future College Event')
  const location = encodeURIComponent(event.location || 'Satdobato, Lalitpur')
  const compactDate = dateStr ? dateStr.replace(/-/g, '') : ''

  let datesParam = ''
  if (compactDate && /^\d{8}$/.test(compactDate)) {
    const year = Number(compactDate.slice(0, 4))
    const month = Number(compactDate.slice(4, 6)) - 1
    const day = Number(compactDate.slice(6, 8))
    const nextDay = new Date(year, month, day + 1)
    const nextCompact = `${nextDay.getFullYear()}${String(nextDay.getMonth() + 1).padStart(
      2,
      '0'
    )}${String(nextDay.getDate()).padStart(2, '0')}`
    datesParam = `&dates=${compactDate}/${nextCompact}`
  }

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}${datesParam}`
}

export default function EventsCalendarView() {
  const { cms } = useCMS()

  const [todayInfo] = useState(() => {
    const now = new Date()
    const adYear = now.getFullYear()
    const adMonth = now.getMonth()
    const adDay = now.getDate()
    return {
      adYear,
      adMonth,
      adDay,
      dateStr: formatAdDateKey(adYear, adMonth, adDay),
      bs: adToBs(adYear, adMonth, adDay),
    }
  })

  const [calendarSystem, setCalendarSystem] = useState('AD')
  const [adYear, setAdYear] = useState(todayInfo.adYear)
  const [adMonth, setAdMonth] = useState(todayInfo.adMonth)
  const [bsYear, setBsYear] = useState(todayInfo.bs?.year || 2083)
  const [bsMonth, setBsMonth] = useState(todayInfo.bs?.monthIndex ?? 0)
  const [selectedDateModal, setSelectedDateModal] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('All')

  const rawEvents = cms.notices?.events

  const eventsByDate = useMemo(() => {
    const map = {}
    const list = Array.isArray(rawEvents) ? rawEvents : []
    for (const ev of list) {
      const dateKey = normalizeEventDateKey(ev?.date)
      if (!dateKey) continue
      const normalizedCategory = getCategoryStyle(ev?.category).label
      const enriched = { ...ev, normalizedCategory, dateKey }
      if (!map[dateKey]) map[dateKey] = []
      map[dateKey].push(enriched)
    }
    return map
  }, [rawEvents])

  const handleSwitchSystem = (nextSystem) => {
    if (nextSystem === calendarSystem) return

    if (nextSystem === 'BS') {
      if (todayInfo.bs && adYear === todayInfo.adYear && adMonth === todayInfo.adMonth) {
        setBsYear(todayInfo.bs.year)
        setBsMonth(todayInfo.bs.monthIndex)
      } else {
        const midBs = adToBs(adYear, adMonth, 15)
        if (midBs) {
          setBsYear(midBs.year)
          setBsMonth(midBs.monthIndex)
        } else if (adYear < 1944) {
          setBsYear(MIN_BS_YEAR)
          setBsMonth(0)
        } else {
          setBsYear(MAX_BS_YEAR)
          setBsMonth(11)
        }
      }
      setCalendarSystem('BS')
      return
    }

    if (todayInfo.bs && bsYear === todayInfo.bs.year && bsMonth === todayInfo.bs.monthIndex) {
      setAdYear(todayInfo.adYear)
      setAdMonth(todayInfo.adMonth)
    } else {
      const midAd = bsToAd(bsYear, bsMonth, 15)
      if (midAd) {
        setAdYear(midAd.year)
        setAdMonth(midAd.monthIndex)
      }
    }
    setCalendarSystem('AD')
  }

  const prevMonth = () => {
    if (calendarSystem === 'BS') {
      if (bsMonth === 0) {
        if (bsYear <= MIN_BS_YEAR) return
        setBsYear((y) => y - 1)
        setBsMonth(11)
      } else {
        setBsMonth((m) => m - 1)
      }
      return
    }

    if (adMonth === 0) {
      setAdMonth(11)
      setAdYear((y) => y - 1)
    } else {
      setAdMonth((m) => m - 1)
    }
  }

  const nextMonth = () => {
    if (calendarSystem === 'BS') {
      if (bsMonth === 11) {
        if (bsYear >= MAX_BS_YEAR) return
        setBsYear((y) => y + 1)
        setBsMonth(0)
      } else {
        setBsMonth((m) => m + 1)
      }
      return
    }

    if (adMonth === 11) {
      setAdMonth(0)
      setAdYear((y) => y + 1)
    } else {
      setAdMonth((m) => m + 1)
    }
  }

  const goToToday = () => {
    setAdYear(todayInfo.adYear)
    setAdMonth(todayInfo.adMonth)
    if (todayInfo.bs) {
      setBsYear(todayInfo.bs.year)
      setBsMonth(todayInfo.bs.monthIndex)
    }
  }

  const canGoPrev = calendarSystem === 'AD' || bsYear > MIN_BS_YEAR || bsMonth > 0
  const canGoNext = calendarSystem === 'AD' || bsYear < MAX_BS_YEAR || bsMonth < 11

  const adMonthName = useMemo(
    () => new Date(adYear, adMonth, 1).toLocaleString('en-US', { month: 'long' }),
    [adYear, adMonth]
  )
  const adMonthShort = useMemo(
    () => new Date(adYear, adMonth, 1).toLocaleString('en-US', { month: 'short' }),
    [adYear, adMonth]
  )

  const headerInfo = useMemo(() => {
    if (calendarSystem === 'BS') {
      const bsMonthEn = NEPALI_MONTHS_EN[bsMonth]
      const bsMonthNp = NEPALI_MONTHS_NP[bsMonth]
      const adSpan = getAdSpanForBsMonth(bsYear, bsMonth)
      return {
        primaryTitle: `${bsMonthNp} ${toNepaliDigits(bsYear)} · ${bsMonthEn} ${bsYear} BS`,
        secondaryTitle: adSpan ? adSpan.labelEn : '',
      }
    }

    const bsSpan = getBsSpanForAdMonth(adYear, adMonth)
    return {
      primaryTitle: `${adMonthName} ${adYear}`,
      secondaryTitle: bsSpan ? `${bsSpan.labelNp} · ${bsSpan.labelEn}` : 'Nepali (BS) outside 2000–2090 range',
    }
  }, [calendarSystem, adYear, adMonth, adMonthName, bsYear, bsMonth])

  const calendarCells = useMemo(() => {
    const cells = []

    if (calendarSystem === 'BS') {
      const daysInBs = getDaysInBsMonth(bsYear, bsMonth) || 30
      const firstAd = bsToAd(bsYear, bsMonth, 1)
      const startOffset = firstAd ? firstAd.dayOfWeek : 0

      for (let i = 0; i < startOffset; i++) {
        cells.push({ isCurrentMonth: false })
      }

      for (let d = 1; d <= daysInBs; d++) {
        const adInfo = bsToAd(bsYear, bsMonth, d)
        const bsInfo = adInfo ? adToBs(adInfo.year, adInfo.monthIndex, adInfo.day) : null
        const dateStr = adInfo?.dateStr || ''
        const dayOfWeek = adInfo?.dayOfWeek ?? (startOffset + d - 1) % 7
        cells.push({
          isCurrentMonth: true,
          dateStr,
          adYear: adInfo?.year,
          adMonth: adInfo?.monthIndex,
          adDay: adInfo?.day,
          adMonthShort: adInfo?.monthShortEn || '',
          adMonthLong: adInfo?.monthNameEn || '',
          bs: bsInfo,
          dayOfWeek,
          isSaturday: dayOfWeek === 6,
          isToday: dateStr === todayInfo.dateStr,
          events: dateStr ? eventsByDate[dateStr] || [] : [],
        })
      }
    } else {
      const startOffset = new Date(adYear, adMonth, 1).getDay()
      const daysInAd = new Date(adYear, adMonth + 1, 0).getDate()

      for (let i = 0; i < startOffset; i++) {
        cells.push({ isCurrentMonth: false })
      }

      for (let d = 1; d <= daysInAd; d++) {
        const dateStr = formatAdDateKey(adYear, adMonth, d)
        const dayOfWeek = new Date(adYear, adMonth, d).getDay()
        const bsInfo = adToBs(adYear, adMonth, d)
        cells.push({
          isCurrentMonth: true,
          dateStr,
          adYear,
          adMonth,
          adDay: d,
          adMonthShort,
          adMonthLong: adMonthName,
          bs: bsInfo,
          dayOfWeek,
          isSaturday: dayOfWeek === 6,
          isToday: dateStr === todayInfo.dateStr,
          events: eventsByDate[dateStr] || [],
        })
      }
    }

    const trailing = (7 - (cells.length % 7)) % 7
    for (let i = 0; i < trailing; i++) {
      cells.push({ isCurrentMonth: false })
    }

    return cells
  }, [
    calendarSystem,
    adYear,
    adMonth,
    adMonthShort,
    adMonthName,
    bsYear,
    bsMonth,
    todayInfo.dateStr,
    eventsByDate,
  ])

  const monthCategoryCounts = useMemo(() => {
    const counts = { All: 0 }
    for (const cat of CALENDAR_CATEGORY_ORDER) {
      counts[cat] = 0
    }
    for (const cell of calendarCells) {
      if (!cell.isCurrentMonth || !cell.events?.length) continue
      for (const ev of cell.events) {
        counts.All += 1
        const cat = ev.normalizedCategory
        counts[cat] = (counts[cat] || 0) + 1
      }
    }
    return counts
  }, [calendarCells])

  const monthEventEntries = useMemo(() => {
    const list = []
    for (const cell of calendarCells) {
      if (!cell.isCurrentMonth || !cell.events?.length) continue
      const filtered =
        selectedCategory === 'All'
          ? cell.events
          : cell.events.filter((ev) => ev.normalizedCategory === selectedCategory)

      for (const ev of filtered) {
        list.push({ cell, event: ev })
      }
    }
    return list
  }, [calendarCells, selectedCategory])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedDateModal(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleDateClick = (cell) => {
    if (!cell.isCurrentMonth || !cell.adDay) return
    const weekday = WEEKDAYS[cell.dayOfWeek] || WEEKDAYS[0]
    setSelectedDateModal({
      adLabel: `${weekday.fullEn}, ${cell.adMonthLong} ${cell.adDay}, ${cell.adYear}`,
      bsLabelNp: cell.bs ? `${cell.bs.formattedNp}, ${cell.bs.weekdayFullNp}` : null,
      bsLabelEn: cell.bs ? `${cell.bs.formattedEn}` : null,
      isSaturday: cell.isSaturday,
      isToday: cell.isToday,
      dateStr: cell.dateStr,
      events: cell.events || [],
    })
  }

  return (
    <div className="w-full max-w-5xl mx-auto space-y-5">
      {/* Editorial Calendar Masthead */}
      <div className="bg-[#F3EDE0]/85 p-5 sm:p-6 border border-[#0F1E36]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-11 h-11 bg-[#091326] text-[#C8A45D] flex items-center justify-center shrink-0">
            <CalendarIcon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#091326] leading-tight">
              {headerInfo.primaryTitle}
            </h2>
            {headerInfo.secondaryTitle && (
              <p className="text-xs sm:text-sm font-medium text-[#1B4B3A] mt-0.5">
                {headerInfo.secondaryTitle}
              </p>
            )}
            <p className="text-[11px] text-[#64748B] mt-1">
              Dual Nepali (BS) &amp; English (AD) calendar · Select any date to view scheduled events.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
          {/* Calendar System Switcher (shows both dates in both modes) */}
          <div
            className="inline-flex border border-[#0F1E36]/20 bg-[#FBF9F4] p-0.5"
            role="group"
            aria-label="Primary calendar grid mode"
          >
            <button
              type="button"
              onClick={() => handleSwitchSystem('AD')}
              className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                calendarSystem === 'AD'
                  ? 'bg-[#091326] text-[#FBF9F4] font-semibold'
                  : 'text-[#334155] hover:text-[#091326]'
              }`}
            >
              AD · English
            </button>
            <button
              type="button"
              onClick={() => handleSwitchSystem('BS')}
              className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                calendarSystem === 'BS'
                  ? 'bg-[#091326] text-[#FBF9F4] font-semibold'
                  : 'text-[#334155] hover:text-[#091326]'
              }`}
            >
              BS · नेपाली
            </button>
          </div>

          <button
            type="button"
            onClick={goToToday}
            className="px-3.5 py-2 border border-[#0F1E36]/20 bg-[#FBF9F4] text-xs font-mono uppercase tracking-[0.12em] text-[#091326] hover:bg-[#091326] hover:text-[#FBF9F4] transition-colors cursor-pointer"
          >
            Today
          </button>

          <div className="flex items-center border border-[#0F1E36]/20 bg-[#FBF9F4]">
            <button
              type="button"
              onClick={prevMonth}
              disabled={!canGoPrev}
              className="p-2 hover:bg-[#F3EDE0] disabled:opacity-35 disabled:cursor-not-allowed text-[#091326] transition-colors cursor-pointer"
              aria-label="Previous Month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="w-px h-4 bg-[#0F1E36]/15"></span>
            <button
              type="button"
              onClick={nextMonth}
              disabled={!canGoNext}
              className="p-2 hover:bg-[#F3EDE0] disabled:opacity-35 disabled:cursor-not-allowed text-[#091326] transition-colors cursor-pointer"
              aria-label="Next Month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter & Color Highlight Legend */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 border transition-colors cursor-pointer text-[11px] font-mono uppercase tracking-[0.12em] ${
              selectedCategory === 'All'
                ? 'bg-[#091326] border-[#091326] text-[#FBF9F4]'
                : 'bg-[#FBF9F4] border-[#0F1E36]/18 text-[#334155] hover:border-[#0F1E36]'
            }`}
          >
            <span>All</span>
            {monthCategoryCounts.All > 0 && (
              <span className="opacity-75">({monthCategoryCounts.All})</span>
            )}
          </button>

          {CALENDAR_CATEGORY_ORDER.map((cat) => {
            const isSelected = selectedCategory === cat
            const style = CATEGORY_STYLES[cat]
            const count = monthCategoryCounts[cat] || 0
            return (
              <button
                type="button"
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 border transition-colors cursor-pointer text-[11px] font-mono uppercase tracking-[0.1em] ${
                  isSelected ? style.filterActive : style.filterIdle
                }`}
              >
                <span
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                    isSelected ? 'bg-white' : style.swatch
                  }`}
                ></span>
                <span>{cat}</span>
                {count > 0 && <span className="opacity-80">({count})</span>}
              </button>
            )
          })}
        </div>

        {/* Visual Highlight Legend */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-3 py-2 bg-[#F3EDE0]/55 border border-[#0F1E36]/10 text-[11px] text-[#334155]">
          <span className="font-mono uppercase tracking-[0.12em] text-[10px] text-[#64748B]">
            Color Key:
          </span>
          {CALENDAR_CATEGORY_ORDER.map((cat) => {
            const style = CATEGORY_STYLES[cat]
            return (
              <span key={cat} className="inline-flex items-center gap-1.5">
                <span className={`w-2.5 h-2.5 rounded-xs ${style.swatch}`}></span>
                <span>{cat}</span>
              </span>
            )
          })}
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-red-200 border border-red-400"></span>
            <span>Sat / शनि (Weekly Off)</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#091326]"></span>
            <span>Today</span>
          </span>
        </div>
      </div>

      {/* Dual-Date Calendar Grid */}
      <div className="bg-[#FBF9F4] border border-[#0F1E36]/18 overflow-hidden">
        {/* Bilingual Weekday Header (Sunday to Saturday) */}
        <div className="grid grid-cols-7 border-b border-[#0F1E36]/15 bg-[#091326] text-center py-2.5">
          {WEEKDAYS.map((wd, idx) => {
            const isSat = idx === 6
            return (
              <div
                key={wd.shortEn}
                className={`flex flex-col items-center justify-center leading-tight ${
                  isSat ? 'text-red-300' : 'text-[#C8A45D]'
                }`}
              >
                <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] font-semibold">
                  {wd.shortEn}
                </span>
                <span className="text-[10px] font-medium opacity-85 mt-0.5">{wd.shortNp}</span>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-7 border-collapse">
          {calendarCells.map((cell, idx) => {
            if (!cell.isCurrentMonth) {
              return (
                <div
                  key={idx}
                  className="min-h-[96px] sm:min-h-[120px] bg-[#F3EDE0]/35 border-r border-b border-[#0F1E36]/10 last:border-r-0 p-2"
                />
              )
            }

            const displayEvents =
              selectedCategory === 'All'
                ? cell.events
                : cell.events.filter((ev) => ev.normalizedCategory === selectedCategory)

            const primaryCategory = getPrimaryCategoryForEvents(displayEvents)
            const primaryStyle = primaryCategory ? CATEGORY_STYLES[primaryCategory] : null
            const uniqueCategories = getUniqueCategoriesForEvents(displayEvents)

            let cellBgClass = 'bg-[#FBF9F4] hover:bg-[#F3EDE0]/55'
            let cellBorderAccent = ''
            if (primaryStyle) {
              cellBgClass = primaryStyle.cellBg
              cellBorderAccent = primaryStyle.cellAccent
            } else if (cell.isToday) {
              cellBgClass = 'bg-[#F3EDE0] hover:bg-[#EDE3CE]'
            } else if (cell.isSaturday) {
              cellBgClass = 'bg-red-50/55 hover:bg-red-100/55'
            }

            const todayRingClass = cell.isToday ? 'ring-2 ring-inset ring-[#091326]' : ''

            const primaryDateText =
              calendarSystem === 'BS' && cell.bs ? cell.bs.dayNp : String(cell.adDay)
            const primaryDateClass = cell.isToday
              ? 'bg-[#091326] text-[#C8A45D] font-bold px-1.5'
              : primaryStyle
                ? primaryStyle.dayText
                : cell.isSaturday
                  ? 'text-red-600 font-bold'
                  : 'text-[#091326] font-semibold'

            const isFirstOfBsMonth = cell.bs?.day === 1
            const isFirstOfAdMonth = cell.adDay === 1

            return (
              <button
                type="button"
                key={cell.dateStr || idx}
                onClick={() => handleDateClick(cell)}
                title={
                  cell.bs
                    ? `${cell.adMonthLong} ${cell.adDay}, ${cell.adYear} | ${cell.bs.formattedNp} (${cell.bs.formattedEn})`
                    : `${cell.adMonthLong} ${cell.adDay}, ${cell.adYear}`
                }
                className={`min-w-0 min-h-[96px] sm:min-h-[120px] p-1.5 sm:p-2 text-left flex flex-col justify-between border-r border-b border-[#0F1E36]/12 transition-colors cursor-pointer group ${cellBgClass} ${cellBorderAccent} ${todayRingClass}`}
              >
                {/* Top Row: Both Nepali & English Dates */}
                <div className="flex items-start justify-between gap-1 w-full">
                  <div className="flex items-center gap-1 min-w-0">
                    <span
                      className={`inline-flex items-center justify-center min-w-[24px] h-6 text-xs sm:text-sm font-mono leading-none ${primaryDateClass}`}
                    >
                      {primaryDateText}
                    </span>
                    {calendarSystem === 'BS' && cell.bs && (
                      <span className="hidden md:inline text-[10px] font-mono text-[#64748B]">
                        {cell.bs.day}
                      </span>
                    )}
                    {cell.isToday && (
                      <span className="hidden md:inline-block px-1 py-0.5 text-[8px] font-mono uppercase tracking-wider bg-[#091326] text-[#C8A45D]">
                        Today
                      </span>
                    )}
                  </div>

                  {/* Secondary Date (opposite calendar system) */}
                  <div className="flex flex-col items-end shrink-0 leading-tight">
                    {calendarSystem === 'AD' && cell.bs ? (
                      <>
                        {isFirstOfBsMonth ? (
                          <span className="px-1 py-0.5 text-[9px] sm:text-[10px] bg-[#091326]/10 text-[#091326] font-semibold">
                            <span className="sm:hidden">{cell.bs.dayNp}</span>
                            <span className="hidden sm:inline">
                              {cell.bs.dayNp} {cell.bs.monthNameNp}
                            </span>
                          </span>
                        ) : (
                          <span
                            className={`text-[10px] sm:text-[11px] ${
                              primaryStyle
                                ? primaryStyle.secondaryDateText
                                : cell.isSaturday
                                  ? 'text-red-600/90 font-medium'
                                  : 'text-[#475569] font-medium'
                            }`}
                          >
                            <span className="sm:hidden">{cell.bs.dayNp}</span>
                            <span className="hidden sm:inline">
                              {cell.bs.dayNp} {cell.bs.monthNameNp}
                            </span>
                          </span>
                        )}
                      </>
                    ) : (
                      <>
                        {isFirstOfAdMonth ? (
                          <span className="px-1 py-0.5 text-[9px] sm:text-[10px] font-mono bg-[#091326]/10 text-[#091326] font-semibold">
                            <span className="sm:hidden">{cell.adDay}</span>
                            <span className="hidden sm:inline">
                              {cell.adMonthShort} {cell.adDay}
                            </span>
                          </span>
                        ) : (
                          <span
                            className={`text-[10px] sm:text-[11px] font-mono ${
                              primaryStyle
                                ? primaryStyle.secondaryDateText
                                : cell.isSaturday
                                  ? 'text-red-600/90 font-medium'
                                  : 'text-[#475569] font-medium'
                            }`}
                          >
                            <span className="sm:hidden">{cell.adDay}</span>
                            <span className="hidden sm:inline">
                              {cell.adMonthShort} {cell.adDay}
                            </span>
                          </span>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {/* Middle: Color-coded Event Chips */}
                <div className="space-y-1 my-1 w-full min-w-0 overflow-hidden">
                  {displayEvents.slice(0, 2).map((ev, evIdx) => {
                    const style = getCategoryStyle(ev.normalizedCategory)
                    return (
                      <div
                        key={ev.id || `${ev.title}-${evIdx}`}
                        className={`px-1 sm:px-1.5 py-0.5 text-[9px] sm:text-[10px] truncate border ${style.chip}`}
                      >
                        {ev.title}
                      </div>
                    )
                  })}
                  {displayEvents.length > 2 && (
                    <div className="text-[9px] sm:text-[10px] text-[#334155] font-mono font-semibold pl-0.5">
                      +{displayEvents.length - 2} more
                    </div>
                  )}
                </div>

                {/* Bottom Row: Category Indicator Dots & Inspect Hint */}
                <div className="flex items-center justify-between w-full min-h-[14px]">
                  <div className="flex items-center gap-1">
                    {uniqueCategories.map((cat) => (
                      <span
                        key={cat}
                        className={`w-2 h-2 rounded-full ${CATEGORY_STYLES[cat].dot}`}
                        title={cat}
                      />
                    ))}
                  </div>
                  <span className="hidden sm:inline text-[9px] font-mono text-[#0F1E36]/70 opacity-0 group-hover:opacity-100 transition-opacity">
                    Details &rarr;
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Monthly Highlights Summary List */}
      <div className="bg-[#FBF9F4] border border-[#0F1E36]/15">
        <div className="px-5 py-3.5 bg-[#F3EDE0]/70 border-b border-[#0F1E36]/12 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-[#091326] font-semibold">
              Special Dates &amp; Events This Month
            </h3>
          </div>
          <span className="text-[11px] font-mono text-[#64748B]">
            {monthEventEntries.length}{' '}
            {monthEventEntries.length === 1 ? 'Scheduled Event' : 'Scheduled Events'}
          </span>
        </div>

        {monthEventEntries.length === 0 ? (
          <div className="p-6 text-center text-xs text-[#64748B]">
            No {selectedCategory === 'All' ? '' : `${selectedCategory.toLowerCase()} `}events
            scheduled in this month. Click any date cell to inspect details.
          </div>
        ) : (
          <div className="divide-y divide-[#0F1E36]/10">
            {monthEventEntries.map(({ cell, event }, idx) => {
              const style = getCategoryStyle(event.normalizedCategory)
              return (
                <button
                  type="button"
                  key={event.id || `${cell.dateStr}-${idx}`}
                  onClick={() => handleDateClick(cell)}
                  className={`w-full text-left px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F3EDE0]/45 transition-colors cursor-pointer ${style.cardBorder}`}
                >
                  <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                    <OptionalImage
                      src={event.imageUrl}
                      alt={event.title || 'Event image'}
                      className="w-16 h-12 sm:w-20 sm:h-14 shrink-0 overflow-hidden border border-[#0F1E36]/15 bg-[#F3EDE0]"
                      imgClassName="w-full h-full object-cover"
                    />
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono uppercase border ${style.tag}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                          {event.normalizedCategory}
                        </span>
                        <span className="text-xs font-mono text-[#091326] font-medium">
                          {cell.adMonthShort} {cell.adDay}, {cell.adYear}
                        </span>
                        {cell.bs && (
                          <span className="text-xs text-[#1B4B3A] font-medium">
                            · {cell.bs.formattedNp} ({cell.bs.formattedEn})
                          </span>
                        )}
                      </div>
                      <div className="font-editorial text-lg font-medium text-[#091326] truncate">
                        {event.title}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#64748B] shrink-0">
                    {event.timeRange && (
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Clock className="w-3 h-3 text-[#8D6E32]" />
                        {event.timeRange}
                      </span>
                    )}
                    {event.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#1B4B3A]" />
                        {event.location}
                      </span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Date Detail Modal */}
      {selectedDateModal && (
        <div
          onClick={() => setSelectedDateModal(null)}
          className="fixed inset-0 bg-[#091326]/70 backdrop-blur-[2px] flex items-center justify-center p-4 z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FBF9F4] max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#AD8944]/40 space-y-5"
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#0F1E36]/15">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
                    Campus Schedule
                  </span>
                  {selectedDateModal.isToday && (
                    <span className="px-1.5 py-0.5 bg-[#091326] text-[#C8A45D] text-[9px] font-mono uppercase tracking-wider">
                      Today
                    </span>
                  )}
                  {selectedDateModal.isSaturday && (
                    <span className="px-1.5 py-0.5 bg-red-100 text-red-700 border border-red-200 text-[9px] font-mono uppercase tracking-wider">
                      Saturday · Weekly Off
                    </span>
                  )}
                </div>
                <h3 className="font-editorial text-2xl font-medium text-[#091326]">
                  {selectedDateModal.adLabel}
                </h3>
                {selectedDateModal.bsLabelNp && (
                  <p className="text-xs sm:text-sm font-medium text-[#1B4B3A]">
                    {selectedDateModal.bsLabelNp} · {selectedDateModal.bsLabelEn}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedDateModal(null)}
                className="p-1.5 text-[#64748B] hover:text-[#091326] border border-[#0F1E36]/15 cursor-pointer shrink-0"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 max-h-[65vh] overflow-y-auto custom-scrollbar pr-1">
              {selectedDateModal.events && selectedDateModal.events.length > 0 ? (
                selectedDateModal.events.map((ev, evIdx) => {
                  const style = getCategoryStyle(ev.normalizedCategory || ev.category)
                  return (
                    <div
                      key={ev.id || `${ev.title}-${evIdx}`}
                      className={`p-4 bg-[#F3EDE0]/55 border border-[#0F1E36]/15 ${style.cardBorder} space-y-2.5`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-mono uppercase border ${style.tag}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                          {ev.normalizedCategory || ev.category}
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

                      <OptionalImage
                        src={ev.imageUrl}
                        alt={ev.title || 'Event image'}
                        className="overflow-hidden border border-[#0F1E36]/15 bg-[#F3EDE0] flex justify-center"
                        imgClassName="w-full h-auto max-h-72 object-contain"
                      />

                      {ev.description && (
                        <p className="text-xs text-[#334155] leading-relaxed pt-2 border-t border-[#0F1E36]/10">
                          {ev.description}
                        </p>
                      )}

                      <div className="pt-1 flex justify-end">
                        <a
                          href={buildGoogleCalendarUrl(ev, selectedDateModal.dateStr)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-[0.12em] text-[#091326] hover:text-[#1B4B3A]"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Add to Google Calendar</span>
                        </a>
                      </div>
                    </div>
                  )
                })
              ) : (
                <div className="py-8 text-center text-[#64748B] space-y-2">
                  <CalendarIcon className="w-6 h-6 mx-auto text-[#AD8944]" />
                  <div className="text-sm font-medium text-[#091326]">
                    {selectedDateModal.isSaturday
                      ? 'Weekly Holiday (Saturday).'
                      : 'No special events scheduled on this date.'}
                  </div>
                  <p className="text-xs max-w-xs mx-auto">
                    {selectedDateModal.isSaturday
                      ? 'Campus remains closed for the regular Saturday weekly holiday unless separately notified.'
                      : 'Regular classes and laboratory practicals proceed according to standard schedule.'}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[#0F1E36]/15 flex justify-end">
              <button
                type="button"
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
