<template>
    <NuxtLayout>
        <h1 class="title">{{ isNotFound ? '404 - Page not found' : 'Something went wrong' }}</h1>

        <a href="/">Go to the main page</a>
    </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app';

const props = defineProps<{ error: NuxtError }>();

const isNotFound = computed(() => props.error.status === 404);

useHead({ title: () => isNotFound.value ? 'Page not found' : 'Error' });
</script>
