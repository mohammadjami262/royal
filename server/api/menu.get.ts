import { serverSupabaseClient } from '#supabase/server'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient(event)

  const { data, error } = await supabase.from('menus').select('*')

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message,
    })
  }

  if (!data || data.length === 0) {
    return []
  }

  const fallbackImage = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'

  const readString = (row: Record<string, unknown>, keys: string[], fallback = '') => {
    for (const key of keys) {
      const value = row[key]
      if (typeof value === 'string' && value.trim()) return value
      if (typeof value === 'number') return String(value)
    }
    return fallback
  }

  const formatPrice = (value: unknown) => {
    if (typeof value === 'number') return `$${value.toFixed(value % 1 === 0 ? 0 : 2)}`
    if (typeof value === 'string' && value.trim()) return value.trim().startsWith('$') ? value.trim() : `$${value.trim()}`
    return ''
  }

  const readNumber = (row: Record<string, unknown>, keys: string[]) => {
    for (const key of keys) {
      const value = row[key]
      if (typeof value === 'number') return value
      if (typeof value === 'string' && value.trim() && !Number.isNaN(Number(value))) return Number(value)
    }
    return 0
  }

  const normalizeList = (value: unknown) => {
    if (Array.isArray(value)) return value.join(', ')
    if (typeof value === 'string') return value
    return ''
  }

  return data.map((row: Record<string, unknown>) => ({
    id: readString(row, ['id', 'uuid', 'slug', 'name']),
    name: readString(row, ['name', 'title', 'item_name', 'menu_item', 'dish_name']),
    price: formatPrice(row.price ?? row.amount ?? row.cost ?? row.item_price),
    priceValue: readNumber(row, ['price', 'amount', 'cost', 'item_price']),
    description: readString(row, ['description', 'details', 'summary', 'item_description']),
    category: readString(row, ['category', 'type', 'course']),
    ingredients: normalizeList(row.ingredients ?? row.key_ingredients),
    allergens: normalizeList(row.allergens ?? row.allergen_info),
    image: readString(row, ['image', 'image_url', 'photo', 'photo_url', 'picture'], fallbackImage),
  }))
})