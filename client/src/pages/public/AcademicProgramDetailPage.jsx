import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  NotebookPen,
} from 'lucide-react'
import { useCMS } from '../../context/CMSContext'
import {
  findProgramBySlug,
  getProgramPath,
  getProgramSlug,
  getProgramSubNavs,
  slugifyText,
} from '../../utils/academics'
import Reveal from '../../components/common/Reveal'
import ContactPhoneList from '../../components/common/ContactPhoneList'
import { getContactPhones } from '../../utils/contact'

export default function AcademicProgramDetailPage() {
  const { slug, subSlug } = useParams()
  const { cms } = useCMS()
  const programs = cms.academics?.programs || []
  const contactInfo = cms.contact?.info || {}
  const settings = cms.settings || {}
  const deskAddress = contactInfo.address || settings.address || ''
  const deskHours = contactInfo.hours || settings.openingHours || ''
  const deskPhones = getContactPhones(cms)

  const programIndex = programs.findIndex(
    (p) => getProgramSlug(p) === slugifyText(slug) || p.id === slug
  )
  const program = programIndex >= 0 ? programs[programIndex] : findProgramBySlug(programs, slug)

  if (!program) {
    return (
      <div className="bg-[#FBF9F4] py-28 px-4 text-center">
        <div className="max-w-lg mx-auto space-y-5 border border-[#0F1E36]/15 bg-[#F3EDE0]/60 p-10">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
            Academics Directory
          </span>
          <h1 className="font-editorial text-4xl font-medium text-[#091326]">
            Academic Program Not Found
          </h1>
          <p className="text-sm text-[#334155] leading-relaxed">
            The academic pathway you requested could not be located. Browse our active programs below.
          </p>
          <Link
            to="/academics"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#0F1E36] hover:bg-[#1B4B3A] text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#C8A45D]" />
            <span>View All Academic Programs</span>
          </Link>
        </div>
      </div>
    )
  }

  const programSlug = getProgramSlug(program)
  const subNavs = getProgramSubNavs(program)
  const normalizedSubSlug = subSlug ? slugifyText(subSlug) : ''
  const activeSubNav = normalizedSubSlug
    ? subNavs.find((item) => slugifyText(item.slug || item.type) === normalizedSubSlug)
    : null

  const coverImage = program.imageUrl || ''

  const isMissingSubNav = Boolean(subSlug && !activeSubNav)

  return (
    <div className="bg-[#FBF9F4]">
      {/* Editorial Program Masthead */}
      <section className="bg-[#091326] text-[#FBF9F4] py-16 sm:py-22 border-b border-[#AD8944]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#E5DCC9]/65"
          >
            <Link to="/" className="hover:text-[#FBF9F4] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/academics" className="hover:text-[#FBF9F4] transition-colors">
              Academics
            </Link>
            <span>/</span>
            <Link
              to={getProgramPath(program)}
              className={!activeSubNav ? 'text-[#C8A45D]' : 'hover:text-[#FBF9F4] transition-colors'}
            >
              {program.level}
            </Link>
            {activeSubNav && (
              <>
                <span>/</span>
                <span className="text-[#C8A45D]">{activeSubNav.label}</span>
              </>
            )}
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8A45D]">
                <span>Pathway {program.code || String(Math.max(1, programIndex + 1))}</span>
                <span className="w-8 h-px bg-[#C8A45D]/70"></span>
                <span>{program.subtitle || 'NEB Affiliated Academic Stream'}</span>
              </div>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-medium text-[#FBF9F4] tracking-[-0.015em] leading-[1.05]">
                {program.level}
                {activeSubNav && (
                  <span className="block sm:inline font-normal italic text-[#E2D1AC] sm:ml-3">
                    — {activeSubNav.label}
                  </span>
                )}
              </h1>
              <p className="text-sm sm:text-base text-[#E5DCC9]/82 leading-[1.75] max-w-2xl">
                {activeSubNav?.overview || program.description}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#C8A45D] hover:bg-[#AD8944] text-[#091326] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                <span>Apply Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/academics"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-[#FBF9F4]/30 hover:border-[#FBF9F4] text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                <span>All Streams</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Sub-Navigation Bar — ONLY rendered when admin added sub-navs for this academic */}
      {subNavs.length > 0 && (
        <div className="bg-[#F3EDE0] border-b border-[#0F1E36]/15 sticky top-20 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-1 sm:gap-2 py-2">
            <Link
              to={`/academics/${programSlug}`}
              className={`px-4 py-2 text-[11px] font-mono uppercase tracking-[0.15em] border-b-2 transition-colors ${
                !subSlug
                  ? 'border-[#AD8944] text-[#091326] font-semibold bg-[#FBF9F4]'
                  : 'border-transparent text-[#475569] hover:text-[#091326]'
              }`}
            >
              Overview
            </Link>
            {subNavs.map((sub) => {
              const sSlug = slugifyText(sub.slug || sub.type)
              const isCurrent = normalizedSubSlug === sSlug
              return (
                <Link
                  key={sub.id || sSlug}
                  to={`/academics/${programSlug}/${sSlug}`}
                  className={`px-4 py-2 text-[11px] font-mono uppercase tracking-[0.15em] border-b-2 transition-colors ${
                    isCurrent
                      ? 'border-[#AD8944] text-[#091326] font-semibold bg-[#FBF9F4]'
                      : 'border-transparent text-[#475569] hover:text-[#091326]'
                  }`}
                >
                  {sub.label}
                </Link>
              )
            })}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <section className="py-16 sm:py-22 border-b border-[#0F1E36]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isMissingSubNav ? (
            <div className="max-w-2xl mx-auto border border-[#0F1E36]/15 bg-[#F3EDE0]/60 p-10 text-center space-y-4">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
                Section Unavailable
              </span>
              <h2 className="font-editorial text-3xl font-medium text-[#091326]">
                This sub-section has not been added yet
              </h2>
              <p className="text-sm text-[#334155]">
                Content for this sub-navigation tab has not been published for {program.level}.
              </p>
              <Link
                to={getProgramPath(program)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#0F1E36] text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.14em]"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#C8A45D]" />
                <span>Return to {program.level}</span>
              </Link>
            </div>
          ) : activeSubNav ? (
            <SubNavContentView
              program={program}
              programSlug={programSlug}
              subNav={activeSubNav}
            />
          ) : (
            <OverviewContentView
              program={program}
              programSlug={programSlug}
              coverImage={coverImage}
              subNavs={subNavs}
              deskAddress={deskAddress}
              deskHours={deskHours}
              deskPhones={deskPhones}
            />
          )}
        </div>
      </section>

      {/* Sibling Academic Pathways Directory */}
      {programs.length > 1 && (
        <section className="py-16 bg-[#F3EDE0]/65">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#0F1E36]/15 pb-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
                  Continue Exploring
                </span>
                <h2 className="font-editorial text-3xl font-medium text-[#091326] mt-1">
                  Other Academic Streams at Bright Future
                </h2>
              </div>
              <Link
                to="/academics"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#091326] border-b border-[#AD8944] pb-1"
              >
                <span>All Programs Overview</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#0F1E36]/15">
              {programs
                .filter((p) => getProgramSlug(p) !== programSlug)
                .map((other, idx) => (
                  <Link
                    key={other.id || idx}
                    to={getProgramPath(other)}
                    className="p-6 sm:p-7 border-r border-b border-[#0F1E36]/15 bg-[#FBF9F4] hover:bg-[#F3EDE0]/65 transition-colors group flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#8D6E32]">
                        {other.subtitle || 'NEB Academic Stream'}
                      </span>
                      <h3 className="font-editorial text-2xl font-medium text-[#091326] group-hover:text-[#1B4B3A] transition-colors">
                        {other.level}
                      </h3>
                      <p className="text-xs text-[#475569] line-clamp-2 leading-relaxed">
                        {other.description}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#091326]">
                      <span>Open Program Page</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#AD8944] group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

function OverviewContentView({
  program,
  programSlug,
  coverImage,
  subNavs,
  deskAddress,
  deskHours,
  deskPhones,
}) {
  return (
    <div className="space-y-16">
      <Reveal immediate>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <figure className="space-y-2.5">
              <div className="overflow-hidden border border-[#0F1E36]/15 bg-[#F3EDE0] aspect-[16/11]">
                {coverImage ? (
                  <img
                    src={coverImage}
                    alt={program.level}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#091326] text-[#FBF9F4] flex flex-col items-center justify-center p-8 text-center space-y-2">
                    <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8A45D]">
                      {program.subtitle || 'Academic Pathway'}
                    </span>
                    <span className="font-editorial text-3xl text-[#FBF9F4]">
                      {program.level}
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="flex justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#64748B]">
                <span>{program.level}</span>
                {deskAddress && <span>{deskAddress}</span>}
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#1B4B3A]">
                Program Overview
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#091326] leading-[1.12]">
                Academic Scope &amp; Preparation
              </h2>
              <p className="text-sm sm:text-base text-[#334155] leading-[1.78]">
                {program.description}
              </p>
            </div>

            {program.features && program.features.length > 0 && (
              <div className="pt-5 border-t border-[#0F1E36]/15 space-y-3">
                <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8D6E32]">
                  Key Curriculum &amp; Practical Highlights
                </h3>
                <ul className="space-y-2.5">
                  {program.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#182B4B]"
                    >
                      <Check className="w-4 h-4 text-[#1B4B3A] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-[#F3EDE0]/80 border border-[#0F1E36]/15 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs space-y-0.5">
                <div className="font-mono uppercase tracking-[0.15em] text-[#8D6E32] text-[10px]">
                  Counseling &amp; Admissions
                </div>
                {deskHours && (
                  <div className="font-semibold text-[#091326]">{deskHours}</div>
                )}
                {deskPhones.length > 0 && (
                  <ContactPhoneList
                    phones={deskPhones}
                    className="font-mono text-[#475569] flex flex-wrap items-center gap-x-2 gap-y-0.5"
                    linkClassName="hover:text-[#091326] transition-colors"
                  />
                )}
              </div>
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#0F1E36] hover:bg-[#1B4B3A] text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.14em] transition-colors shrink-0"
              >
                <span>Apply Online</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A45D]" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Dynamic Sub-Navigation Cards — ONLY visible if admin added Course Detail / Syllabus / Notes */}
      {subNavs.length > 0 && (
        <div className="pt-8 border-t border-[#0F1E36]/15 space-y-6">
          <div className="space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
              Program Resources
            </span>
            <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#091326]">
              Explore Academic Sections
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#0F1E36]/15">
            {subNavs.map((sub) => {
              const sSlug = slugifyText(sub.slug || sub.type)
              const Icon =
                sub.type === 'syllabus'
                  ? Layers
                  : sub.type === 'notes'
                  ? NotebookPen
                  : BookOpen
              return (
                <Link
                  key={sub.id || sSlug}
                  to={`/academics/${programSlug}/${sSlug}`}
                  className="p-7 border-r border-b border-[#0F1E36]/15 bg-[#FBF9F4] hover:bg-[#F3EDE0]/70 transition-colors group space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="w-5 h-5 text-[#1B4B3A]" strokeWidth={1.4} />
                    <ArrowRight className="w-4 h-4 text-[#AD8944] group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div>
                    <h4 className="font-editorial text-2xl font-medium text-[#091326]">
                      {sub.label}
                    </h4>
                    {sub.overview && (
                      <p className="text-xs text-[#475569] mt-1.5 line-clamp-2 leading-relaxed">
                        {sub.overview}
                      </p>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

function SubNavContentView({ program, programSlug, subNav }) {
  // 1. COURSE DETAIL VIEW
  if (subNav.type === 'course-detail') {
    const subjects = Array.isArray(subNav.subjects) ? subNav.subjects.filter(Boolean) : []
    return (
      <div className="space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#1B4B3A]">
                Course Detail · {program.level}
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#091326]">
                {subNav.label}
              </h2>
              <p className="text-sm sm:text-base text-[#334155] leading-[1.78]">
                {subNav.overview || program.description}
              </p>
            </div>

            {subjects.length > 0 && (
              <div className="pt-5 border-t border-[#0F1E36]/15 space-y-4">
                <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8D6E32]">
                  Core Subjects &amp; Curriculum Components
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#0F1E36]/15">
                  {subjects.map((subj, idx) => (
                    <div
                      key={idx}
                      className="p-4 border-r border-b border-[#0F1E36]/15 bg-[#FBF9F4] flex items-center gap-3 text-sm text-[#091326]"
                    >
                      <span className="font-mono text-[11px] text-[#8D6E32]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-medium">{subj}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {subNav.careerPaths && (
              <div className="bg-[#F3EDE0]/80 border-l-2 border-[#1B4B3A] p-6 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#1B4B3A]">
                  Higher Study &amp; Academic Pathways
                </span>
                <p className="text-sm text-[#091326] leading-relaxed">{subNav.careerPaths}</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-[#091326] text-[#FBF9F4] border border-[#AD8944]/35 p-8 space-y-6">
            <div className="border-b border-[#FBF9F4]/12 pb-4">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D]">
                Program Specification
              </span>
              <h3 className="font-editorial text-2xl font-medium mt-1">
                {program.level}
              </h3>
            </div>

            <dl className="space-y-4 text-xs">
              <div className="border-b border-[#FBF9F4]/10 pb-3 flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C8A45D] shrink-0 mt-0.5" />
                <div>
                  <dt className="font-mono uppercase tracking-[0.15em] text-[#E5DCC9]/55 text-[10px]">
                    Duration &amp; Shift
                  </dt>
                  <dd className="text-sm text-[#FBF9F4] mt-0.5">
                    {subNav.duration || 'Academic Session'}
                    {subNav.shift ? ` · ${subNav.shift}` : ''}
                  </dd>
                </div>
              </div>

              <div className="border-b border-[#FBF9F4]/10 pb-3 flex items-start gap-3">
                <GraduationCap className="w-4 h-4 text-[#C8A45D] shrink-0 mt-0.5" />
                <div>
                  <dt className="font-mono uppercase tracking-[0.15em] text-[#E5DCC9]/55 text-[10px]">
                    Eligibility Criteria
                  </dt>
                  <dd className="text-sm text-[#FBF9F4] mt-0.5">
                    {subNav.eligibility || 'Per National Examination Board (NEB) criteria'}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#C8A45D] hover:bg-[#AD8944] text-[#091326] text-xs font-semibold uppercase tracking-[0.14em]"
              >
                <span>Apply for Admission</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to={`/academics/${programSlug}`}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-[2px] border border-[#FBF9F4]/25 hover:border-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.14em]"
              >
                <span>Back to Overview</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // 2. SYLLABUS VIEW
  if (subNav.type === 'syllabus') {
    const units = Array.isArray(subNav.units) ? subNav.units : []
    return (
      <div className="space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#0F1E36]/15 pb-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[#1B4B3A]">
              <span>Syllabus Structure</span>
              {subNav.boardCode && (
                <>
                  <span>·</span>
                  <span className="text-[#8D6E32]">{subNav.boardCode}</span>
                </>
              )}
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#091326]">
              {program.level} — {subNav.label}
            </h2>
            {subNav.overview && (
              <p className="text-sm text-[#334155] leading-relaxed pt-1">{subNav.overview}</p>
            )}
          </div>

          {subNav.pdfUrl && (
            <a
              href={subNav.pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#0F1E36] hover:bg-[#1B4B3A] text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.14em] shrink-0"
            >
              <FileText className="w-4 h-4 text-[#C8A45D]" />
              <span>Download Syllabus Document</span>
            </a>
          )}
        </div>

        {units.length === 0 ? (
          <div className="border border-[#0F1E36]/15 bg-[#F3EDE0]/50 p-10 text-center space-y-2">
            <Layers className="w-6 h-6 text-[#8D6E32] mx-auto" />
            <div className="font-editorial text-2xl text-[#091326]">
              Syllabus Units Pending Publication
            </div>
            <p className="text-xs text-[#475569] max-w-md mx-auto">
              Unit-by-unit breakdown has not been entered for this stream yet. Check back or contact the academic department desk.
            </p>
          </div>
        ) : (
          <div className="border border-[#0F1E36]/15 bg-[#FBF9F4] overflow-hidden">
            <div className="hidden sm:grid grid-cols-12 bg-[#091326] text-[#C8A45D] text-[10px] font-mono uppercase tracking-[0.18em] px-6 py-3.5">
              <div className="col-span-4">Unit / Subject Module</div>
              <div className="col-span-6">Topics &amp; Scope</div>
              <div className="col-span-2 text-right">Hours / Credits</div>
            </div>
            <div className="divide-y divide-[#0F1E36]/12">
              {units.map((unit, idx) => (
                <div
                  key={unit.id || idx}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 px-6 py-5 hover:bg-[#F3EDE0]/40 transition-colors items-start"
                >
                  <div className="sm:col-span-4 space-y-1">
                    <span className="font-mono text-[10px] text-[#8D6E32] uppercase tracking-[0.16em]">
                      Module {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="font-editorial text-xl font-medium text-[#091326]">
                      {unit.title}
                    </div>
                  </div>
                  <div className="sm:col-span-6 text-xs sm:text-sm text-[#334155] leading-relaxed">
                    {unit.topics}
                  </div>
                  <div className="sm:col-span-2 sm:text-right font-mono text-xs text-[#1B4B3A] font-medium">
                    {unit.hours || '—'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  // 3. NOTES VIEW
  const materials = Array.isArray(subNav.materials) ? subNav.materials : []
  return (
    <div className="space-y-10">
      <div className="border-b border-[#0F1E36]/15 pb-6 space-y-2 max-w-3xl">
        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#1B4B3A]">
          Study Archive · {program.level}
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#091326]">
          {subNav.label} &amp; Reference Handouts
        </h2>
        {subNav.overview && (
          <p className="text-sm text-[#334155] leading-relaxed pt-1">{subNav.overview}</p>
        )}
      </div>

      {materials.length === 0 ? (
        <div className="border border-[#0F1E36]/15 bg-[#F3EDE0]/50 p-10 text-center space-y-2">
          <NotebookPen className="w-6 h-6 text-[#8D6E32] mx-auto" />
          <div className="font-editorial text-2xl text-[#091326]">
            Study Notes Archive Pending
          </div>
          <p className="text-xs text-[#475569] max-w-md mx-auto">
            Department lecture notes and study handouts will appear here once uploaded from the academic desk.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#0F1E36]/15">
          {materials.map((item, idx) => (
            <div
              key={item.id || idx}
              className="p-7 border-r border-b border-[#0F1E36]/15 bg-[#FBF9F4] hover:bg-[#F3EDE0]/55 transition-colors flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.16em]">
                  <span className="text-[#8D6E32]">{item.subject || program.level}</span>
                  <span className="text-[#64748B]">Note {String(idx + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="font-editorial text-2xl font-medium text-[#091326]">
                  {item.title}
                </h3>
                {item.summary && (
                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                    {item.summary}
                  </p>
                )}
              </div>

              {item.url && (
                <div>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#091326] border-b border-[#AD8944] pb-1 hover:text-[#1B4B3A]"
                  >
                    <span>Open Note Resource</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
