import Stripe from 'stripe'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const stripe = new Stripe(config.stripeSecretKey, {
    apiVersion: '2026-06-24.dahlia',
  })

  const body = await readBody<{
    name: string
    address: string
    phone_number: string
    menu_id: string | number
    menu_name: string
    menu_price: number
    quantity: number
    special_requests?: string
  }>(event)

  if (
    !body.name ||
    !body.address ||
    !body.phone_number ||
    !body.menu_id ||
    !body.menu_name ||
    !body.menu_price ||
    !body.quantity
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing required fields.',
    })
  }

  const amountInCents = Math.round(body.menu_price * 100 * body.quantity)

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: body.menu_name,
              description: body.special_requests
                ? `Quantity: ${body.quantity}x | Special Requests: ${body.special_requests}`
                : `Quantity: ${body.quantity}x`,
            },
            unit_amount: amountInCents,
          },
          quantity: 1,
        },
      ],
      metadata: {
        name: body.name,
        address: body.address,
        phone_number: body.phone_number,
        menu_id: String(body.menu_id),
        quantity: String(body.quantity),
        special_requests: body.special_requests || '',
      },
      success_url: `${getRequestURL(event).origin}/order?session_id={CHECKOUT_SESSION_ID}&success=true&item=${encodeURIComponent(body.menu_name)}`,
      cancel_url: `${getRequestURL(event).origin}/order?canceled=true`,
    })

    return { url: session.url }
  } catch (error: any) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message || 'Failed to create checkout session.',
    })
  }
})