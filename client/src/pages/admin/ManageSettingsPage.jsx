import { Save, RotateCcw } from 'lucide-react'
import { useCMSEditor } from '../../hooks/useCMSEditor'
import SaveStatusBanner from '../../components/admin/SaveStatusBanner'
import ConfirmModal from '../../components/admin/ConfirmModal'

export default function ManageSettingsPage() {
  const {
    formData: settings,
    setFormData: setSettings,
    isSaving,
    saveMessage,
    saveError,
    saveContent,
    requestReset,
    confirmDialog,
    setConfirmDialog,
  } = useCMSEditor('settings')

  const handleSubmit = async (e) => {
    e.preventDefault()
    await saveContent(settings, 'Site settings saved to database.')
  }

  const handleReset = () => {
    requestReset({
      title: 'Clear Site Settings',
      message: 'Clear all saved institution configuration fields? Unsaved changes will be lost.',
      confirmLabel: 'Clear Settings',
      successText: 'Site settings cleared.',
    })
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900">Site Configuration</h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Update global institution details, contact parameters, and admissions status stored in database.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-200 text-xs font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Clear</span>
        </button>
      </div>

      <SaveStatusBanner message={saveMessage} error={saveError} />

      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1.5">
                Institution Name
              </label>
              <input
                type="text"
                value={settings.name || ''}
                onChange={(e) => setSettings((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="e.g. Bright Future School / College"
                className="w-full px-3.5 py-2 border border-zinc-200 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1.5">
                Institution Tagline
              </label>
              <input
                type="text"
                value={settings.tagline || ''}
                onChange={(e) => setSettings((prev) => ({ ...prev, tagline: e.target.value }))}
                placeholder="Short institutional mission or tagline"
                className="w-full px-3.5 py-2 border border-zinc-200 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1.5">
                Official Email
              </label>
              <input
                type="email"
                value={settings.email || ''}
                onChange={(e) => setSettings((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="name@domain.com"
                className="w-full px-3.5 py-2 border border-zinc-200 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1.5">
                Phone Number
              </label>
              <input
                type="text"
                value={settings.phone || ''}
                onChange={(e) => setSettings((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="Official phone number"
                className="w-full px-3.5 py-2 border border-zinc-200 rounded-lg text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1.5">
                Physical Address
              </label>
              <input
                type="text"
                value={settings.address || ''}
                onChange={(e) => setSettings((prev) => ({ ...prev, address: e.target.value }))}
                placeholder="Campus street & city"
                className="w-full px-3.5 py-2 border border-zinc-200 rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1.5">
                Opening Hours
              </label>
              <input
                type="text"
                value={settings.openingHours || ''}
                onChange={(e) => setSettings((prev) => ({ ...prev, openingHours: e.target.value }))}
                placeholder="e.g. Sun–Fri: 6:00 AM – 5:00 PM"
                className="w-full px-3.5 py-2 border border-zinc-200 rounded-lg text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1.5">
              Accreditation &amp; Affiliation
            </label>
            <input
              type="text"
              value={settings.accreditation || ''}
              onChange={(e) => setSettings((prev) => ({ ...prev, accreditation: e.target.value }))}
              placeholder="e.g. Affiliated with National Examination Board (NEB)"
              className="w-full px-3.5 py-2 border border-zinc-200 rounded-lg text-sm"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 disabled:opacity-50 text-white font-semibold text-xs transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          </div>
        </form>
      </div>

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
