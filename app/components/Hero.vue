<template>
  <section id="top" class="section-card relative isolate overflow-hidden rounded-[2rem] border border-amber-900/40 bg-[linear-gradient(135deg,#24140b_0%,#4c2814_50%,#130805_100%)] px-6 py-16 shadow-2xl shadow-black/40 sm:px-10 lg:px-16 lg:py-24">
    <img
      src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80"
      alt="Classic gourmet dish served on a restaurant plate"
      class="absolute inset-0 h-full w-full object-cover opacity-25"
    />
    <div class="absolute inset-0 bg-gradient-to-r from-[#120806]/90 via-[#2a1a0f]/70 to-[#120806]/80" />
    <div class="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div class="max-w-2xl">
        <p class="mb-4 text-sm uppercase tracking-[0.45em] text-amber-300">Royal Fine Dining</p>
        <h1 class="text-4xl font-semibold leading-tight text-[#f8ebd8] sm:text-5xl lg:text-6xl">
          Welcome to Royal, where timeless dining meets warm hospitality.
        </h1>
        <p class="mt-6 text-lg leading-8 text-stone-300">
          Step into an intimate setting of candlelit elegance, exquisite cuisine, and classic service crafted for unforgettable evenings.
        </p>
        <div class="mt-8 flex flex-wrap gap-4">
          <a href="#reservation" class="rounded-full bg-amber-400 px-6 py-3 font-semibold text-stone-950 transition hover:bg-amber-300">Reserve a Table</a>
          <a href="#menu" class="rounded-full border border-stone-500 px-6 py-3 font-semibold text-[#f8ebd8] transition hover:border-amber-300 hover:text-amber-300">Explore Menu</a>
        </div>
      </div>

      <div class="rounded-[1.5rem] border border-amber-900/50 bg-[#1b110c]/80 p-6 backdrop-blur">
        <p class="text-sm uppercase tracking-[0.35em] text-amber-300">Tonight’s Signature</p>
        <h2 class="mt-3 text-2xl font-semibold text-[#f8ebd8]">Truffle Filet & Velvet Jus</h2>
        <p class="mt-3 text-sm leading-7 text-stone-400">
          A slow-braised centerpiece paired with seasonal vegetables and our signature reduction.
        </p>
        <div class="mt-6 flex items-center justify-between border-t border-stone-800 pt-4 text-sm text-stone-300">
          <span>Open Daily</span>
          <span>5:00 PM – 11:00 PM</span>
        </div>
      </div>
    </div>
  </section>
</template>
