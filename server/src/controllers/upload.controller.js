import cloudinary from '../config/cloudinary.js'
import { sendSuccess, sendError } from '../utils/apiResponse.js'

function isCloudinaryConfigured() {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env
  return Boolean(
    CLOUDINARY_CLOUD_NAME &&
      CLOUDINARY_API_KEY &&
      CLOUDINARY_API_SECRET &&
      CLOUDINARY_CLOUD_NAME !== 'your_cloud_name' &&
      CLOUDINARY_API_KEY !== 'your_api_key' &&
      CLOUDINARY_API_SECRET !== 'your_api_secret'
  )
}

function resolveUploadFolder(rawFolder) {
  if (typeof rawFolder !== 'string') return 'bright-future/cms'
  const cleaned = rawFolder
    .trim()
    .replace(/[^a-zA-Z0-9/_-]/g, '')
    .replace(/\/+/g, '/')
    .replace(/^\/|\/$/g, '')

  if (!cleaned) return 'bright-future/cms'
  return cleaned.startsWith('bright-future') ? cleaned : `bright-future/${cleaned}`
}

export const uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return sendError(res, 'Image file is required.', 400)
    }

    if (!isCloudinaryConfigured()) {
      return sendError(res, 'Cloudinary credentials are not configured on the server.', 503)
    }

    const folder = resolveUploadFolder(req.body?.folder)

    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'image',
        },
        (error, result) => {
          if (error) return reject(error)
          resolve(result)
        }
      )
      stream.end(req.file.buffer)
    })

    return sendSuccess(
      res,
      'Image uploaded to Cloudinary successfully.',
      {
        url: uploadResult.secure_url,
        publicId: uploadResult.public_id,
        width: uploadResult.width,
        height: uploadResult.height,
        format: uploadResult.format,
      },
      201
    )
  } catch (error) {
    next(error)
  }
}
