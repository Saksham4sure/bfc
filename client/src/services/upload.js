import api from './api'

const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
])

const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024 // 10MB

export function validateImageFile(file) {
  if (!file) {
    throw new Error('Please select an image file to upload.')
  }

  if (file.type && !ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error('Unsupported image format. Please choose JPG, PNG, WEBP, GIF, or AVIF.')
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    throw new Error('Image file exceeds the 10MB upload limit.')
  }
}

export async function uploadImageToCloudinary(file, { folder = 'bright-future/cms' } = {}) {
  validateImageFile(file)

  const remoteApiEnabled = Boolean(import.meta.env.VITE_API_BASE_URL)
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

  if (remoteApiEnabled) {
    const formData = new FormData()
    formData.append('image', file)
    if (folder) {
      formData.append('folder', folder)
    }

    const res = await api.post('/upload/image', formData)
    const uploadedUrl = res?.data?.url || res?.url

    if (!uploadedUrl) {
      throw new Error('Cloudinary upload succeeded but did not return an image URL.')
    }

    return {
      url: uploadedUrl,
      publicId: res?.data?.publicId || null,
    }
  }

  if (cloudName && uploadPreset) {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', uploadPreset)
    if (folder) {
      formData.append('folder', folder)
    }

    const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: 'POST',
      body: formData,
    })

    const data = await response.json().catch(() => ({}))
    if (!response.ok || !data?.secure_url) {
      throw new Error(data?.error?.message || 'Cloudinary upload failed.')
    }

    return {
      url: data.secure_url,
      publicId: data.public_id || null,
    }
  }

  throw new Error(
    'Image upload requires VITE_API_BASE_URL (backend API) or VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET to be configured.'
  )
}
