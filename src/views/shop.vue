<template>
    <main id="shop">
        <section id="shop">
            <!-- <header class="container">
                <nav class="py-10">
                    <RouterLink to="/" class="inline-block w-24">
                        <img
                            class="w-full h-full object-contain rotate-90"
                            src="../assets/icons/main-logo.png"
                            alt="Logo"
                        />
                    </RouterLink>
                </nav>
            </header> -->
            <div class="py-10">
                <TheHeader
                    :has-menu="true"
                    :has-socials="false"
                    :has-logo="true"
                />
            </div>
            <div class="shop-list pt-10 space-y-12">
                <!-- <pre>{{ store.artists }}</pre> -->

                <template v-for="artist in store.artists" :key="artist.id">
                    <div v-if="artist.shops.length">
                        <div class="shop-item">
                            <h2 class="text-center text-xl font-medium pb-4">
                                {{ artist.name }}
                            </h2>
                            <swiper
                                :slides-per-view="2.2"
                                :pagination="{
                                    type: 'fraction',
                                }"
                                :navigation="{
                                    nextEl: `.swiper-button-next-${artist.id}`,
                                    prevEl: `.swiper-button-prev-${artist.id}`,
                                }"
                                :loop="true"
                                :autoplay="{
                                    delay: 12500,
                                    disableOnInteraction: false,
                                }"
                                :breakpoints="{
                                    640: {
                                        slidesPerView: 2.2,
                                        spaceBetween: 20,
                                    },
                                    768: {
                                        slidesPerView: 3.2,
                                        spaceBetween: 30,
                                    },
                                    1024: {
                                        slidesPerView: 4.2,
                                        spaceBetween: 40,
                                    },
                                }"
                                :modules="modules"
                                class="shopByArtists"
                            >
                                <template v-for="shop in artist.shops" :key="i">
                                    <swiper-slide>
                                        <a
                                            :href="shop.url"
                                            class="shop-item-card p-4 group"
                                            target="_blank"
                                        >
                                            <div class="relative">
                                                <img
                                                    class="w-full aspect-square object-cover"
                                                    :src="shop.image1"
                                                    alt="Shop"
                                                />
                                                <div
                                                    class="absolute inset-0 -z-1"
                                                >
                                                    <img
                                                        class="w-full aspect-square object-cover"
                                                        :src="shop.image2"
                                                        alt="Shop"
                                                    />
                                                </div>
                                            </div>

                                            <div
                                                class="shop-item-card-content text-center pt-2"
                                            >
                                                <h2
                                                    class="sm:text-base text-sm font-medium"
                                                >
                                                    {{ shop.title }}
                                                </h2>
                                                <p class="pt-1.5">
                                                    {{
                                                        FormatNumberWithSpace(
                                                            shop.price
                                                        )
                                                    }}
                                                    KZT
                                                </p>
                                            </div>
                                        </a>
                                    </swiper-slide>
                                </template>
                            </swiper>
                        </div>
                        <div class="flex justify-center items-center space-x-3">
                            <div
                                :class="[
                                    'cursor-pointer',
                                    `swiper-button-prev-${artist.id}`,
                                ]"
                            >
                                <ChevronRight class="rotate-180" />
                            </div>
                            <div
                                :class="[
                                    'cursor-pointer',
                                    `swiper-button-next-${artist.id}`,
                                ]"
                            >
                                <ChevronRight class="rotate-0" />
                            </div>
                        </div>
                    </div>
                </template>
            </div>
        </section>
    </main>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useArtistsStore } from "../store/artists";
import { Swiper, SwiperSlide } from "swiper/vue";
import ChevronRight from "../components/icon/chevron-right.vue";
import FormatNumberWithSpace from "../helpers/FormatNumberWithSpace";

import "swiper/css";

import { Navigation, Autoplay } from "swiper/modules";
import TheHeader from "../components/TheHeader.vue";
const modules = [Navigation, Autoplay];

const store = useArtistsStore();

onMounted(() => {
    store.fetchArtists();
});
</script>

<style scoped>
.swiper-button-lock {
    opacity: 0.4;
    pointer-events: none;
}
</style>
