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
            @click="navigateToCheckout(item)"
            class="mt-4 w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Order Now
          </button>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const { data, pending, error } = await useFetch('/api/menu', {
  default: () => [],
})

const menuItems = computed(() => data.value || [])
const errorMessage = computed(() => error.value ? 'The menu could not be loaded from Supabase right now.' : '')

const navigateToCheckout = (item) => {
  navigateTo(`/order?item=${encodeURIComponent(item.name)}`)
}
</script>
