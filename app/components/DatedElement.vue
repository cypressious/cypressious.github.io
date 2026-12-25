<template>
    <div class="mb-3">
        <div class="columns">
            <div class="column">
                <h2 class="title is-4">
                    <NuxtLink v-if="href" :to="href">{{ title }}</NuxtLink>
                    <template v-else>{{ title }}</template>
                </h2>

                <div class="subtitle">{{ subTitle }}</div>

                <slot/>

                <NuxtLink v-if="href" :to="href">Read More...</NuxtLink>
            </div>

            <div class="column is-2 has-text-right-desktop">
                <span class="has-text-primary is-size-5">{{ date }}</span>
            </div>
        </div>

        <hr>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    title: string;
    subTitle: string;
    date: string;
    href?: string;
}>();
</script>
