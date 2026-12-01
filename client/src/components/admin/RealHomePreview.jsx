import { MapPin, PhoneCall, Clock, ArrowUpRight } from 'lucide-react'
import HeroSlider from '../features/home/HeroSlider'
import WelcomeStoriesSection from '../features/home/WelcomeStoriesSection'
import AcademicProgramsShowcase from '../features/home/AcademicProgramsShowcase'
import CampusExperienceSection from '../features/home/CampusExperienceSection'
import StatisticsLedgerSection from '../features/home/StatisticsLedgerSection'
import FacultyExcellenceSection from '../features/home/FacultyExcellenceSection'
import AdmissionsProcessSection from '../features/home/AdmissionsProcessSection'
import NoticesAndEventsSection from '../features/home/NoticesAndEventsSection'
import TestimonialsSection from '../features/home/TestimonialsSection'
import { useCMS } from '../../context/CMSContext'
import { COLLEGE_INFO, STATIC_NAV_LINKS } from '../../utils/constants'
import { getContactPhones, getPrimaryContactPhone } from '../../utils/contact'

/**
 * RealHomePreview renders the live editorial Home Page components
 * using draft data from the Admin Home Page editor.
 */
export default function RealHomePreview({ data = {} }) {
  const { cms } = useCMS()
  const homeData = data || {}
  const stats = homeData.stats || []
  const welcomeStories = homeData.welcomeStories || []
  const heroSlides = homeData.heroSlides || []
  const heroSliderTheme = homeData.heroSliderTheme || 'editorial-broadsheet'
  const settings = cms.settings || {}
  const contactInfo = cms.contact?.info || {}
  const topAddress = contactInfo.address || settings.address || ''
  const topPhone = getPrimaryContactPhone(cms)
  const contactPhones = getContactPhones(cms)
  const topHours = contactInfo.hours || settings.openingHours || ''
  const brandName = settings.name || COLLEGE_INFO.shortName
  const fullName = settings.name || COLLEGE_INFO.name

  return (
    <div className="w-full bg-[#FBF9F4] text-[#0F1E36] select-none">
      {/* Top Scholarly Ribbon */}
      {(topAddress || topPhone || topHours) && (
        <div className="bg-[#091326] text-[#E5DCC9]/85 text-[11px] py-2 px-4 border-b border-[#AD8944]/25">
          <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
            <div className="flex items-center gap-4 text-[11px]">
              {topAddress && (
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-[#C8A45D]" />
                  {topAddress}
                </span>
              )}
              {topAddress && topPhone && <span className="hidden sm:inline text-[#FBF9F4]/20">|</span>}
              {topPhone && (
                <span className="flex items-center gap-1.5 font-mono">
                  <PhoneCall className="w-3 h-3 text-[#C8A45D]" />
                  {topPhone}
                </span>
              )}
              {(topAddress || topPhone) && topHours && (
                <span className="hidden md:inline text-[#FBF9F4]/20">|</span>
              )}
              {topHours && (
                <span className="hidden md:flex items-center gap-1.5 text-[#E5DCC9]/70">
                  <Clock className="w-3 h-3 text-[#C8A45D]" />
                  {topHours}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Masthead Navbar Preview */}
      <div className="border-b border-[#0F1E36]/12 bg-[#FBF9F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
          <div className="flex items-center gap-3.5">
            <img src="/bfc.png" alt="BFC Logo" className="w-11 h-11 object-contain shrink-0" />
            <div className="border-l border-[#0F1E36]/15 pl-3">
              <span className="block font-editorial text-xl font-semibold text-[#091326] leading-none">
                {brandName}
              </span>
              {topAddress && (
                <span className="block text-[10px] font-semibold text-[#64748B] uppercase tracking-[0.2em] mt-1">
                  {topAddress}
                </span>
              )}
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-1">
            {STATIC_NAV_LINKS.map((link) => (
              <span
                key={link.id}
                className="px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#334155]"
              >
                {link.label}
              </span>
            ))}
          </div>

          <div className="hidden lg:flex items-center">
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FBF9F4] bg-[#0F1E36]">
              <span>Apply Now</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A45D]" />
            </span>
          </div>
        </div>
      </div>

      {/* 1. Editorial Hero */}
      <section id="preview-hero">
        <HeroSlider
          customSlides={heroSlides}
          themeOverride={heroSliderTheme}
          inPreview={true}
        />
      </section>

      {/* 2. Institutional Stories */}
      <section id="preview-stories">
        <WelcomeStoriesSection stories={welcomeStories} />
      </section>

      {/* 3. Academic Programs */}
      <section id="preview-academics">
        <AcademicProgramsShowcase />
      </section>

      {/* 4. Campus Life */}
      <section id="preview-campus">
        <CampusExperienceSection />
      </section>

      {/* 5. Statistics Ledger */}
      <section id="preview-stats">
        <StatisticsLedgerSection stats={stats} />
      </section>

      {/* 6. Pillars & Faculty */}
      <section id="preview-pillars">
        <FacultyExcellenceSection />
      </section>

      {/* 7. Admissions */}
      <section id="preview-admissions">
        <AdmissionsProcessSection />
      </section>

      {/* 8. Notices & Events */}
      <section id="preview-notices">
        <NoticesAndEventsSection />
      </section>

      {/* 9. Student Voices */}
      <section id="preview-testimonials">
        <TestimonialsSection />
      </section>

      {/* Footer Preview */}
      <footer className="bg-[#091326] text-[#E5DCC9]/70 border-t-2 border-[#AD8944] py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5">
            <img src="/bfc.png" alt="Logo" className="w-6 h-6 object-contain bg-[#FBF9F4] p-0.5" />
            <span>&copy; {new Date().getFullYear()} {fullName}. All rights reserved.</span>
          </div>
          {(topAddress || contactPhones.length > 0) && (
            <div className="font-mono text-[11px] text-[#C8A45D]">
              {[topAddress, ...contactPhones].filter(Boolean).join(' · ')}
            </div>
          )}
        </div>
      </footer>
    </div>
  )
}
