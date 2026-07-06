<template>
  <section id="reservation" class="section-card rounded-[2rem] border border-amber-900/40 bg-[#22150d]/90 p-8 shadow-xl shadow-black/20 lg:p-12">
    <div class="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p class="text-sm uppercase tracking-[0.4em] text-amber-300">Reserve</p>
        <h2 class="mt-3 text-3xl font-semibold text-[#f8ebd8] sm:text-4xl">Book your table for an unforgettable evening.</h2>
        <p class="mt-5 text-lg leading-8 text-stone-300">
          Whether it’s a romantic dinner or a gathering with friends, we’ll make sure every detail is beautifully arranged.
        </p>
      </div>

      <form class="grid gap-4 rounded-[1.25rem] border border-stone-800 bg-[#17100b]/80 p-6">
        <input class="rounded-xl border border-stone-800 bg-[#24150d] px-4 py-3 text-sm text-[#f8ebd8] outline-none ring-0" placeholder="Your Name" />
        <div class="grid gap-4 sm:grid-cols-2">
          <input type="date" class="rounded-xl border border-stone-800 bg-[#24150d] px-4 py-3 text-sm text-[#f8ebd8] outline-none" />
          <input type="time" class="rounded-xl border border-stone-800 bg-[#24150d] px-4 py-3 text-sm text-[#f8ebd8] outline-none" />
        </div>
        <input type="number" min="1" max="12" class="rounded-xl border border-stone-800 bg-[#24150d] px-4 py-3 text-sm text-[#f8ebd8] outline-none" placeholder="Number of Guests" />
        <button class="rounded-full bg-amber-400 px-5 py-3 font-semibold text-stone-950 transition hover:bg-amber-300">Request Booking</button>
      </form>
    </div>
  </section>
</template>
