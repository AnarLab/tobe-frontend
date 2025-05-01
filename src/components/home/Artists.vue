<template>
    <section id="artists" class="md:py-20 min-h-screen relative">
        <ul
            class="relative z-10 max-w-[86%] md:max-w-3/4 lg:max-w-[62.5vw] m-auto pt-[30vw] pb-[30vw] md:py-0"
        >
            <li
                v-for="artist in props.artists"
                :key="artist.id"
                class="hovercrimson cursor-pointer"
            >
                <RouterLink
                    :to="`/artist#${artist.artist.name.toLocaleLowerCase()}`"
                >
                    <p
                        class="text-[7.5vw] md:text-[4.78vw] lg:text-[3.78vw] leading-none font-medium py-1"
                    >
                        {{ artist.artist.name }}
                    </p>
                </RouterLink>
            </li>
        </ul>
        <div class="">
            <!-- <pre>{{ animaImages }}</pre> -->
            <template
                v-for="(animaImg, index) in animaImages"
                :key="animaImg.id"
            >
                <div
                    :ref="el => { imageRefs[index] = el as HTMLElement }"
                    :class="['absolute']"
                    :style="{
                        top: animaImg.y,
                        left: animaImg.x,
                        zIndex: animaImg.zIndex,
                    }"
                >
                    <div class="">
                        <img
                            class="w-24 md:w-36 lg:w-48 2xl:w-72"
                            :src="animaImg.image"
                            alt="image"
                        />
                    </div>
                </div>
            </template>
        </div>
    </section>
</template>

<script setup lang="ts">
import { onMounted, ref, computed, watch, nextTick } from "vue";
import { gsap } from "gsap/all";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ArtistForHome } from "../../types/artists";

gsap.registerPlugin(ScrollTrigger);

type Props = {
    artists?: ArtistForHome[];
};
const props = withDefaults(defineProps<Props>(), {
    artists: () => [],
});

const imageRefs = ref<(HTMLElement | null)[]>([]);

// const artistsImages = reactive([
//   {image: DAU, ref: 'artistImage1', x: 1, y: 60, distance: 250, zIndex: -10, width: 180},
//   {image: ARShAT_PHOTO, ref: 'artistImage2', x: 50, y: 45, distance: 280, zIndex: -10, width: 200},
//   {
//     image: TAHAUI_PHOTO, ref: 'artistImage3', x: 68, y: 65, distance: 400, zIndex: -11, width: 200},
//   // {image: img4, ref: 'artistImage4', x: 80, y: 30, distance: 200, zIndex: -10, width: 200},
//   // {image: img5, ref: 'artistImage5', x: 77, y: 77, distance: 450, zIndex: -12, width: 200},
//   // {image: img6, ref: 'artistImage6', x: 5, y: 75, distance: 300, zIndex: -10, width: 200},
//   {image: RAI_PHOTO, ref: 'artistImage7', x: 48, y: 78, distance: 400, zIndex: -13, width: 200},
// ]);

// const animaImages = computed(()=>{
//   const imgs = props.artists.map((artist) => {
//     return artist.anima_images
//   });
//   return imgs.flat()
// })

const animaImages = computed(() => {
    return props.artists.flatMap((artist) => artist.anima_images || []);
});

const animateImages = () => {
    animaImages.value.forEach((img, index) => {
        const el = imageRefs.value[index];
        if (el) {
            gsap.fromTo(
                el,
                { y: 0 },
                {
                    y: -img.moveY,
                    duration: 1,
                    scrollTrigger: {
                        trigger: el,
                        start: "top bottom",
                        end: "top top",
                        scrub: true,
                    },
                }
            );
        }
    });
};

onMounted(() => {
    watch(
        animaImages,
        (newVal) => {
            console.log(newVal);

            if (newVal.length) {
                nextTick(() => {
                    animateImages();
                });
            }
        },
        { immediate: true }
    );
});
</script>
