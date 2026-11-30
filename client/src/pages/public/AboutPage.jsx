import { Link } from 'react-router-dom'
import { Eye, Target, Mail, ArrowRight } from 'lucide-react'
import { useCMS } from '../../context/CMSContext'
import { COLLEGE_INFO } from '../../utils/constants'
import Reveal from '../../components/common/Reveal'

function getInitials(name = '') {
  return String(name)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'BF'
}

export default function AboutPage() {
  const { cms } = useCMS()
  const about = cms.about || {}
  const header = about.header || {}
  const vision = about.vision || {}
  const mission = about.mission || {}
  const coreValues = about.coreValues || []
  const facultyItems = cms.faculty?.items || []

  return (
    <div className="bg-[#FBF9F4]">
      {/* Editorial Masthead */}
      <section className="bg-[#091326] text-[#FBF9F4] py-20 sm:py-24 border-b border-[#AD8944]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8A45D]">
                <span>{header.badge || 'About Our Institution'}</span>
                <span className="w-8 h-px bg-[#C8A45D]/70"></span>
                <span>Est. {COLLEGE_INFO.establishedBS}</span>
              </div>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-medium text-[#FBF9F4] tracking-[-0.015em] leading-[1.06]">
                {header.title || 'Shaping the Future with Knowledge & Values'}
              </h1>
              {header.description && (
                <p className="text-sm sm:text-base text-[#E5DCC9]/80 leading-[1.75] max-w-2xl">
                  {header.description}
                </p>
              )}
            </div>

            <div className="lg:col-span-4 lg:text-right border-l lg:border-l-0 lg:border-r border-[#C8A45D]/40 pl-4 lg:pl-0 lg:pr-5 space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D]">
                Affiliation
              </div>
              <div className="text-sm font-medium text-[#FBF9F4]">
                {COLLEGE_INFO.accreditation}
              </div>
              <div className="text-xs text-[#E5DCC9]/65">{COLLEGE_INFO.address}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Context & Documentary Frame */}
      <section className="py-20 border-b border-[#0F1E36]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#1B4B3A]">
                  01 · Heritage &amp; Campus Identity
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#091326] leading-[1.12]">
                  From Foundational Classrooms to Pre-University Scholarship
                </h2>
                <p className="text-sm sm:text-base text-[#334155] leading-[1.78] editorial-dropcap">
                  Situated in Satdobato, Lalitpur, Bright Future School / College brings Grades 1–10 schooling together with NEB +2 Science, Management, and Humanities &amp; Law divisions. Our campus balances structured academic discipline with active mentorship, practical laboratories, and quiet study halls.
                </p>
                <div className="pt-2">
                  <Link
                    to="/academics"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#091326] border-b border-[#AD8944] pb-1 hover:text-[#1B4B3A]"
                  >
                    <span>Explore Academic Programs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <figure className="space-y-2.5">
                  <div className="overflow-hidden border border-[#0F1E36]/15 aspect-[16/10] bg-[#F3EDE0]">
                    <img
                      src="/images/campus-hero.jpg"
                      alt="Bright Future College academic hall and courtyard"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="flex justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#64748B]">
                    <span>SATDOBATO ACADEMIC CAMPUS</span>
                    <span>LALITPUR, NEPAL</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission Editorial Spread */}
      <section className="py-20 bg-[#F3EDE0]/75 border-b border-[#0F1E36]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 border border-[#0F1E36]/15 bg-[#FBF9F4]">
              <div className="p-8 sm:p-12 border-b md:border-b-0 md:border-r border-[#0F1E36]/15 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
                    Institutional Vision
                  </span>
                  <Eye className="w-5 h-5 text-[#1B4B3A]" strokeWidth={1.35} />
                </div>
                <h2 className="font-editorial text-3xl font-medium text-[#091326]">
                  {vision.title || 'Our Vision'}
                </h2>
                <p className="text-sm sm:text-base text-[#334155] leading-[1.78]">
                  {vision.description}
                </p>
              </div>

              <div className="p-8 sm:p-12 bg-[#091326] text-[#FBF9F4] space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8A45D]">
                    Institutional Mission
                  </span>
                  <Target className="w-5 h-5 text-[#C8A45D]" strokeWidth={1.35} />
                </div>
                <h2 className="font-editorial text-3xl font-medium text-[#FBF9F4]">
                  {mission.title || 'Our Mission'}
                </h2>
                <p className="text-sm sm:text-base text-[#E5DCC9]/85 leading-[1.78]">
                  {mission.description}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Values Hairline Grid */}
      {coreValues.length > 0 && (
        <section className="py-20 border-b border-[#0F1E36]/12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
                02 · Guiding Principles
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#091326]">
                Core Institutional Values
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#0F1E36]/15">
              {coreValues.map((val, idx) => (
                <div
                  key={val.id || idx}
                  className="p-7 border-r border-b border-[#0F1E36]/15 bg-[#FBF9F4] space-y-3"
                >
                  <span className="font-mono text-[11px] text-[#8D6E32]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-editorial text-2xl font-medium text-[#091326]">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Faculty & Leadership Directory */}
      {facultyItems.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#1B4B3A]">
                03 · Academic Leadership
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#091326]">
                {cms.faculty?.header?.title || 'Educators & Department Chairs'}
              </h2>
              <p className="text-sm text-[#334155]">
                {cms.faculty?.header?.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {facultyItems.map((member, idx) => (
                <article
                  key={member.id || idx}
                  className="border-t border-[#0F1E36]/20 pt-5 space-y-4 group"
                >
                  <div className="aspect-[3/4] overflow-hidden border border-[#0F1E36]/15 bg-[#F3EDE0]">
                    {member.imageUrl ? (
                      <img
                        src={member.imageUrl}
                        alt={member.name}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#091326] text-[#C8A45D] font-editorial text-5xl">
                        {getInitials(member.name)}
                      </div>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#8D6E32]">
                      {member.department}
                    </span>
                    <h3 className="font-editorial text-2xl font-medium text-[#091326]">
                      {member.name}
                    </h3>
                    <div className="text-xs font-semibold text-[#1B4B3A]">
                      {member.designation}
                    </div>
                    {member.bio && (
                      <p className="text-xs sm:text-sm text-[#334155] leading-relaxed pt-1">
                        {member.bio}
                      </p>
                    )}
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#64748B] hover:text-[#091326] pt-1"
                      >
                        <Mail className="w-3 h-3 text-[#AD8944]" />
                        <span>{member.email}</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
