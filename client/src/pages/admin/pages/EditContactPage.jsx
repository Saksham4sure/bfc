import {
  MapPin,
  Save,
  RotateCcw,
  ExternalLink,
  Inbox,
} from 'lucide-react'
import { useCMS } from '../../../context/CMSContext'
import { useCMSEditor } from '../../../hooks/useCMSEditor'
import { useAdminSectionScroll } from '../../../hooks/useAdminSectionScroll'
import { useSnackbar } from '../../../context/SnackbarContext'
import ConfirmModal from '../../../components/admin/ConfirmModal'
import PhoneNumbersInput from '../../../components/admin/PhoneNumbersInput'
import { normalizeContactPage, sanitizePhoneList } from '../../../utils/contact'

export default function EditContactPage() {
  useAdminSectionScroll()
  const { toggleInquiryReadStatus } = useCMS()
  const { showSuccess, showError } = useSnackbar()
  const {
    formData,
    setFormData,
    isSaving,
    saveContent,
    requestReset,
    confirmDialog,
    setConfirmDialog,
  } = useCMSEditor('contact', normalizeContactPage)

  const handleSave = async () => {
    const info = formData.info || {}
    const cleanedPhones = sanitizePhoneList(info.phones)
    const payload = {
      ...formData,
      info: {
        ...info,
        phones: cleanedPhones,
        phone: cleanedPhones[0] || '',
        landlines: [],
        mobilePhones: [],
      },
    }
    await saveContent(payload, 'Contact info updated successfully.')
  }

  const handleReset = () => {
    requestReset({
      title: 'Clear Contact Page',
      message: 'Clear Contact Page settings stored in the database? Unsaved changes will be lost.',
      confirmLabel: 'Clear Page',
      successText: 'Contact info cleared.',
    })
  }

  const handleInfoChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      info: { ...(prev.info || {}), [field]: value },
    }))
  }

  const handlePhonesChange = (nextPhones) => {
    const cleaned = sanitizePhoneList(nextPhones)
    setFormData((prev) => ({
      ...prev,
      info: {
        ...(prev.info || {}),
        phones: nextPhones,
        phone: cleaned[0] || '',
      },
    }))
  }

  const toggleInquiryRead = async (id) => {
    try {
      await toggleInquiryReadStatus(id)
      setFormData((prev) => ({
        ...prev,
        inquiries: (prev.inquiries || []).map((inq) =>
          inq.id === id ? { ...inq, isRead: true } : inq
        ),
      }))
      showSuccess('Inquiry marked as read.', {
        eyebrow: 'Inbox · Updated',
      })
    } catch (err) {
      showError(err?.message || 'Failed to update inquiry status.', {
        eyebrow: 'Update Failed',
      })
    }
  }

  const inquiries = formData.inquiries || []

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 sm:p-6 rounded-2xl border border-zinc-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-wider text-zinc-500">
            <span>Page CMS</span>
            <span>&bull;</span>
            <span>Contact &amp; Inquiries</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mt-1">
            Contact Details &amp; User Inquiries
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Manage official address, telephone numbers, hours, and inbox messages.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="/contact"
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

      {/* Campus Info Configuration */}
      <div id="section-info" className="scroll-mt-6 bg-white p-6 rounded-2xl border border-zinc-200 space-y-4">
        <h3 className="text-sm font-bold text-zinc-900 flex items-center gap-2">
          <MapPin className="w-4 h-4 text-zinc-600" />
          Campus Location &amp; Hotlines
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Address</label>
            <input
              type="text"
              value={formData.info?.address || ''}
              onChange={(e) => handleInfoChange('address', e.target.value)}
              className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Email</label>
            <input
              type="email"
              value={formData.info?.email || ''}
              onChange={(e) => handleInfoChange('email', e.target.value)}
              className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Office Hours</label>
            <input
              type="text"
              value={formData.info?.hours || ''}
              onChange={(e) => handleInfoChange('hours', e.target.value)}
              className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs"
            />
          </div>
        </div>

        <div className="pt-2 border-t border-zinc-100">
          <PhoneNumbersInput
            label="Phone Desk Numbers"
            values={formData.info?.phones || []}
            onChange={handlePhonesChange}
          />
        </div>
      </div>

      {/* Inquiries Inbox */}
      <div id="section-inquiries" className="scroll-mt-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-zinc-900 flex items-center gap-2">
            <Inbox className="w-4 h-4 text-zinc-600" />
            <span>User Inquiries ({inquiries.length})</span>
          </h3>
        </div>

        {inquiries.length === 0 ? (
          <div className="bg-white rounded-2xl border border-zinc-200 p-8 text-center text-xs text-zinc-500">
            No user inquiries received yet.
          </div>
        ) : (
          <div className="space-y-3">
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                className={`p-4 sm:p-5 rounded-2xl border transition-colors ${
                  inq.isRead ? 'bg-white border-zinc-200' : 'bg-zinc-50 border-zinc-300 font-medium'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-bold text-zinc-900">{inq.subject}</h4>
                    <div className="flex items-center gap-2 text-xs text-zinc-500 mt-0.5">
                      <span>{inq.name} ({inq.email})</span>
                      <span>&bull;</span>
                      <span className="font-mono">{inq.date}</span>
                    </div>
                  </div>

                  {!inq.isRead ? (
                    <button
                      onClick={() => toggleInquiryRead(inq.id)}
                      className="px-2.5 py-1 rounded-md text-xs font-medium border border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-700 cursor-pointer self-start sm:self-auto"
                    >
                      Mark as Read
                    </button>
                  ) : (
                    <span className="px-2.5 py-1 rounded-md text-xs font-medium border border-zinc-200 bg-zinc-50 text-zinc-500 self-start sm:self-auto">
                      Read
                    </span>
                  )}
                </div>

                <p className="mt-2 text-xs text-zinc-600 leading-relaxed">{inq.message}</p>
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
