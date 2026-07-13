import { serverSupabaseClient } from '#supabase/server'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient(event)

  const body = await readBody<{
    name?: string
    address?: string
    phone_number?: string
    menu_id?: string | number
  }>(event)

  const requiredString = (value: unknown) => typeof value === 'string' && value.trim().length > 0

  if (
    !requiredString(body.name) ||
    !requiredString(body.address) ||
    !requiredString(body.phone_number) ||
    !body.menu_id
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Name, address, phone number, and menu item are required.',
    })
  }

  const { data, error } = await supabase
    .from('orders')
    .insert({
      name: body.name!.trim(),
      address: body.address!.trim(),
      phone_number: body.phone_number!.trim(),
      menu_id: body.menu_id,
    })
    .select()
    .single()

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Unable to create order.',
    })
  }

  return { order: data }
})