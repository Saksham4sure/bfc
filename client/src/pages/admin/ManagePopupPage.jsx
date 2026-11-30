import { useState } from 'react'
import {
  Megaphone,
  Save,
  RotateCcw,
  ExternalLink,
  CheckCircle2,
  Eye,
  EyeOff,
  Calendar,
  Link2,
  Image as ImageIcon,
} from 'lucide-react'
import { useCMS, DEFAULT_PAGE_DATA } from '../../context/CMSContext'
import ConfirmModal from '../../components/admin/ConfirmModal'
import { VisitorPopupCard } from '../../components/common/VisitorPopup'

const PRESET_IMAGES = [
  { label: 'Science Lab', url: '/images/science-lab.jpg' },
  { label: 'Campus Hall', url: '/images/campus-hero.jpg' },
  { label: 'Courtyard', url: '/images/campus-courtyard.jpg' },
  { label: 'Library', url: '/images/library-study.jpg' },
  { label: 'Seminar Room', url: '/images/classroom-seminar.jpg' },
  { label: 'Campus Activity', url: '/images/campus-activity.jpg' },
  { label: 'No Image', url: '' },
]

const QUICK_ROUTES = [
  { label: 'Notices & Events', path: '/notices' },
  { label: 'Admissions', path: '/admissions' },
  { label: 'Academics', path: '/academics' },
  { label: 'Contact', path: '/contact' },
]

export default function ManagePopupPage() {
  const { cms, updatePage, resetPage } = useCMS()
  const [formData, setFormData] = useState(cms.popup || DEFAULT_PAGE_DATA.popup)
  const [saveMessage, setSaveMessage] = useState('')
  const [confirmDialog, setConfirmDialog] = useState(null)

  const calendarEvents = cms.notices?.events || []

  const flashSuccess = (msg) => {
    setSaveMessage(msg)
    setTimeout(() => setSaveMessage(''), 3200)
  }

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = (e) => {
    e?.preventDefault()
    updatePage('popup', formData)
    flashSuccess('Visitor popup settings and event content saved successfully.')
  }

  const handleToggleEnabled = () => {
    const nextEnabled = !formData.enabled
    const next = { ...formData, enabled: nextEnabled }
    setFormData((prev) => ({ ...prev, enabled: !prev.enabled }))
    updatePage('popup', next)
    flashSuccess(
      nextEnabled
        ? 'Visitor popup enabled. Visitors will see it when visiting the site.'
        : 'Visitor popup disabled. It is now hidden from visitors.'
    )
  }

  const handleReset = () => {
    setConfirmDialog({
      title: 'Reset Visitor Popup',
      message: 'Reset the visitor popup content and visibility to the default event template?',
      confirmLabel: 'Reset Popup',
      onConfirm: () => {
        resetPage('popup')
        setFormData(DEFAULT_PAGE_DATA.popup)
        setConfirmDialog(null)
        flashSuccess('Visitor popup reset to default event template.')
      },
    })
  }

  const handleImportEvent = (eventId) => {
    const ev = calendarEvents.find((item) => item.id === eventId)
    if (!ev) return
    setFormData((prev) => ({
      ...prev,
      badge: ev.category ? `Featured Event · ${ev.category}` : prev.badge,
      title: ev.title || prev.title,
      description: ev.description || prev.description,
      eventDate: ev.date || prev.eventDate,
      eventTime: ev.timeRange || prev.eventTime,
      eventLocation: ev.location || prev.eventLocation,
    }))
  }

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Page Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 sm:p-6 rounded-2xl border border-zinc-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-wider text-zinc-500">
            <span>Configuration</span>
            <span>&bull;</span>
            <span>Visitor Arrival Modal</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mt-1">
            Website Visitor Popup
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Enable or disable the arrival popup and customize the featured event or announcement shown to visitors.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-200 text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Live</span>
          </a>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-200 text-xs font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Changes</span>
          </button>
        </div>
      </div>

      {saveMessage && (
        <div className="p-3.5 rounded-xl bg-zinc-100 border border-zinc-300 text-zinc-800 text-xs font-medium flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-zinc-700 shrink-0" />
          <span>{saveMessage}</span>
        </div>
      )}

      {/* Visibility & Display Controls */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div
            className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
              formData.enabled
                ? 'bg-zinc-900 border-zinc-900 text-white'
                : 'bg-zinc-100 border-zinc-200 text-zinc-500'
            }`}
          >
            {formData.enabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="text-sm font-bold text-zinc-900">Popup Visibility Status</h3>
              <span
                className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                  formData.enabled
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-zinc-100 text-zinc-600 border-zinc-200'
                }`}
              >
                {formData.enabled ? 'Enabled' : 'Disabled'}
              </span>
            </div>
            <p className="text-xs text-zinc-500 mt-1">
              {formData.enabled
                ? 'Visitors see this popup automatically when opening the public website.'
                : 'Popup is disabled and will not be shown to website visitors.'}
            </p>
            <label className="inline-flex items-center gap-2 mt-3 text-xs font-medium text-zinc-700 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.showOncePerSession !== false}
                onChange={(e) => updateField('showOncePerSession', e.target.checked)}
                className="w-4 h-4 rounded border-zinc-300 text-zinc-900 focus:ring-0"
              />
              <span>Show once per browser session (do not reopen after visitor closes it)</span>
            </label>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleEnabled}
          aria-pressed={Boolean(formData.enabled)}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
            formData.enabled
              ? 'bg-zinc-100 hover:bg-zinc-200 text-zinc-900 border border-zinc-300'
              : 'bg-zinc-900 hover:bg-zinc-800 text-white'
          }`}
        >
          {formData.enabled ? (
            <>
              <EyeOff className="w-3.5 h-3.5" />
              <span>Disable Popup</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" />
              <span>Enable Popup</span>
            </>
          )}
        </button>
      </div>

      {/* Live Theme Preview */}
      <div className="bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden shadow-xl">
        <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 font-mono text-zinc-300 text-[11px]">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                formData.enabled ? 'bg-emerald-400' : 'bg-zinc-500'
              }`}
            ></span>
            <span>LIVE POPUP PREVIEW</span>
          </div>
          <span className="text-[10px] font-mono uppercase text-zinc-400 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800">
            {formData.enabled ? 'Active on Public Site' : 'Currently Hidden'}
          </span>
        </div>

        <div className="p-5 sm:p-8 bg-[#091326]/90 flex justify-center">
          <div
            className={`w-full max-w-3xl transition-opacity ${
              formData.enabled ? '' : 'opacity-45 pointer-events-none'
            }`}
          >
            <VisitorPopupCard data={formData} previewMode={true} />
          </div>
        </div>
      </div>

      {/* Form Content Editor */}
      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        {/* Left Column: Event Content */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-zinc-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-zinc-100">
            <h3 className="text-sm font-bold text-zinc-900 flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-zinc-600" />
              <span>Popup Event Content</span>
            </h3>

            {calendarEvents.length > 0 && (
              <select
                defaultValue=""
                onChange={(e) => {
                  if (e.target.value) {
                    handleImportEvent(e.target.value)
                    e.target.value = ''
                  }
                }}
                className="px-2.5 py-1 border border-zinc-200 rounded-lg text-[11px] bg-zinc-50 text-zinc-700 cursor-pointer"
              >
                <option value="">Import from Calendar Event...</option>
                {calendarEvents.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.title} ({ev.date})
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                Eyebrow Badge
              </label>
              <input
                type="text"
                value={formData.badge || ''}
                onChange={(e) => updateField('badge', e.target.value)}
                placeholder="Featured Campus Event"
                className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                Highlight Tag
              </label>
              <input
                type="text"
                value={formData.highlightTag || ''}
                onChange={(e) => updateField('highlightTag', e.target.value)}
                placeholder="Open to Students & Parents"
                className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
              Headline Title *
            </label>
            <input
              type="text"
              required
              value={formData.title || ''}
              onChange={(e) => updateField('title', e.target.value)}
              placeholder="Annual Science & Robotics Exhibition 2026"
              className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs font-bold text-zinc-900"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
              Subtitle
            </label>
            <input
              type="text"
              value={formData.subtitle || ''}
              onChange={(e) => updateField('subtitle', e.target.value)}
              placeholder="Open Campus Showcase · Satdobato, Lalitpur"
              className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
              Description
            </label>
            <textarea
              rows={4}
              value={formData.description || ''}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder="Describe the event, highlights, or visitor instructions..."
              className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs text-zinc-700 leading-relaxed"
            />
          </div>
        </div>

        {/* Right Column: Schedule, Media & Actions */}
        <div className="space-y-5">
          {/* Schedule & Venue */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-zinc-200 space-y-4">
            <h3 className="text-sm font-bold text-zinc-900 flex items-center gap-2 pb-2 border-b border-zinc-100">
              <Calendar className="w-4 h-4 text-zinc-600" />
              <span>Event Schedule &amp; Venue</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                  Event Date
                </label>
                <input
                  type="date"
                  value={formData.eventDate || ''}
                  onChange={(e) => updateField('eventDate', e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                  Time Range
                </label>
                <input
                  type="text"
                  value={formData.eventTime || ''}
                  onChange={(e) => updateField('eventTime', e.target.value)}
                  placeholder="11:00 AM – 03:00 PM"
                  className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                Venue / Location
              </label>
              <input
                type="text"
                value={formData.eventLocation || ''}
                onChange={(e) => updateField('eventLocation', e.target.value)}
                placeholder="Auditorium Hall A & Science Labs"
                className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs"
              />
            </div>
          </div>

          {/* Visual & Actions */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-zinc-200 space-y-4">
            <h3 className="text-sm font-bold text-zinc-900 flex items-center gap-2 pb-2 border-b border-zinc-100">
              <ImageIcon className="w-4 h-4 text-zinc-600" />
              <span>Banner Image &amp; Action Buttons</span>
            </h3>

            <div>
              <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                Image URL (leave blank for text-only layout)
              </label>
              <input
                type="text"
                value={formData.imageUrl || ''}
                onChange={(e) => updateField('imageUrl', e.target.value)}
                placeholder="/images/science-lab.jpg"
                className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs font-mono"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PRESET_IMAGES.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => updateField('imageUrl', preset.url)}
                    className="px-2 py-0.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 rounded text-[10px] cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-zinc-100">
              <div>
                <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                  Primary Button Text
                </label>
                <input
                  type="text"
                  value={formData.buttonText || ''}
                  onChange={(e) => updateField('buttonText', e.target.value)}
                  placeholder="View Event Schedule"
                  className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                  Primary Button Link
                </label>
                <input
                  type="text"
                  value={formData.buttonLink || ''}
                  onChange={(e) => updateField('buttonLink', e.target.value)}
                  placeholder="/notices"
                  className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs font-mono"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-zinc-500">
              <Link2 className="w-3 h-3" />
              <span>Quick links:</span>
              {QUICK_ROUTES.map((route) => (
                <button
                  key={route.path}
                  type="button"
                  onClick={() => updateField('buttonLink', route.path)}
                  className="px-2 py-0.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 rounded font-mono cursor-pointer"
                >
                  {route.path}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-zinc-100">
              <div>
                <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                  Secondary Button Text (Optional)
                </label>
                <input
                  type="text"
                  value={formData.secondaryButtonText || ''}
                  onChange={(e) => updateField('secondaryButtonText', e.target.value)}
                  placeholder="Apply Now"
                  className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                  Secondary Button Link
                </label>
                <input
                  type="text"
                  value={formData.secondaryButtonLink || ''}
                  onChange={(e) => updateField('secondaryButtonLink', e.target.value)}
                  placeholder="/admissions"
                  className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs font-mono"
                />
              </div>
            </div>
          </div>
        </div>
      </form>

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
