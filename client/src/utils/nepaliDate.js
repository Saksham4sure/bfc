import NepaliDate, { dateConfigMap } from 'nepali-date-converter'

export const MIN_BS_YEAR = 2000
export const MAX_BS_YEAR = 2090

const NEPALI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९']

export const NEPALI_MONTHS_EN = [
  'Baisakh',
  'Jestha',
  'Ashadh',
  'Shrawan',
  'Bhadra',
  'Ashwin',
  'Kartik',
  'Mangsir',
  'Poush',
  'Magh',
  'Falgun',
  'Chaitra',
]

export const NEPALI_MONTHS_SHORT_EN = [
  'Bai',
  'Jes',
  'Ash',
  'Shr',
  'Bha',
  'Asw',
  'Kar',
  'Man',
  'Pou',
  'Mag',
  'Fal',
  'Cha',
]

export const NEPALI_MONTHS_NP = [
  'वैशाख',
  'जेठ',
  'असार',
  'श्रावण',
  'भाद्र',
  'आश्विन',
  'कार्तिक',
  'मंसिर',
  'पौष',
  'माघ',
  'फाल्गुन',
  'चैत्र',
]

const BS_CONFIG_KEYS = [
  'Baisakh',
  'Jestha',
  'Asar',
  'Shrawan',
  'Bhadra',
  'Aswin',
  'Kartik',
  'Mangsir',
  'Poush',
  'Magh',
  'Falgun',
  'Chaitra',
]

export const WEEKDAYS = [
  { shortEn: 'Sun', fullEn: 'Sunday', shortNp: 'आइत', fullNp: 'आइतबार' },
  { shortEn: 'Mon', fullEn: 'Monday', shortNp: 'सोम', fullNp: 'सोमबार' },
  { shortEn: 'Tue', fullEn: 'Tuesday', shortNp: 'मंगल', fullNp: 'मंगलबार' },
  { shortEn: 'Wed', fullEn: 'Wednesday', shortNp: 'बुध', fullNp: 'बुधबार' },
  { shortEn: 'Thu', fullEn: 'Thursday', shortNp: 'बिहि', fullNp: 'बिहिबार' },
  { shortEn: 'Fri', fullEn: 'Friday', shortNp: 'शुक्र', fullNp: 'शुक्रबार' },
  { shortEn: 'Sat', fullEn: 'Saturday', shortNp: 'शनि', fullNp: 'शनिबार' },
]

export function toNepaliDigits(value) {
  return String(value).replace(/\d/g, (digit) => NEPALI_DIGITS[Number(digit)])
}

export function formatAdDateKey(year, monthIndex, day) {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

export function parseAdDateString(value) {
  if (!value) return null
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) return null
    return new Date(value.getFullYear(), value.getMonth(), value.getDate())
  }
  if (typeof value !== 'string') return null

  const trimmed = value.trim()
  const ymdMatch = /^(\d{4})-(\d{2})-(\d{2})(?:$|T00:00:00)/.exec(trimmed)
  if (ymdMatch) {
    const year = Number(ymdMatch[1])
    const month = Number(ymdMatch[2])
    const day = Number(ymdMatch[3])
    const dt = new Date(year, month - 1, day)
    if (
      !Number.isNaN(dt.getTime()) &&
      dt.getFullYear() === year &&
      dt.getMonth() === month - 1 &&
      dt.getDate() === day
    ) {
      return dt
    }
    return null
  }

  const parsed = new Date(trimmed)
  if (Number.isNaN(parsed.getTime())) return null
  return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate())
}

export function normalizeEventDateKey(value) {
  const dt = parseAdDateString(value)
  if (!dt) return ''
  return formatAdDateKey(dt.getFullYear(), dt.getMonth(), dt.getDate())
}

export function adToBs(dateOrYear, monthIndex, day) {
  let localDate = null
  if (typeof dateOrYear === 'number') {
    localDate = new Date(dateOrYear, monthIndex, day)
  } else {
    localDate = parseAdDateString(dateOrYear)
  }
  if (!localDate || Number.isNaN(localDate.getTime())) return null

  try {
    const nd = new NepaliDate(localDate)
    const bsYear = nd.getYear()
    const bsMonthIndex = nd.getMonth()
    const bsDay = nd.getDate()
    const dayOfWeek = localDate.getDay()

    if (bsYear < MIN_BS_YEAR || bsYear > MAX_BS_YEAR) return null

    const weekday = WEEKDAYS[dayOfWeek] || WEEKDAYS[0]
    const monthNameEn = NEPALI_MONTHS_EN[bsMonthIndex] || ''
    const monthShortEn = NEPALI_MONTHS_SHORT_EN[bsMonthIndex] || ''
    const monthNameNp = NEPALI_MONTHS_NP[bsMonthIndex] || ''
    const yearNp = toNepaliDigits(bsYear)
    const dayNp = toNepaliDigits(bsDay)

    return {
      year: bsYear,
      monthIndex: bsMonthIndex,
      monthNumber: bsMonthIndex + 1,
      day: bsDay,
      dayOfWeek,
      yearNp,
      dayNp,
      monthNameEn,
      monthShortEn,
      monthNameNp,
      weekdayShortEn: weekday.shortEn,
      weekdayFullEn: weekday.fullEn,
      weekdayShortNp: weekday.shortNp,
      weekdayFullNp: weekday.fullNp,
      formattedEn: `${monthNameEn} ${bsDay}, ${bsYear} BS`,
      formattedNp: `${dayNp} ${monthNameNp} ${yearNp}`,
      shortEn: `${monthShortEn} ${bsDay}`,
      shortNp: `${dayNp} ${monthNameNp}`,
      isoBs: `${bsYear}-${String(bsMonthIndex + 1).padStart(2, '0')}-${String(bsDay).padStart(2, '0')}`,
    }
  } catch {
    return null
  }
}

export function getDaysInBsMonth(bsYear, bsMonthIndex) {
  if (bsYear < MIN_BS_YEAR || bsYear > MAX_BS_YEAR) return null
  const key = BS_CONFIG_KEYS[bsMonthIndex]
  if (!key) return null
  return dateConfigMap?.[String(bsYear)]?.[key] || null
}

export function bsToAd(bsYear, bsMonthIndex, bsDay) {
  const daysInMonth = getDaysInBsMonth(bsYear, bsMonthIndex)
  if (!daysInMonth || bsDay < 1 || bsDay > daysInMonth) return null

  try {
    const jsDate = new NepaliDate(bsYear, bsMonthIndex, bsDay).toJsDate()
    const year = jsDate.getFullYear()
    const monthIndex = jsDate.getMonth()
    const day = jsDate.getDate()
    const dayOfWeek = jsDate.getDay()
    const monthNameEn = jsDate.toLocaleString('en-US', { month: 'long' })
    const monthShortEn = jsDate.toLocaleString('en-US', { month: 'short' })

    return {
      date: jsDate,
      year,
      monthIndex,
      day,
      dayOfWeek,
      dateStr: formatAdDateKey(year, monthIndex, day),
      monthNameEn,
      monthShortEn,
      formattedEn: `${monthNameEn} ${day}, ${year}`,
      shortEn: `${monthShortEn} ${day}`,
    }
  } catch {
    return null
  }
}

export function getBsSpanForAdMonth(adYear, adMonthIndex) {
  const daysInMonth = new Date(adYear, adMonthIndex + 1, 0).getDate()
  const startBs = adToBs(adYear, adMonthIndex, 1)
  const endBs = adToBs(adYear, adMonthIndex, daysInMonth)

  if (!startBs || !endBs) return null

  if (startBs.year === endBs.year && startBs.monthIndex === endBs.monthIndex) {
    return {
      labelEn: `${startBs.monthNameEn} ${startBs.day}–${endBs.day}, ${startBs.year} BS`,
      labelNp: `${startBs.monthNameNp} ${startBs.dayNp}–${endBs.dayNp}, ${startBs.yearNp}`,
      shortEn: `${startBs.monthNameEn} ${startBs.year} BS`,
      shortNp: `${startBs.monthNameNp} ${startBs.yearNp}`,
    }
  }

  if (startBs.year === endBs.year) {
    return {
      labelEn: `${startBs.monthNameEn} ${startBs.day} – ${endBs.monthNameEn} ${endBs.day}, ${startBs.year} BS`,
      labelNp: `${startBs.monthNameNp} ${startBs.dayNp} – ${endBs.monthNameNp} ${endBs.dayNp}, ${startBs.yearNp}`,
      shortEn: `${startBs.monthNameEn} / ${endBs.monthNameEn} ${startBs.year} BS`,
      shortNp: `${startBs.monthNameNp} / ${endBs.monthNameNp} ${startBs.yearNp}`,
    }
  }

  return {
    labelEn: `${startBs.monthNameEn} ${startBs.day}, ${startBs.year} – ${endBs.monthNameEn} ${endBs.day}, ${endBs.year} BS`,
    labelNp: `${startBs.monthNameNp} ${startBs.dayNp}, ${startBs.yearNp} – ${endBs.monthNameNp} ${endBs.dayNp}, ${endBs.yearNp}`,
    shortEn: `${startBs.monthNameEn} ${startBs.year} / ${endBs.monthNameEn} ${endBs.year} BS`,
    shortNp: `${startBs.monthNameNp} ${startBs.yearNp} / ${endBs.monthNameNp} ${endBs.yearNp}`,
  }
}

export function getAdSpanForBsMonth(bsYear, bsMonthIndex) {
  const daysInMonth = getDaysInBsMonth(bsYear, bsMonthIndex)
  if (!daysInMonth) return null
  const startAd = bsToAd(bsYear, bsMonthIndex, 1)
  const endAd = bsToAd(bsYear, bsMonthIndex, daysInMonth)
  if (!startAd || !endAd) return null

  if (startAd.year === endAd.year) {
    return {
      labelEn: `${startAd.shortEn} – ${endAd.shortEn}, ${endAd.year} AD`,
    }
  }

  return {
    labelEn: `${startAd.shortEn}, ${startAd.year} – ${endAd.shortEn}, ${endAd.year} AD`,
  }
}
