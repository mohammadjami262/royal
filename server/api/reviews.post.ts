import { serverSupabaseClient } from '#supabase/server'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient(event)

  const body = await readBody<{
    review?: string
  }>(event)

  if (!body.review || typeof body.review !== 'string' || body.review.trim().length === 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Review text is required.',
    })
  }

  const { data, error } = await supabase
    .from('reviews')
    .insert({ review: body.review.trim() })
    .select()
    .single()

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Unable to submit review.',
    })
  }

  return { review: data }
})