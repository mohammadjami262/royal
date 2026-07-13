<template>
  <header class="sticky top-0 z-50 border-b border-amber-900/40 bg-[#140a06]/95 backdrop-blur">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
      <NuxtLink to="/" class="text-lg font-semibold tracking-[0.35em] text-[#f8ebd8]">ROYAL</NuxtLink>

      <nav class="hidden items-center gap-6 text-sm text-stone-300 md:flex">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="transition hover:text-amber-300" @click="isMenuOpen = false">{{ link.label }}</NuxtLink>
      </nav>

      <button class="rounded-full border border-amber-400/40 p-2 text-amber-300 md:hidden" @click="isMenuOpen = !isMenuOpen" aria-label="Toggle menu">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>

    <div v-if="isMenuOpen" class="border-t border-amber-900/40 bg-[#140a06] px-4 py-4 md:hidden">
      <nav class="flex flex-col gap-3 text-sm text-stone-300">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="transition hover:text-amber-300" @click="isMenuOpen = false">{{ link.label }}</NuxtLink>
      </nav>
    </div>
  </header>
</template>

<script setup>
const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Reservation', to: '/reservation' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
  { label: 'Sign In', to: '/login' }
]

const isMenuOpen = ref(false)
</script>
