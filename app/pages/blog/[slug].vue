<template>
    <div v-if="post">
        <NuxtLink to="/blog">
            <FontAwesomeIcon icon="arrow-left"/>
            All Blog Posts
        </NuxtLink>

        <div class="mb-2">
            <h1 class="title">{{ post.title }}</h1>
            <p class="subtitle">{{ formatLongDate(post.date) }}</p>
        </div>

        <ContentRenderer class="content" :value="post"/>

        <hr>

        <div v-for="{ icon, name, href } in discussions" :key="name" class="mb-3">
            <h2 class="is-size-4">
                <a :href="href" rel="noopener" target="_blank">
                    <FontAwesomeIcon :icon="['fab', icon]"/>
                    Discuss on {{ name }}
                </a>
            </h2>
        </div>

        <NuxtLink to="/blog">
            <FontAwesomeIcon icon="arrow-left"/>
            All Blog Posts
        </NuxtLink>
    </div>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

const slug = useRoute('blog-slug').params.slug;

const { data: post } = await useAsyncData(`post-${slug}`, () =>
    queryCollection('posts').where('slug', '=', slug).first());

if (!post.value) {
    throw createError({ status: 404, statusText: 'Post not found', fatal: true });
}

useHead({
    title: post.value.title,
    meta: [{ name: 'description', content: post.value.description }]
});

const discussions = [
    { icon: 'twitter', name: 'Twitter', href: post.value.twitter },
    { icon: 'bluesky', name: 'Bluesky', href: post.value.bluesky }
].filter(({ href }) => href);
</script>

<style scoped lang="scss">
.content :deep() {
    p {
        font-size: 1.25rem;
        text-align: justify;
        line-height: 1.6;
    }

    // Heading links
    :is(h2, h3, h4) > a {
        color: inherit;

        &::before {
            content: '#' / '';
            margin-right: .5rem;
            color: var(--bulma-link-text);
        }
    }

    a > code {
        text-decoration-line: underline;
    }

    // Matches the Shiki theme configured in nuxt.config.ts
    pre {
        color: #abb2bf;
        background-color: #282c34;
    }

    kbd {
        display: inline-block;
        padding: 3px 5px;
        color: var(--bulma-text);
        vertical-align: middle;
        background-color: var(--bulma-background);
        border: 1px solid var(--bulma-border);
        border-radius: 6px;
        box-shadow: inset 0 -1px 0 var(--bulma-border);
        font-size: .8rem;
    }

    // The posts have their own footnotes heading.
    #footnote-label {
        display: none;
    }
}
</style>
