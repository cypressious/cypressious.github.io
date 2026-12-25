<template>
    <div>
        <div class="mb-2">
            <div class="columns mb-3">
                <div class="column is-narrow">
                    <img src="~/assets/profile.jpg" class="profile-picture" alt="Profile picture"
                         width="100" height="100">
                </div>
                <div class="column">
                    <h1 class="title is-1">Kirill <span class="has-text-primary">Rakhman</span></h1>
                    <p class="subtitle is-uppercase is-3">Karlsruhe, Germany</p>
                </div>
            </div>

            <p class="is-size-5">
                Hi there! I'm a software developer and tech enthusiast. Take a look at my work or get in touch via
                Social Media.
            </p>
        </div>

        <div class="paragraph">
            <h2 class="is-size-3 mb-1">Social Links</h2>

            <SocialLinks/>
        </div>

        <div class="paragraph">
            <h2 class="is-size-3 mb-1">Projects</h2>

            <Projects/>
        </div>

        <div class="paragraph">
            <h2 class="is-size-3 mb-1">Technologies</h2>

            <Technologies/>
        </div>

        <div v-if="talk" class="paragraph">
            <h2 class="is-size-3 mb-1">Latest Talk</h2>

            <Talk :talk="talk" class="latest"/>

            <NuxtLink to="/talks" class="is-size-4">More Talks...</NuxtLink>
        </div>

        <div v-if="post" class="paragraph">
            <h2 class="is-size-3 mb-1">Latest Blog Post</h2>

            <PostSummary :post="post" class="latest"/>

            <NuxtLink to="/blog" class="is-size-4">More Blog Posts...</NuxtLink>
        </div>
    </div>
</template>

<script setup lang="ts">
useHead({ title: 'Main' });

const { data: talk } = await useAsyncData('latest-talk', () =>
    queryCollection('talks').order('date', 'DESC').first());

const { data: post } = await useAsyncData('latest-post', () =>
    queryCollection('posts').select('title', 'description', 'date', 'slug').order('date', 'DESC').first());
</script>

<style scoped>
.profile-picture {
    border-radius: 50%;
}

.paragraph {
    margin-bottom: 4rem;
}

.latest {
    margin-bottom: 1rem !important;
}
</style>
