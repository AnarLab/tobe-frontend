<template>
  <main id="videos">
    <TheHeader :z-index="0"/>
    <section id="videos">
      <ul class="grid grid-cols-2 md:grid-cols-3 gap-[2vw] w-[calc(100%-40px)] md:w-2/3 pt-40 pb-8 md:pb-20 m-auto">
        <!-- {{ store.musics }} -->
        <li v-for="video in store.musics" :key="video.id" class="group">
          <a target="_blank" :href="video.url" class="relative block w-full aspect-square cursor-pointer">
            <img :src="video.image" class="w-full h-full object-cover object-center"  alt="Video Thumbnail">
            <div class="absolute inset-0 duration-200 group-hover:bg-black/50 flex justify-center items-center">
              <h3 class="text-xs font-medium text-transparent duration-200 group-hover:text-white text-center">
                {{ video.artist.name }}
              </h3>
            </div>
          </a>
        </li>
      </ul>
    </section>
    <TheFooter/>
  </main>
  </template>
  
  <script setup lang="ts">
  import TheHeader from '../components/TheHeader.vue';
  import TheFooter from '../components/TheFooter.vue';
  import { useMusicStore } from '../store/music';
  import { onMounted } from 'vue';
  
  const store = useMusicStore()

  onMounted(()=>{
    store.fetchMusics()
  })
  </script>