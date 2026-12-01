import { Link } from 'react-router-dom'
import { ArrowUpRight, PhoneCall, Clock, MapPin } from 'lucide-react'
import { useCMS } from '../../../context/CMSContext'
import Reveal from '../../common/Reveal'
import ContactPhoneList from '../../common/ContactPhoneList'
import { getContactPhones } from '../../../utils/contact'

const ADMISSION_STAGES = [
  {
    numeral: 'I',
    title: 'Online or Campus Application',
    desc: 'Complete the digital admission application or submit forms directly at our admissions counter with recent academic transcripts.',
  },
  {
    numeral: 'II',
    title: 'Entrance Assessment',
    desc: 'Applicants sit for a stream-specific conceptual readiness assessment.',
  },
  {
    numeral: 'III',
    title: 'Academic Counseling & Interview',
    desc: 'Meet with department coordinators alongside parents or guardians to confirm subject combinations and scholarship eligibility.',
  },
  {
    numeral: 'IV',
    title: 'Verification & Enrollment',
    desc: 'Finalize registration, submit verified academic documentation, and receive orientation schedules prior to session opening.',
  },
]

export default function AdmissionsProcessSection() {
  const { cms } = useCMS()
  const admissions = cms.admissions || {}
  const header = admissions.header || {}
  const academicTracks = (cms.academics?.programs || []).map((p) => p.level).filter(Boolean)
  const programs = (admissions.programs?.length ? admissions.programs : academicTracks) || []
  const contactInfo = cms.contact?.info || {}
  const settings = cms.settings || {}

  const address = contactInfo.address || settings.address || ''
  const hours = contactInfo.hours || settings.openingHours || ''
  const phones = getContactPhones(cms)
  const isOpen = header.isOpen !== false

  if (!header.title && !header.description && !header.badge && programs.length === 0) {
    return null
  }

  return (
    <section className="py-20 sm:py-28 bg-[#F3EDE0]/80 border-b border-[#0F1E36]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 5 Columns: Admissions Dossier */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
              <span>06</span>
              <span className="w-8 h-px bg-[#AD8944]"></span>
              <span>{header.badge || 'Admissions'}</span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-medium text-[#091326] tracking-[-0.015em] leading-[1.1]">
              {header.title || (
                <>
                  A Thoughtful &amp; Transparent Path to{' '}
                  <span className="italic font-normal text-[#1B4B3A]">Enrollment</span>
                </>
              )}
            </h2>

            {header.description && (
              <p className="text-sm sm:text-[0.98rem] text-[#334155] leading-[1.75]">
                {header.description}
              </p>
            )}

            {/* Open Intake Indicator */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 border border-[#1B4B3A]/30 bg-[#E5EFEA]/70 text-[#133529] text-xs font-medium">
              <span
                className={`w-2 h-2 ${isOpen ? 'bg-[#1B4B3A]' : 'bg-[#64748B]'}`}
              ></span>
              <span>
                {isOpen
                  ? `Applications Open${header.session ? ` · Session ${header.session}` : ''}`
                  : 'Admissions Currently Closed — Contact Counseling Desk'}
              </span>
            </div>

            {/* Eligible Streams List */}
            {programs.length > 0 && (
              <div className="border-t border-[#0F1E36]/15 pt-5 space-y-2.5">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#64748B]">
                  Open Academic Tracks
                </div>
                <div className="flex flex-wrap gap-2">
                  {programs.map((prog) => (
                    <span
                      key={prog}
                      className="px-3 py-1 bg-[#FBF9F4] border border-[#0F1E36]/15 text-xs font-medium text-[#091326]"
                    >
                      {prog}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Direct Counseling Contact */}
            {(address || hours || phones.length > 0) && (
              <div className="bg-[#FBF9F4] border border-[#0F1E36]/15 p-5 space-y-3 text-xs">
                {address && (
                  <div className="flex items-center gap-2.5 text-[#091326] font-semibold">
                    <MapPin className="w-4 h-4 text-[#AD8944]" />
                    <span>{address}</span>
                  </div>
                )}
                {hours && (
                  <div className="flex items-center gap-2.5 text-[#334155]">
                    <Clock className="w-4 h-4 text-[#AD8944]" />
                    <span>{hours}</span>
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

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[2px] bg-[#0F1E36] hover:bg-[#1B4B3A] text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                <span>Begin Online Application</span>
                <ArrowUpRight className="w-4 h-4 text-[#C8A45D]" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[2px] border border-[#0F1E36]/25 hover:border-[#0F1E36] text-[#091326] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                <span>Visit Counseling Desk</span>
              </Link>
            </div>
          </Reveal>

          {/* Right 7 Columns: Four-Stage Admissions Progression */}
          <Reveal delay={90} className="lg:col-span-7">
            <div className="bg-[#FBF9F4] border border-[#0F1E36]/15 divide-y divide-[#0F1E36]/12">
              <div className="px-6 sm:px-8 py-5 bg-[#091326] text-[#FBF9F4] flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8A45D]">
                  Admissions Procedure
                </span>
                <span className="text-[11px] font-mono text-[#E5DCC9]/70">
                  4-Stage Review
                </span>
              </div>

              {ADMISSION_STAGES.map((stage) => (
                <div
                  key={stage.numeral}
                  className="p-6 sm:p-8 flex items-start gap-6 hover:bg-[#F3EDE0]/45 transition-colors"
                >
                  <div className="w-10 h-10 border border-[#AD8944]/60 bg-[#F3EDE0]/60 flex items-center justify-center shrink-0 font-editorial text-xl italic text-[#091326]">
                    {stage.numeral}
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-editorial text-2xl font-medium text-[#091326]">
                      {stage.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#334155] leading-[1.7]">
                      {stage.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
