import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Plus,
  Trash2,
  Save,
  RotateCcw,
  ExternalLink,
} from 'lucide-react'
import { useCMSEditor } from '../../../hooks/useCMSEditor'
import { useSnackbar } from '../../../context/SnackbarContext'
import { NOTICE_SECTIONS, VALID_NOTICE_SECTIONS } from '../../../utils/adminNav'
import ConfirmModal from '../../../components/admin/ConfirmModal'
import ImageUploadField from '../../../components/admin/ImageUploadField'
import {
  MIN_BS_YEAR,
  MAX_BS_YEAR,
  NEPALI_MONTHS_EN,
  NEPALI_MONTHS_NP,
  adToBs,
  bsToAd,
  getDaysInBsMonth,
} from '../../../utils/nepaliDate'
import {
  CALENDAR_CATEGORY_ORDER,
  getCategoryStyle,
  normalizeEventCategory,
} from '../../../utils/calendarCategories'

const CATEGORY_SELECT_OPTIONS = [
  { value: 'Holiday', label: 'Holiday (Red Highlight)' },
  { value: 'Examination', label: 'Examination (Green Highlight)' },
  { value: 'Academic', label: 'Academic (Blue Highlight)' },
  { value: 'Sports', label: 'Sports (Orange Highlight)' },
  { value: 'Events', label: 'Events (Purple Highlight)' },
]

function getTodayIsoDate() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`
}

function DualEventDateInput({ value, onChange }) {
  const [inputMode, setInputMode] = useState('AD')
  const bsInfo = adToBs(value)

  const bsYear = bsInfo?.year || 2083
  const bsMonth = bsInfo?.monthIndex ?? 0
  const bsDay = bsInfo?.day || 1
  const maxDaysInBs = getDaysInBsMonth(bsYear, bsMonth) || 30

  const handleBsChange = (nextYear, nextMonth, nextDay) => {
    const limit = getDaysInBsMonth(nextYear, nextMonth) || 30
    const clampedDay = Math.min(nextDay, limit)
    const converted = bsToAd(nextYear, nextMonth, clampedDay)
    if (converted?.dateStr) {
      onChange(converted.dateStr)
    }
  }

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-zinc-700 uppercase">Date</span>
        <div className="inline-flex rounded-md border border-zinc-200 bg-zinc-50 p-0.5 text-[10px] font-mono">
          <button
            type="button"
            onClick={() => setInputMode('AD')}
            className={`px-2 py-0.5 rounded cursor-pointer ${
              inputMode === 'AD' ? 'bg-zinc-900 text-white font-semibold' : 'text-zinc-600'
            }`}
          >
            AD
          </button>
          <button
            type="button"
            onClick={() => setInputMode('BS')}
            className={`px-2 py-0.5 rounded cursor-pointer ${
              inputMode === 'BS' ? 'bg-zinc-900 text-white font-semibold' : 'text-zinc-600'
            }`}
          >
            BS (नेपाली)
          </button>
        </div>
      </div>

      {inputMode === 'AD' ? (
        <input
          type="date"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
        />
      ) : (
        <div className="grid grid-cols-3 gap-1.5">
          <select
            value={bsYear}
            onChange={(e) => handleBsChange(Number(e.target.value), bsMonth, bsDay)}
            className="px-2 py-1.5 border border-zinc-200 rounded-lg text-xs bg-white"
            aria-label="BS Year"
          >
            {Array.from({ length: MAX_BS_YEAR - MIN_BS_YEAR + 1 }, (_, i) => MIN_BS_YEAR + i).map(
              (yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              )
            )}
          </select>
          <select
            value={bsMonth}
            onChange={(e) => handleBsChange(bsYear, Number(e.target.value), bsDay)}
            className="px-2 py-1.5 border border-zinc-200 rounded-lg text-xs bg-white"
            aria-label="BS Month"
          >
            {NEPALI_MONTHS_EN.map((name, idx) => (
              <option key={name} value={idx}>
                {name} ({NEPALI_MONTHS_NP[idx]})
              </option>
            ))}
          </select>
          <select
            value={bsDay}
            onChange={(e) => handleBsChange(bsYear, bsMonth, Number(e.target.value))}
            className="px-2 py-1.5 border border-zinc-200 rounded-lg text-xs bg-white"
            aria-label="BS Day"
          >
            {Array.from({ length: maxDaysInBs }, (_, i) => i + 1).map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      )}

      {bsInfo && (
        <p className="text-[11px] font-mono text-emerald-700">
          {inputMode === 'AD'
            ? `BS: ${bsInfo.formattedNp} (${bsInfo.formattedEn})`
            : `AD: ${value}`}
        </p>
      )}
    </div>
  )
}

export default function EditNoticesPage() {
  const { showSuccess, showError } = useSnackbar()
  const {
    formData,
    setFormData,
    isSaving,
    saveContent,
    requestReset,
    confirmDialog,
    setConfirmDialog,
  } = useCMSEditor('notices')
  const [searchParams, setSearchParams] = useSearchParams()
  const sectionParam = searchParams.get('section')
  const activeTab = VALID_NOTICE_SECTIONS.has(sectionParam) ? sectionParam : 'events'
  const handleTabChange = (tabId) => {
    if (!VALID_NOTICE_SECTIONS.has(tabId)) return
    setSearchParams({ section: tabId }, { replace: true })
  }
  const [showAddNotice, setShowAddNotice] = useState(false)
  const [showAddEvent, setShowAddEvent] = useState(false)

  const [newNotice, setNewNotice] = useState(() => ({
    title: '',
    category: 'General',
    content: '',
    important: false,
    createdAt: getTodayIsoDate(),
  }))

  const [newEvent, setNewEvent] = useState(() => ({
    title: '',
    category: 'Academic',
    date: getTodayIsoDate(),
    timeRange: '',
    location: '',
    description: '',
    imageUrl: '',
  }))

  const handleSave = async () => {
    await saveContent(formData, 'Notices & Events updated successfully.')
  }

  const handleReset = () => {
    requestReset({
      title: 'Clear Notices & Events',
      message: 'Clear all notices and calendar events stored in the database? Unsaved changes will be lost.',
      confirmLabel: 'Clear Page',
      successText: 'Notices & Events cleared.',
    })
  }

  // --- Notice Actions ---
  const handleNoticeChange = (index, field, value) => {
    const updated = [...(formData.items || [])]
    updated[index] = { ...updated[index], [field]: value }
    setFormData({ ...formData, items: updated })
  }

  const deleteNotice = (id) => {
    const target = (formData.items || []).find((n) => n.id === id)
    setConfirmDialog({
      title: 'Remove Official Circular',
      message: `Are you sure you want to remove "${target?.title || 'this circular'}"?`,
      confirmLabel: 'Remove',
      onConfirm: () => {
        setFormData((prev) => ({
          ...prev,
          items: (prev.items || []).filter((n) => n.id !== id),
        }))
        setConfirmDialog(null)
        showSuccess('Official circular removed. Save changes to publish.', {
          eyebrow: 'Circular · Removed',
        })
      },
    })
  }

  const handleAddNotice = (e) => {
    e.preventDefault()
    if (!newNotice.title?.trim()) {
      showError('Circular title is required.', { eyebrow: 'Validation Error' })
      return
    }
    const noticeToAdd = {
      id: `not-${Date.now()}`,
      ...newNotice,
    }
    setFormData({
      ...formData,
      items: [noticeToAdd, ...(formData.items || [])],
    })
    setShowAddNotice(false)
    setNewNotice({
      title: '',
      category: 'General',
      content: '',
      important: false,
      createdAt: getTodayIsoDate(),
    })
    showSuccess('Official circular added. Save changes to publish.', {
      eyebrow: 'Circular · Added',
    })
  }

  // --- Event Actions ---
  const handleEventChange = (index, field, value) => {
    setFormData((prev) => {
      const updated = [...(prev.events || [])]
      if (!updated[index]) return prev
      updated[index] = { ...updated[index], [field]: value }
      return { ...prev, events: updated }
    })
  }

  const deleteEvent = (id) => {
    const target = (formData.events || []).find((e) => e.id === id)
    setConfirmDialog({
      title: 'Remove Calendar Event',
      message: `Are you sure you want to remove "${target?.title || 'this event'}"?`,
      confirmLabel: 'Remove',
      onConfirm: () => {
        setFormData((prev) => ({
          ...prev,
          events: (prev.events || []).filter((e) => e.id !== id),
        }))
        setConfirmDialog(null)
        showSuccess('Calendar event removed. Save changes to publish.', {
          eyebrow: 'Event · Removed',
        })
      },
    })
  }

  const handleAddEvent = (e) => {
    e.preventDefault()
    if (!newEvent.title?.trim()) {
      showError('Event title is required.', { eyebrow: 'Validation Error' })
      return
    }
    const eventToAdd = {
      id: `ev-${Date.now()}`,
      ...newEvent,
      imageUrl: typeof newEvent.imageUrl === 'string' ? newEvent.imageUrl.trim() : '',
    }
    setFormData((prev) => ({
      ...prev,
      events: [eventToAdd, ...(prev.events || [])],
    }))
    setShowAddEvent(false)
    setNewEvent({
      title: '',
      category: 'Academic',
      date: getTodayIsoDate(),
      timeRange: '',
      location: '',
      description: '',
      imageUrl: '',
    })
    showSuccess('Calendar event added. Save changes to publish.', {
      eyebrow: 'Event · Added',
    })
  }

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Page Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 sm:p-6 rounded-2xl border border-zinc-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-wider text-zinc-500">
            <span>Page CMS</span>
            <span>&bull;</span>
            <span>Notices &amp; Events</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mt-1">
            Notices &amp; Calendar Events
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Manage interactive schedule events, circulars, and announcements.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="/notices"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-200 text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Live Page</span>
          </a>

          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-200 text-xs font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <button
            onClick={handleSave}
            disabled={isSaving}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 disabled:opacity-50 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-200 pb-2">
        {NOTICE_SECTIONS.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          const count = tab.getCount ? tab.getCount(formData) : undefined
          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                isActive
                  ? 'bg-zinc-900 text-white'
                  : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>
                {tab.label}
                {count !== undefined ? ` (${count})` : ''}
              </span>
            </button>
          )
        })}
      </div>

      {/* =========================================================
       * TAB 1: CALENDAR EVENTS
       * ========================================================= */}
      {activeTab === 'events' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-zinc-900">
                Scheduled Calendar Events ({(formData.events || []).length})
              </h3>
              <p className="text-xs text-zinc-500">
                Shown inside the interactive weekly and monthly calendar.
              </p>
            </div>
            <button
              onClick={() => setShowAddEvent(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Calendar Event
            </button>
          </div>

          {showAddEvent && (
            <div className="bg-white p-5 rounded-2xl border border-zinc-300 space-y-3">
              <h4 className="text-xs font-bold uppercase text-zinc-900">Add New Event</h4>
              <form onSubmit={handleAddEvent} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                      Event Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={newEvent.title}
                      onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                      className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                      Category
                    </label>
                    <select
                      value={newEvent.category}
                      onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
                      className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs bg-white"
                    >
                      {CATEGORY_SELECT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <DualEventDateInput
                      value={newEvent.date}
                      onChange={(dateVal) => setNewEvent({ ...newEvent, date: dateVal })}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                      Time Range
                    </label>
                    <input
                      type="text"
                      value={newEvent.timeRange}
                      onChange={(e) => setNewEvent({ ...newEvent, timeRange: e.target.value })}
                      placeholder="e.g. 10 AM - 12 PM"
                      className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={newEvent.location}
                    onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                    placeholder="e.g. Main Auditorium"
                    className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={newEvent.description}
                    onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                    placeholder="Optional notes or details for students..."
                    className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                  />
                </div>

                <ImageUploadField
                  label="Event Image (Optional)"
                  value={newEvent.imageUrl || ''}
                  onChange={(url) => setNewEvent((prev) => ({ ...prev, imageUrl: url }))}
                  folder="bright-future/events"
                  helperText="Optional. Displayed on the event only when an image is uploaded."
                />

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddEvent(false)}
                    className="px-3 py-1.5 border border-zinc-200 rounded-lg text-xs text-zinc-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-zinc-900 text-white text-xs font-semibold rounded-lg"
                  >
                    Save Event
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="space-y-3">
            {(formData.events || []).length === 0 ? (
              <div className="bg-white p-8 rounded-2xl border border-dashed border-zinc-200 text-center">
                <p className="text-xs font-medium text-zinc-700">No calendar events scheduled yet.</p>
                <p className="text-[11px] text-zinc-500 mt-1">
                  Click &ldquo;Add Calendar Event&rdquo; above to publish upcoming school or college events.
                </p>
              </div>
            ) : (
              (formData.events || []).map((ev, index) => {
                const normalizedCat = normalizeEventCategory(ev.category)
                const catStyle = getCategoryStyle(normalizedCat)
                const evBs = adToBs(ev.date)
                return (
                  <div
                    key={ev.id || index}
                    className={`bg-white p-4 sm:p-5 rounded-2xl border border-zinc-200 ${catStyle.cardBorder} space-y-3 relative`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-zinc-100">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[10px] font-mono px-2 py-0.5 rounded border ${catStyle.tag}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${catStyle.dot}`} />
                          {normalizedCat}
                        </span>
                        <span className="text-xs text-zinc-600 font-mono">{ev.date}</span>
                        {evBs && (
                          <span className="text-xs text-emerald-700 font-medium">
                            · {evBs.formattedNp} ({evBs.formattedEn})
                          </span>
                        )}
                        {ev.timeRange && (
                          <>
                            <span>&bull;</span>
                            <span className="text-xs text-zinc-500 font-mono">{ev.timeRange}</span>
                          </>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteEvent(ev.id)}
                        className="p-1 text-zinc-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                          Title
                        </label>
                        <input
                          type="text"
                          value={ev.title}
                          onChange={(e) => handleEventChange(index, 'title', e.target.value)}
                          className="w-full px-2.5 py-1.5 border border-zinc-200 rounded-lg text-xs font-bold text-zinc-900"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                          Category
                        </label>
                        <select
                          value={CALENDAR_CATEGORY_ORDER.includes(ev.category) ? ev.category : normalizedCat}
                          onChange={(e) => handleEventChange(index, 'category', e.target.value)}
                          className="w-full px-2.5 py-1.5 border border-zinc-200 rounded-lg text-xs bg-white text-zinc-800"
                        >
                          {CATEGORY_SELECT_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                          Location
                        </label>
                        <input
                          type="text"
                          value={ev.location || ''}
                          onChange={(e) => handleEventChange(index, 'location', e.target.value)}
                          className="w-full px-2.5 py-1.5 border border-zinc-200 rounded-lg text-xs text-zinc-700"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <DualEventDateInput
                        value={ev.date || ''}
                        onChange={(dateVal) => handleEventChange(index, 'date', dateVal)}
                      />
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                          Time Range
                        </label>
                        <input
                          type="text"
                          value={ev.timeRange || ''}
                          onChange={(e) => handleEventChange(index, 'timeRange', e.target.value)}
                          placeholder="e.g. 10 AM - 12 PM"
                          className="w-full px-2.5 py-1.5 border border-zinc-200 rounded-lg text-xs text-zinc-700"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase text-zinc-400 mb-1">
                        Description
                      </label>
                      <textarea
                        rows={2}
                        value={ev.description || ''}
                        onChange={(e) => handleEventChange(index, 'description', e.target.value)}
                        placeholder="Optional event details..."
                        className="w-full px-2.5 py-1.5 border border-zinc-200 rounded-lg text-xs text-zinc-600"
                      />
                    </div>

                    <ImageUploadField
                      label="Event Image (Optional)"
                      value={ev.imageUrl || ''}
                      onChange={(url) => handleEventChange(index, 'imageUrl', url)}
                      folder="bright-future/events"
                      compact={true}
                      helperText="Optional. Leave blank to display this event without an image."
                    />
                  </div>
                )
              })
            )}
          </div>
        </div>
      )}

      {/* =========================================================
       * TAB 2: OFFICIAL NOTICES
       * ========================================================= */}
      {activeTab === 'notices' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-zinc-900">
              Published Circulars ({(formData.items || []).length})
            </h3>
            <button
              onClick={() => setShowAddNotice(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Circular
            </button>
          </div>

          {showAddNotice && (
            <div className="bg-white p-5 rounded-2xl border border-zinc-300 space-y-3">
              <h4 className="text-xs font-bold uppercase text-zinc-900">Add Circular</h4>
              <form onSubmit={handleAddNotice} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    value={newNotice.title}
                    onChange={(e) => setNewNotice({ ...newNotice, title: e.target.value })}
                    className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">Category</label>
                    <input
                      type="text"
                      value={newNotice.category}
                      onChange={(e) => setNewNotice({ ...newNotice, category: e.target.value })}
                      className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">Date</label>
                    <input
                      type="date"
                      value={newNotice.createdAt}
                      onChange={(e) => setNewNotice({ ...newNotice, createdAt: e.target.value })}
                      className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">Content</label>
                  <textarea
                    rows={2}
                    value={newNotice.content}
                    onChange={(e) => setNewNotice({ ...newNotice, content: e.target.value })}
                    className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddNotice(false)}
                    className="px-3 py-1.5 text-xs text-zinc-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-zinc-900 text-white text-xs font-semibold rounded-lg"
                  >
                    Save Circular
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="space-y-3">
            {(formData.items || []).length === 0 ? (
              <div className="bg-white p-8 rounded-2xl border border-dashed border-zinc-200 text-center">
                <p className="text-xs font-medium text-zinc-700">No official circulars published yet.</p>
                <p className="text-[11px] text-zinc-500 mt-1">
                  Click &ldquo;Add Circular&rdquo; above to publish official announcements for students and parents.
                </p>
              </div>
            ) : (
              (formData.items || []).map((notice, index) => (
                <div key={notice.id || index} className="bg-white p-4 rounded-2xl border border-zinc-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono bg-zinc-100 px-2 py-0.5 rounded text-zinc-700">
                      {notice.category}
                    </span>
                    <button
                      onClick={() => deleteNotice(notice.id)}
                      className="p-1 text-zinc-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={notice.title}
                    onChange={(e) => handleNoticeChange(index, 'title', e.target.value)}
                    className="w-full px-2.5 py-1 border border-zinc-200 rounded-lg text-xs font-bold text-zinc-900"
                  />
                  <textarea
                    rows={2}
                    value={notice.content}
                    onChange={(e) => handleNoticeChange(index, 'content', e.target.value)}
                    className="w-full px-2.5 py-1 border border-zinc-200 rounded-lg text-xs text-zinc-600"
                  />
                </div>
              ))
            )}
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={!!confirmDialog}
        title={confirmDialog?.title}
        message={confirmDialog?.message}
        confirmLabel={confirmDialog?.confirmLabel}
        onConfirm={() => confirmDialog?.onConfirm?.()}
        onCancel={() => setConfirmDialog(null)}
      />
    </div>
  )
}
