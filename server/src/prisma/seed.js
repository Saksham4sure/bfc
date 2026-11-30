import dotenv from 'dotenv'
import bcrypt from 'bcrypt'
import prisma from '../config/db.js'

dotenv.config()

async function main() {
  console.log('Seeding initial data for Bright Future School/College...')

  const adminUsername = process.env.ADMIN_USERNAME
  const adminPassword = process.env.ADMIN_PASSWORD

  if (!adminUsername || !adminPassword) {
    throw new Error('ADMIN_USERNAME and ADMIN_PASSWORD must be set in environment variables')
  }

  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminUsername.toLowerCase() },
  })

  if (!existingAdmin) {
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(adminPassword, salt)

    await prisma.user.create({
      data: {
        email: adminUsername.toLowerCase(),
        password: hashedPassword,
        name: 'Administrator',
        role: 'SUPER_ADMIN',
      },
    })
    console.log(`Super Admin account seeded for username: ${adminUsername}`)
  } else {
    console.log('Admin user already exists.')
  }

  // Seed Default Site Settings
  const defaultSettings = [
    { key: 'school_name', value: 'Bright Future School / College' },
    { key: 'school_tagline', value: 'Empowering Young Minds for a Brighter Tomorrow' },
    { key: 'school_phone', value: '01-5434319 / 9851153747' },
    { key: 'school_email', value: 'info@bfc.edu.np' },
    { key: 'school_address', value: 'Satdobato, Lalitpur, Nepal' },
    { key: 'admissions_open', value: 'true' },
  ]

  for (const item of defaultSettings) {
    await prisma.siteSetting.upsert({
      where: { key: item.key },
      update: {},
      create: item,
    })
  }

  console.log('Seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('Seeding error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
