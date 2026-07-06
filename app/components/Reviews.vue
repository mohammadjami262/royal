<template>
  <section id="reviews" class="section-card rounded-[2rem] border border-amber-900/40 bg-[#22150d]/90 p-8 shadow-xl shadow-black/20 lg:p-12">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="text-sm uppercase tracking-[0.4em] text-amber-300">Guest Reviews</p>
        <h2 class="mt-3 text-3xl font-semibold text-[#f8ebd8] sm:text-4xl">What our guests are saying.</h2>
      </div>
      <p class="max-w-xl text-stone-300">A warm, elegant atmosphere and a menu that leaves a lasting impression.</p>
    </div>

    <div class="mt-10 grid gap-6 lg:grid-cols-3">
      <article v-for="review in reviews" :key="review.name" class="rounded-[1.25rem] border border-stone-800 bg-[#17100b]/80 p-6">
        <p class="text-sm leading-7 text-stone-300">“{{ review.quote }}”</p>
        <div class="mt-5">
          <p class="font-semibold text-[#f8ebd8]">{{ review.name }}</p>
          <p class="text-sm text-amber-300">{{ review.role }}</p>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
const reviews = [
  {
    name: 'Elena M.',
    role: 'Anniversary Dinner',
    quote: 'Every detail felt curated and luxurious. The service was effortless and deeply thoughtful.'
  },
  {
    name: 'Daniel P.',
    role: 'Weekend Visit',
    quote: 'The filet was outstanding and the ambiance was calm, elegant, and unforgettable.'
  },
  {
    name: 'Hannah L.',
    role: 'Private Celebration',
    quote: 'Royal made our celebration feel magical from the first sip to the last course.'
  }
]
</script>
