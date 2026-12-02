export const SUB_NAV_PRESETS = [
  {
    type: 'course-detail',
    slug: 'course-detail',
    label: 'Course Detail',
    description: 'Eligibility, duration, subjects & pathways',
  },
  {
    type: 'syllabus',
    slug: 'syllabus',
    label: 'Syllabus',
    description: 'Curriculum units, hours & syllabus document',
  },
  {
    type: 'notes',
    slug: 'notes',
    label: 'Notes',
    description: 'Department lecture notes & study resources',
  },
]

const LEGACY_PROGRAM_SLUGS = {
  'prog-1': 'school-level',
  'prog-2': 'plus-2-science',
  'prog-3': 'plus-2-management',
  'prog-4': 'plus-2-humanities-law',
}

export function slugifyText(value = '') {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/\+/g, 'plus-')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function getProgramSlug(program = {}) {
  if (program.slug && String(program.slug).trim()) {
    return slugifyText(program.slug)
  }
  if (program.id && LEGACY_PROGRAM_SLUGS[program.id]) {
    return LEGACY_PROGRAM_SLUGS[program.id]
  }
  return slugifyText(program.level || program.id || 'program')
}

export function getProgramPath(program, subSlug = '') {
  const base = `/academics/${getProgramSlug(program)}`
  return subSlug ? `${base}/${slugifyText(subSlug)}` : base
}

export function getProgramSectionKey(program, index = 0) {
  return `program-${program?.id || getProgramSlug(program) || index}`
}

export function getProgramSubNavs(program) {
  if (!Array.isArray(program?.subNavs)) return []
  return program.subNavs.filter(
    (item) => item && item.isActive !== false && (item.slug || item.type) && item.label
  )
}

export function findProgramBySlug(programs = [], slug = '') {
  const normalized = slugifyText(slug)
  return programs.find(
    (prog) => getProgramSlug(prog) === normalized || prog.id === slug
  )
}

export function createEmptySubNav(type) {
  const preset = SUB_NAV_PRESETS.find((p) => p.type === type) || SUB_NAV_PRESETS[0]
  const base = {
    id: `sub-${Date.now()}-${preset.type}`,
    type: preset.type,
    slug: preset.slug,
    label: preset.label,
    isActive: true,
    overview: '',
  }

  if (preset.type === 'course-detail') {
    return {
      ...base,
      duration: '',
      eligibility: '',
      shift: '',
      subjects: [],
      careerPaths: '',
    }
  }

  if (preset.type === 'syllabus') {
    return {
      ...base,
      boardCode: '',
      pdfUrl: '',
      units: [],
    }
  }

  return {
    ...base,
    materials: [],
  }
}
