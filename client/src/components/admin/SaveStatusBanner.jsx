import { CheckCircle2, AlertCircle } from 'lucide-react'

export default function SaveStatusBanner({ message, error }) {
  if (!message && !error) return null

  if (error) {
    return (
      <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-medium flex items-center gap-2.5">
        <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
        <span>{error}</span>
      </div>
    )
  }

  return (
    <div className="p-3.5 rounded-xl bg-zinc-100 border border-zinc-200 text-zinc-800 text-xs font-medium flex items-center gap-2.5">
      <CheckCircle2 className="w-4 h-4 text-zinc-700 shrink-0" />
      <span>{message}</span>
    </div>
  )
}
