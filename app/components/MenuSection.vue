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
      <article v-for="item in menuItems" :key="item.name" class="overflow-hidden rounded-[1.25rem] border border-stone-800 bg-[#17100b]/80">
        <img :src="item.image" :alt="item.name" class="h-44 w-full object-cover" />
        <div class="p-6">
          <div class="flex items-center justify-between gap-4">
            <h3 class="text-xl font-semibold text-[#f8ebd8]">{{ item.name }}</h3>
            <span class="text-amber-300">{{ item.price }}</span>
          </div>
          <p class="mt-3 text-sm leading-7 text-stone-400">{{ item.description }}</p>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
const menuItems = [
  {
    name: 'Velvet Lobster Bisque',
    price: '$24',
    description: 'Silky bisque with sherry cream and a delicate tarragon finish.',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Herb-Crusted Filet',
    price: '$38',
    description: 'Served with black garlic jus and truffle pommes Anna.',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Golden Pear Tart',
    price: '$16',
    description: 'Warm pastry, vanilla bean cream, and almond caramel.',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Truffle Wild Mushroom Risotto',
    price: '$28',
    description: 'Creamy arborio rice with porcini, shaved truffle, and parmesan.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Citrus Cured Salmon',
    price: '$22',
    description: 'Thinly sliced salmon cured in citrus and dill, served with rye crisps.',
    image: 'https://images.unsplash.com/photo-1543353071-087092ec393a?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Charred Brussels & Pancetta',
    price: '$14',
    description: 'Crisp brussels sprouts tossed with pancetta and a lemon vinaigrette.',
    image: 'https://images.unsplash.com/photo-1542444459-db1b0f5c1d7b?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Saffron Seafood Paella',
    price: '$34',
    description: 'Aromatic saffron rice loaded with prawns, mussels, and calamari.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Rosemary Lamb Chops',
    price: '$36',
    description: 'Grilled lamb chops with rosemary jus and roasted baby vegetables.',
    image: 'https://images.unsplash.com/photo-1604908177522-8b1b2ea0f0d9?auto=format&fit=crop&w=800&q=80'
  },
  {
    name: 'Dark Chocolate Mousse',
    price: '$12',
    description: 'Rich chocolate mousse with sea salt crumble and candied orange.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'
  }
]
</script>
