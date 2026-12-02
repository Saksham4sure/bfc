import {
  Info,
  Target,
  Plus,
  Trash2,
  Save,
  RotateCcw,
  ExternalLink,
} from 'lucide-react'
import { useCMSEditor } from '../../../hooks/useCMSEditor'
import { useAdminSectionScroll } from '../../../hooks/useAdminSectionScroll'
import { useSnackbar } from '../../../context/SnackbarContext'
import ConfirmModal from '../../../components/admin/ConfirmModal'

export default function EditAboutPage() {
  useAdminSectionScroll()
  const { showSuccess } = useSnackbar()
  const {
    formData,
    setFormData,
    isSaving,
    saveContent,
    requestReset,
    confirmDialog,
    setConfirmDialog,
  } = useCMSEditor('about')

  const handleSave = async () => {
    await saveContent(formData, 'About Page updated successfully.')
  }

  const handleReset = () => {
    requestReset({
      title: 'Clear About Page',
      message: 'Clear all About Page content stored for this page? Unsaved changes will be lost.',
      confirmLabel: 'Clear Page',
      successText: 'About Page content cleared.',
    })
  }

  const handleValueChange = (index, field, value) => {
    const updated = [...(formData.coreValues || [])]
    updated[index] = { ...updated[index], [field]: value }
    setFormData({ ...formData, coreValues: updated })
  }

  const addValue = () => {
    const updated = [
      ...(formData.coreValues || []),
      {
        id: `val-${Date.now()}`,
        title: '',
        desc: '',
      },
    ]
    setFormData({ ...formData, coreValues: updated })
    showSuccess('Core value added.', { eyebrow: 'About · Added' })
  }

  const deleteValue = (index) => {
    const target = (formData.coreValues || [])[index]
    setConfirmDialog({
      title: 'Remove Core Value',
      message: `Are you sure you want to remove "${target?.title || 'this core value'}"?`,
      confirmLabel: 'Remove',
      onConfirm: () => {
        setFormData((prev) => ({
          ...prev,
          coreValues: (prev.coreValues || []).filter((_, i) => i !== index),
        }))
        setConfirmDialog(null)
        showSuccess('Core value removed.', { eyebrow: 'About · Removed' })
      },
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
            <span>About Us</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mt-1">
            About Page Content
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Edit institutional overview, Vision, Mission, and Core Values.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="/about"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-200 text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Live</span>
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

      {/* Section 1: Page Header & Intro */}
      <div id="section-header" className="scroll-mt-6 bg-white p-6 rounded-2xl border border-zinc-200 space-y-4">
        <h3 className="text-sm font-bold text-zinc-900 flex items-center gap-2">
          <Info className="w-4 h-4 text-zinc-600" />
          Header &amp; Institution Introduction
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">
              Top Small Badge
            </label>
            <input
              type="text"
              value={formData.header?.badge || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  header: { ...formData.header, badge: e.target.value },
                })
              }
              className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">
              Main Page Headline
            </label>
            <input
              type="text"
              value={formData.header?.title || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  header: { ...formData.header, title: e.target.value },
                })
              }
              className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs font-bold"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">
            Introductory Paragraph
          </label>
          <textarea
            rows={3}
            value={formData.header?.description || ''}
            onChange={(e) =>
              setFormData({
                ...formData,
                header: { ...formData.header, description: e.target.value },
              })
            }
            className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs leading-relaxed"
          />
        </div>
      </div>

      {/* Section 2: Vision & Mission */}
      <div id="section-vision-mission" className="scroll-mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Vision */}
        <div className="bg-white p-6 rounded-2xl border border-zinc-200 space-y-4">
          <h3 className="text-sm font-bold text-zinc-900 flex items-center gap-2">
            <Target className="w-4 h-4 text-zinc-600" />
            Our Vision Card
          </h3>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Vision Title</label>
            <input
              type="text"
              value={formData.vision?.title || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  vision: { ...formData.vision, title: e.target.value },
                })
              }
              className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Vision Statement</label>
            <textarea
              rows={4}
              value={formData.vision?.description || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  vision: { ...formData.vision, description: e.target.value },
                })
              }
              className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs leading-relaxed"
            />
          </div>
        </div>

        {/* Mission */}
        <div className="bg-white p-6 rounded-2xl border border-zinc-200 space-y-4">
          <h3 className="text-sm font-bold text-zinc-900 flex items-center gap-2">
            <Target className="w-4 h-4 text-zinc-600" />
            Our Mission Card
          </h3>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Mission Title</label>
            <input
              type="text"
              value={formData.mission?.title || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  mission: { ...formData.mission, title: e.target.value },
                })
              }
              className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Mission Statement</label>
            <textarea
              rows={4}
              value={formData.mission?.description || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  mission: { ...formData.mission, description: e.target.value },
                })
              }
              className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs leading-relaxed"
            />
          </div>
        </div>
      </div>

      {/* Section 3: Core Values List */}
      <div id="section-core-values" className="scroll-mt-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-zinc-900">Institutional Core Values</h3>
            <p className="text-xs text-zinc-500">Highlighted pillars displayed on the About page.</p>
          </div>
          <button
            onClick={addValue}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-900 text-white text-xs font-medium cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Core Value
          </button>
        </div>

        {(formData.coreValues || []).length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-zinc-200 p-8 text-center text-xs text-zinc-500">
            No core values added yet. Click &ldquo;Add Core Value&rdquo; above to publish institutional principles.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(formData.coreValues || []).map((val, i) => (
              <div key={val.id || i} className="bg-white p-5 rounded-2xl border border-zinc-200 space-y-3 relative">
                <button
                  onClick={() => deleteValue(i)}
                  className="absolute top-4 right-4 text-zinc-400 hover:text-red-500 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Value Title</label>
                  <input
                    type="text"
                    value={val.title}
                    onChange={(e) => handleValueChange(i, 'title', e.target.value)}
                    className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={val.desc}
                    onChange={(e) => handleValueChange(i, 'desc', e.target.value)}
                    className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs text-zinc-600"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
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
