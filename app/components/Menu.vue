<template>
  <section id="menu" class="section-card rounded-[2rem] border border-amber-900/40 bg-[#22150d]/90 p-8 shadow-xl shadow-black/20 lg:p-12">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="text-sm uppercase tracking-[0.4em] text-amber-300">Signature Menu</p>
        <h2 class="mt-3 text-3xl font-semibold text-[#f8ebd8] sm:text-4xl">Seasonal dishes served with grace and richness.</h2>
      </div>
      <p class="max-w-xl text-stone-300">Every plate is thoughtfully composed with premium ingredients and a balance of comfort, warmth, and sophistication.</p>
    </div>

    <div class="mt-10 grid gap-6 lg:grid-cols-3">
      <article v-for="item in menuItems" :key="item.name" class="overflow-hidden rounded-[1.25rem] border border-stone-800 bg-[#17100b]/80 flex flex-col">
        <img :src="item.image" :alt="item.name" class="h-44 w-full object-cover" />
        <div class="p-6 flex flex-col flex-grow">
          <div class="flex items-center justify-between gap-4">
            <h3 class="text-xl font-semibold text-[#f8ebd8]">{{ item.name }}</h3>
            <span class="text-amber-300 font-semibold">{{ item.price }}</span>
          </div>
          <p class="mt-3 text-sm leading-7 text-stone-400">{{ item.description }}</p>
          
          <div class="mt-4 pt-4 border-t border-stone-700">
            <p class="text-xs font-semibold text-amber-300 mb-2">KEY INGREDIENTS:</p>
            <p class="text-xs text-stone-400 mb-4">{{ item.ingredients }}</p>
          </div>

          <div class="mt-2 pt-2 border-t border-stone-700">
            <p class="text-xs font-semibold text-red-400 mb-2">ALLERGENS:</p>
            <p class="text-xs text-stone-400">{{ item.allergens }}</p>
          </div>

          <button 
            @click="openOrderModal(item)"
            class="mt-4 w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Order Now
          </button>
        </div>
      </article>
    </div>

    <!-- Order Modal -->
    <div v-if="selectedItem" class="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div class="bg-[#22150d] border border-amber-900/40 rounded-[1.5rem] max-w-md w-full p-8 shadow-2xl">
        <div class="flex items-center gap-4 mb-6">
          <img :src="selectedItem.image" :alt="selectedItem.name" class="h-24 w-24 object-cover rounded-lg" />
          <div>
            <h3 class="text-2xl font-semibold text-[#f8ebd8]">{{ selectedItem.name }}</h3>
            <p class="text-amber-300 font-semibold">{{ selectedItem.price }}</p>
          </div>
        </div>

        <div class="space-y-4 mb-6">
          <div>
            <p class="text-sm text-stone-300 mb-2">{{ selectedItem.description }}</p>
          </div>

          <div class="bg-[#17100b]/60 p-3 rounded-lg">
            <p class="text-xs font-semibold text-amber-300 mb-2">INGREDIENTS:</p>
            <p class="text-xs text-stone-300">{{ selectedItem.ingredients }}</p>
          </div>

          <div class="bg-red-950/30 p-3 rounded-lg">
            <p class="text-xs font-semibold text-red-400 mb-2">ALLERGENS:</p>
            <p class="text-xs text-stone-300">{{ selectedItem.allergens }}</p>
          </div>

          <div>
            <label class="text-sm text-stone-300 block mb-2">Quantity:</label>
            <input v-model.number="orderQuantity" type="number" min="1" class="w-full bg-[#17100b] border border-stone-700 text-[#f8ebd8] px-3 py-2 rounded-lg" />
          </div>

          <div>
            <label class="text-sm text-stone-300 block mb-2">Special Requests:</label>
            <textarea v-model="orderNotes" placeholder="Any dietary restrictions or special instructions..." class="w-full bg-[#17100b] border border-stone-700 text-[#f8ebd8] px-3 py-2 rounded-lg text-sm" rows="3"></textarea>
          </div>
        </div>

        <div class="flex gap-3">
          <button 
            @click="closeOrderModal"
            class="flex-1 bg-stone-700 hover:bg-stone-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Cancel
          </button>
          <button 
            @click="submitOrder"
            class="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const selectedItem = ref(null)
const orderQuantity = ref(1)
const orderNotes = ref('')

const menuItems = [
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

const openOrderModal = (item) => {
  selectedItem.value = item
  orderQuantity.value = 1
  orderNotes.value = ''
}

const closeOrderModal = () => {
  selectedItem.value = null
}

const submitOrder = () => {
  if (selectedItem.value) {
    const total = parseFloat(selectedItem.value.price.replace('$', '')) * orderQuantity.value
    alert(`Order placed for ${orderQuantity.value}x ${selectedItem.value.name}\nTotal: $${total.toFixed(2)}\n\nSpecial requests: ${orderNotes.value || 'None'}\n\nThank you for ordering at Royal!`)
    closeOrderModal()
  }
}
</script>
