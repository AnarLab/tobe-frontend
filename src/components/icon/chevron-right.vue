<template>
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
    >
        <!-- Icon from Material Symbols Light by Google - https://github.com/google/material-design-icons/blob/master/LICENSE -->
        <path
            :fill="color"
            d="m13.292 12l-4.6-4.6l.708-.708L14.708 12L9.4 17.308l-.708-.708z"
        />
    </svg>
</template>

<script setup lang="ts">
interface Props {
    color?: string;
    isHover?: boolean;
}
withDefaults(defineProps<Props>(), {
    color: "white",
    isHover: false,
});
</script>
