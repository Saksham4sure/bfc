import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Smartphone } from 'lucide-react'
import { useCMS } from '../../context/CMSContext'
import { COLLEGE_INFO } from '../../utils/constants'

export default function ContactPage() {
  const { cms, submitContactInquiry } = useCMS()
  const contact = cms.contact || {}
  const header = contact.header || {}
  const info = contact.info || {}

  const [sent, setSent] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    submitContactInquiry(formData)
    setSent(true)
  }

  return (
    <div className="bg-[#FBF9F4]">
      {/* Masthead */}
      <section className="bg-[#091326] text-[#FBF9F4] py-20 sm:py-24 border-b border-[#AD8944]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8A45D]">
            <span>{header.badge || 'Get In Touch'}</span>
            <span className="w-8 h-px bg-[#C8A45D]/70"></span>
            <span>Satdobato, Lalitpur</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-medium text-[#FBF9F4] tracking-[-0.015em] leading-[1.06] max-w-3xl">
            {header.title || 'Visit or Write to Our Desk'}
          </h1>
          {header.description && (
            <p className="text-sm sm:text-base text-[#E5DCC9]/80 leading-[1.75] max-w-2xl">
              {header.description}
            </p>
          )}
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Campus Directory Ledger */}
          <div className="lg:col-span-5 bg-[#F3EDE0]/80 border border-[#0F1E36]/15 p-8 space-y-7">
            <div className="border-b border-[#0F1E36]/15 pb-4">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
                Institutional Desk
              </span>
              <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#091326] mt-1">
                Campus &amp; Counseling Contact
              </h2>
            </div>

            <div className="space-y-5 text-xs">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#1B4B3A] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#64748B]">
                    Campus Location
                  </h3>
                  <p className="text-sm font-medium text-[#091326] mt-0.5">
                    {info.address || COLLEGE_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#1B4B3A] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#64748B]">
                    Administration Landlines
                  </h3>
                  <div className="flex flex-wrap gap-2 mt-1.5 font-mono">
                    {(info.landlines || COLLEGE_INFO.landlines).map((tel) => (
                      <a
                        key={tel}
                        href={`tel:${tel.replace(/-/g, '')}`}
                        className="text-xs text-[#091326] hover:text-[#1B4B3A] bg-[#FBF9F4] border border-[#0F1E36]/15 px-2.5 py-1 transition-colors"
                      >
                        {tel}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Smartphone className="w-4 h-4 text-[#1B4B3A] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#64748B]">
                    Mobile Hotlines
                  </h3>
                  <div className="flex flex-wrap gap-2 mt-1.5 font-mono">
                    {(info.mobilePhones || COLLEGE_INFO.mobilePhones).map((mob) => (
                      <a
                        key={mob}
                        href={`tel:${mob}`}
                        className="text-xs text-[#091326] hover:text-[#1B4B3A] bg-[#FBF9F4] border border-[#0F1E36]/15 px-2.5 py-1 transition-colors"
                      >
                        {mob}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#1B4B3A] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#64748B]">
                    Official Email
                  </h3>
                  <a
                    href={`mailto:${info.email || COLLEGE_INFO.email}`}
                    className="text-sm font-mono text-[#091326] hover:text-[#1B4B3A] block mt-0.5"
                  >
                    {info.email || COLLEGE_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#1B4B3A] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#64748B]">
                    Office Hours
                  </h3>
                  <p className="text-sm text-[#091326] mt-0.5">
                    {info.hours || 'Sunday – Friday: 5:00 AM – 5:00 PM'}
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    {info.saturday || 'Saturday: Closed'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry & Reflection Form */}
          <div className="lg:col-span-7 bg-[#F3EDE0]/50 border border-[#0F1E36]/15 p-8 sm:p-10">
            {sent ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-12 h-12 border border-[#1B4B3A] bg-[#1B4B3A] text-[#FBF9F4] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="font-editorial text-3xl font-medium text-[#091326]">
                  Inquiry Dispatched
                </h2>
                <p className="text-[#334155] max-w-md mx-auto text-sm leading-relaxed">
                  Thank you for writing to Bright Future School &amp; College. Our administration team will review your message and respond promptly.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-4 px-6 py-3 rounded-[2px] bg-[#0F1E36] text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#1B4B3A] cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="pb-4 border-b border-[#0F1E36]/12">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8D6E32]">
                    Direct Correspondence
                  </span>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#091326] mt-1">
                    Send an Inquiry or Student Reflection
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#334155] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[2px] border border-[#0F1E36]/20 bg-[#FBF9F4] text-sm focus:outline-none focus:border-[#0F1E36]"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#334155] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[2px] border border-[#0F1E36]/20 bg-[#FBF9F4] text-sm focus:outline-none focus:border-[#0F1E36]"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#334155] mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[2px] border border-[#0F1E36]/20 bg-[#FBF9F4] text-sm focus:outline-none focus:border-[#0F1E36]"
                    placeholder="e.g. +2 Science admission query or campus visit"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#334155] mb-1.5">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[2px] border border-[#0F1E36]/20 bg-[#FBF9F4] text-sm leading-relaxed focus:outline-none focus:border-[#0F1E36]"
                    placeholder="Type your message here..."
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-[2px] bg-[#0F1E36] hover:bg-[#1B4B3A] text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#C8A45D]" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
