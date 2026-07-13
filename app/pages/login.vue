<template>
  <div class="min-h-screen bg-[#140a06] text-stone-100">
    <Navbar />

    <main class="mx-auto flex max-w-md flex-col gap-8 px-4 pb-16 pt-12 sm:px-6 lg:px-8">
      <div class="text-center">
        <p class="text-sm uppercase tracking-[0.4em] text-amber-300">
          {{ mode === 'signin' ? 'Welcome back' : 'Get started' }}
        </p>
        <h1 class="mt-3 text-3xl font-semibold text-[#f8ebd8] sm:text-4xl">
          {{ mode === 'signin' ? 'Sign In' : 'Create Account' }}
        </h1>
        <p class="mt-2 text-stone-400">
          {{ mode === 'signin'
            ? 'Sign in to your account to manage reservations and orders.'
            : 'Create an account to manage reservations and orders.' }}
        </p>
      </div>

      <form
        class="rounded-[2rem] border border-amber-900/40 bg-[#22150d]/90 p-8 shadow-xl shadow-black/20"
        @submit.prevent="handleSubmit"
      >
        <div class="flex flex-col gap-5">
          <!-- User name field (only in register mode) -->
          <div v-if="mode === 'register'">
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
            {{ loading
              ? (mode === 'signin' ? 'Signing in…' : 'Creating account…')
              : (mode === 'signin' ? 'Sign In' : 'Create Account')
            }}
          </button>

          <p v-if="error" class="text-center text-sm text-red-400">{{ error }}</p>
          <p v-if="success" class="text-center text-sm text-green-400">{{ success }}</p>
        </div>
      </form>

      <!-- Toggle between modes -->
      <div class="text-center">
        <template v-if="mode === 'signin'">
          <p class="text-sm text-stone-500">
            Don't have an account?
            <button
              type="button"
              class="text-amber-300 underline-offset-2 hover:underline"
              @click="switchToRegister"
            >
              Create one
            </button>
          </p>
        </template>
        <template v-else>
          <p class="text-sm text-stone-500">
            Already have an account?
            <button
              type="button"
              class="text-amber-300 underline-offset-2 hover:underline"
              @click="switchToSignIn"
            >
              Sign in
            </button>
          </p>
        </template>
      </div>
    </main>

    <Footer />
  </div>
</template>

<script setup>
const mode = ref('signin')
const userName = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')
const success = ref('')

function switchToRegister() {
  mode.value = 'register'
  error.value = ''
  success.value = ''
}

function switchToSignIn() {
  mode.value = 'signin'
  error.value = ''
  success.value = ''
}

async function handleSubmit() {
  loading.value = true
  error.value = ''
  success.value = ''

  try {
    if (mode.value === 'signin') {
      const data = await $fetch('/api/auth/login', {
        method: 'POST',
        body: {
          email: email.value,
          password: password.value,
        },
      })
      await navigateTo('/')
    } else {
      const data = await $fetch('/api/auth/register', {
        method: 'POST',
        body: {
          user_name: userName.value,
          email: email.value,
          password: password.value,
        },
      })
      success.value = `Account created! Welcome, ${data.user.user_name}. You can now sign in.`
      // Switch to sign-in mode after successful registration
      mode.value = 'signin'
      userName.value = ''
      email.value = ''
      password.value = ''
    }
  } catch (err) {
    error.value = err.data?.statusMessage || err.message || 'Something went wrong.'
  } finally {
    loading.value = false
  }
}
</script>