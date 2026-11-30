import prisma from '../config/db.js'
import cloudinary from '../config/cloudinary.js'
import { sendSuccess, sendError } from '../utils/apiResponse.js'

export const getPublicSlides = async (req, res, next) => {
  try {
    const slides = await prisma.heroSlide.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
    })

    return sendSuccess(res, 'Hero slides retrieved successfully', { slides })
  } catch (error) {
    next(error)
  }
}

export const getAllSlides = async (req, res, next) => {
  try {
    const slides = await prisma.heroSlide.findMany({
      orderBy: { order: 'asc' },
    })

    return sendSuccess(res, 'All hero slides retrieved', { slides })
  } catch (error) {
    next(error)
  }
}

export const createSlide = async (req, res, next) => {
  try {
    const { title, subtitle, badge, buttonText, buttonLink, order, isActive } = req.body
    const file = req.file

    if (!title) {
      return sendError(res, 'Slide title is required', 400)
    }

    let imageUrl = req.body.imageUrl

    if (file) {
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'bright-future/sliders' },
          (error, result) => {
            if (error) return reject(error)
            resolve(result)
          }
        )
        stream.end(file.buffer)
      })
      imageUrl = uploadResult.secure_url
    }

    if (!imageUrl) {
      return sendError(res, 'Slide image (file or URL) is required', 400)
    }

    const slide = await prisma.heroSlide.create({
      data: {
        title,
        subtitle: subtitle || null,
        badge: badge || null,
        imageUrl,
        buttonText: buttonText || 'Learn More',
        buttonLink: buttonLink || '/admissions',
        order: order !== undefined ? parseInt(order, 10) : 0,
        isActive: isActive !== undefined ? Boolean(isActive) : true,
      },
    })

    return sendSuccess(res, 'Slide created successfully', { slide }, 201)
  } catch (error) {
    next(error)
  }
}

export const updateSlide = async (req, res, next) => {
  try {
    const { id } = req.params
    const { title, subtitle, badge, buttonText, buttonLink, order, isActive } = req.body
    const file = req.file

    const existing = await prisma.heroSlide.findUnique({ where: { id } })
    if (!existing) {
      return sendError(res, 'Slide not found', 404)
    }

    let imageUrl = req.body.imageUrl || existing.imageUrl

    if (file) {
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'bright-future/sliders' },
          (error, result) => {
            if (error) return reject(error)
            resolve(result)
          }
        )
        stream.end(file.buffer)
      })
      imageUrl = uploadResult.secure_url
    }

    const updated = await prisma.heroSlide.update({
      where: { id },
      data: {
        ...(title !== undefined && { title }),
        ...(subtitle !== undefined && { subtitle }),
        ...(badge !== undefined && { badge }),
        imageUrl,
        ...(buttonText !== undefined && { buttonText }),
        ...(buttonLink !== undefined && { buttonLink }),
        ...(order !== undefined && { order: parseInt(order, 10) }),
        ...(isActive !== undefined && { isActive: Boolean(isActive) }),
      },
    })

    return sendSuccess(res, 'Slide updated successfully', { slide: updated })
  } catch (error) {
    next(error)
  }
}

export const deleteSlide = async (req, res, next) => {
  try {
    const { id } = req.params

    const existing = await prisma.heroSlide.findUnique({ where: { id } })
    if (!existing) {
      return sendError(res, 'Slide not found', 404)
    }

    await prisma.heroSlide.delete({ where: { id } })

    return sendSuccess(res, 'Slide deleted successfully')
  } catch (error) {
    next(error)
  }
}
