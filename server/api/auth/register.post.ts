import { serverSupabaseClient } from '#supabase/server'
import { randomBytes, scryptSync } from 'node:crypto'
import type { Database } from '~/types/database.types'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient<Database>(event)

  const body = await readBody<{
    user_name?: string
    email?: string
    password?: string
  }>(event)

  // Validate required fields
  if (!body.user_name || !body.email || !body.password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'User name, email, and password are required.',
    })
  }

  const userName = body.user_name.trim()
  const email = body.email.trim().toLowerCase()
  const password = body.password

  if (userName.length < 2) {
    throw createError({
      statusCode: 400,
      statusMessage: 'User name must be at least 2 characters.',
    })
  }

  if (password.length < 6) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Password must be at least 6 characters.',
    })
  }

  // Check if email already exists
  const { data: existingUser } = await supabase
    .from('sign_in')
    .select('id')
    .eq('email', email)
    .maybeSingle()

  if (existingUser) {
    throw createError({
      statusCode: 409,
      statusMessage: 'An account with this email already exists.',
    })
  }

  // Hash the password using scrypt
  const salt = randomBytes(16).toString('hex')
  const hashedPassword = scryptSync(password, salt, 64).toString('hex')
  const passwordHash = `${salt}:${hashedPassword}`

  // Insert into sign_in table
  const { data, error } = await supabase
    .from('sign_in')
    .insert({
      user_name: userName,
      email,
      password: passwordHash,
    })
    .select()
    .single()

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Unable to create account.',
    })
  }

  return {
    user: {
      id: data.id,
      user_name: data.user_name,
      email: data.email,
    },
  }
})