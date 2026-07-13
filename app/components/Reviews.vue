<template>
  <section id="reviews" class="section-card rounded-[2rem] border border-amber-900/40 bg-[#22150d]/90 p-8 shadow-xl shadow-black/20 lg:p-12">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="text-sm uppercase tracking-[0.4em] text-amber-300">Guest Reviews</p>
        <h2 class="mt-3 text-3xl font-semibold text-[#f8ebd8] sm:text-4xl">What our guests are saying.</h2>
      </div>
      <p class="max-w-xl text-stone-300">A warm, elegant atmosphere and a menu that leaves a lasting impression.</p>
    </div>

    <div v-if="pending" class="mt-10 rounded-[1.25rem] border border-stone-800 bg-[#17100b]/80 p-6 text-stone-300">
      Loading reviews...
    </div>

    <div v-else-if="errorMessage" class="mt-10 rounded-[1.25rem] border border-red-900/60 bg-red-950/30 p-6 text-red-200">
      {{ errorMessage }}
    </div>

    <div v-else-if="!reviews.length" class="mt-10 rounded-[1.25rem] border border-stone-800 bg-[#17100b]/80 p-6 text-stone-300">
      No reviews yet. Be the first to share your experience!
    </div>

    <div v-else class="mt-10 grid gap-6 lg:grid-cols-3">
      <article v-for="(review, index) in reviews" :key="index" class="rounded-[1.25rem] border border-stone-800 bg-[#17100b]/80 p-6">
        <p class="text-sm leading-7 text-stone-300">“{{ review.review }}”</p>
      </article>
    </div>

    <!-- Submit a Review -->
    <div class="mt-12 rounded-[1.25rem] border border-amber-900/40 bg-[#17100b]/80 p-8">
      <h3 class="text-2xl font-semibold text-[#f8ebd8] mb-2">Share Your Experience</h3>
      <p class="text-stone-300 mb-6">We would love to hear about your visit to Royal.</p>

      <form @submit.prevent="submitReview" class="space-y-4">
        <textarea
          v-model="newReview"
          required
          placeholder="Write your review..."
          class="w-full rounded-xl border border-stone-800 bg-[#24150d] px-4 py-3 text-sm text-[#f8ebd8] outline-none ring-0"
          rows="4"
        ></textarea>

        <p v-if="successMessage" class="rounded-xl border border-emerald-800 bg-emerald-950/30 px-4 py-3 text-sm text-emerald-200">
          {{ successMessage }}
        </p>
        <p v-if="submitError" class="rounded-xl border border-red-900/60 bg-red-950/30 px-4 py-3 text-sm text-red-200">
          {{ submitError }}
        </p>

        <button
          type="submit"
          :disabled="isSubmitting"
          class="rounded-full bg-amber-400 px-6 py-3 font-semibold text-stone-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {{ isSubmitting ? 'Submitting...' : 'Submit Review' }}
        </button>
      </form>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const newReview = ref('')
const isSubmitting = ref(false)
const successMessage = ref('')
const submitError = ref('')

const { data: reviews, pending, error } = await useFetch('/api/reviews', {
  default: () => [],
})

const errorMessage = error.value ? 'Reviews could not be loaded right now.' : ''

const submitReview = async () => {
  isSubmitting.value = true
  successMessage.value = ''
  submitError.value = ''

  try {
    await $fetch('/api/reviews', {
      method: 'POST',
      body: { review: newReview.value },
    })

    successMessage.value = 'Thank you for your review!'
    newReview.value = ''

    // Refresh the reviews list
    refresh()
  } catch (err) {
    submitError.value = err?.data?.statusMessage || 'We could not submit your review. Please try again.'
  } finally {
    isSubmitting.value = false
  }
}

const refresh = async () => {
  const { data } = await useFetch('/api/reviews', { default: () => [] })
  reviews.value = data.value || []
}
</script>