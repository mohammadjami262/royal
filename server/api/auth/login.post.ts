import { serverSupabaseServiceRole } from '#supabase/server'
import { scryptSync, timingSafeEqual } from 'node:crypto'
import type { Database } from '~/types/database.types'

export default defineEventHandler(async (event) => {
  const supabase = serverSupabaseServiceRole<Database>(event)

  const body = await readBody<{
    email?: string
    password?: string
  }>(event)

  if (!body.email || !body.password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email and password are required.',
    })
  }

  const email = body.email.trim().toLowerCase()
  const password = body.password

  // Find user by email (use service role to bypass RLS)
  const { data: userData, error } = await supabase
    .from('sign_in')
    .select('*')
    .eq('email', email)
    .maybeSingle()

  if (error) {
    console.error('Supabase query error:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'An error occurred during sign in.',
    })
  }

  if (!userData) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid email or password.',
    })
  }

  const user = userData as Database['public']['Tables']['sign_in']['Row']

  // Verify the password
  const parts = user.password.split(':')
  if (parts.length !== 2) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Invalid password format stored for this account.',
    })
  }

  const salt = parts[0]!
  const storedHash = parts[1]!
  const hash = scryptSync(password, salt, 64).toString('hex')

  // Use timingSafeEqual to prevent timing attacks
  const hashBuffer = Buffer.from(hash, 'hex')
  const storedHashBuffer = Buffer.from(storedHash, 'hex')

  if (hashBuffer.length !== storedHashBuffer.length || !timingSafeEqual(hashBuffer, storedHashBuffer)) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid email or password.',
    })
  }

  return {
    user: {
      id: user.id,
      user_name: user.user_name,
      email: user.email,
    },
    message: `Welcome back, ${user.user_name}! You have successfully signed in.`,
  }
})