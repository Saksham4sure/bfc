import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { useCMS } from '../../../context/CMSContext'
import Reveal from '../../common/Reveal'

/**
 * Student & Alumni Perspectives section.
 * Displays verified student testimonials when published in CMS (`cms.home.testimonials`).
 * When empty, renders a transparent editorial chronicle of student life without fabricating quotes.
 */
export default function TestimonialsSection() {
  const { cms } = useCMS()
  const testimonials = (cms.home?.testimonials || []).filter(
    (t) => t && t.quote && t.name
  )

  const [activeIdx, setActiveIdx] = useState(0)

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIdx((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
  }

  // Case 1: Verified Student Testimonials Published via CMS
  if (testimonials.length > 0) {
    const active = testimonials[activeIdx] || testimonials[0]
    return (
      <section className="py-20 sm:py-28 bg-[#F3EDE0]/65 border-b border-[#0F1E36]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-4 space-y-4">
                <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
                  <span>08</span>
                  <span className="w-8 h-px bg-[#AD8944]"></span>
                  <span>Student Voices</span>
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#091326] leading-[1.12]">
                  Reflections from Our{' '}
                  <span className="italic font-normal text-[#1B4B3A]">Scholars</span>
                </h2>
                <p className="text-sm text-[#334155] leading-relaxed">
                  Verified accounts shared by current students and alumni across our academic streams.
                </p>

                {testimonials.length > 1 && (
                  <div className="flex items-center gap-3 pt-3">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous student reflection"
                      className="w-10 h-10 border border-[#0F1E36]/25 hover:bg-[#0F1E36] hover:text-[#FBF9F4] text-[#091326] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-mono text-[#64748B]">
                      {String(activeIdx + 1).padStart(2, '0')} /{' '}
                      {String(testimonials.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next student reflection"
                      className="w-10 h-10 border border-[#0F1E36]/25 hover:bg-[#0F1E36] hover:text-[#FBF9F4] text-[#091326] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              <div className="lg:col-span-8 bg-[#FBF9F4] border border-[#0F1E36]/15 p-8 sm:p-12 space-y-8 relative">
                <Quote className="w-10 h-10 text-[#C8A45D]/40" strokeWidth={1.25} />
                <blockquote className="font-editorial text-2xl sm:text-[1.85rem] italic text-[#091326] leading-[1.48]">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>

                <div className="pt-6 border-t border-[#0F1E36]/12 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    {active.imageUrl && (
                      <img
                        src={active.imageUrl}
                        alt={active.name}
                        className="w-12 h-14 object-cover border border-[#0F1E36]/15"
                      />
                    )}
                    <div>
                      <div className="font-semibold text-sm text-[#091326]">{active.name}</div>
                      <div className="text-xs font-mono text-[#8D6E32] uppercase tracking-[0.12em] mt-0.5">
                        {active.cohort || active.program || 'Bright Future Scholar'}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#1B4B3A] border border-[#1B4B3A]/25 px-2.5 py-1 bg-[#E5EFEA]/60">
                    Verified Submission
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    )
  }

  // Case 2: Honest Transparent Chronicle when no verified student quotes are published yet
  return (
    <section className="py-20 sm:py-24 bg-[#F3EDE0]/65 border-b border-[#0F1E36]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <figure className="space-y-3 group">
                <div className="overflow-hidden border border-[#0F1E36]/15 aspect-[4/3] bg-[#091326]">
                  <img
                    src="/images/campus-activity.jpg"
                    alt="Students collaborating on campus amphitheater steps"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#64748B] border-t border-[#0F1E36]/12 pt-2">
                  <span>FIG. 06 — STUDENT COLLOQUIUM</span>
                  <span>SATDOBATO CAMPUS</span>
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-7 space-y-6 lg:border-l lg:border-[#0F1E36]/15 lg:pl-12">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
                <span>08</span>
                <span className="w-8 h-px bg-[#AD8944]"></span>
                <span>Student &amp; Alumni Voices</span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#091326] leading-[1.12]">
                A Living Community of Learners Across{' '}
                <span className="italic font-normal text-[#1B4B3A]">Four Academic Streams</span>
              </h2>

              <p className="text-sm sm:text-base text-[#334155] leading-[1.75]">
                From Grade 1 foundational classrooms to +2 Science laboratories, Management seminars, and Humanities &amp; Law moot-court forums, student life at Bright Future is shaped daily by peer dialogue and faculty mentorship.
              </p>

              <div className="bg-[#FBF9F4] border border-[#0F1E36]/15 p-5 space-y-2">
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-[#1B4B3A]">
                  <span className="w-1.5 h-1.5 bg-[#1B4B3A]"></span>
                  <span>Verified Testimonials Policy</span>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  To uphold institutional accuracy, only verified reflections submitted directly by enrolled students and graduated alumni are published in this archive. Current students and alumni may submit their experiences through our editorial desk.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#0F1E36] hover:bg-[#1B4B3A] text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>Share a Student Reflection</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C8A45D]" />
                </Link>
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#091326] border-b border-[#AD8944] pb-1 hover:text-[#1B4B3A] transition-colors"
                >
                  <span>Explore Campus Life</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
