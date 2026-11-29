import HeroSlider from '../../components/features/home/HeroSlider'
import WelcomeStoriesSection from '../../components/features/home/WelcomeStoriesSection'
import AcademicProgramsShowcase from '../../components/features/home/AcademicProgramsShowcase'
import CampusExperienceSection from '../../components/features/home/CampusExperienceSection'
import StatisticsLedgerSection from '../../components/features/home/StatisticsLedgerSection'
import FacultyExcellenceSection from '../../components/features/home/FacultyExcellenceSection'
import AdmissionsProcessSection from '../../components/features/home/AdmissionsProcessSection'
import NoticesAndEventsSection from '../../components/features/home/NoticesAndEventsSection'
import TestimonialsSection from '../../components/features/home/TestimonialsSection'
import { useCMS } from '../../context/CMSContext'

export default function HomePage() {
  const { cms } = useCMS()
  const homeData = cms.home || {}

  const stats = homeData.stats || []
  const welcomeStories = homeData.welcomeStories || []

  return (
    <div className="bg-[#FBF9F4]">
      {/* 1. Full-Width Editorial Hero Section */}
      <HeroSlider />

      {/* 2. Institutional Introduction & Principal's Story */}
      <WelcomeStoriesSection stories={welcomeStories} />

      {/* 3. Academic Programs (Asymmetrical Prospectus Directory) */}
      <AcademicProgramsShowcase />

      {/* 4. Campus Life & Student Experience Documentary Essay */}
      <CampusExperienceSection />

      {/* 5. Institutional Record & Statistics Ledger */}
      <StatisticsLedgerSection stats={stats} />

      {/* 6. Academic Pillars & Faculty Leadership */}
      <FacultyExcellenceSection />

      {/* 7. Admissions Process & Application Dossier */}
      <AdmissionsProcessSection />

      {/* 8. News, Notices & Academic Calendar Dispatch */}
      <NoticesAndEventsSection />

      {/* 9. Student & Alumni Perspectives */}
      <TestimonialsSection />
    </div>
  )
}
