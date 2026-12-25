<template>
    <div>
        <h1 class="title is-3">Publications</h1>

        <DatedElement v-for="publication in publications" :key="publication.id" :title="publication.title"
                      :sub-title="publication.description" :date="publication.displayDate">
            <ProjectLink icon="eye" icon-category="fas" title="View" :href="publication.url"/>
        </DatedElement>
    </div>
</template>

<script setup lang="ts">
useHead({ title: 'Publications' });

const { data: publications } = await useAsyncData('publications', () =>
    queryCollection('publications').order('date', 'DESC').all());
</script>
