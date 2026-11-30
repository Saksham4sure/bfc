import { useState } from 'react'
import { useCMS } from '../../context/CMSContext'

export default function GalleryPage() {
  const { cms } = useCMS()
  const gallery = cms.gallery || {}
  const header = gallery.header || {}
  const galleryItems = gallery.items || []
  const address = cms.contact?.info?.address || cms.settings?.address || ''

  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', 'Campus', 'Laboratory', 'Events']

  const items =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory)

  return (
    <div className="bg-[#FBF9F4]">
      {/* Masthead */}
      <section className="bg-[#091326] text-[#FBF9F4] py-20 sm:py-24 border-b border-[#AD8944]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C8A45D]">
            <span>{header.badge || 'Campus Documentary Archive'}</span>
            {address && (
              <>
                <span className="w-8 h-px bg-[#C8A45D]/70"></span>
                <span>{address}</span>
              </>
            )}
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-medium text-[#FBF9F4] tracking-[-0.015em] leading-[1.06] max-w-3xl">
            {header.title || 'Campus Life & Learning Spaces'}
          </h1>
          {header.description && (
            <p className="text-sm sm:text-base text-[#E5DCC9]/80 leading-[1.75] max-w-2xl">
              {header.description}
            </p>
          )}
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Category Filter Strip */}
          <div className="flex flex-wrap items-center gap-6 border-b border-[#0F1E36]/15 pb-3">
            {categories.map((cat) => {
              const isActive = activeCategory === cat
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs font-mono uppercase tracking-[0.16em] pb-2 border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#AD8944] text-[#091326] font-semibold'
                      : 'border-transparent text-[#64748B] hover:text-[#091326]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          {/* Asymmetrical Documentary Plate Grid */}
          {items.length === 0 ? (
            <div className="bg-[#F3EDE0]/60 border border-[#0F1E36]/15 p-12 text-center text-sm text-[#64748B]">
              No photographs have been published in this gallery yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
              {items.map((item, index) => {
                const isWide = index % 5 === 0
                return (
                  <figure
                    key={item.id || index}
                    className={`group space-y-3 ${
                      isWide ? 'md:col-span-7' : 'md:col-span-5'
                    }`}
                  >
                    <div
                      className={`overflow-hidden border border-[#0F1E36]/15 bg-[#F3EDE0] ${
                        isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
                      }`}
                    >
                      <img
                        src={item.url}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="flex items-center justify-between gap-4 border-b border-[#0F1E36]/10 pb-2 text-[11px]">
                      <span className="font-editorial text-lg font-medium text-[#091326]">
                        {item.title}
                      </span>
                      <span className="font-mono uppercase tracking-[0.16em] text-[#8D6E32] shrink-0">
                        {item.category}
                      </span>
                    </figcaption>
                  </figure>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
