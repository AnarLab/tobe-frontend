<template>
    <section id="hero" class="relative w-full min-h-screen">
        <TheHeader :has-socials="false" />
        <div class="h-screen w-full flex flex-col items-center">
            <div class="min-w-md pt-24">
                <h1 class="font-medium text-center text-3xl md:text-7xl pb-4">
                    {{ artist.name }}
                </h1>
                <ul
                    class="flex gap-5 items-center justify-center md:justify-end md:pr-10"
                >
                    <li
                        v-for="social in artist.socials"
                        :key="social.name"
                        class="flex items-center gap-2"
                    >
                        <a :href="social.link">
                            <component
                                :is="getSocalIcon(social.name)"
                                class="w-5"
                            />
                        </a>
                    </li>
                </ul>
            </div>
        </div>
        <div class="absolute inset-0 -z-10">
            <img
                :src="artist.backgroud_profie_img"
                class="object-cover w-full h-full object-center"
                alt="Artist image"
            />
        </div>
    </section>
</template>

<script setup lang="ts">
import "swiper/css";
// import logo from "../../assets/icons/main-logo.png"

import facebook from "../../components/icon/facebook.vue";
import instagram from "../../components/icon/instagram.vue";
import tiktok from "../../components/icon/tiktok.vue";
import youtube from "../../components/icon/youtube.vue";
import spotify from "../../components/icon/spotify.vue";
import x from "../../components/icon/x.vue";
import snapchat from "../../components/icon/snapchat.vue";

import { computed } from "vue";
import TheHeader from "../TheHeader.vue";
import type { Artist } from "../../types/artists";

const getSocalIcon = (name: string) => {
    switch (name) {
        case "Facebook":
            return facebook;
        case "Instagram":
            return instagram;
        case "Tiktok":
            return tiktok;
        case "Youtube":
            return youtube;
        case "Spotify":
            return spotify;
        case "X":
            return x;
        case "Snapchat":
            return snapchat;
        default:
            return facebook;
    }
};

const props = defineProps(["artist"]);
const artist = computed<Artist>(() => props.artist);
</script>
