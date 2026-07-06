<template>
  <div class="min-h-screen bg-[#140a06] text-stone-100">
    <Navbar />
    <main class="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div v-if="!orderPlaced" class="section-card rounded-[2rem] border border-amber-900/40 bg-[#22150d]/90 p-8 shadow-xl shadow-black/20 lg:p-12">
        <div class="mb-8">
          <NuxtLink to="/menu" class="inline-flex items-center gap-2 text-amber-300 hover:text-amber-400 transition-colors">
            <span>←</span>
            <span>Back to Menu</span>
          </NuxtLink>
        </div>

        <h1 class="text-4xl font-semibold text-[#f8ebd8] mb-8">Complete Your Order</h1>

        <div class="grid gap-8 lg:grid-cols-3">
          <!-- Order Item Details -->
          <div class="lg:col-span-2">
            <div class="rounded-[1.25rem] border border-stone-800 bg-[#17100b]/80 overflow-hidden mb-8">
              <img :src="selectedItem.image" :alt="selectedItem.name" class="w-full h-96 object-cover" />
              <div class="p-6">
                <div class="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h2 class="text-3xl font-semibold text-[#f8ebd8]">{{ selectedItem.name }}</h2>
                    <p class="text-amber-300 font-semibold text-xl mt-2">{{ selectedItem.price }}</p>
                  </div>
                </div>
                <p class="text-stone-300 leading-7 mb-6">{{ selectedItem.description }}</p>
              </div>
            </div>

            <!-- Ingredients Section -->
            <div class="bg-[#17100b]/60 border border-stone-800 rounded-[1rem] p-6 mb-6">
              <h3 class="text-xl font-semibold text-amber-300 mb-3">Key Ingredients</h3>
              <p class="text-stone-300">{{ selectedItem.ingredients }}</p>
            </div>

            <!-- Allergens Section -->
            <div class="bg-red-950/30 border border-red-900/50 rounded-[1rem] p-6 mb-6">
              <h3 class="text-xl font-semibold text-red-400 mb-3">⚠️ Allergen Information</h3>
              <p class="text-stone-300">{{ selectedItem.allergens }}</p>
            </div>

            <!-- Quantity Section -->
            <div class="mb-6">
              <label class="block text-stone-300 font-semibold mb-3">Quantity</label>
              <div class="flex items-center gap-4">
                <button 
                  @click="decreaseQuantity"
                  class="bg-stone-700 hover:bg-stone-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                  −
                </button>
                <input 
                  v-model.number="quantity" 
                  type="number" 
                  min="1" 
                  class="w-24 bg-[#17100b] border border-stone-700 text-[#f8ebd8] px-4 py-2 rounded-lg text-center text-lg font-semibold"
                />
                <button 
                  @click="increaseQuantity"
                  class="bg-stone-700 hover:bg-stone-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            <!-- Special Requests Section -->
            <div>
              <label class="block text-stone-300 font-semibold mb-3">Special Requests & Dietary Restrictions</label>
              <textarea 
                v-model="specialRequests" 
                placeholder="e.g., No garlic, Extra sauce on the side, Gluten-free if available..."
                class="w-full bg-[#17100b] border border-stone-700 text-[#f8ebd8] px-4 py-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                rows="5"
              ></textarea>
            </div>
          </div>

          <!-- Order Summary -->
          <div class="lg:col-span-1">
            <div class="bg-[#17100b]/60 border border-amber-900/40 rounded-[1.25rem] p-6 sticky top-20">
              <h3 class="text-2xl font-semibold text-[#f8ebd8] mb-6">Order Summary</h3>

              <div class="space-y-4 pb-6 border-b border-stone-700">
                <div class="flex justify-between items-center">
                  <span class="text-stone-300">{{ selectedItem.name }}</span>
                  <span class="text-amber-300">{{ selectedItem.price }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-stone-300">Quantity: {{ quantity }}x</span>
                  <span class="text-amber-300">{{ (parseFloat(selectedItem.price.replace('$', '')) * quantity).toFixed(2) }}</span>
                </div>
              </div>

              <div class="mt-6 mb-6">
                <div class="flex justify-between items-center text-lg">
                  <span class="font-semibold text-[#f8ebd8]">Total:</span>
                  <span class="font-bold text-amber-300 text-2xl">${{ totalPrice }}</span>
                </div>
              </div>

              <button 
                @click="completeOrder"
                class="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 mb-3"
              >
                Place Order
              </button>

              <NuxtLink to="/menu" class="block w-full text-center bg-stone-700 hover:bg-stone-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200">
                Continue Shopping
              </NuxtLink>

              <!-- Delivery Info -->
              <div class="mt-6 pt-6 border-t border-stone-700">
                <p class="text-xs text-stone-400 mb-3">📍 Delivery Information</p>
                <p class="text-sm text-stone-300">
                  Orders are typically prepared within 30-45 minutes. Please note: Allergen information is provided based on standard recipes. Always inform our staff of any allergies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Order Confirmation -->
      <div v-else class="section-card rounded-[2rem] border border-amber-900/40 bg-[#22150d]/90 p-8 shadow-xl shadow-black/20 lg:p-12">
        <div class="text-center">
          <div class="text-6xl mb-6">✓</div>
          <h2 class="text-4xl font-semibold text-[#f8ebd8] mb-4">Order Confirmed!</h2>
          <p class="text-stone-300 text-lg mb-6">Thank you for your order at Royal.</p>

          <div class="bg-[#17100b]/60 border border-amber-900/40 rounded-[1.25rem] p-8 mb-8 max-w-md mx-auto">
            <div class="text-left space-y-4 mb-6">
              <div>
                <p class="text-stone-400 text-sm">Order Item</p>
                <p class="text-[#f8ebd8] text-lg font-semibold">{{ selectedItem.name }}</p>
              </div>
              <div>
                <p class="text-stone-400 text-sm">Quantity</p>
                <p class="text-[#f8ebd8] text-lg font-semibold">{{ quantity }}x</p>
              </div>
              <div>
                <p class="text-stone-400 text-sm">Total Amount</p>
                <p class="text-amber-300 text-2xl font-bold">${{ totalPrice }}</p>
              </div>
              <div v-if="specialRequests" class="pt-4 border-t border-stone-700">
                <p class="text-stone-400 text-sm">Special Requests</p>
                <p class="text-stone-300 text-sm mt-2">{{ specialRequests }}</p>
              </div>
            </div>

            <div class="bg-amber-900/20 border border-amber-700/40 rounded-lg p-4 mb-6">
              <p class="text-amber-300 font-semibold mb-2">⏱️ Preparation Time</p>
              <p class="text-stone-300">Your order will be ready in approximately 30-45 minutes.</p>
            </div>
          </div>

          <p class="text-stone-300 mb-8">
            A confirmation has been sent to your email. Our team will prepare your order with care.
          </p>

          <div class="flex flex-col gap-4">
            <NuxtLink to="/menu" class="inline-block bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
              Return to Menu
            </NuxtLink>
            <NuxtLink to="/" class="inline-block bg-stone-700 hover:bg-stone-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
              Back to Home
            </NuxtLink>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const quantity = ref(1)
const specialRequests = ref('')
const orderPlaced = ref(false)

const allMenuItems = [
  {
    name: 'Velvet Lobster Bisque',
    price: '$24',
    description: 'Silky bisque with sherry cream and a delicate tarragon finish. A classic preparation that melts on the palate.',
    ingredients: 'Maine lobster, heavy cream, sherry, tarragon, butter, fish stock',
    allergens: 'Shellfish, Dairy, Sulfites',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Herb-Crusted Filet',
    price: '$38',
    description: 'Prime filet mignon with an herb crust. Served with black garlic jus and truffle pommes Anna for an unforgettable experience.',
    ingredients: 'Prime beef filet, fresh herbs, black garlic, truffle oil, potatoes',
    allergens: 'Dairy, Gluten',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Golden Pear Tart',
    price: '$16',
    description: 'Delicate pastry with caramelized pears, vanilla bean cream, and almond caramel. A perfect ending to your meal.',
    ingredients: 'Puff pastry, pears, vanilla bean, almond, caramel, cream',
    allergens: 'Gluten, Dairy, Nuts (Almonds), Eggs',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Truffle Wild Mushroom Risotto',
    price: '$28',
    description: 'Creamy arborio rice with porcini, shaved truffle, and aged parmesan. An Italian classic elevated to new heights.',
    ingredients: 'Arborio rice, porcini mushrooms, truffle oil, parmesan, white wine, vegetable stock',
    allergens: 'Dairy, Gluten (may contain)',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Citrus Cured Salmon',
    price: '$22',
    description: 'Thinly sliced wild salmon cured in citrus and dill, served with rye crisps and crème fraîche. Fresh and refined.',
    ingredients: 'Wild salmon, lemon, lime, dill, sea salt, rye, crème fraîche',
    allergens: 'Fish, Dairy, Gluten',
    image: 'https://images.unsplash.com/photo-1543353071-087092ec393a?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Charred Brussels & Pancetta',
    price: '$14',
    description: 'Crisp brussels sprouts tossed with pancetta and a bright lemon vinaigrette. Simple yet sophisticated.',
    ingredients: 'Brussels sprouts, pancetta, lemon, olive oil, shallots',
    allergens: 'None',
    image: 'https://images.unsplash.com/photo-1542444459-db1b0f5c1d7b?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Saffron Seafood Paella',
    price: '$34',
    description: 'Aromatic saffron rice loaded with prawns, mussels, calamari, and seasonal vegetables. A Spanish treasure.',
    ingredients: 'Short-grain rice, saffron, prawns, mussels, calamari, tomatoes, bell peppers, onions, garlic',
    allergens: 'Shellfish, Seafood',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Rosemary Lamb Chops',
    price: '$36',
    description: 'Grilled lamb chops infused with rosemary and thyme. Served with rosemary jus and roasted baby vegetables.',
    ingredients: 'Lamb chops, rosemary, thyme, garlic, baby vegetables, lamb stock',
    allergens: 'None',
    image: 'https://images.unsplash.com/photo-1604908177522-8b1b2ea0f0d9?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Dark Chocolate Mousse',
    price: '$12',
    description: 'Rich dark chocolate mousse with sea salt crumble and candied orange. An elegant and decadent finale.',
    ingredients: 'Dark chocolate, eggs, cream, butter, sea salt, orange zest, sugar',
    allergens: 'Dairy, Eggs, Nuts (may contain)',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'
  }
]

const selectedItem = ref(null)

onMounted(() => {
  // Get the item name from route query
  const itemName = router.currentRoute.value.query.item
  
  if (itemName) {
    selectedItem.value = allMenuItems.find(item => item.name === itemName)
  }

  // If no item found, redirect to menu
  if (!selectedItem.value) {
    router.push('/menu')
  }
})

const totalPrice = computed(() => {
  if (!selectedItem.value) return '0.00'
  return (parseFloat(selectedItem.value.price.replace('$', '')) * quantity.value).toFixed(2)
})

const increaseQuantity = () => {
  quantity.value++
}

const decreaseQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

const completeOrder = () => {
  orderPlaced.value = true
}
</script>
