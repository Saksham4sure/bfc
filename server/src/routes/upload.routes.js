import { Router } from 'express'
import { uploadImage } from '../controllers/upload.controller.js'
import { authenticate, authorizeRoles } from '../middlewares/auth.middleware.js'
import { uploadImageOnly } from '../middlewares/upload.middleware.js'

const router = Router()

// Protected Admin image upload endpoint -> Cloudinary
router.post(
  '/image',
  authenticate,
  authorizeRoles('ADMIN', 'SUPER_ADMIN'),
  uploadImageOnly.single('image'),
  uploadImage
)

export default router
