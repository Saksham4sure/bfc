import { useState } from 'react'
import {
  Plus,
  Trash2,
  Save,
  RotateCcw,
  ExternalLink,
} from 'lucide-react'
import { useCMSEditor } from '../../../hooks/useCMSEditor'
import { useSnackbar } from '../../../context/SnackbarContext'
import ConfirmModal from '../../../components/admin/ConfirmModal'
import ImageUploadField from '../../../components/admin/ImageUploadField'

export default function EditFacultyPage() {
  const { showSuccess, showError } = useSnackbar()
  const {
    formData,
    setFormData,
    isSaving,
    saveContent,
    requestReset,
    confirmDialog,
    setConfirmDialog,
  } = useCMSEditor('faculty')
  const [showAddModal, setShowAddModal] = useState(false)
  const [newFaculty, setNewFaculty] = useState({
    name: '',
    designation: '',
    department: 'Science',
    email: '',
    phone: '',
    imageUrl: '',
    bio: '',
  })

  const handleSave = async () => {
    await saveContent(formData, 'Faculty list updated successfully.')
  }

  const handleReset = () => {
    requestReset({
      title: 'Clear Faculty Page',
      message: 'Clear all Faculty Page content stored in the database? Unsaved changes will be lost.',
      confirmLabel: 'Clear Page',
      successText: 'Faculty page cleared.',
    })
  }

  const deleteFaculty = (id) => {
    const target = (formData.items || []).find((f) => f.id === id)
    setConfirmDialog({
      title: 'Remove Faculty Member',
      message: `Are you sure you want to remove "${target?.name || 'this faculty member'}"?`,
      confirmLabel: 'Remove',
      onConfirm: () => {
        setFormData((prev) => ({
          ...prev,
          items: (prev.items || []).filter((f) => f.id !== id),
        }))
        setConfirmDialog(null)
        showSuccess('Faculty member removed. Save changes to publish.', {
          eyebrow: 'Faculty · Removed',
        })
      },
    })
  }

  const handleFacultyImageChange = (id, imageUrl) => {
    setFormData((prev) => ({
      ...prev,
      items: (prev.items || []).map((f) => (f.id === id ? { ...f, imageUrl } : f)),
    }))
  }

  const handleAdd = (e) => {
    e.preventDefault()
    if (!newFaculty.name?.trim()) {
      showError('Faculty member full name is required.', {
        eyebrow: 'Validation Error',
      })
      return
    }
    const facultyToAdd = {
      id: `fac-${Date.now()}`,
      ...newFaculty,
    }
    setFormData({
      ...formData,
      items: [...(formData.items || []), facultyToAdd],
    })
    setShowAddModal(false)
    setNewFaculty({
      name: '',
      designation: '',
      department: 'Science',
      email: '',
      phone: '',
      imageUrl: '',
      bio: '',
    })
    showSuccess('Faculty member added. Save changes to publish.', {
      eyebrow: 'Faculty · Added',
    })
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 sm:p-6 rounded-2xl border border-zinc-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-wider text-zinc-500">
            <span>Page CMS</span>
            <span>&bull;</span>
            <span>Faculty &amp; Staff</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mt-1">
            Faculty &amp; Academic Leadership
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Manage principal, coordinators, department chairs, and educators.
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

      {/* Faculty List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-zinc-900">
            Faculty Members ({(formData.items || []).length})
          </h3>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 text-white text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Faculty Member
          </button>
        </div>

        {showAddModal && (
          <div className="bg-white p-5 rounded-2xl border border-zinc-300 space-y-3">
            <h4 className="text-xs font-bold uppercase text-zinc-900">New Faculty Member</h4>
            <form onSubmit={handleAdd} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newFaculty.name}
                    onChange={(e) => setNewFaculty({ ...newFaculty, name: e.target.value })}
                    className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">Designation</label>
                  <input
                    type="text"
                    value={newFaculty.designation}
                    onChange={(e) => setNewFaculty({ ...newFaculty, designation: e.target.value })}
                    className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">Department</label>
                  <input
                    type="text"
                    value={newFaculty.department}
                    onChange={(e) => setNewFaculty({ ...newFaculty, department: e.target.value })}
                    className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">Email</label>
                  <input
                    type="email"
                    value={newFaculty.email}
                    onChange={(e) => setNewFaculty({ ...newFaculty, email: e.target.value })}
                    className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              <ImageUploadField
                label="Portrait Photo"
                value={newFaculty.imageUrl}
                onChange={(url) => setNewFaculty((prev) => ({ ...prev, imageUrl: url }))}
                folder="bright-future/faculty"
                compact={true}
              />

              <div>
                <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">Bio</label>
                <textarea
                  rows={2}
                  value={newFaculty.bio}
                  onChange={(e) => setNewFaculty({ ...newFaculty, bio: e.target.value })}
                  className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 border border-zinc-200 rounded-lg text-xs text-zinc-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-zinc-900 text-white text-xs font-semibold rounded-lg"
                >
                  Save Faculty
                </button>
              </div>
            </form>
          </div>
        )}

        {(formData.items || []).length === 0 ? (
          <div className="bg-white rounded-xl border border-zinc-200 p-8 text-center text-xs text-zinc-500">
            No faculty members added yet. Click &ldquo;Add Faculty Member&rdquo; to publish staff profiles.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(formData.items || []).map((fac) => (
              <div key={fac.id} className="bg-white rounded-xl border border-zinc-200 p-4 space-y-3 relative">
                <button
                  onClick={() => deleteFaculty(fac.id)}
                  className="absolute top-3 right-3 text-zinc-400 hover:text-red-500 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <div>
                  <span className="text-[10px] font-mono uppercase text-zinc-500">{fac.department}</span>
                  <h4 className="text-sm font-bold text-zinc-900">{fac.name}</h4>
                  <p className="text-xs text-zinc-600 font-medium">{fac.designation}</p>
                </div>
                {fac.bio && <p className="text-xs text-zinc-500 line-clamp-2">{fac.bio}</p>}
                <ImageUploadField
                  label="Portrait Photo"
                  value={fac.imageUrl || ''}
                  onChange={(url) => handleFacultyImageChange(fac.id, url)}
                  folder="bright-future/faculty"
                  compact={true}
                />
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
