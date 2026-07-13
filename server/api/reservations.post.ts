import { serverSupabaseClient } from '#supabase/server'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient(event)

  const body = await readBody<{
    name?: string
    date?: string
    time?: string
    number_of_guest?: number
  }>(event)

  const guests = Number(body.number_of_guest)

  const requiredString = (value: unknown) => typeof value === 'string' && value.trim().length > 0

  if (!requiredString(body.name) || !requiredString(body.date) || !requiredString(body.time) || !Number.isInteger(guests) || guests < 1) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Name, date, time, and number of guests are required.',
    })
  }

  const { data, error } = await supabase
    .from('reservations')
    .insert({
      name: body.name!.trim(),
      date: body.date!.trim(),
      time: body.time!.trim(),
      number_of_guest: guests,
    })
    .select()
    .single()

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Unable to create reservation.',
    })
  }

  return { reservation: data }
})