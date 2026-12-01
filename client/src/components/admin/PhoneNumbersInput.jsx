import { Plus, Trash2, ChevronUp, ChevronDown } from 'lucide-react'

export default function PhoneNumbersInput({
  values = [],
  onChange,
  label = 'Phone Numbers',
  helperText = 'First number appears in the top bar above the navbar; all numbers appear across Contact, Footer, and Admissions sections.',
  placeholder = 'e.g. +977 01-5551234',
  inputClassName = 'text-xs',
}) {
  const rows = Array.isArray(values) && values.length > 0 ? values : ['']
  const hasMultiple = rows.length > 1

  const updateRow = (index, nextValue) => {
    const next = [...rows]
    next[index] = nextValue
    onChange(next)
  }

  const addRow = () => {
    onChange([...rows, ''])
  }

  const removeRow = (index) => {
    if (rows.length <= 1) {
      onChange([])
      return
    }
    onChange(rows.filter((_, i) => i !== index))
  }

  const moveRow = (index, direction) => {
    const targetIndex = index + direction
    if (targetIndex < 0 || targetIndex >= rows.length) return
    const next = [...rows]
    const [moved] = next.splice(index, 1)
    next.splice(targetIndex, 0, moved)
    onChange(next)
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-xs font-semibold text-zinc-700 uppercase">
          {label}
        </label>
        <button
          type="button"
          onClick={addRow}
          className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 hover:text-zinc-900 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Number</span>
        </button>
      </div>

      <div className="space-y-2">
        {rows.map((num, index) => {
          const isPrimary = index === 0
          const canClearOrRemove = hasMultiple || Boolean(String(num || '').trim())

          return (
            <div key={index} className="flex items-center gap-2">
              <div className="relative grow">
                <input
                  type="text"
                  value={num ?? ''}
                  onChange={(e) => updateRow(index, e.target.value)}
                  placeholder={isPrimary ? placeholder : `Additional number #${index + 1}`}
                  className={`w-full px-3 py-2 border border-zinc-200 rounded-lg font-mono ${inputClassName} ${
                    isPrimary && hasMultiple ? 'pr-24' : ''
                  }`}
                />
                {isPrimary && hasMultiple && (
                  <span className="absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-zinc-100 border border-zinc-200 text-[10px] font-medium text-zinc-600 pointer-events-none">
                    Top Bar
                  </span>
                )}
              </div>

              {hasMultiple && (
                <div className="flex items-center gap-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveRow(index, -1)}
                    disabled={index === 0}
                    title="Move up"
                    aria-label="Move number up"
                    className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-800 hover:bg-zinc-100 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  >
                    <ChevronUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveRow(index, 1)}
                    disabled={index === rows.length - 1}
                    title="Move down"
                    aria-label="Move number down"
                    className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-800 hover:bg-zinc-100 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => removeRow(index)}
                disabled={!canClearOrRemove}
                title={hasMultiple ? 'Remove number' : 'Clear number'}
                aria-label={hasMultiple ? 'Remove number' : 'Clear number'}
                className="p-1.5 rounded-md text-zinc-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 disabled:pointer-events-none cursor-pointer shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )
        })}
      </div>

      {helperText && (
        <p className="text-[11px] text-zinc-500 leading-relaxed">{helperText}</p>
      )}
    </div>
  )
}
