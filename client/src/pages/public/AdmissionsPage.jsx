import { useState } from 'react'
import { Send, CheckCircle2, AlertCircle, PhoneCall, Clock, MapPin } from 'lucide-react'
import { useCMS } from '../../context/CMSContext'
import ContactPhoneList from '../../components/common/ContactPhoneList'
import { getContactPhones } from '../../utils/contact'

const STAGES = [
  { step: '01', title: 'Application Submission', note: 'Submit digital form or visit the admissions desk.' },
  { step: '02', title: 'Entrance Assessment', note: 'Stream readiness evaluation for incoming applicants.' },
  { step: '03', title: 'Academic Counseling', note: 'Parent–student consultation with department coordinators.' },
  { step: '04', title: 'Document Verification', note: 'Complete enrollment & confirm session schedule.' },
]

export default function AdmissionsPage() {
  const { cms, submitAdmissionApplication } = useCMS()
  const admissions = cms.admissions || {}
  const header = admissions.header || {}
  const academicTracks = (cms.academics?.programs || []).map((p) => p.level).filter(Boolean)
  const programOptions =
    (admissions.programs?.length ? admissions.programs : academicTracks) || []

  const contactInfo = cms.contact?.info || {}
  const settings = cms.settings || {}
  const address = contactInfo.address || settings.address || ''
  const openingHours = contactInfo.hours || settings.openingHours || ''
  const phones = getContactPhones(cms)

  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    program: '',
    previousSchool: '',
    gpaScore: '',
    message: '',
  })

  const selectedProgram = formData.program || programOptions[0] || ''

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setSubmitError('')
    try {
      await submitAdmissionApplication({ ...formData, program: selectedProgram })
      setSubmitted(true)
    } catch (err) {
      setSubmitError(err?.message || 'Unable to submit application right now. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="bg-[#FBF9F4]">
      {/* Masthead */}
      <section className="bg-[#091326] text-[#FBF9F4] py-20 sm:py-24 border-b border-[#AD8944]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8A45D]">
            <span>{header.badge || 'Admissions'}</span>
            {header.session && (
              <>
                <span className="w-8 h-px bg-[#C8A45D]/70"></span>
                <span>Session {header.session}</span>
              </>
            )}
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-medium text-[#FBF9F4] tracking-[-0.015em] leading-[1.06] max-w-3xl">
            {header.title || 'Online Admission Application'}
          </h1>
          {header.description && (
            <p className="text-sm sm:text-base text-[#E5DCC9]/80 leading-[1.75] max-w-2xl">
              {header.description}
            </p>
          )}
          {header.isOpen === false && (
            <div className="mt-4 p-3.5 border border-[#C8A45D]/40 bg-[#0F1E36] text-[#E5DCC9] text-xs inline-flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#C8A45D]" />
              <span>Admissions are currently closed for online submission. Please contact our counseling desk.</span>
            </div>
          )}
        </div>
      </section>

      {/* Main Split Application Spread */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 5 Columns: Process & Desk Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
                Admission Process
              </span>
              <h2 className="font-editorial text-3xl font-medium text-[#091326]">
                Four Steps to Enrollment
              </h2>
              <div className="border-t border-[#0F1E36]/15 divide-y divide-[#0F1E36]/12">
                {STAGES.map((st) => (
                  <div key={st.step} className="py-4 flex items-start gap-4">
                    <span className="font-mono text-xs text-[#8D6E32] pt-0.5">{st.step}</span>
                    <div>
                      <div className="text-sm font-semibold text-[#091326]">{st.title}</div>
                      <div className="text-xs text-[#334155] mt-0.5">{st.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {(address || openingHours || phones.length > 0) && (
              <div className="bg-[#F3EDE0] border border-[#0F1E36]/15 p-6 space-y-3.5 text-xs">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#1B4B3A]">
                  Admissions Counseling Desk
                </div>
                {address && (
                  <div className="flex items-center gap-2.5 text-[#091326] font-semibold">
                    <MapPin className="w-4 h-4 text-[#AD8944]" />
                    <span>{address}</span>
                  </div>
                )}
                {openingHours && (
                  <div className="flex items-center gap-2.5 text-[#334155]">
                    <Clock className="w-4 h-4 text-[#AD8944]" />
                    <span>{openingHours}</span>
                  </div>
                )}
                {phones.length > 0 && (
                  <div className="flex items-start gap-2.5 text-[#334155] font-mono">
                    <PhoneCall className="w-4 h-4 text-[#AD8944] shrink-0 mt-0.5" />
                    <ContactPhoneList
                      phones={phones}
                      linkClassName="hover:text-[#091326] transition-colors"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right 7 Columns: Online Application Dossier Form */}
          <div className="lg:col-span-7 bg-[#F3EDE0]/65 border border-[#0F1E36]/15 p-8 sm:p-10">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-12 h-12 border border-[#1B4B3A] bg-[#1B4B3A] text-[#FBF9F4] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="font-editorial text-3xl font-medium text-[#091326]">
                  Application Received
                </h2>
                <p className="text-[#334155] max-w-md mx-auto text-sm leading-relaxed">
                  Thank you for applying to Bright Future School / College. Our admissions desk will review your submission and reach out within two business days.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-3 rounded-[2px] bg-[#0F1E36] text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#1B4B3A] cursor-pointer"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="pb-4 border-b border-[#0F1E36]/12">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
                    Applicant Form
                  </span>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#091326] mt-1">
                    Student Registration Details
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#334155] mb-1.5">
                      Applicant Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[2px] border border-[#0F1E36]/20 bg-[#FBF9F4] focus:outline-none focus:border-[#0F1E36] text-sm"
                      placeholder="Full legal name"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#334155] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[2px] border border-[#0F1E36]/20 bg-[#FBF9F4] focus:outline-none focus:border-[#0F1E36] text-sm"
                      placeholder="name@domain.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#334155] mb-1.5">
                      Contact Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[2px] border border-[#0F1E36]/20 bg-[#FBF9F4] focus:outline-none focus:border-[#0F1E36] text-sm"
                      placeholder="+977 98XXXXXXXX"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#334155] mb-1.5">
                      Target Academic Program *
                    </label>
                    {programOptions.length > 0 ? (
                      <select
                        required
                        value={selectedProgram}
                        onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-[2px] border border-[#0F1E36]/20 bg-[#FBF9F4] focus:outline-none focus:border-[#0F1E36] text-sm"
                      >
                        {programOptions.map((opt, i) => (
                          <option key={i} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type="text"
                        required
                        value={formData.program}
                        onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                        placeholder="Specify desired academic program"
                        className="w-full px-3.5 py-2.5 rounded-[2px] border border-[#0F1E36]/20 bg-[#FBF9F4] focus:outline-none focus:border-[#0F1E36] text-sm"
                      />
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#334155] mb-1.5">
                      Previous School / Institution
                    </label>
                    <input
                      type="text"
                      value={formData.previousSchool}
                      onChange={(e) => setFormData({ ...formData, previousSchool: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[2px] border border-[#0F1E36]/20 bg-[#FBF9F4] focus:outline-none focus:border-[#0F1E36] text-sm"
                      placeholder="Previous school attended"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#334155] mb-1.5">
                      GPA / Score
                    </label>
                    <input
                      type="text"
                      value={formData.gpaScore}
                      onChange={(e) => setFormData({ ...formData, gpaScore: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[2px] border border-[#0F1E36]/20 bg-[#FBF9F4] focus:outline-none focus:border-[#0F1E36] text-sm"
                      placeholder="e.g. 3.65 GPA"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#334155] mb-1.5">
                    Additional Notes or Questions
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[2px] border border-[#0F1E36]/20 bg-[#FBF9F4] focus:outline-none focus:border-[#0F1E36] text-sm leading-relaxed"
                    placeholder="Share subject interests, scholarship inquiries, or questions..."
                  />
                </div>

                {submitError && (
                  <div className="p-3 border border-red-300 bg-red-50 text-red-800 text-xs">
                    {submitError}
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={header.isOpen === false || submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-[2px] bg-[#0F1E36] hover:bg-[#1B4B3A] disabled:opacity-50 text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#C8A45D]" />
                    <span>{submitting ? 'Submitting...' : 'Submit Application'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
