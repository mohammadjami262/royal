<template>
  <section id="reservation" class="section-card rounded-[2rem] border border-amber-900/40 bg-[#22150d]/90 p-8 shadow-xl shadow-black/20 lg:p-12">
    <div class="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p class="text-sm uppercase tracking-[0.4em] text-amber-300">Reserve</p>
        <h2 class="mt-3 text-3xl font-semibold text-[#f8ebd8] sm:text-4xl">Book your table for an unforgettable evening.</h2>
        <p class="mt-5 text-lg leading-8 text-stone-300">
          Whether it is a romantic dinner or a gathering with friends, we will make sure every detail is beautifully arranged.
        </p>
      </div>

      <form class="grid gap-4 rounded-[1.25rem] border border-stone-800 bg-[#17100b]/80 p-6" @submit.prevent="submitBooking">
        <input
          v-model="booking.name"
          required
          class="rounded-xl border border-stone-800 bg-[#24150d] px-4 py-3 text-sm text-[#f8ebd8] outline-none ring-0"
          placeholder="Your Name"
        />
        <div class="grid gap-4 sm:grid-cols-2">
          <input
            v-model="booking.date"
            required
            type="date"
            class="rounded-xl border border-stone-800 bg-[#24150d] px-4 py-3 text-sm text-[#f8ebd8] outline-none"
          />
          <input
            v-model="booking.time"
            required
            type="time"
            class="rounded-xl border border-stone-800 bg-[#24150d] px-4 py-3 text-sm text-[#f8ebd8] outline-none"
          />
        </div>
        <input
          v-model.number="booking.guests"
          required
          type="number"
          min="1"
          max="12"
          class="rounded-xl border border-stone-800 bg-[#24150d] px-4 py-3 text-sm text-[#f8ebd8] outline-none"
          placeholder="Number of Guests"
        />

        <p v-if="successMessage" class="rounded-xl border border-emerald-800 bg-emerald-950/30 px-4 py-3 text-sm text-emerald-200">
          {{ successMessage }}
        </p>
        <p v-if="errorMessage" class="rounded-xl border border-red-900/60 bg-red-950/30 px-4 py-3 text-sm text-red-200">
          {{ errorMessage }}
        </p>

        <button
          class="rounded-full bg-amber-400 px-5 py-3 font-semibold text-stone-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-70"
          :disabled="isSubmitting"
        >
          {{ isSubmitting ? 'Requesting...' : 'Request Booking' }}
        </button>
      </form>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'

const booking = reactive({
  name: '',
  date: '',
  time: '',
  guests: null,
})

const isSubmitting = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

const resetBooking = () => {
  booking.name = ''
  booking.date = ''
  booking.time = ''
  booking.guests = null
}

const submitBooking = async () => {
  isSubmitting.value = true
  successMessage.value = ''
  errorMessage.value = ''

  try {
    await $fetch('/api/reservations', {
      method: 'POST',
      body: {
        name: booking.name,
        date: booking.date,
        time: booking.time,
        number_of_guest: booking.guests,
      },
    })

    successMessage.value = 'Your booking request has been received.'
    resetBooking()
  } catch (error) {
    errorMessage.value = error?.data?.statusMessage || 'We could not submit your booking. Please try again.'
  } finally {
    isSubmitting.value = false
  }
}
</script>
