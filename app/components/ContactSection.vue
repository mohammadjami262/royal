<template>
  <section id="contact" class="section-card rounded-[2rem] border border-amber-900/40 bg-[#22150d]/90 p-8 shadow-xl shadow-black/20 lg:p-12">
    <div class="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p class="text-sm uppercase tracking-[0.4em] text-amber-300">Contact</p>
        <h2 class="mt-3 text-3xl font-semibold text-[#f8ebd8] sm:text-4xl">Visit us or reach out anytime.</h2>
        <div class="mt-6 space-y-4 text-stone-300">
          <p><span class="font-semibold text-[#f8ebd8]">Phone:</span> +1 (555) 014-7788</p>
          <p><span class="font-semibold text-[#f8ebd8]">Address:</span> 24 Grand Avenue, New York, NY</p>
          <div class="flex gap-4 pt-2 text-amber-300">
            <a href="https://instagram.com" target="_blank" class="hover:text-amber-200">Instagram</a>
            <a href="https://facebook.com" target="_blank" class="hover:text-amber-200">Facebook</a>
            <a href="https://x.com" target="_blank" class="hover:text-amber-200">X</a>
          </div>
        </div>
      </div>

      <div class="overflow-hidden rounded-[1.25rem] border border-stone-800">
        <iframe
          src="https://www.google.com/maps?q=New%20York%20City&z=13&output=embed"
          class="h-72 w-full"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          title="Restaurant location"
        />
      </div>
    </div>
  </section>
</template>
