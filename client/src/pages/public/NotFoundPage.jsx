import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#FBF9F4] flex items-center justify-center px-4 py-24 text-center">
      <div className="max-w-md space-y-5">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#8D6E32] block">
          Archive Index · 404
        </span>
        <h1 className="font-editorial text-6xl font-medium text-[#091326]">Page Not Found</h1>
        <p className="text-[#334155] text-sm leading-relaxed">
          The page you are looking for may have been moved, renamed, or is temporarily unavailable.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#0F1E36] hover:bg-[#1B4B3A] text-[#FBF9F4] text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
          >
            <Home className="w-4 h-4 text-[#C8A45D]" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
