export function sanitizePhoneList(phones) {
  if (!Array.isArray(phones)) return []

  const seen = new Set()
  const cleaned = []
  for (const item of phones) {
    const trimmed = typeof item === 'string' ? item.trim() : String(item || '').trim()
    if (!trimmed || seen.has(trimmed)) continue
    seen.add(trimmed)
    cleaned.push(trimmed)
  }
  return cleaned
}

export function extractPhonesFromSource(source) {
  if (!source || typeof source !== 'object') return []

  const explicitPhones = sanitizePhoneList(source.phones)
  if (explicitPhones.length > 0) return explicitPhones

  return sanitizePhoneList([
    source.phone,
    ...(Array.isArray(source.landlines) ? source.landlines : []),
    ...(Array.isArray(source.mobilePhones) ? source.mobilePhones : []),
  ])
}

export function getContactPhones(cms) {
  const contactPhones = extractPhonesFromSource(cms?.contact?.info)
  if (contactPhones.length > 0) return contactPhones
  return extractPhonesFromSource(cms?.settings)
}

export function getPrimaryContactPhone(cms) {
  return getContactPhones(cms)[0] || ''
}

export function getTelHref(phone = '') {
  const digits = String(phone || '').replace(/[^0-9+]/g, '')
  return digits ? `tel:${digits}` : undefined
}

export function normalizeContactPage(raw = {}) {
  const info = raw.info || {}
  const phones = extractPhonesFromSource(info)
  return {
    ...raw,
    info: {
      ...info,
      phones,
      phone: phones[0] || '',
    },
  }
}

export function normalizeSettingsPage(raw = {}) {
  const phones = extractPhonesFromSource(raw)
  return {
    ...raw,
    phones,
    phone: phones[0] || '',
  }
}
