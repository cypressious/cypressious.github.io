<template>
    <DatedElement :title="post.title" :sub-title="post.description" :date="formatIsoDate(post.date)"
                  :href="`/blog/${post.slug}`"/>
</template>

<script setup lang="ts">
import type { PostsCollectionItem } from '@nuxt/content';

defineProps<{
    post: Pick<PostsCollectionItem, 'title' | 'description' | 'date' | 'slug'>;
}>();
</script>
