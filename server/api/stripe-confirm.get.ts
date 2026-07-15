import Stripe from 'stripe'
import { serverSupabaseClient } from '#supabase/server'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const stripe = new Stripe(config.stripeSecretKey, {
    apiVersion: '2026-06-24.dahlia',
  })

  const query = getQuery(event)
  const sessionId = query.session_id as string

  if (!sessionId) {
    throw createError({ statusCode: 400, statusMessage: 'Missing session_id' })
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId)

    if (session.payment_status !== 'paid') {
      throw createError({ statusCode: 400, statusMessage: 'Payment not completed' })
    }

    const supabase = await serverSupabaseClient(event)
    const ordersTable = supabase.from('orders') as any

    // Wait for the webhook to create the order (retry up to 5 times)
    let order = null
    for (let i = 0; i < 5; i++) {
      const { data } = await ordersTable
        .select('*')
        .eq('stripe_session_id', session.id)
        .single()

      if (data) {
        order = data
        break
      }

      // Wait 1 second before retrying to give webhook time to process
      await new Promise(resolve => setTimeout(resolve, 1000))
    }

    if (!order) {
      // Webhook hasn't processed yet. Insert the order directly as a fallback.
      const metadata = session.metadata
      if (!metadata) {
        throw createError({ statusCode: 400, statusMessage: 'Missing session metadata' })
      }

      const { data: insertedOrder, error } = await ordersTable
        .insert({
          name: metadata.name,
          address: metadata.address,
          phone_number: metadata.phone_number,
          menu_id: Number(metadata.menu_id),
          quantity: Number(metadata.quantity),
          special_requests: metadata.special_requests || null,
          stripe_session_id: session.id,
          stripe_payment_intent: (session.payment_intent as string) || null,
          total_amount: Math.round((session.amount_total || 0) / 100),
          status: 'paid',
        })
        .select()
        .single()

      if (error) {
        // If unique constraint violation, the webhook already inserted it — just fetch
        if (error.code === '23505') {
          const { data: existing } = await ordersTable
            .select('*')
            .eq('stripe_session_id', session.id)
            .single()
          if (existing) {
            return { order: existing, session_id: sessionId }
          }
        }
        throw createError({ statusCode: 500, statusMessage: error.message || 'Failed to save order' })
      }

      order = insertedOrder
    }

    return { order, session_id: sessionId }
  } catch (error: any) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Failed to confirm payment',
    })
  }
})