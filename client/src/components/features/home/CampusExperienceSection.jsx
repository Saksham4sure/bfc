import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useCMS } from '../../../context/CMSContext'
import Reveal from '../../common/Reveal'

const FALLBACK_GALLERY = [
  {
    id: 'g-lab',
    title: 'Physics, Chemistry & Biology Practical Inquiry',
    category: 'Laboratory',
    url: '/images/science-lab.jpg',
  },
  {
    id: 'g-lib',
    title: 'Quiet Reading Tables & Reference Collection',
    category: 'Library',
    url: '/images/library-study.jpg',
  },
  {
    id: 'g-sem',
    title: 'Focused Mathematics & Seminar Dialogue',
    category: 'Classroom',
    url: '/images/classroom-seminar.jpg',
  },
  {
    id: 'g-act',
    title: 'Peer Collaboration & Debate Preparation on Campus Steps',
    category: 'Student Life',
    url: '/images/campus-activity.jpg',
  },
]

export default function CampusExperienceSection() {
  const { cms } = useCMS()
  const cmsItems = cms.gallery?.items || []

  // Ensure curated documentary variety for the 4-frame essay
  const pickFrame = (idx, preferredFallback) => {
    const candidate = cmsItems[idx]
    if (candidate?.url && !candidate.url.includes('campus-hero.jpg')) {
      return candidate
    }
    return preferredFallback
  }

  const leadFrame = cmsItems.find((i) => i.category === 'Laboratory') || FALLBACK_GALLERY[0]
  const libraryFrame =
    cmsItems.find((i) => i.title?.toLowerCase().includes('library')) || FALLBACK_GALLERY[1]
  const seminarFrame =
    cmsItems.find((i) => i.url?.includes('classroom-seminar')) ||
    pickFrame(4, FALLBACK_GALLERY[2])
  const activityFrame =
    cmsItems.find((i) => i.url?.includes('campus-activity')) ||
    pickFrame(5, FALLBACK_GALLERY[3])

  return (
    <section className="py-20 sm:py-28 bg-[#FBF9F4] border-b border-[#0F1E36]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#0F1E36]/15">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
                <span>03</span>
                <span className="w-8 h-px bg-[#AD8944]"></span>
                <span>Campus Life &amp; Student Experience</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[3rem] font-medium text-[#091326] tracking-[-0.015em] leading-[1.08]">
                Laboratories, Quiet Libraries &amp; Daily Campus Rhythm
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col lg:items-end justify-between gap-4">
              <p className="text-sm text-[#334155] leading-relaxed lg:text-right max-w-md">
                A documentary portrait of everyday life across Satdobato — where focused laboratory experiments meet peer seminar discussions.
              </p>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#091326] border-b border-[#AD8944] pb-1 hover:text-[#1B4B3A] transition-colors"
              >
                <span>Open Full Documentary Archive</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Asymmetrical Documentary Photo Essay (Top Row: 7 + 5, Bottom Row: 5 + 7) */}
        <div className="pt-12 space-y-10">
          {/* Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <Reveal className="lg:col-span-7">
              <figure className="h-full flex flex-col group">
                <div className="overflow-hidden border border-[#0F1E36]/15 bg-[#F3EDE0] aspect-[16/11] grow">
                  <img
                    src={leadFrame.url}
                    alt={leadFrame.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between pt-3 text-[11px] font-mono text-[#64748B] border-b border-[#0F1E36]/10 pb-2">
                  <span className="text-[#091326] font-medium">
                    FIG. 02 — {leadFrame.title}
                  </span>
                  <span className="uppercase tracking-[0.16em] text-[#1B4B3A]">
                    {leadFrame.category}
                  </span>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={90} className="lg:col-span-5 flex flex-col justify-between gap-6">
              <figure className="group">
                <div className="overflow-hidden border border-[#0F1E36]/15 bg-[#F3EDE0] aspect-[4/3]">
                  <img
                    src={libraryFrame.url}
                    alt={libraryFrame.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between pt-3 text-[11px] font-mono text-[#64748B] border-b border-[#0F1E36]/10 pb-2">
                  <span className="text-[#091326] font-medium">
                    FIG. 03 — {libraryFrame.title}
                  </span>
                  <span className="uppercase tracking-[0.16em] text-[#8D6E32]">
                    Reading Hall
                  </span>
                </figcaption>
              </figure>

              <div className="bg-[#F3EDE0] border-l-2 border-[#1B4B3A] p-6 space-y-2">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#1B4B3A]">
                  Co-Curricular Culture
                </div>
                <p className="font-editorial text-xl text-[#091326] leading-snug">
                  &ldquo;Science symposia, moot court assemblies, reading groups, and inter-house athletics anchor student life beyond the syllabus.&rdquo;
                </p>
              </div>
            </Reveal>
          </div>

          {/* Row 2 (Inverted Asymmetry: 5 + 7) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Reveal className="lg:col-span-5">
              <figure className="group">
                <div className="overflow-hidden border border-[#0F1E36]/15 bg-[#F3EDE0] aspect-[4/3]">
                  <img
                    src={seminarFrame.url}
                    alt={seminarFrame.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between pt-3 text-[11px] font-mono text-[#64748B] border-b border-[#0F1E36]/10 pb-2">
                  <span className="text-[#091326] font-medium">
                    FIG. 04 — {seminarFrame.title}
                  </span>
                  <span className="uppercase tracking-[0.16em] text-[#8D6E32]">
                    Seminar
                  </span>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={90} className="lg:col-span-7">
              <figure className="group">
                <div className="overflow-hidden border border-[#0F1E36]/15 bg-[#F3EDE0] aspect-[16/10]">
                  <img
                    src={activityFrame.url}
                    alt={activityFrame.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between pt-3 text-[11px] font-mono text-[#64748B] border-b border-[#0F1E36]/10 pb-2">
                  <span className="text-[#091326] font-medium">
                    FIG. 05 — {activityFrame.title}
                  </span>
                  <span className="uppercase tracking-[0.16em] text-[#1B4B3A]">
                    Student Dialogue
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
