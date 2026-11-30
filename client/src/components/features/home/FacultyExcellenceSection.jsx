import { Link } from 'react-router-dom'
import {
  BookOpen,
  Award,
  Users,
  ShieldCheck,
  Star,
  Lightbulb,
  Compass,
  Heart,
  Mail,
  ArrowRight,
} from 'lucide-react'
import { useCMS } from '../../../context/CMSContext'
import Reveal from '../../common/Reveal'

const ICON_MAP = {
  BookOpen,
  Award,
  Users,
  ShieldCheck,
  Star,
  Lightbulb,
  Compass,
  Heart,
}

function getInitials(name = '') {
  return String(name)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'BF'
}

export default function FacultyExcellenceSection() {
  const { cms } = useCMS()
  const aboutSection = cms.home?.aboutSection || {}
  const pillars = aboutSection.pillars || []
  const facultyData = cms.faculty || {}
  const facultyHeader = facultyData.header || {}
  const facultyList = facultyData.items || []

  const hasPillarsSection =
    pillars.length > 0 || Boolean(aboutSection.title) || Boolean(aboutSection.description)

  if (!hasPillarsSection && facultyList.length === 0) {
    return null
  }

  return (
    <section className="py-20 sm:py-28 bg-[#FBF9F4] border-b border-[#0F1E36]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Part A: Academic Excellence Pillars (Asymmetrical Hairline Matrix) */}
        {hasPillarsSection && (
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-4 space-y-4">
                <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
                  <span>05</span>
                  <span className="w-8 h-px bg-[#AD8944]"></span>
                  <span>{aboutSection.badge || 'Academic Pillars'}</span>
                </div>
                {aboutSection.title && (
                  <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#091326] tracking-[-0.015em] leading-[1.12]">
                    {aboutSection.title}
                  </h2>
                )}
                {aboutSection.description && (
                  <p className="text-sm text-[#334155] leading-[1.75]">
                    {aboutSection.description}
                  </p>
                )}
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#0F1E36]/15">
                {pillars.map((pillar, i) => {
                  const Icon = ICON_MAP[pillar.icon] || BookOpen
                  return (
                    <div
                      key={pillar.id || i}
                      className="p-7 sm:p-8 border-r border-b border-[#0F1E36]/15 bg-[#FBF9F4] hover:bg-[#F3EDE0]/55 transition-colors space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] tracking-[0.18em] text-[#8D6E32]">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <Icon
                          className="w-5 h-5 text-[#1B4B3A]"
                          strokeWidth={1.35}
                        />
                      </div>
                      <h3 className="font-editorial text-2xl font-medium text-[#091326]">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </Reveal>
        )}

        {/* Part B: Faculty & Academic Leadership Portraits */}
        {facultyList.length > 0 && (
          <Reveal delay={60}>
            <div className="space-y-10 pt-8 border-t border-[#0F1E36]/15">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#1B4B3A] block">
                    {facultyHeader.badge || 'Faculty & Academic Mentors'}
                  </span>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-medium text-[#091326]">
                    {facultyHeader.title || 'Educators & Department Chairs'}
                  </h3>
                </div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#091326] border-b border-[#AD8944] pb-1 hover:text-[#1B4B3A] transition-colors self-start sm:self-auto"
                >
                  <span>About Academic Leadership</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                {facultyList.map((member, idx) => (
                    <article
                      key={member.id || idx}
                      className="group border-t border-[#0F1E36]/20 pt-5 space-y-4"
                    >
                      <div className="relative aspect-[3/4] overflow-hidden border border-[#0F1E36]/15 bg-[#F3EDE0]">
                        {member.imageUrl ? (
                          <img
                            src={member.imageUrl}
                            alt={member.name}
                            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-[#091326] text-[#C8A45D] font-editorial text-5xl">
                            {getInitials(member.name)}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2 pt-1">
                        <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#8D6E32]">
                          {member.department}
                        </div>
                        <h4 className="font-editorial text-2xl font-medium text-[#091326] leading-tight">
                          {member.name}
                        </h4>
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
                            className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#64748B] hover:text-[#091326] pt-1 transition-colors"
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
          </Reveal>
        )}
      </div>
    </section>
  )
}
