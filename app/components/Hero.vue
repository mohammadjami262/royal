<template>
  <section id="top" class="section-card relative isolate overflow-hidden rounded-[2rem] border border-amber-900/40 bg-[#f7f0e6] px-6 py-16 shadow-2xl shadow-black/20 sm:px-10 lg:px-16 lg:py-24">
    <img
      src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1400&q=80"
      alt="Fresh gourmet salad with vibrant ingredients"
      class="absolute inset-0 h-full w-full object-cover"
    />
    <div class="absolute inset-0 bg-white/40" />
    <div class="absolute inset-0 bg-gradient-to-r from-white/60 via-transparent to-white/60" />
    <div class="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div class="max-w-2xl">
        <p class="mb-4 text-sm uppercase tracking-[0.45em] text-amber-700">Royal Fine Dining</p>
        <h1 class="text-4xl font-semibold leading-tight text-stone-900 sm:text-5xl lg:text-6xl">
          Welcome to Royal, where timeless dining meets warm hospitality.
        </h1>
        <p class="mt-6 text-lg leading-8 text-stone-700">
          Step into an intimate setting of candlelit elegance, exquisite cuisine, and classic service crafted for unforgettable evenings.
        </p>
        <div class="mt-8 flex flex-wrap gap-4">
          <a href="#reservation" class="rounded-full bg-amber-600 px-6 py-3 font-semibold text-white transition hover:bg-amber-500">Reserve a Table</a>
          <a href="#menu" class="rounded-full border border-stone-400 px-6 py-3 font-semibold text-stone-800 transition hover:border-amber-600 hover:text-amber-600">Explore Menu</a>
        </div>
      </div>

      <div class="rounded-[1.5rem] border border-amber-700/30 bg-white/80 p-6 backdrop-blur shadow-lg">
        <p class="text-sm uppercase tracking-[0.35em] text-amber-700">Tonight’s Signature</p>
        <h2 class="mt-3 text-2xl font-semibold text-stone-900">Truffle Filet & Velvet Jus</h2>
        <p class="mt-3 text-sm leading-7 text-stone-600">
          A slow-braised centerpiece paired with seasonal vegetables and our signature reduction.
        </p>
        <div class="mt-6 flex items-center justify-between border-t border-stone-300 pt-4 text-sm text-stone-700">
          <span>Open Daily</span>
          <span>5:00 PM – 11:00 PM</span>
        </div>
      </div>
    </div>
  </section>
</template>