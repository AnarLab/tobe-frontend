<template>
    <div class="relative" v-if="store.artists.length">
        <Swiper
            :modules="modules"
            :autoHeight="true"
            :slides-per-view="1"
            :space-between="0"
            :loop="true"
            :navigation="{
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            }"
            @swiper="(swiper) => (ArtistSwiper = swiper)"
        >
            <SwiperSlide
                v-for="artist in store.artists"
                :key="artist.id"
                class="h-full"
            >
                <main class="artist">
                    <Hero :artist="artist" />
                    <Playlists :playlists="artist.playlists" />
                    <section
                        v-if="artist.tour_schedule_img"
                        class="max-w-[600px] w-[95wv] mx-auto"
                    >
                        <img :src="artist.tour_schedule_img" alt="image" />
                    </section>
                    <Youtube v-if="artist.youtube" :youtube="artist.youtube" />
                    <ArtistImages :images="artist.artist_images" />
                    <SFooter />
                </main>
            </SwiperSlide>
        </Swiper>

        <button class="swiper-button-prev swiper-artist-btn">Prev</button>
        <button class="swiper-button-next swiper-artist-btn">Next</button>
    </div>
</template>

<script setup lang="ts">
import { ref, watch, type Ref } from "vue";
import { Swiper as SwiperClass } from "swiper";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation } from "swiper/modules";
import { useRoute } from "vue-router";
import "swiper/css";
import Playlists from "../components/artists/Playlists.vue";
import Youtube from "../components/artists/Youtube.vue";
import ArtistImages from "../components/artists/ArtistImages.vue";
import SFooter from "../components/TheFooter.vue";

// import artistsData from "../constants/artists";
import Hero from "../components/artists/Hero.vue";
import { useArtistsStore } from "../store/artists";
import { onMounted } from "vue";

const route = useRoute();
const modules = [Navigation];
const store = useArtistsStore();

const ArtistSwiper: Ref<SwiperClass | null> = ref(null);
const setActiveSlide = (tag: string) => {
    if (ArtistSwiper.value) {
        const index = store.artists.findIndex(
            (item) => item.tag === tag.slice(1)
        );
        if (index > -1) {
            ArtistSwiper.value.slideTo(index);
        }
    }
};

watch(
    () => [route.hash, ArtistSwiper.value, store.artists],
    ([newTag, artistSwiper]) => {
        if (artistSwiper && store.artists.length) {
            setActiveSlide(newTag as string);
        }
    },
    { immediate: true }
);
onMounted(() => {
    if (!store.artists.length) store.fetchArtists();
});
</script>

<style>
.swiper-artist-btn {
    position: absolute;
    top: calc(100vh - 52px);
    cursor: pointer;
    z-index: 10;
    padding-left: 1rem; /* px-4 */
    padding-right: 1rem;
    padding-top: 0.5rem; /* py-2 */
    padding-bottom: 0.5rem;
    border: 1px solid white;
    transition-duration: 200ms;
}

.swiper-artist-btn:hover {
    border-color: #ffffff;
    background-color: #ffffff;
    color: #4b5563; /* Tailwind: text-gray-600 */
}
.swiper-button-prev {
    left: 1rem; /* left-4 */
    right: auto;
}
.swiper-button-next {
    right: 1rem; /* right-4 */
    left: auto;
}
</style>
