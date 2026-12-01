import { getTelHref } from '../../utils/contact'

export default function ContactPhoneList({
  phones = [],
  className = 'flex flex-wrap items-center gap-x-2 gap-y-1',
  linkClassName = 'hover:text-[#091326] transition-colors',
  separatorClassName = 'text-[#0F1E36]/25 select-none',
  showSeparator = true,
}) {
  if (!Array.isArray(phones) || phones.length === 0) return null

  return (
    <div className={className}>
      {phones.map((num, idx) => {
        const href = getTelHref(num)
        const key = `${num}-${idx}`
        const content = href ? (
          <a key={key} href={href} className={linkClassName}>
            {num}
          </a>
        ) : (
          <span key={key} className={linkClassName}>
            {num}
          </span>
        )

        if (!showSeparator) {
          return content
        }

        return (
          <span key={key} className="inline-flex items-center gap-2">
            {content}
            {idx < phones.length - 1 && (
              <span aria-hidden="true" className={separatorClassName}>
                &middot;
              </span>
            )}
          </span>
        )
      })}
    </div>
  )
}
