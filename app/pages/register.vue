<template>
  <div class="min-h-screen bg-[#140a06] text-stone-100">
    <Navbar />

    <main class="mx-auto flex max-w-md flex-col gap-8 px-4 pb-16 pt-12 sm:px-6 lg:px-8">
      <div class="text-center">
        <p class="text-sm uppercase tracking-[0.4em] text-amber-300">Get started</p>
        <h1 class="mt-3 text-3xl font-semibold text-[#f8ebd8] sm:text-4xl">Create Account</h1>
        <p class="mt-2 text-stone-400">Create an account to manage reservations and orders.</p>
      </div>

      <form class="rounded-[2rem] border border-amber-900/40 bg-[#22150d]/90 p-8 shadow-xl shadow-black/20" @submit.prevent="handleRegister">
        <div class="flex flex-col gap-5">
          <div>
            <label for="user_name" class="mb-1.5 block text-sm font-medium text-stone-300">User Name</label>
            <input
              id="user_name"
              v-model="userName"
              type="text"
              placeholder="Your name"
              required
              class="w-full rounded-xl border border-stone-800 bg-[#17100b]/80 px-4 py-3 text-sm text-stone-100 placeholder-stone-500 outline-none transition focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/30"
            />
          </div>

          <div>
            <label for="email" class="mb-1.5 block text-sm font-medium text-stone-300">Email</label>
            <input
              id="email"
              v-model="email"
              type="email"
              placeholder="you@example.com"
              required
              class="w-full rounded-xl border border-stone-800 bg-[#17100b]/80 px-4 py-3 text-sm text-stone-100 placeholder-stone-500 outline-none transition focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/30"
            />
          </div>

          <div>
            <label for="password" class="mb-1.5 block text-sm font-medium text-stone-300">Password</label>
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="••••••••"
              required
              class="w-full rounded-xl border border-stone-800 bg-[#17100b]/80 px-4 py-3 text-sm text-stone-100 placeholder-stone-500 outline-none transition focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/30"
            />
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="mt-2 w-full cursor-pointer rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-[#140a06] transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {{ loading ? 'Creating account…' : 'Create Account' }}
          </button>

          <p v-if="error" class="text-center text-sm text-red-400">{{ error }}</p>
          <p v-if="success" class="text-center text-sm text-green-400">{{ success }}</p>
        </div>
      </form>

      <p class="text-center text-sm text-stone-500">
        Already have an account?
        <NuxtLink to="/login" class="text-amber-300 underline-offset-2 hover:underline">Sign in</NuxtLink>
      </p>
    </main>

    <Footer />
  </div>
</template>

<script setup>
const userName = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')
const success = ref('')

async function handleRegister() {
  loading.value = true
  error.value = ''
  success.value = ''

  try {
    const data = await $fetch('/api/auth/register', {
      method: 'POST',
      body: {
        user_name: userName.value,
        email: email.value,
        password: password.value,
      },
    })

    success.value = `Account created! Welcome, ${data.user.user_name}. You can now sign in.`
  } catch (err) {
    error.value = err.data?.statusMessage || err.message || 'Unable to create account.'
  } finally {
    loading.value = false
  }
}
</script>