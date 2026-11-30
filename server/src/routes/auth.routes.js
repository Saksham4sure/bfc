import { Router } from 'express'
import { registerAdmin, login, getMe, logout } from '../controllers/auth.controller.js'
import { authenticate, authorizeRoles } from '../middlewares/auth.middleware.js'

const router = Router()

router.post('/register', authenticate, authorizeRoles('SUPER_ADMIN'), registerAdmin)
router.post('/login', login)
router.get('/me', authenticate, getMe)
router.post('/logout', logout)

export default router
