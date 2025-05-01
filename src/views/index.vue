<template>
    <main>
        <Hero />
        <Artists :artists="store.artistsForHome" />
    </main>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import Artists from "../components/home/Artists.vue";
import Hero from "../components/home/Hero.vue";
import { useArtistsStore } from "../store/artists";

const store = useArtistsStore();

onMounted(() => {
    if (!store.artistsForHome.length) store.fetchArtistsForHome();
});
</script>
