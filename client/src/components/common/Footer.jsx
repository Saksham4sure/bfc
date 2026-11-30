import { Link } from 'react-router-dom'
import { MapPin, Clock, ArrowUpRight, ShieldCheck } from 'lucide-react'
import { COLLEGE_INFO, STATIC_NAV_LINKS } from '../../utils/constants'
import { useCMS } from '../../context/CMSContext'
import { getProgramPath } from '../../utils/academics'

export default function Footer() {
  const { cms } = useCMS()
  const currentYear = new Date().getFullYear()
  const ctaBanner = cms.home?.ctaBanner || {}
  const programs = cms.academics?.programs || []
  const settings = cms.settings || {}
  const contactInfo = cms.contact?.info || {}

  const institutionName = settings.name || COLLEGE_INFO.name
  const tagline = settings.tagline || ''
  const accreditation = settings.accreditation || ''
  const address = contactInfo.address || settings.address || ''
  const phone = contactInfo.phone || settings.phone || ''
  const email = contactInfo.email || settings.email || ''
  const hours = contactInfo.hours || settings.openingHours || ''
  const landlines = Array.isArray(contactInfo.landlines) ? contactInfo.landlines : []
  const mobilePhones = Array.isArray(contactInfo.mobilePhones) ? contactInfo.mobilePhones : []

  return (
    <footer className="bg-[#091326] text-[#E5DCC9]/80 border-t-2 border-[#AD8944]">
      {/* Architectural Top Invitation Band (Only shown when configured via Admin Panel) */}
      {(ctaBanner.title || ctaBanner.description) && (
        <div className="border-b border-[#FBF9F4]/12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                {cms.admissions?.header?.badge && (
                  <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8A45D]">
                    <span className="w-6 h-px bg-[#C8A45D]"></span>
                    <span>{cms.admissions.header.badge}</span>
                  </div>
                )}
                {ctaBanner.title && (
                  <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.6rem] font-medium text-[#FBF9F4] tracking-[-0.01em] leading-[1.12]">
                    {ctaBanner.title}
                  </h2>
                )}
                {ctaBanner.description && (
                  <p className="text-sm text-[#E5DCC9]/75 max-w-2xl leading-relaxed">
                    {ctaBanner.description}
                  </p>
                )}
              </div>

              <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-3.5">
                {ctaBanner.buttonText && (
                  <Link
                    to={ctaBanner.buttonLink || '/admissions'}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[2px] bg-[#C8A45D] hover:bg-[#AD8944] text-[#091326] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                  >
                    <span>{ctaBanner.buttonText}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                )}
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[2px] border border-[#FBF9F4]/30 hover:border-[#FBF9F4] text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>Counseling Desk</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Institutional Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Col 1: Crest & Institutional Identity */}
          <div className="lg:col-span-4 space-y-5 lg:pr-6">
            <Link to="/" className="inline-flex items-center gap-3.5 group">
              <img
                src="/bfc.png"
                alt={`${institutionName} Crest`}
                className="w-14 h-14 object-contain bg-[#FBF9F4] p-1 rounded-[2px] shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div>
                <span className="block font-editorial text-xl font-semibold text-[#FBF9F4] leading-tight">
                  {institutionName}
                </span>
                {address && (
                  <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] mt-1">
                    {address}
                  </span>
                )}
              </div>
            </Link>

            {tagline && (
              <p className="text-xs sm:text-sm text-[#E5DCC9]/70 leading-relaxed">
                {tagline}
              </p>
            )}

            {accreditation && (
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] border border-[#FBF9F4]/15 bg-[#0F1E36] text-[11px] font-medium text-[#E5DCC9]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C8A45D]" />
                  {accreditation}
                </span>
              </div>
            )}

            {hours && (
              <div className="pt-2 border-t border-[#FBF9F4]/10 flex items-center gap-3 text-xs">
                <Clock className="w-4 h-4 text-[#C8A45D] shrink-0" />
                <div>
                  <span className="text-[#E5DCC9]/60 block text-[11px]">Campus &amp; Office Hours</span>
                  <span className="text-[#FBF9F4] font-medium">{hours}</span>
                </div>
              </div>
            )}
          </div>

          {/* Col 2: Academic Streams */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] pb-2 border-b border-[#FBF9F4]/12">
              Academics
            </h3>
            <ul className="space-y-2.5 text-xs">
              {programs.length === 0 ? (
                <li className="text-[#E5DCC9]/55">No streams published yet.</li>
              ) : (
                programs.map((prog, idx) => (
                  <li key={prog.id || idx}>
                    <Link
                      to={getProgramPath(prog)}
                      className="text-[#E5DCC9]/75 hover:text-[#FBF9F4] transition-colors"
                    >
                      {prog.level}
                    </Link>
                  </li>
                ))
              )}
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] pb-2 border-b border-[#FBF9F4]/12">
              Institution
            </h3>
            <ul className="space-y-2.5 text-xs">
              {STATIC_NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.path}
                    className="text-[#E5DCC9]/75 hover:text-[#FBF9F4] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Ledger */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] pb-2 border-b border-[#FBF9F4]/12 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>Admissions &amp; Contact Desk</span>
            </h3>

            {!address && !phone && !email && landlines.length === 0 && mobilePhones.length === 0 ? (
              <p className="text-xs text-[#E5DCC9]/55">
                Contact details have not been published yet.
              </p>
            ) : (
              <div className="space-y-3.5 text-xs">
                {address && (
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#E5DCC9]/50">
                      Campus Address
                    </div>
                    <div className="text-[#FBF9F4] font-medium mt-0.5">{address}</div>
                  </div>
                )}

                {phone && landlines.length === 0 && mobilePhones.length === 0 && (
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#E5DCC9]/50">
                      Telephone
                    </div>
                    <div className="font-mono text-[#E5DCC9] mt-0.5">{phone}</div>
                  </div>
                )}

                {landlines.length > 0 && (
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#E5DCC9]/50">
                      Administration Landlines
                    </div>
                    <div className="font-mono text-[#E5DCC9] mt-0.5 flex flex-wrap gap-x-2.5 gap-y-1">
                      {landlines.map((tel) => (
                        <a
                          key={tel}
                          href={`tel:${tel.replace(/-/g, '')}`}
                          className="hover:text-[#C8A45D] transition-colors"
                        >
                          {tel}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {mobilePhones.length > 0 && (
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#E5DCC9]/50">
                      Admissions Mobile Desk
                    </div>
                    <div className="font-mono text-[#E5DCC9] mt-0.5 flex flex-wrap gap-x-2.5 gap-y-1">
                      {mobilePhones.map((mob) => (
                        <a
                          key={mob}
                          href={`tel:${mob}`}
                          className="hover:text-[#C8A45D] transition-colors"
                        >
                          {mob}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {email && (
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#E5DCC9]/50">
                      Official Email
                    </div>
                    <a
                      href={`mailto:${email}`}
                      className="text-[#FBF9F4] hover:text-[#C8A45D] font-mono mt-0.5 inline-block transition-colors"
                    >
                      {email}
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Colophon Bottom Bar */}
        <div className="mt-14 pt-7 border-t border-[#FBF9F4]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#E5DCC9]/55">
          <div>
            &copy; {currentYear} {institutionName}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            {address && (
              <>
                <span>{address}</span>
                <span className="text-[#FBF9F4]/20">·</span>
              </>
            )}
            <Link to="/notices" className="hover:text-[#FBF9F4] transition-colors">
              Notices &amp; Calendar
            </Link>
            <span className="text-[#FBF9F4]/20">·</span>
            <Link to="/contact" className="hover:text-[#FBF9F4] transition-colors">
              Counseling Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
