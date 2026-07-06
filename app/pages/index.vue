<template>
  <div class="min-h-screen bg-[#140a06] text-stone-100">
    <Navbar />

    <main class="mx-auto flex max-w-7xl flex-col gap-6 px-4 pb-16 sm:px-6 lg:px-8">
      <Hero />

      <section class="rounded-[2rem] border border-amber-900/40 bg-[#22150d]/90 p-8 shadow-xl shadow-black/20 lg:p-10">
        <div class="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p class="text-sm uppercase tracking-[0.4em] text-amber-300">Welcome to Royal</p>
            <h2 class="mt-3 text-3xl font-semibold text-[#f8ebd8] sm:text-4xl">A refined dining experience with timeless charm.</h2>
            <p class="mt-5 text-lg leading-8 text-stone-300">
              Step into a world of candlelit elegance, graceful service, and dishes prepared with care and heritage.
            </p>
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            <NuxtLink to="/about" class="rounded-[1.25rem] border border-stone-800 bg-[#17100b]/80 p-5 transition hover:border-amber-300">
              <p class="text-amber-300">Our Story</p>
              <p class="mt-2 text-sm text-stone-300">Discover the history behind Royal and our 15 years of experience.</p>
            </NuxtLink>
            <NuxtLink to="/menu" class="rounded-[1.25rem] border border-stone-800 bg-[#17100b]/80 p-5 transition hover:border-amber-300">
              <p class="text-amber-300">Our Menu</p>
              <p class="mt-2 text-sm text-stone-300">Enjoy signature dishes crafted with seasonal ingredients.</p>
            </NuxtLink>
            <NuxtLink to="/reservation" class="rounded-[1.25rem] border border-stone-800 bg-[#17100b]/80 p-5 transition hover:border-amber-300">
              <p class="text-amber-300">Book a Table</p>
              <p class="mt-2 text-sm text-stone-300">Reserve your evening with us for a memorable dinner.</p>
            </NuxtLink>
            <NuxtLink to="/contact" class="rounded-[1.25rem] border border-stone-800 bg-[#17100b]/80 p-5 transition hover:border-amber-300">
              <p class="text-amber-300">Visit Us</p>
              <p class="mt-2 text-sm text-stone-300">Find our address, hours, and contact details.</p>
            </NuxtLink>
          </div>
        </div>
      </section>

      <OrderButton />
    </main>

    <Footer />
  </div>
</template>
