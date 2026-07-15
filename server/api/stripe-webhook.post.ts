import Stripe from 'stripe'
import { serverSupabaseClient } from '#supabase/server'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const stripe = new Stripe(config.stripeSecretKey, {
    apiVersion: '2026-06-24.dahlia',
  })

  const signature = getHeader(event, 'stripe-signature')

  if (!signature) {
    throw createError({ statusCode: 400, statusMessage: 'Missing stripe-signature header' })
  }

  const rawBody = await readRawBody(event)

  if (!rawBody) {
    throw createError({ statusCode: 400, statusMessage: 'Missing request body' })
  }

  let eventData: Stripe.Event

  try {
    eventData = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      config.stripeWebhookSecret || ''
    )
  } catch (err: any) {
    throw createError({ statusCode: 400, statusMessage: `Webhook Error: ${err.message}` })
  }

  if (eventData.type === 'checkout.session.completed') {
    const session = eventData.data.object as Stripe.Checkout.Session
    const metadata = session.metadata

    if (metadata) {
      const supabase = await serverSupabaseClient(event)

      const { error } = await supabase.from('orders').insert({
        name: metadata.name,
        address: metadata.address,
        phone_number: metadata.phone_number,
        menu_id: Number(metadata.menu_id),
        quantity: Number(metadata.quantity),
        special_requests: metadata.special_requests || null,
        stripe_session_id: session.id,
        stripe_payment_intent: session.payment_intent as string || null,
        total_amount: Math.round((session.amount_total || 0) / 100),
        status: 'paid',
      })

      if (error) {
        // If unique constraint violation (23505), the confirm endpoint already inserted it — that's fine
        if (error.code === '23505') {
          console.log(`Order for session ${session.id} already exists (inserted by confirm endpoint).`)
        } else {
          console.error('Failed to save order:', error)
          throw createError({ statusCode: 500, statusMessage: 'Failed to save order' })
        }
      }
    }
  }

  return { received: true }
})