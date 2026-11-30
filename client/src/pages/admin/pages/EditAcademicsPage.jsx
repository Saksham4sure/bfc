import { useState } from 'react'
import {
  GraduationCap,
  Plus,
  Trash2,
  Save,
  RotateCcw,
  ExternalLink,
  CheckCircle2,
  X,
  BookOpen,
  Layers,
  NotebookPen,
  Eye,
  EyeOff,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import { useCMS, DEFAULT_PAGE_DATA } from '../../../context/CMSContext'
import ConfirmModal from '../../../components/admin/ConfirmModal'
import {
  SUB_NAV_PRESETS,
  createEmptySubNav,
  getProgramPath,
  getProgramSlug,
  slugifyText,
} from '../../../utils/academics'

const PRESET_PROGRAM_IMAGES = [
  { label: 'Classroom', url: '/images/classroom-seminar.jpg' },
  { label: 'Science Lab', url: '/images/science-lab.jpg' },
  { label: 'Library', url: '/images/library-study.jpg' },
  { label: 'Campus Steps', url: '/images/campus-activity.jpg' },
]

export default function EditAcademicsPage() {
  const { cms, updatePage, resetPage } = useCMS()
  const [formData, setFormData] = useState(cms.academics || DEFAULT_PAGE_DATA.academics)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [expandedSubNav, setExpandedSubNav] = useState({})
  const [confirmDialog, setConfirmDialog] = useState(null)

  const handleSave = () => {
    updatePage('academics', formData)
    setSaveSuccess(true)
    setTimeout(() => setSaveSuccess(false), 3000)
  }

  const handleReset = () => {
    setConfirmDialog({
      title: 'Reset Academics Page',
      message: 'Reset Academics Page content and sub-navigations to defaults? Unsaved changes will be lost.',
      confirmLabel: 'Reset Page',
      onConfirm: () => {
        resetPage('academics')
        setFormData(DEFAULT_PAGE_DATA.academics)
        setExpandedSubNav({})
        setConfirmDialog(null)
      },
    })
  }

  const handleProgramChange = (index, field, value) => {
    setFormData((prev) => {
      const updated = [...(prev.programs || [])]
      if (!updated[index]) return prev
      const next = { ...updated[index], [field]: value }
      if (field === 'slug') {
        next.slug = slugifyText(value)
      }
      updated[index] = next
      return { ...prev, programs: updated }
    })
  }

  const handleFeatureChange = (progIndex, featureIndex, value) => {
    setFormData((prev) => {
      const updated = [...(prev.programs || [])]
      if (!updated[progIndex]) return prev
      const features = [...(updated[progIndex].features || [])]
      features[featureIndex] = value
      updated[progIndex] = { ...updated[progIndex], features }
      return { ...prev, programs: updated }
    })
  }

  const addFeature = (progIndex) => {
    setFormData((prev) => {
      const updated = [...(prev.programs || [])]
      if (!updated[progIndex]) return prev
      const features = [...(updated[progIndex].features || []), 'New curriculum highlight']
      updated[progIndex] = { ...updated[progIndex], features }
      return { ...prev, programs: updated }
    })
  }

  const deleteFeature = (progIndex, featureIndex) => {
    const featName = (formData.programs || [])[progIndex]?.features?.[featureIndex]
    setConfirmDialog({
      title: 'Remove Course Highlight',
      message: `Are you sure you want to remove "${featName || 'this course highlight'}"?`,
      confirmLabel: 'Remove',
      onConfirm: () => {
        setFormData((prev) => {
          const updated = [...(prev.programs || [])]
          if (!updated[progIndex]) return prev
          const features = (updated[progIndex].features || []).filter((_, i) => i !== featureIndex)
          updated[progIndex] = { ...updated[progIndex], features }
          return { ...prev, programs: updated }
        })
        setConfirmDialog(null)
      },
    })
  }

  const addProgram = () => {
    setFormData((prev) => {
      const num = (prev.programs?.length || 0) + 1
      const level = `New Academic Program ${num}`
      const updated = [
        ...(prev.programs || []),
        {
          id: `prog-${Date.now()}`,
          slug: slugifyText(level),
          code: String(num),
          level,
          subtitle: 'Academic Stream',
          imageUrl: '/images/classroom-seminar.jpg',
          description:
            'Comprehensive curriculum designed for strong conceptual depth and university readiness.',
          features: ['Experienced faculty mentors', 'Practical laboratory & seminar work'],
          subNavs: [],
        },
      ]
      return { ...prev, programs: updated }
    })
  }

  const deleteProgram = (index) => {
    const programs = formData.programs || []
    if (programs.length <= 1) {
      setConfirmDialog({
        title: 'Cannot Remove Last Program',
        message: 'You must keep at least one academic program.',
        confirmLabel: 'OK',
        variant: 'dark',
        hideCancel: true,
        onConfirm: () => setConfirmDialog(null),
      })
      return
    }
    const target = programs[index]
    setConfirmDialog({
      title: 'Remove Academic Program',
      message: `Are you sure you want to remove "${target?.level || `Program #${index + 1}`}" and its sub-navigations?`,
      confirmLabel: 'Remove',
      onConfirm: () => {
        setFormData((prev) => {
          if ((prev.programs || []).length <= 1) return prev
          const updated = (prev.programs || []).filter((_, i) => i !== index)
          return { ...prev, programs: updated }
        })
        setConfirmDialog(null)
      },
    })
  }

  // --- Dynamic Sub-Nav Management (Course Detail, Syllabus, Notes) ---
  const addSubNavToProgram = (progIndex, type) => {
    const created = createEmptySubNav(type)
    setFormData((prev) => {
      const updated = [...(prev.programs || [])]
      const targetProgram = updated[progIndex]
      if (!targetProgram) return prev
      const existing = Array.isArray(targetProgram.subNavs) ? targetProgram.subNavs : []
      if (existing.some((s) => s.type === type)) return prev

      updated[progIndex] = {
        ...targetProgram,
        subNavs: [...existing, created],
      }
      return { ...prev, programs: updated }
    })
    setExpandedSubNav((prev) => ({ ...prev, [created.id]: true }))
  }

  const updateSubNav = (progIndex, subIndex, updater) => {
    setFormData((prev) => {
      const updated = [...(prev.programs || [])]
      const targetProgram = updated[progIndex]
      if (!targetProgram) return prev
      const subNavs = [...(targetProgram.subNavs || [])]
      const current = subNavs[subIndex]
      if (!current) return prev
      subNavs[subIndex] =
        typeof updater === 'function' ? updater(current) : { ...current, ...updater }
      updated[progIndex] = { ...targetProgram, subNavs }
      return { ...prev, programs: updated }
    })
  }

  const deleteSubNav = (progIndex, subIndex) => {
    const prog = (formData.programs || [])[progIndex]
    const sub = prog?.subNavs?.[subIndex]
    setConfirmDialog({
      title: 'Remove Sub-Navigation',
      message: `Are you sure you want to remove "${sub?.label || 'this sub-navigation'}" from "${prog?.level || 'this program'}"?`,
      confirmLabel: 'Remove',
      onConfirm: () => {
        setFormData((prev) => {
          const updated = [...(prev.programs || [])]
          const targetProgram = updated[progIndex]
          if (!targetProgram) return prev
          const subNavs = (targetProgram.subNavs || []).filter((_, i) => i !== subIndex)
          updated[progIndex] = { ...targetProgram, subNavs }
          return { ...prev, programs: updated }
        })
        setConfirmDialog(null)
      },
    })
  }

  const toggleSubExpand = (subKey) => {
    setExpandedSubNav((prev) => ({ ...prev, [subKey]: !prev[subKey] }))
  }

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Page Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 sm:p-6 rounded-2xl border border-zinc-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-wider text-zinc-500">
            <span>Page CMS</span>
            <span>&bull;</span>
            <span>Academics &amp; Dynamic Sub-Navs</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mt-1">
            Academic Programs &amp; Sub-Navigation
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Each academic stream gets its own page. Add Course Detail, Syllabus, or Notes per stream to enable its dynamic sub-navs in the navbar and program page.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="/academics"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-200 text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Live</span>
          </a>

          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-200 text-xs font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <button
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Changes</span>
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>Academic programs and dynamic sub-navs updated live across the site.</span>
        </div>
      )}

      {/* Header Info */}
      <div className="bg-white p-6 rounded-2xl border border-zinc-200 space-y-4">
        <h3 className="text-sm font-bold text-zinc-900 flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-zinc-600" />
          Academics Overview Header
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Badge</label>
            <input
              type="text"
              value={formData.header?.badge || ''}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  header: { ...prev.header, badge: e.target.value },
                }))
              }
              className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Headline Title</label>
            <input
              type="text"
              value={formData.header?.title || ''}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  header: { ...prev.header, title: e.target.value },
                }))
              }
              className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs font-bold"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">Description</label>
          <textarea
            rows={2}
            value={formData.header?.description || ''}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                header: { ...prev.header, description: e.target.value },
              }))
            }
            className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs"
          />
        </div>
      </div>

      {/* Academic Programs List */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-zinc-900">
              Academic Programs ({(formData.programs || []).length})
            </h3>
            <p className="text-xs text-zinc-500">
              Each program automatically gets its own page and navbar entry.
            </p>
          </div>
          <button
            onClick={addProgram}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Academic Program
          </button>
        </div>

        <div className="space-y-6">
          {(formData.programs || []).map((prog, index) => {
            const subNavs = Array.isArray(prog.subNavs) ? prog.subNavs : []
            const resolvedSlug = getProgramSlug(prog)
            const livePath = getProgramPath(prog)

            return (
              <div
                key={prog.id || index}
                className="bg-white p-5 sm:p-6 rounded-2xl border border-zinc-200 space-y-5"
              >
                {/* Program Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-100">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-zinc-100 text-zinc-700">
                      Program #{index + 1}
                    </span>
                    <a
                      href={livePath}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-500 hover:text-zinc-900"
                    >
                      <span>{livePath}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <button
                    onClick={() => deleteProgram(index)}
                    className="p-1 text-zinc-400 hover:text-red-600 cursor-pointer"
                    title="Delete program"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Core Fields */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-5">
                    <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">
                      Program Name *
                    </label>
                    <input
                      type="text"
                      value={prog.level || ''}
                      onChange={(e) => handleProgramChange(index, 'level', e.target.value)}
                      className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm font-bold text-zinc-900"
                    />
                  </div>

                  <div className="md:col-span-4">
                    <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">
                      Page URL Slug
                    </label>
                    <input
                      type="text"
                      value={prog.slug ?? resolvedSlug}
                      onChange={(e) => handleProgramChange(index, 'slug', e.target.value)}
                      placeholder={resolvedSlug}
                      className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs font-mono text-zinc-700"
                    />
                  </div>

                  <div className="md:col-span-3">
                    <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">
                      Roman / Code
                    </label>
                    <input
                      type="text"
                      value={prog.code || ''}
                      onChange={(e) => handleProgramChange(index, 'code', e.target.value)}
                      placeholder="I, II, III..."
                      className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">
                      Subtitle
                    </label>
                    <input
                      type="text"
                      value={prog.subtitle || ''}
                      onChange={(e) => handleProgramChange(index, 'subtitle', e.target.value)}
                      className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">
                      Cover Image URL
                    </label>
                    <input
                      type="text"
                      value={prog.imageUrl || ''}
                      onChange={(e) => handleProgramChange(index, 'imageUrl', e.target.value)}
                      placeholder="/images/science-lab.jpg"
                      className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs font-mono"
                    />
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {PRESET_PROGRAM_IMAGES.map((preset) => (
                        <button
                          key={preset.url}
                          type="button"
                          onClick={() => handleProgramChange(index, 'imageUrl', preset.url)}
                          className="px-2 py-0.5 rounded bg-zinc-100 hover:bg-zinc-200 text-[10px] text-zinc-700 cursor-pointer"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 uppercase mb-1">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={prog.description || ''}
                    onChange={(e) => handleProgramChange(index, 'description', e.target.value)}
                    className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-xs text-zinc-600 leading-relaxed"
                  />
                </div>

                {/* Course Highlights */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase text-zinc-700">
                      Course Highlights
                    </span>
                    <button
                      type="button"
                      onClick={() => addFeature(index)}
                      className="text-xs text-zinc-600 hover:text-zinc-900 font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" /> Add Highlight
                    </button>
                  </div>

                  <div className="space-y-2">
                    {(prog.features || []).map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0"></span>
                        <input
                          type="text"
                          value={feat}
                          onChange={(e) => handleFeatureChange(index, fIdx, e.target.value)}
                          className="grow px-3 py-1.5 border border-zinc-200 rounded-lg text-xs text-zinc-700"
                        />
                        <button
                          type="button"
                          onClick={() => deleteFeature(index, fIdx)}
                          className="p-1 text-zinc-400 hover:text-red-500 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dynamic Sub-Navigation Manager */}
                <div className="pt-4 border-t border-zinc-200 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold uppercase text-zinc-900">
                        Dynamic Sub-Navigation (Course Detail · Syllabus · Notes)
                      </span>
                      <p className="text-[11px] text-zinc-500 mt-0.5">
                        Only sub-nav sections added here appear in the public navigation menu and on this academic&apos;s page.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {SUB_NAV_PRESETS.map((preset) => {
                        const alreadyAdded = subNavs.some((s) => s.type === preset.type)
                        return (
                          <button
                            key={preset.type}
                            type="button"
                            disabled={alreadyAdded}
                            onClick={() => addSubNavToProgram(index, preset.type)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                              alreadyAdded
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                                : 'bg-zinc-900 hover:bg-zinc-800 text-white cursor-pointer'
                            }`}
                          >
                            {alreadyAdded ? (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            ) : (
                              <Plus className="w-3.5 h-3.5" />
                            )}
                            <span>{alreadyAdded ? `${preset.label} Added` : `Add ${preset.label}`}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {subNavs.length === 0 ? (
                    <div className="p-4 rounded-xl bg-zinc-50 border border-dashed border-zinc-200 text-xs text-zinc-500">
                      No sub-navs added for <strong>{prog.level}</strong> yet. Its public dropdown &amp; page will only display the program overview until you add Course Detail, Syllabus, or Notes above.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {subNavs.map((sub, subIndex) => {
                        const subKey = sub.id || `${index}-${sub.type}`
                        const isExpanded = expandedSubNav[subKey] !== false
                        return (
                          <SubNavEditorCard
                            key={subKey}
                            sub={sub}
                            programPath={getProgramPath(prog, sub.slug || sub.type)}
                            isExpanded={isExpanded}
                            onToggleExpand={() => toggleSubExpand(subKey)}
                            onChange={(updater) => updateSubNav(index, subIndex, updater)}
                            onDelete={() => deleteSubNav(index, subIndex)}
                            onRequestConfirm={setConfirmDialog}
                          />
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <ConfirmModal
        isOpen={!!confirmDialog}
        title={confirmDialog?.title}
        message={confirmDialog?.message}
        confirmLabel={confirmDialog?.confirmLabel}
        variant={confirmDialog?.variant}
        hideCancel={confirmDialog?.hideCancel}
        onConfirm={() => confirmDialog?.onConfirm?.()}
        onCancel={() => setConfirmDialog(null)}
      />
    </div>
  )
}

function SubNavEditorCard({
  sub,
  programPath,
  isExpanded,
  onToggleExpand,
  onChange,
  onDelete,
  onRequestConfirm,
}) {
  const Icon =
    sub.type === 'syllabus'
      ? Layers
      : sub.type === 'notes'
      ? NotebookPen
      : BookOpen

  return (
    <div
      className={`rounded-xl border transition-colors ${
        sub.isActive !== false ? 'border-zinc-300 bg-zinc-50/70' : 'border-zinc-200 bg-zinc-100/60 opacity-70'
      }`}
    >
      {/* Header Bar */}
      <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80">
        <button
          type="button"
          onClick={onToggleExpand}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <Icon className="w-4 h-4 text-zinc-700" />
          <span className="text-xs font-bold text-zinc-900">{sub.label}</span>
          <span className="text-[10px] font-mono text-zinc-500">{programPath}</span>
          {isExpanded ? (
            <ChevronUp className="w-3.5 h-3.5 text-zinc-400" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
          )}
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onChange({ isActive: sub.isActive === false })}
            className="p-1.5 text-zinc-500 hover:text-zinc-900 cursor-pointer"
            title={sub.isActive !== false ? 'Hide sub-nav from public site' : 'Show sub-nav on public site'}
          >
            {sub.isActive !== false ? (
              <Eye className="w-3.5 h-3.5" />
            ) : (
              <EyeOff className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="p-1.5 text-zinc-400 hover:text-red-600 cursor-pointer"
            title="Remove sub-nav"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Expandable Body */}
      {isExpanded && (
        <div className="p-4 space-y-4 bg-white rounded-b-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                Sub-Nav Label
              </label>
              <input
                type="text"
                value={sub.label || ''}
                onChange={(e) => onChange({ label: e.target.value })}
                className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs font-semibold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                Sub-Nav Slug
              </label>
              <input
                type="text"
                value={sub.slug || ''}
                onChange={(e) => onChange({ slug: slugifyText(e.target.value) })}
                className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
              Section Overview
            </label>
            <textarea
              rows={2}
              value={sub.overview || ''}
              onChange={(e) => onChange({ overview: e.target.value })}
              placeholder={`Overview description for ${sub.label}...`}
              className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
            />
          </div>

          {/* COURSE DETAIL FIELDS */}
          {sub.type === 'course-detail' && (
            <div className="space-y-3 pt-2 border-t border-zinc-100">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={sub.duration || ''}
                    onChange={(e) => onChange({ duration: e.target.value })}
                    placeholder="e.g. 2 Years (Grades XI & XII)"
                    className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                    Shift / Schedule
                  </label>
                  <input
                    type="text"
                    value={sub.shift || ''}
                    onChange={(e) => onChange({ shift: e.target.value })}
                    placeholder="e.g. Morning / Day"
                    className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                    Eligibility
                  </label>
                  <input
                    type="text"
                    value={sub.eligibility || ''}
                    onChange={(e) => onChange({ eligibility: e.target.value })}
                    placeholder="e.g. SEE Passed with Min. GPA"
                    className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-semibold text-zinc-700 uppercase">
                    Core Subjects
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((cur) => ({
                        ...cur,
                        subjects: [...(cur.subjects || []), 'New Subject'],
                      }))
                    }
                    className="text-[11px] font-medium text-zinc-700 hover:text-zinc-900 flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Add Subject
                  </button>
                </div>
                <div className="space-y-1.5">
                  {(sub.subjects || []).map((subj, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={subj}
                        onChange={(e) =>
                          onChange((cur) => {
                            const subjects = [...(cur.subjects || [])]
                            subjects[sIdx] = e.target.value
                            return { ...cur, subjects }
                          })
                        }
                        className="grow px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          onRequestConfirm({
                            title: 'Remove Subject',
                            message: `Are you sure you want to remove "${subj || 'this subject'}"?`,
                            confirmLabel: 'Remove',
                            onConfirm: () => {
                              onChange((cur) => ({
                                ...cur,
                                subjects: (cur.subjects || []).filter((_, i) => i !== sIdx),
                              }))
                              onRequestConfirm(null)
                            },
                          })
                        }
                        className="p-1 text-zinc-400 hover:text-red-500 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                  Career &amp; Higher Study Pathways
                </label>
                <textarea
                  rows={2}
                  value={sub.careerPaths || ''}
                  onChange={(e) => onChange({ careerPaths: e.target.value })}
                  placeholder="Describe university degrees and professional pathways..."
                  className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                />
              </div>
            </div>
          )}

          {/* SYLLABUS FIELDS */}
          {sub.type === 'syllabus' && (
            <div className="space-y-3 pt-2 border-t border-zinc-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                    Board / Academic Code
                  </label>
                  <input
                    type="text"
                    value={sub.boardCode || ''}
                    onChange={(e) => onChange({ boardCode: e.target.value })}
                    placeholder="e.g. NEB Curriculum 2081/82"
                    className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-zinc-700 uppercase mb-1">
                    Syllabus PDF / Document URL
                  </label>
                  <input
                    type="text"
                    value={sub.pdfUrl || ''}
                    onChange={(e) => onChange({ pdfUrl: e.target.value })}
                    placeholder="https://... or /docs/syllabus.pdf"
                    className="w-full px-3 py-1.5 border border-zinc-200 rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-zinc-700 uppercase">
                    Curriculum Units / Modules
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange((cur) => ({
                        ...cur,
                        units: [
                          ...(cur.units || []),
                          { id: `u-${Date.now()}`, title: '', topics: '', hours: '' },
                        ],
                      }))
                    }
                    className="text-[11px] font-medium text-zinc-700 hover:text-zinc-900 flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Add Unit
                  </button>
                </div>

                {(sub.units || []).map((unit, uIdx) => (
                  <div
                    key={unit.id || uIdx}
                    className="p-3 rounded-lg border border-zinc-200 bg-zinc-50/70 space-y-2 relative"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onRequestConfirm({
                          title: 'Remove Syllabus Unit',
                          message: `Are you sure you want to remove "${unit.title || 'this syllabus unit'}"?`,
                          confirmLabel: 'Remove',
                          onConfirm: () => {
                            onChange((cur) => ({
                              ...cur,
                              units: (cur.units || []).filter((_, i) => i !== uIdx),
                            }))
                            onRequestConfirm(null)
                          },
                        })
                      }
                      className="absolute top-2.5 right-2.5 text-zinc-400 hover:text-red-500 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pr-6">
                      <input
                        type="text"
                        value={unit.title || ''}
                        onChange={(e) =>
                          onChange((cur) => {
                            const units = [...(cur.units || [])]
                            units[uIdx] = { ...units[uIdx], title: e.target.value }
                            return { ...cur, units }
                          })
                        }
                        placeholder="Unit / Subject Name"
                        className="sm:col-span-2 px-2.5 py-1.5 border border-zinc-200 rounded-md text-xs font-semibold bg-white"
                      />
                      <input
                        type="text"
                        value={unit.hours || ''}
                        onChange={(e) =>
                          onChange((cur) => {
                            const units = [...(cur.units || [])]
                            units[uIdx] = { ...units[uIdx], hours: e.target.value }
                            return { ...cur, units }
                          })
                        }
                        placeholder="Credit / Hrs"
                        className="px-2.5 py-1.5 border border-zinc-200 rounded-md text-xs font-mono bg-white"
                      />
                    </div>
                    <input
                      type="text"
                      value={unit.topics || ''}
                      onChange={(e) =>
                        onChange((cur) => {
                          const units = [...(cur.units || [])]
                          units[uIdx] = { ...units[uIdx], topics: e.target.value }
                          return { ...cur, units }
                        })
                      }
                      placeholder="Key topics & practical modules covered..."
                      className="w-full px-2.5 py-1.5 border border-zinc-200 rounded-md text-xs bg-white"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* NOTES FIELDS */}
          {sub.type === 'notes' && (
            <div className="space-y-2 pt-2 border-t border-zinc-100">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-zinc-700 uppercase">
                  Study Notes &amp; Handouts
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChange((cur) => ({
                      ...cur,
                      materials: [
                        ...(cur.materials || []),
                        { id: `note-${Date.now()}`, title: '', subject: '', summary: '', url: '' },
                      ],
                    }))
                  }
                  className="text-[11px] font-medium text-zinc-700 hover:text-zinc-900 flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" /> Add Note Resource
                </button>
              </div>

              {(sub.materials || []).map((mat, mIdx) => (
                <div
                  key={mat.id || mIdx}
                  className="p-3 rounded-lg border border-zinc-200 bg-zinc-50/70 space-y-2 relative"
                >
                  <button
                    type="button"
                    onClick={() =>
                      onRequestConfirm({
                        title: 'Remove Note Resource',
                        message: `Are you sure you want to remove "${mat.title || 'this note resource'}"?`,
                        confirmLabel: 'Remove',
                        onConfirm: () => {
                          onChange((cur) => ({
                            ...cur,
                            materials: (cur.materials || []).filter((_, i) => i !== mIdx),
                          }))
                          onRequestConfirm(null)
                        },
                      })
                    }
                    className="absolute top-2.5 right-2.5 text-zinc-400 hover:text-red-500 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pr-6">
                    <input
                      type="text"
                      value={mat.title || ''}
                      onChange={(e) =>
                        onChange((cur) => {
                          const materials = [...(cur.materials || [])]
                          materials[mIdx] = { ...materials[mIdx], title: e.target.value }
                          return { ...cur, materials }
                        })
                      }
                      placeholder="Note / Handout Title"
                      className="px-2.5 py-1.5 border border-zinc-200 rounded-md text-xs font-semibold bg-white"
                    />
                    <input
                      type="text"
                      value={mat.subject || ''}
                      onChange={(e) =>
                        onChange((cur) => {
                          const materials = [...(cur.materials || [])]
                          materials[mIdx] = { ...materials[mIdx], subject: e.target.value }
                          return { ...cur, materials }
                        })
                      }
                      placeholder="Subject / Grade (e.g. Grade XI Physics)"
                      className="px-2.5 py-1.5 border border-zinc-200 rounded-md text-xs bg-white"
                    />
                  </div>
                  <input
                    type="text"
                    value={mat.summary || ''}
                    onChange={(e) =>
                      onChange((cur) => {
                        const materials = [...(cur.materials || [])]
                        materials[mIdx] = { ...materials[mIdx], summary: e.target.value }
                        return { ...cur, materials }
                      })
                    }
                    placeholder="Brief note summary..."
                    className="w-full px-2.5 py-1.5 border border-zinc-200 rounded-md text-xs bg-white"
                  />
                  <input
                    type="text"
                    value={mat.url || ''}
                    onChange={(e) =>
                      onChange((cur) => {
                        const materials = [...(cur.materials || [])]
                        materials[mIdx] = { ...materials[mIdx], url: e.target.value }
                        return { ...cur, materials }
                      })
                    }
                    placeholder="Document / PDF Link URL"
                    className="w-full px-2.5 py-1.5 border border-zinc-200 rounded-md text-xs font-mono bg-white"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
