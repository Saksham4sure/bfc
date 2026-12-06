export const CALENDAR_CATEGORY_ORDER = [
  'Holiday',
  'Examination',
  'Academic',
  'Sports',
  'Events',
]

export const CATEGORY_STYLES = {
  Holiday: {
    label: 'Holiday',
    priority: 1,
    swatch: 'bg-red-600',
    dot: 'bg-red-600',
    cellBg: 'bg-red-100/85 hover:bg-red-100',
    cellAccent: 'border-t-[3px] border-t-red-600 ring-1 ring-inset ring-red-300/80',
    dayText: 'text-red-800 font-bold',
    secondaryDateText: 'text-red-700 font-semibold',
    chip: 'bg-red-600 text-white border-red-700 font-semibold shadow-xs',
    tag: 'bg-red-100 text-red-800 border-red-300 font-semibold',
    cardBorder: 'border-l-4 border-l-red-600',
    filterIdle: 'bg-red-50/80 border-red-200 text-red-900 hover:border-red-400 hover:bg-red-100/80',
    filterActive: 'bg-red-600 border-red-700 text-white shadow-xs',
    darkBadge: 'bg-red-500/20 text-red-200 border-red-400/45',
    darkDateBox: 'border-red-400/60 bg-red-950/60',
  },
  Examination: {
    label: 'Examination',
    priority: 2,
    swatch: 'bg-emerald-600',
    dot: 'bg-emerald-600',
    cellBg: 'bg-emerald-100/85 hover:bg-emerald-100',
    cellAccent: 'border-t-[3px] border-t-emerald-600 ring-1 ring-inset ring-emerald-300/80',
    dayText: 'text-emerald-900 font-bold',
    secondaryDateText: 'text-emerald-800 font-semibold',
    chip: 'bg-emerald-600 text-white border-emerald-700 font-semibold shadow-xs',
    tag: 'bg-emerald-100 text-emerald-800 border-emerald-300 font-semibold',
    cardBorder: 'border-l-4 border-l-emerald-600',
    filterIdle:
      'bg-emerald-50/80 border-emerald-200 text-emerald-900 hover:border-emerald-400 hover:bg-emerald-100/80',
    filterActive: 'bg-emerald-600 border-emerald-700 text-white shadow-xs',
    darkBadge: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/45',
    darkDateBox: 'border-emerald-400/60 bg-emerald-950/60',
  },
  Academic: {
    label: 'Academic',
    priority: 3,
    swatch: 'bg-blue-600',
    dot: 'bg-blue-600',
    cellBg: 'bg-blue-100/80 hover:bg-blue-100',
    cellAccent: 'border-t-[3px] border-t-blue-600 ring-1 ring-inset ring-blue-300/80',
    dayText: 'text-blue-900 font-bold',
    secondaryDateText: 'text-blue-800 font-semibold',
    chip: 'bg-blue-600 text-white border-blue-700 font-semibold shadow-xs',
    tag: 'bg-blue-100 text-blue-800 border-blue-300 font-semibold',
    cardBorder: 'border-l-4 border-l-blue-600',
    filterIdle: 'bg-blue-50/80 border-blue-200 text-blue-900 hover:border-blue-400 hover:bg-blue-100/80',
    filterActive: 'bg-blue-600 border-blue-700 text-white shadow-xs',
    darkBadge: 'bg-blue-500/20 text-blue-200 border-blue-400/45',
    darkDateBox: 'border-blue-400/60 bg-blue-950/60',
  },
  Sports: {
    label: 'Sports',
    priority: 4,
    swatch: 'bg-orange-500',
    dot: 'bg-orange-500',
    cellBg: 'bg-orange-100/80 hover:bg-orange-100',
    cellAccent: 'border-t-[3px] border-t-orange-500 ring-1 ring-inset ring-orange-300/80',
    dayText: 'text-orange-900 font-bold',
    secondaryDateText: 'text-orange-800 font-semibold',
    chip: 'bg-orange-500 text-white border-orange-600 font-semibold shadow-xs',
    tag: 'bg-orange-100 text-orange-800 border-orange-300 font-semibold',
    cardBorder: 'border-l-4 border-l-orange-500',
    filterIdle:
      'bg-orange-50/80 border-orange-200 text-orange-900 hover:border-orange-400 hover:bg-orange-100/80',
    filterActive: 'bg-orange-500 border-orange-600 text-white shadow-xs',
    darkBadge: 'bg-orange-500/20 text-orange-200 border-orange-400/45',
    darkDateBox: 'border-orange-400/60 bg-orange-950/60',
  },
  Events: {
    label: 'Events',
    priority: 5,
    swatch: 'bg-violet-600',
    dot: 'bg-violet-600',
    cellBg: 'bg-violet-100/80 hover:bg-violet-100',
    cellAccent: 'border-t-[3px] border-t-violet-600 ring-1 ring-inset ring-violet-300/80',
    dayText: 'text-violet-900 font-bold',
    secondaryDateText: 'text-violet-800 font-semibold',
    chip: 'bg-violet-600 text-white border-violet-700 font-semibold shadow-xs',
    tag: 'bg-violet-100 text-violet-800 border-violet-300 font-semibold',
    cardBorder: 'border-l-4 border-l-violet-600',
    filterIdle:
      'bg-violet-50/80 border-violet-200 text-violet-900 hover:border-violet-400 hover:bg-violet-100/80',
    filterActive: 'bg-violet-600 border-violet-700 text-white shadow-xs',
    darkBadge: 'bg-violet-500/20 text-violet-200 border-violet-400/45',
    darkDateBox: 'border-violet-400/60 bg-violet-950/60',
  },
}

const CATEGORY_ALIASES = {
  holiday: 'Holiday',
  holidays: 'Holiday',
  break: 'Holiday',
  breaks: 'Holiday',
  examination: 'Examination',
  examinations: 'Examination',
  exam: 'Examination',
  exams: 'Examination',
  academic: 'Academic',
  academics: 'Academic',
  work: 'Academic',
  sports: 'Sports',
  sport: 'Sports',
  events: 'Events',
  event: 'Events',
  personal: 'Events',
}

export function normalizeEventCategory(rawCategory = '') {
  const key = String(rawCategory || '').trim().toLowerCase()
  return CATEGORY_ALIASES[key] || 'Events'
}

export function getCategoryStyle(rawCategory = '') {
  const normalized = normalizeEventCategory(rawCategory)
  return CATEGORY_STYLES[normalized] || CATEGORY_STYLES.Events
}

export function getPrimaryCategoryForEvents(events = []) {
  if (!Array.isArray(events) || events.length === 0) return null
  let best = null
  let bestPriority = Infinity

  for (const ev of events) {
    const normalized = normalizeEventCategory(ev?.category)
    const priority = CATEGORY_STYLES[normalized]?.priority ?? 99
    if (priority < bestPriority) {
      bestPriority = priority
      best = normalized
    }
  }
  return best
}

export function getUniqueCategoriesForEvents(events = []) {
  if (!Array.isArray(events) || events.length === 0) return []
  const seen = new Set()
  for (const ev of events) {
    seen.add(normalizeEventCategory(ev?.category))
  }
  return CALENDAR_CATEGORY_ORDER.filter((cat) => seen.has(cat))
}
