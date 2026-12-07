import { useState } from 'react'

/**
 * Renders an image container only when a non-empty image URL is provided
 * and has not failed to load. Renders nothing when absent.
 */
export default function OptionalImage({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  loading = 'lazy',
}) {
  const [failedSrc, setFailedSrc] = useState('')
  const trimmedSrc = typeof src === 'string' ? src.trim() : ''

  if (!trimmedSrc || failedSrc === trimmedSrc) {
    return null
  }

  return (
    <div className={className}>
      <img
        src={trimmedSrc}
        alt={alt}
        loading={loading}
        onError={() => setFailedSrc(trimmedSrc)}
        className={imgClassName}
      />
    </div>
  )
}
