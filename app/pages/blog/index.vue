<template>
    <div>
        <h1 class="title is-3">Blog Posts</h1>

        <PostSummary v-for="post in posts" :key="post.slug" :post="post"/>
    </div>
</template>

<script setup lang="ts">
useHead({ title: 'Blog' });

const { data: posts } = await useAsyncData('posts', () =>
    queryCollection('posts').select('title', 'description', 'date', 'slug').order('date', 'DESC').all());
</script>
