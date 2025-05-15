<script setup lang="ts">
import TheFooter from "../components/TheFooter.vue";

import logo from "../assets/icons/main-logo.png";

import { reactive } from "vue";
import { useAboutStore } from "../store/about";
import { onMounted } from "vue";

const store = useAboutStore();

type PageData = {
    main: {
        photo: {
            link: string;
            subtitle: string | null;
        };

        text: string[];
    } | null;

    artists:
        | {
              photo: {
                  link: string;
                  subtitle: string | null;
              };

              text: string[];
          }[]
        | null;
};

const MOCK_LINK =
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQ_zVthTnf6pja1haHYVbGE6yrEJSnG1KIgQ&s";

const MOCK_TEXT =
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sed dolor turpis. Sed orci enim, ullamcorper in congue sed, convallis ac neque. Fusce molestie maximus ultrices. Aenean imperdiet id dui vel lobortis. Nam lacus elit, auctor sed purus nec, ultrices luctus ex. Ut vitae imperdiet ante. Donec facilisis, risus nec ultrices auctor, sem odio consectetur dui, eget fringilla leo ante ac purus. Vestibulum a sapien quis dui semper imperdiet. Sed mollis nunc nec euismod efficitur. Nunc semper venenatis elit, et tincidunt ante venenatis in. Curabitur consequat interdum orci,";

const pageData = reactive<PageData>({
    main: {
        photo: { link: MOCK_LINK, subtitle: "" },
        text: [MOCK_TEXT, MOCK_TEXT, MOCK_TEXT, MOCK_TEXT],
    },

    artists: [
        {
            photo: { link: MOCK_LINK, subtitle: "ARShAT" },
            text: [MOCK_TEXT, MOCK_TEXT, MOCK_TEXT],
        },
        {
            photo: { link: MOCK_LINK, subtitle: "TAHAUI" },
            text: [MOCK_TEXT, MOCK_TEXT, MOCK_TEXT],
        },
        {
            photo: { link: MOCK_LINK, subtitle: "GANI" },
            text: [MOCK_TEXT, MOCK_TEXT, MOCK_TEXT],
        },
        {
            photo: { link: MOCK_LINK, subtitle: "DAU" },
            text: [MOCK_TEXT, MOCK_TEXT, MOCK_TEXT],
        },
        {
            photo: { link: MOCK_LINK, subtitle: "RAI" },
            text: [MOCK_TEXT, MOCK_TEXT, MOCK_TEXT],
        },
    ],
});

onMounted(() => {
    store.getAboutList();
});
</script>

<template>
    <div class="min-h-svh flex flex-col">
        <div
            class="grow max-w-[80rem] w-fit mx-auto px-6 text-white flex flex-col gap-6 lg:gap-16 py-16"
        >
            <div class="flex flex-col gap-24 lg:gap-48">
                <h2
                    class="font-light text-center text-2xl lg:pt-32 lg:text-8xl uppercase"
                >
                    {{ "OZIMYZ ZHAILY" }}
                </h2>

                <div
                    class="flex flex-col items-center justify-center lg:flex-row gap-24 lg:gap-64 pb-12 lg:pb-32"
                >
                    <RouterLink to="/">
                        <img
                            class="max-w-[15rem] lg:max-w-[20rem] rotate-90"
                            :src="logo"
                            alt="Logotype"
                        />
                    </RouterLink>

                    <p
                        class="font-light text-2xl lg:text-4xl text-center whitespace-pre-wrap"
                    >
                        {{ "TOBE \nMUSICALYQ BIRLESTIGI" }}
                    </p>
                </div>
            </div>

            <div class="flex flex-col lg:flex-row gap-6 lg:gap-12">
                <template v-if="pageData.main?.photo">
                    <div class="flex flex-col lg:max-w-[20rem] shrink-0 gap-3">
                        <div class="w-full">
                            <img
                                class="w-full rounded-2xl object-cover"
                                :src="pageData.main.photo.link"
                                alt="img main"
                            />
                        </div>

                        <template v-if="pageData.main.photo.subtitle">
                            <p
                                class="font-semibold text-lg lg:text-2xl text-center"
                            >
                                {{ pageData.main.photo.subtitle }}
                            </p>
                        </template>
                    </div>
                </template>

                <template v-if="pageData.main?.text">
                    <div>
                        <template
                            v-for="text in pageData.main.text"
                            :key="text"
                        >
                            <p
                                class="not-first:pt-6 first-letter:pl-12 text-justify text-lg lg:text-xl"
                            >
                                {{ text }}
                            </p>
                        </template>
                    </div>
                </template>
            </div>

            <p class="text-3xl lg:text-6xl font-bold text-center">
                {{ "ARTISTS" }}
            </p>

            <template v-if="pageData.artists && store.about.length">
                <template
                    v-for="(artist, indx) in store.about"
                    :key="artist.id"
                >
                    <div :class="['flex flex-col gap-6', indx ? 'pt-6' : '']">
                        <template v-if="indx">
                            <div class="w-full border rotate-[2deg]" />
                        </template>

                        <div
                            :class="[
                                'flex flex-col lg:flex-row gap-6 lg:gap-12',
                                indx ? 'pt-6' : '',
                            ]"
                        >
                            <template v-if="artist?.image">
                                <div
                                    class="flex flex-col lg:max-w-[20rem] shrink-0 gap-3"
                                >
                                    <div class="w-full">
                                        <img
                                            class="w-full rounded-2xl object-cover"
                                            :src="artist.image"
                                            alt="img main"
                                        />
                                    </div>

                                    <template v-if="artist.artist.name">
                                        <p
                                            class="font-semibold text-lg lg:text-2xl text-center"
                                        >
                                            {{ artist.artist.name }}
                                        </p>
                                    </template>
                                </div>
                            </template>

                            <p
                                v-if="artist?.description"
                                class="not-first:pt-6 first-letter:pl-12 text-justify text-lg lg:text-xl"
                            >
                                {{ artist?.artist.name }}
                            </p>
                        </div>
                    </div>
                </template>
            </template>
        </div>

        <TheFooter />
    </div>
</template>
