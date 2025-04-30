<template>
    <section id="playlist" v-if="playlistItems.length">
        <div class="relative pt-12 pb-24">
            <ul
                class="w-[90vw] md:w-[70vw] mx-auto grid md:grid-cols-2 gap-x-[20vw]"
            >
                <li v-for="playlist in playlistItems" :key="playlist.title">
                    <div
                        @click="setActivePlaylist(playlist)"
                        class="flex gap-8 hovercrimson cursor-pointer text-xl md:text-sm"
                    >
                        <!-- {{ playlist }} -->
                        <span>{{ playlist.created_year }}</span>
                        <p class="whitespace-pre-wrap">{{ playlist.title }}</p>
                    </div>
                </li>
            </ul>
            <!-- <div class="absolute">{{ activePlaylist.name }}</div> -->
            <template v-if="activePlaylist?.image">
                <div class="pt-10 w-[50vw] mx-auto">
                    <a :href="activePlaylist.link">
                        <img
                            :src="activePlaylist.image"
                            class="w-full h-full object-contain"
                            alt="playslist image"
                        />
                    </a>
                </div>
            </template>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { computed } from "vue";
import type { Playlist } from "../../types/artists";
const props = defineProps(["playlists"]);

const playlistItems = computed<Playlist[]>(() => props.playlists);
const activePlaylist = ref<Playlist>(playlistItems.value?.[0]);

const setActivePlaylist = (playlist: any) => {
    activePlaylist.value = playlist;
};
</script>
