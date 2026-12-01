import multer from 'multer'

// Use memory storage for direct streaming to Cloudinary
const storage = multer.memoryStorage()

const ALLOWED_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
]

const ALLOWED_FILE_MIME_TYPES = [
  ...ALLOWED_IMAGE_MIME_TYPES,
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]

const createFileFilter = (allowedMimeTypes, errorMessage) => (req, file, cb) => {
  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    const error = new Error(errorMessage)
    error.statusCode = 400
    cb(error, false)
  }
}

export const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: createFileFilter(
    ALLOWED_FILE_MIME_TYPES,
    'Unsupported file type. Only images and PDF/DOC documents are allowed.'
  ),
})

export const uploadImageOnly = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: createFileFilter(
    ALLOWED_IMAGE_MIME_TYPES,
    'Unsupported image type. Please upload JPG, PNG, WEBP, GIF, or AVIF.'
  ),
})
