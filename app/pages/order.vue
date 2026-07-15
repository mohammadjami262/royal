<template>
  <div class="min-h-screen bg-[#140a06] text-stone-100">
    <Navbar />
    <main class="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div v-if="!orderPlaced" class="section-card rounded-[2rem] border border-amber-900/40 bg-[#22150d]/90 p-8 shadow-xl shadow-black/20 lg:p-12">
        <div class="mb-8">
          <NuxtLink to="/menu" class="inline-flex items-center gap-2 text-amber-300 hover:text-amber-400 transition-colors">
            <span>←</span>
            <span>Back to Menu</span>
          </NuxtLink>
        </div>

        <h1 class="text-4xl font-semibold text-[#f8ebd8] mb-8">Complete Your Order</h1>

        <div class="grid gap-8 lg:grid-cols-3">
          <!-- Order Item Details -->
          <div class="lg:col-span-2">
            <div class="rounded-[1.25rem] border border-stone-800 bg-[#17100b]/80 overflow-hidden mb-8">
              <img :src="selectedItem.image" :alt="selectedItem.name" class="w-full h-96 object-cover" />
              <div class="p-6">
                <div class="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h2 class="text-3xl font-semibold text-[#f8ebd8]">{{ selectedItem.name }}</h2>
                    <p class="text-amber-300 font-semibold text-xl mt-2">{{ selectedItem.price }}</p>
                  </div>
                </div>
                <p class="text-stone-300 leading-7 mb-6">{{ selectedItem.description }}</p>
              </div>
            </div>

            <!-- Ingredients Section -->
            <div class="bg-[#17100b]/60 border border-stone-800 rounded-[1rem] p-6 mb-6">
              <h3 class="text-xl font-semibold text-amber-300 mb-3">Key Ingredients</h3>
              <p class="text-stone-300">{{ selectedItem.ingredients }}</p>
            </div>

            <!-- Allergens Section -->
            <div class="bg-red-950/30 border border-red-900/50 rounded-[1rem] p-6 mb-6">
              <h3 class="text-xl font-semibold text-red-400 mb-3">⚠️ Allergen Information</h3>
              <p class="text-stone-300">{{ selectedItem.allergens }}</p>
            </div>

            <!-- Customer Information -->
            <div class="bg-[#17100b]/60 border border-stone-800 rounded-[1rem] p-6 mb-6">
              <h3 class="text-xl font-semibold text-amber-300 mb-4">Customer Information</h3>
              <div class="space-y-4">
                <div>
                  <label class="block text-stone-300 text-sm font-semibold mb-2">Your Name</label>
                  <input v-model="customerName" type="text" required class="w-full bg-[#24150d] border border-stone-700 text-[#f8ebd8] px-4 py-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-600" placeholder="Full Name" />
                </div>
                <div>
                  <label class="block text-stone-300 text-sm font-semibold mb-2">Delivery Address</label>
                  <input v-model="customerAddress" type="text" required class="w-full bg-[#24150d] border border-stone-700 text-[#f8ebd8] px-4 py-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-600" placeholder="Street, City, Zip Code" />
                </div>
                <div>
                  <label class="block text-stone-300 text-sm font-semibold mb-2">Phone Number</label>
                  <input v-model="customerPhone" type="tel" required class="w-full bg-[#24150d] border border-stone-700 text-[#f8ebd8] px-4 py-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-600" placeholder="Phone Number" />
                </div>
              </div>
            </div>

            <!-- Quantity Section -->
            <div class="mb-6">
              <label class="block text-stone-300 font-semibold mb-3">Quantity</label>
              <div class="flex items-center gap-4">
                <button 
                  @click="decreaseQuantity"
                  class="bg-stone-700 hover:bg-stone-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                  −
                </button>
                <input 
                  v-model.number="quantity" 
                  type="number" 
                  min="1" 
                  class="w-24 bg-[#17100b] border border-stone-700 text-[#f8ebd8] px-4 py-2 rounded-lg text-center text-lg font-semibold"
                />
                <button 
                  @click="increaseQuantity"
                  class="bg-stone-700 hover:bg-stone-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            <!-- Special Requests Section -->
            <div>
              <label class="block text-stone-300 font-semibold mb-3">Special Requests & Dietary Restrictions</label>
              <textarea 
                v-model="specialRequests" 
                placeholder="e.g., No garlic, Extra sauce on the side, Gluten-free if available..."
                class="w-full bg-[#17100b] border border-stone-700 text-[#f8ebd8] px-4 py-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                rows="5"
              ></textarea>
            </div>

            <p v-if="orderError" class="rounded-xl border border-red-900/60 bg-red-950/30 px-4 py-3 text-sm text-red-200">
              {{ orderError }}
            </p>
          </div>

          <!-- Order Summary -->
          <div class="lg:col-span-1">
            <div class="bg-[#17100b]/60 border border-amber-900/40 rounded-[1.25rem] p-6 sticky top-20">
              <h3 class="text-2xl font-semibold text-[#f8ebd8] mb-6">Order Summary</h3>

              <div class="space-y-4 pb-6 border-b border-stone-700">
                <div class="flex justify-between items-center">
                  <span class="text-stone-300">{{ selectedItem.name }}</span>
                  <span class="text-amber-300">{{ selectedItem.price }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-stone-300">Quantity: {{ quantity }}x</span>
                  <span class="text-amber-300">{{ (parseFloat(selectedItem.price.replace('$', '')) * quantity).toFixed(2) }}</span>
                </div>
              </div>

              <div class="mt-6 mb-6">
                <div class="flex justify-between items-center text-lg">
                  <span class="font-semibold text-[#f8ebd8]">Total:</span>
                  <span class="font-bold text-amber-300 text-2xl">${{ totalPrice }}</span>
                </div>
              </div>

              <button 
                @click="completeOrder"
                class="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 mb-3"
              >
                Place Order
              </button>

              <NuxtLink to="/menu" class="block w-full text-center bg-stone-700 hover:bg-stone-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200">
                Continue Shopping
              </NuxtLink>

              <!-- Delivery Info -->
              <div class="mt-6 pt-6 border-t border-stone-700">
                <p class="text-xs text-stone-400 mb-3">📍 Delivery Information</p>
                <p class="text-sm text-stone-300">
                  Orders are typically prepared within 30-45 minutes. Please note: Allergen information is provided based on standard recipes. Always inform our staff of any allergies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Confirmation -->
      <div v-else class="section-card rounded-[2rem] border border-amber-900/40 bg-[#22150d]/90 p-8 shadow-xl shadow-black/20 lg:p-12">
        <div class="text-center">
          <div class="text-6xl mb-6">✓</div>
          <h2 class="text-4xl font-semibold text-[#f8ebd8] mb-4">Order Confirmed!</h2>
          <p class="text-stone-300 text-lg mb-6">Thank you for your order at Royal.</p>

          <div class="bg-[#17100b]/60 border border-amber-900/40 rounded-[1.25rem] p-8 mb-8 max-w-md mx-auto">
            <div class="text-left space-y-4 mb-6">
              <div>
                <p class="text-stone-400 text-sm">Order Item</p>
                <p class="text-[#f8ebd8] text-lg font-semibold">{{ selectedItem.name }}</p>
              </div>
              <div>
                <p class="text-stone-400 text-sm">Quantity</p>
                <p class="text-[#f8ebd8] text-lg font-semibold">{{ quantity }}x</p>
              </div>
              <div>
                <p class="text-stone-400 text-sm">Total Amount</p>
                <p class="text-amber-300 text-2xl font-bold">${{ totalPrice }}</p>
              </div>
              <div>
                <p class="text-stone-400 text-sm">Delivering to</p>
                <p class="text-[#f8ebd8] text-lg font-semibold">{{ customerName }}</p>
                <p class="text-stone-300">{{ customerAddress }}</p>
                <p class="text-stone-300">{{ customerPhone }}</p>
              </div>
              <div v-if="specialRequests" class="pt-4 border-t border-stone-700">
                <p class="text-stone-400 text-sm">Special Requests</p>
                <p class="text-stone-300 text-sm mt-2">{{ specialRequests }}</p>
              </div>
            </div>

            <div class="bg-amber-900/20 border border-amber-700/40 rounded-lg p-4 mb-6">
              <p class="text-amber-300 font-semibold mb-2">⏱️ Preparation Time</p>
              <p class="text-stone-300">Your order will be ready in approximately 30-45 minutes.</p>
            </div>
          </div>

          <p class="text-stone-300 mb-8">
            A confirmation has been sent to your email. Our team will prepare your order with care.
          </p>

          <div class="flex flex-col gap-4">
            <NuxtLink to="/menu" class="inline-block bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
              Return to Menu
            </NuxtLink>
            <NuxtLink to="/" class="inline-block bg-stone-700 hover:bg-stone-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
              Back to Home
            </NuxtLink>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const quantity = ref(1)
const specialRequests = ref('')
const orderPlaced = ref(false)
const orderError = ref('')
const customerName = ref('')
const customerAddress = ref('')
const customerPhone = ref('')

const { data: menuData } = await useFetch('/api/menu', {
  default: () => [],
})

const selectedItem = ref(null)

onMounted(async () => {
  const query = router.currentRoute.value.query

  // Handle successful Stripe redirect
  if (query.success === 'true' && query.session_id) {
    try {
      await $fetch('/api/stripe-confirm', {
        params: { session_id: query.session_id },
      })
      orderPlaced.value = true
      return
    } catch (err) {
      orderError.value = 'We could not confirm your order. Please contact support.'
      return
    }
  }

  // Handle canceled payment
  if (query.canceled === 'true') {
    orderError.value = 'Payment was canceled. You can try again.'
  }

  const itemName = query.item

  if (itemName && menuData.value) {
    selectedItem.value = menuData.value.find(item => item.name === itemName)
  }

  if (!selectedItem.value) {
    router.push('/menu')
  }
})

const totalPrice = computed(() => {
  if (!selectedItem.value) return '0.00'
  return (parseFloat(selectedItem.value.price.replace('$', '')) * quantity.value).toFixed(2)
})

const increaseQuantity = () => {
  quantity.value++
}

const decreaseQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

const completeOrder = async () => {
  if (!selectedItem.value) return

  orderError.value = ''

  if (!customerName.value || !customerAddress.value || !customerPhone.value) {
    orderError.value = 'Please fill in your name, address, and phone number.'
    return
  }

  try {
    const price = parseFloat(selectedItem.value.price.replace('$', ''))

    const { url } = await $fetch('/api/stripe-checkout', {
      method: 'POST',
      body: {
        name: customerName.value,
        address: customerAddress.value,
        phone_number: customerPhone.value,
        menu_id: selectedItem.value.id,
        menu_name: selectedItem.value.name,
        menu_price: price,
        quantity: quantity.value,
        special_requests: specialRequests.value,
      },
    })

    if (url) {
      window.location.href = url
    }
  } catch (error) {
    orderError.value = 'We could not process your payment. Please try again.'
  }
}
</script>