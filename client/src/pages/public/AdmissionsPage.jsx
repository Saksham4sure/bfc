import { useState } from 'react'
import { Send, CheckCircle2, AlertCircle, PhoneCall, Clock, MapPin } from 'lucide-react'
import { useCMS } from '../../context/CMSContext'
import { COLLEGE_INFO } from '../../utils/constants'

const STAGES = [
  { step: '01', title: 'Application Submission', note: 'Submit digital form or visit Satdobato counter.' },
  { step: '02', title: 'Entrance Assessment', note: 'Stream readiness test for Grade XI applicants.' },
  { step: '03', title: 'Academic Counseling', note: 'Parent–student consultation with department chairs.' },
  { step: '04', title: 'Document Verification', note: 'Complete enrollment & confirm session schedule.' },
]

export default function AdmissionsPage() {
  const { cms, submitAdmissionApplication } = useCMS()
  const admissions = cms.admissions || {}
  const header = admissions.header || {}
  const programOptions = admissions.programs || [
    'School Level (Grades 1-10)',
    '+2 Science',
    '+2 Management',
    '+2 Humanities & Law',
  ]

  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    program: programOptions[0] || '+2 Science',
    previousSchool: '',
    gpaScore: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    submitAdmissionApplication(formData)
    setSubmitted(true)
  }

  return (
    <div className="bg-[#FBF9F4]">
      {/* Masthead */}
      <section className="bg-[#091326] text-[#FBF9F4] py-20 sm:py-24 border-b border-[#AD8944]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8A45D]">
            <span>{header.badge || 'Admissions 2026/2027'}</span>
            <span className="w-8 h-px bg-[#C8A45D]/70"></span>
            <span>Session {header.session || '2026/2027'}</span>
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

            <div className="bg-[#F3EDE0] border border-[#0F1E36]/15 p-6 space-y-3.5 text-xs">
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#1B4B3A]">
                Admissions Counseling Desk
              </div>
              <div className="flex items-center gap-2.5 text-[#091326] font-semibold">
                <MapPin className="w-4 h-4 text-[#AD8944]" />
                <span>{COLLEGE_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#334155]">
                <Clock className="w-4 h-4 text-[#AD8944]" />
                <span>Sunday – Friday · {COLLEGE_INFO.openingHours}</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#334155] font-mono">
                <PhoneCall className="w-4 h-4 text-[#AD8944]" />
                <span>{COLLEGE_INFO.phone}</span>
              </div>
            </div>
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
                      placeholder="applicant@example.com"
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
                    <select
                      value={formData.program}
                      onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[2px] border border-[#0F1E36]/20 bg-[#FBF9F4] focus:outline-none focus:border-[#0F1E36] text-sm"
                    >
                      {programOptions.map((opt, i) => (
                        <option key={i} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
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

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={header.isOpen === false}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-[2px] bg-[#0F1E36] hover:bg-[#1B4B3A] disabled:opacity-50 text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#C8A45D]" />
                    <span>Submit Application</span>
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
