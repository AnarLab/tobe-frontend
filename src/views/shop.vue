<template>
  <main id="shop">
    <section id="shop">
      <header class="container">
        <nav class="py-4 ">
          <ul class="flex justify-between items-center">
            <li class="logo">
              <RouterLink to="/" class=" inline-block w-24">
                <img class="w-full h-full object-contain" src="../assets/icons/main-logo.png" alt="Logo" />
              </RouterLink>
            </li>
            <li class="nav-item">
              <div @click="isOpenMenu = true" class="cursor-pointer">
                <img src="../assets/icons/HeroiconsBars4.svg" alt="bars">
              </div>
            </li>
            <li class="fixed inset-0 bg-transparent flex">
              <div class="w-4/5 h-full bg-black/20">test</div>
              <div class="w-1/5">qoni</div>
            </li>
          </ul>
        </nav>
      </header>
      <!-- <h1>Shop</h1>
      <div class="shop-list">
        <div v-for="shop in store.shop" :key="shop.id" class="shop-item">
          <h2>{{ shop.title }}</h2>
          <p>Price: {{ shop.price }}</p>
        </div>
      </div> -->
    </section>
  </main>
<!-- <pre>{{ store.shop }}</pre> -->
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useShopStore } from '../store/shop';

const store = useShopStore();

const isOpenMenu = ref(false);

onMounted(() => {
  store.fetchShops();
});
</script>
