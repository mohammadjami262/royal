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
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1537457246738-b119c52288ca?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1504674900152-b8b29e94345b?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1547557860-5a6a3f8b7872?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1559329007-40ec44d1641a?auto=format&fit=crop&w=800&q=80'
]
</script>
