import { Link } from 'react-router-dom'
import { MapPin, Clock, ArrowUpRight, ShieldCheck, Award } from 'lucide-react'
import { COLLEGE_INFO, DEFAULT_NAV_LINKS } from '../../utils/constants'
import { useCMS } from '../../context/CMSContext'

export default function Footer() {
  const { cms } = useCMS()
  const currentYear = new Date().getFullYear()
  const ctaBanner = cms.home?.ctaBanner || {}

  return (
    <footer className="bg-[#091326] text-[#E5DCC9]/80 border-t-2 border-[#AD8944]">
      {/* Architectural Top Invitation Band */}
      <div className="border-b border-[#FBF9F4]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8A45D]">
                <span className="w-6 h-px bg-[#C8A45D]"></span>
                <span>Admissions · Academic Session 2026/2027</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.6rem] font-medium text-[#FBF9F4] tracking-[-0.01em] leading-[1.12]">
                {ctaBanner.title || 'Begin Your Educational Journey at Bright Future'}
              </h2>
              <p className="text-sm text-[#E5DCC9]/75 max-w-2xl leading-relaxed">
                {ctaBanner.description ||
                  'Offering foundational schooling from Grades 1–10 and NEB +2 Science, Management, and Humanities & Law streams in Satdobato, Lalitpur.'}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-3.5">
              <Link
                to={ctaBanner.buttonLink || '/admissions'}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[2px] bg-[#C8A45D] hover:bg-[#AD8944] text-[#091326] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                <span>{ctaBanner.buttonText || 'Apply Now'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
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

      {/* Main Institutional Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Col 1: Crest & Institutional Identity */}
          <div className="lg:col-span-4 space-y-5 lg:pr-6">
            <Link to="/" className="inline-flex items-center gap-3.5 group">
              <img
                src="/bfc.png"
                alt="Bright Future College Crest"
                className="w-14 h-14 object-contain bg-[#FBF9F4] p-1 rounded-[2px] shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div>
                <span className="block font-editorial text-xl font-semibold text-[#FBF9F4] leading-tight">
                  {COLLEGE_INFO.name}
                </span>
                <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] mt-1">
                  Satdobato · Lalitpur · Nepal
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-[#E5DCC9]/70 leading-relaxed">
              {COLLEGE_INFO.tagline}. Dedicated to conceptual mastery, laboratory inquiry, civic character, and attentive student mentorship.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] border border-[#FBF9F4]/15 bg-[#0F1E36] text-[11px] font-medium text-[#E5DCC9]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C8A45D]" />
                {COLLEGE_INFO.accreditation}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] border border-[#FBF9F4]/15 bg-[#0F1E36] text-[11px] font-medium text-[#E5DCC9]">
                <Award className="w-3.5 h-3.5 text-[#C8A45D]" />
                Est. {COLLEGE_INFO.establishedBS} ({COLLEGE_INFO.established})
              </span>
            </div>

            <div className="pt-2 border-t border-[#FBF9F4]/10 flex items-center gap-3 text-xs">
              <Clock className="w-4 h-4 text-[#C8A45D] shrink-0" />
              <div>
                <span className="text-[#E5DCC9]/60 block text-[11px]">Campus &amp; Office Hours</span>
                <span className="text-[#FBF9F4] font-medium">{COLLEGE_INFO.openingHours} (Sunday – Friday)</span>
              </div>
            </div>
          </div>

          {/* Col 2: Academic Streams */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] pb-2 border-b border-[#FBF9F4]/12">
              Academics
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/academics" className="text-[#E5DCC9]/75 hover:text-[#FBF9F4] transition-colors">
                  School Level (Grades 1–10)
                </Link>
              </li>
              <li>
                <Link to="/academics" className="text-[#E5DCC9]/75 hover:text-[#FBF9F4] transition-colors">
                  +2 Science Stream
                </Link>
              </li>
              <li>
                <Link to="/academics" className="text-[#E5DCC9]/75 hover:text-[#FBF9F4] transition-colors">
                  +2 Management Stream
                </Link>
              </li>
              <li>
                <Link to="/academics" className="text-[#E5DCC9]/75 hover:text-[#FBF9F4] transition-colors">
                  +2 Humanities &amp; Law
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-[#E5DCC9]/75 hover:text-[#FBF9F4] transition-colors">
                  Laboratories &amp; Library
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] pb-2 border-b border-[#FBF9F4]/12">
              Institution
            </h3>
            <ul className="space-y-2.5 text-xs">
              {DEFAULT_NAV_LINKS.map((link) => (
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

            <div className="space-y-3.5 text-xs">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#E5DCC9]/50">
                  Campus Address
                </div>
                <div className="text-[#FBF9F4] font-medium mt-0.5">{COLLEGE_INFO.address}</div>
              </div>

              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#E5DCC9]/50">
                  Administration Landlines
                </div>
                <div className="font-mono text-[#E5DCC9] mt-0.5 flex flex-wrap gap-x-2.5 gap-y-1">
                  {COLLEGE_INFO.landlines.map((tel) => (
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

              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#E5DCC9]/50">
                  Admissions Mobile Desk
                </div>
                <div className="font-mono text-[#E5DCC9] mt-0.5 flex flex-wrap gap-x-2.5 gap-y-1">
                  {COLLEGE_INFO.mobilePhones.map((mob) => (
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

              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#E5DCC9]/50">
                  Official Email
                </div>
                <a
                  href={`mailto:${COLLEGE_INFO.email}`}
                  className="text-[#FBF9F4] hover:text-[#C8A45D] font-mono mt-0.5 inline-block transition-colors"
                >
                  {COLLEGE_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Colophon Bottom Bar */}
        <div className="mt-14 pt-7 border-t border-[#FBF9F4]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#E5DCC9]/55">
          <div>
            &copy; {currentYear} {COLLEGE_INFO.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>Satdobato, Lalitpur, Nepal</span>
            <span className="text-[#FBF9F4]/20">·</span>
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
