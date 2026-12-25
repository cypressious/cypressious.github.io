<template>
    <div>
        <h1 class="title is-3">Talks</h1>

        <Talk v-for="talk in talks" :key="talk.id" :talk="talk"/>
    </div>
</template>

<script setup lang="ts">
useHead({ title: 'Talks' });

const { data: talks } = await useAsyncData('talks', () =>
    queryCollection('talks').order('date', 'DESC').all());
</script>
