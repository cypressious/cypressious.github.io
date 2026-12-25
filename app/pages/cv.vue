<template>
    <div>
        <h1 class="title is-3">Curriculum Vitae</h1>

        <DatedElement v-for="entry in entries" :key="entry.id"
                      :title="entry.title" :sub-title="entry.at" :date="entry.when">
            <div v-if="entry.tags" class="tags">
                <div v-for="tag in entry.tags" :key="tag" class="tag is-success">{{ tag }}</div>
            </div>

            <ContentRenderer :value="entry"/>
        </DatedElement>
    </div>
</template>

<script setup lang="ts">
useHead({ title: 'CV' });

const { data: entries } = await useAsyncData('cv', () =>
    queryCollection('cv').order('order', 'DESC').all());
</script>
