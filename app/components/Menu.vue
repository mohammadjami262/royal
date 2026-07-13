<template>
  <section id="menu" class="section-card rounded-[2rem] border border-amber-900/40 bg-[#22150d]/90 p-8 shadow-xl shadow-black/20 lg:p-12">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="text-sm uppercase tracking-[0.4em] text-amber-300">Signature Menu</p>
        <h2 class="mt-3 text-3xl font-semibold text-[#f8ebd8] sm:text-4xl">Seasonal dishes served with grace and richness.</h2>
      </div>
      <p class="max-w-xl text-stone-300">Every plate is thoughtfully composed with premium ingredients and a balance of comfort, warmth, and sophistication.</p>
    </div>

    <div v-if="pending" class="mt-10 rounded-[1.25rem] border border-stone-800 bg-[#17100b]/80 p-6 text-stone-300">
      Loading the latest menu...
    </div>

    <div v-else-if="errorMessage" class="mt-10 rounded-[1.25rem] border border-red-900/60 bg-red-950/30 p-6 text-red-200">
      {{ errorMessage }}
    </div>

    <div v-else-if="!menuItems.length" class="mt-10 rounded-[1.25rem] border border-stone-800 bg-[#17100b]/80 p-6 text-stone-300">
      No menu items are available yet.
    </div>

    <div v-else class="mt-10 grid gap-6 lg:grid-cols-3">
      <article v-for="item in menuItems" :key="item.id || item.name" class="overflow-hidden rounded-[1.25rem] border border-stone-800 bg-[#17100b]/80 flex flex-col">
        <img :src="item.image" :alt="item.name" class="h-44 w-full object-cover" />
        <div class="p-6 flex flex-col flex-grow">
          <div class="flex items-center justify-between gap-4">
            <div>
              <p v-if="item.category" class="mb-1 text-xs font-semibold uppercase tracking-[0.25em] text-amber-300/80">{{ item.category }}</p>
              <h3 class="text-xl font-semibold text-[#f8ebd8]">{{ item.name }}</h3>
            </div>
            <span class="text-amber-300 font-semibold">{{ item.price }}</span>
          </div>
          <p class="mt-3 text-sm leading-7 text-stone-400">{{ item.description }}</p>

          <div v-if="item.ingredients" class="mt-4 pt-4 border-t border-stone-700">
            <p class="text-xs font-semibold text-amber-300 mb-2">KEY INGREDIENTS:</p>
            <p class="text-xs text-stone-400 mb-4">{{ item.ingredients }}</p>
          </div>

          <div v-if="item.allergens" class="mt-2 pt-2 border-t border-stone-700">
            <p class="text-xs font-semibold text-red-400 mb-2">ALLERGENS:</p>
            <p class="text-xs text-stone-400">{{ item.allergens }}</p>
          </div>

          <button
            @click="openOrderModal(item)"
            class="mt-4 w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Order Now
          </button>
        </div>
      </article>
    </div>

    <div v-if="selectedItem" class="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div class="bg-[#22150d] border border-amber-900/40 rounded-[1.5rem] max-w-md w-full p-8 shadow-2xl">
        <div class="flex items-center gap-4 mb-6">
          <img :src="selectedItem.image" :alt="selectedItem.name" class="h-24 w-24 object-cover rounded-lg" />
          <div>
            <h3 class="text-2xl font-semibold text-[#f8ebd8]">{{ selectedItem.name }}</h3>
            <p class="text-amber-300 font-semibold">{{ selectedItem.price }}</p>
          </div>
        </div>

        <div class="space-y-4 mb-6">
          <p class="text-sm text-stone-300 mb-2">{{ selectedItem.description }}</p>

          <div v-if="selectedItem.ingredients" class="bg-[#17100b]/60 p-3 rounded-lg">
            <p class="text-xs font-semibold text-amber-300 mb-2">INGREDIENTS:</p>
            <p class="text-xs text-stone-300">{{ selectedItem.ingredients }}</p>
          </div>

          <div v-if="selectedItem.allergens" class="bg-red-950/30 p-3 rounded-lg">
            <p class="text-xs font-semibold text-red-400 mb-2">ALLERGENS:</p>
            <p class="text-xs text-stone-300">{{ selectedItem.allergens }}</p>
          </div>

          <div>
            <label class="text-sm text-stone-300 block mb-2">Your Name</label>
            <input v-model="customerName" type="text" required class="w-full bg-[#17100b] border border-stone-700 text-[#f8ebd8] px-3 py-2 rounded-lg" placeholder="Full Name" />
          </div>

          <div>
            <label class="text-sm text-stone-300 block mb-2">Address</label>
            <input v-model="customerAddress" type="text" required class="w-full bg-[#17100b] border border-stone-700 text-[#f8ebd8] px-3 py-2 rounded-lg" placeholder="Delivery Address" />
          </div>

          <div>
            <label class="text-sm text-stone-300 block mb-2">Phone Number</label>
            <input v-model="customerPhone" type="tel" required class="w-full bg-[#17100b] border border-stone-700 text-[#f8ebd8] px-3 py-2 rounded-lg" placeholder="Phone Number" />
          </div>

          <div>
            <label class="text-sm text-stone-300 block mb-2">Quantity:</label>
            <input v-model.number="orderQuantity" type="number" min="1" class="w-full bg-[#17100b] border border-stone-700 text-[#f8ebd8] px-3 py-2 rounded-lg" />
          </div>

          <div>
            <label class="text-sm text-stone-300 block mb-2">Special Requests:</label>
            <textarea v-model="orderNotes" placeholder="Any dietary restrictions or special instructions..." class="w-full bg-[#17100b] border border-stone-700 text-[#f8ebd8] px-3 py-2 rounded-lg text-sm" rows="3"></textarea>
          </div>

          <p v-if="orderSuccess" class="rounded-xl border border-emerald-800 bg-emerald-950/30 px-4 py-3 text-sm text-emerald-200">
            Order placed! {{ orderQuantity }}x {{ selectedItem.name }} - Thank you for ordering at Royal!
          </p>
          <p v-if="orderError" class="rounded-xl border border-red-900/60 bg-red-950/30 px-4 py-3 text-sm text-red-200">
            {{ orderError }}
          </p>
        </div>

        <div class="flex gap-3">
          <button
            @click="closeOrderModal"
            class="flex-1 bg-stone-700 hover:bg-stone-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Cancel
          </button>
          <button
            v-if="!orderSuccess"
            @click="submitOrder"
            class="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'

const selectedItem = ref(null)
const orderQuantity = ref(1)
const orderNotes = ref('')
const customerName = ref('')
const customerAddress = ref('')
const customerPhone = ref('')
const orderSuccess = ref(false)
const orderError = ref('')

const { data, pending, error } = await useFetch('/api/menu', {
  default: () => [],
})

const menuItems = computed(() => data.value || [])
const errorMessage = computed(() => error.value ? 'The menu could not be loaded from Supabase right now.' : '')

const openOrderModal = (item) => {
  selectedItem.value = item
  orderQuantity.value = 1
  orderNotes.value = ''
  customerName.value = ''
  customerAddress.value = ''
  customerPhone.value = ''
  orderSuccess.value = false
  orderError.value = ''
}

const closeOrderModal = () => {
  selectedItem.value = null
}

const submitOrder = async () => {
  if (!selectedItem.value) return

  orderError.value = ''

  if (!customerName.value || !customerAddress.value || !customerPhone.value) {
    orderError.value = 'Please fill in your name, address, and phone number.'
    return
  }

  try {
    await $fetch('/api/orders', {
      method: 'POST',
      body: {
        name: customerName.value,
        address: customerAddress.value,
        phone_number: customerPhone.value,
        menu_id: selectedItem.value.id,
      },
    })

    orderSuccess.value = true
  } catch (error) {
    orderError.value = 'We could not place your order. Please try again.'
  }
}
</script>