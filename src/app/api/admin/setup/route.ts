import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 }
      )
    }

    // Find existing admin user (created by seed)
    let user = await prisma.user.findUnique({ where: { email } })

    if (user && user.password) {
      return NextResponse.json(
        { error: 'Admin account already has a password set' },
        { status: 400 }
      )
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    if (user) {
      // Update existing user with password
      user = await prisma.user.update({
        where: { email },
        data: { password: hashedPassword, role: 'admin' },
      })
    } else {
      // Create new admin user
      user = await prisma.user.create({
        data: {
          email,
          name: 'Admin',
          password: hashedPassword,
          role: 'admin',
        },
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Admin account created. You can now log in.',
    })
  } catch (error) {
    console.error('Setup error:', error)
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    )
  }
}
