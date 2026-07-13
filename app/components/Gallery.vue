<template>
  <section id="gallery" class="section-card rounded-[2rem] border border-amber-900/40 bg-[#22150d]/90 p-8 shadow-xl shadow-black/20 lg:p-12">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="text-sm uppercase tracking-[0.4em] text-amber-300">Gallery</p>
        <h2 class="mt-3 text-3xl font-semibold text-[#f8ebd8] sm:text-4xl">A glimpse of our inviting interiors.</h2>
      </div>
      <p class="max-w-xl text-stone-300">Rich textures, soft lighting, and timeless design shape every corner of Royal.</p>
    </div>

    <div class="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <img v-for="image in galleryImages" :key="image" :src="image" alt="Royal interior" class="h-56 w-full rounded-[1rem] object-cover" />
    </div>
  </section>
</template>

<script setup>
const galleryImages = [
  'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1539735257884-5b7e1e8a2f4a?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'
]
</script>
