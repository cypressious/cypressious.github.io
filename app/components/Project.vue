<template>
    <div class="notification">
        <div class="title is-4">{{ title }}</div>
        <p class="subtitle">{{ subtitle }}</p>

        <div class="tags">
            <div v-for="tag in tags" :key="tag" class="tag is-success">{{ tag }}</div>
        </div>

        <div class="buttons">
            <slot/>
        </div>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    title: string;
    subtitle: string;
    tags: string[];
}>();
</script>

<style scoped>
.notification {
    height: 100%;
    background-color: unset;
    border: 1px solid var(--bulma-border);
}
</style>
