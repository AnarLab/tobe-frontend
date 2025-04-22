<script setup lang="ts">
import { ref, reactive } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import bars from "./constants/menu";
import barsSvg from "./assets/icons/HeroiconsBars4.svg";
import closeSvg from "./assets/icons/MdiWindowClose.svg";

import PhoneIcon from "./components/icon/phone.vue";
import InstagramIcon from "./components/icon/instagram.vue";
// import XIcon from "./icon/x.vue";
// import FacebookIcon from "./icon/facebook.vue";
import YoutubeIcon from "./components/icon/youtube.vue";
// import SpotifyIcon from "./icon/spotify.vue";
import TiktokIcon from "./components/icon/tiktok.vue";

const isOpenMenu = ref(false);

function openMenu() {
    isOpenMenu.value = !isOpenMenu.value;
}

gsap.registerPlugin(ScrollTrigger)

const socials = reactive([
    {
        label: "Instagram",
        icon: InstagramIcon,
        href: "https://www.instagram.com/tobemde/",

        title: "@tobemde",
    },
    // { label: "X", icon: XIcon, href: "https://www.instagram.com/tobemusic/" },
    // {
    //     label: "Facebook",
    //     icon: FacebookIcon,
    //     href: "https://www.facebook.com/tobe.music/",
    // },
    {
        label: "YouTube",
        icon: YoutubeIcon,
        href: "https://www.youtube.com/channel/UCd192L6z8o7K9a93-35qO6w",

        title: "@tobemde",
    },
    // {
    //     label: "Spotify",
    //     icon: SpotifyIcon,
    //     href: "https://www.youtube.com/channel/UCd192L6z8o7K9a93-35qO6w",
    // },
    {
        label: "Tiktok",
        icon: TiktokIcon,
        href: "https://www.youtube.com/channel/UCd192L6z8o7K9a93-35qO6w",

        title: "@tobemde",
    },
    // {
    //     label: "Snapchat",
    //     icon: SnapchatIcon,
    //     href: "https://www.youtube.com/channel/UCd192L6z8o7K9a93-35qO6w",
    // },
    {
        label: "Phone",
        icon: PhoneIcon,
        href: "tel:+77085989537",
        title: "+7 708 598 95 37",
    },
]);

// const boxRef = ref(null)

// onMounted(() => {
//   gsap.to(boxRef.value, {
//     y: 100, // Obyektni 300px o'ngga harakatlantirish
//     duration: 1,
//     scrollTrigger: {
//       trigger: boxRef.value,
//       start: "bottom 100%", // Sahifada 80% joyda turganda boshlanadi
//       end: "bottom 20%", // 20% ga kelganda tugaydi
//       scrub: true // Skrollga qarab moslashuvchan harakat
//     }
//   })
// })
</script>

<template>
  <div class="">
    <!-- salom
    <p>{{ $t('welcome') }}</p> -->
    <div class="flex justify-end">
            <div
                @click="openMenu"
                id="bar"
                class="md:hidden absolute cursor-pointer top-3 right-3 z-10"
            >
                <img :src="barsSvg" alt="bars" />
            </div>

            <Teleport to="#app-menu">
                <div
                    id="mobile_menu"
                    class="fixed inset-0 flex flex-col top-0 left-0 bottom-0 right-0 h-svh z-[100] w-full bg-black transform transition-transform duration-200 ease-in-out"
                    :class="
                        isOpenMenu
                            ? 'translate-y-0 opacity-100 z-20 pointer-events-auto'
                            : 'translate-y-1 opacity-0 -z-20 pointer-events-none'
                    "
                >
                    <div class="flex justify-end pt-3 pr-3">
                        <img
                            @click="openMenu"
                            :src="closeSvg"
                            alt="close"
                            class="cursor-pointer"
                        />
                    </div>

                    <div class="flex flex-col grow gap-30">
                        <div class="pt-10">
                            <ul class="ml-6 space-y-2">
                                <li
                                    class="hovercrimson"
                                    v-for="bar in bars"
                                    :key="bar.href"
                                >
                                    <RouterLink
                                        :to="bar.href"
                                        @click="openMenu"
                                    >
                                        <span class="text-3xl font-medium">{{
                                            bar.label
                                        }}</span>
                                    </RouterLink>
                                </li>
                            </ul>
                        </div>

                        <div class="pl-6">
                            <ul class="flex flex-col gap-4">
                                <li
                                    v-for="social in socials"
                                    :key="social.href"
                                    class="flex"
                                >
                                    <a
                                        :href="social.href"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="flex items-center gap-3 font-medium text-xl leading-6"
                                    >
                                        <component
                                            class="h-8"
                                            :is="social.icon"
                                        />

                                        <template v-if="social.title">
                                            {{ social.title }}
                                        </template>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </Teleport>
        </div>
    <RouterView/>
    <!-- <div class="h-[300vh] flex items-center justify-center">
      <div ref="boxRef" class="w-20 h-20 bg-blue-500"></div>
    </div> -->
  </div>
</template>