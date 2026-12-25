<template>
    <div class="columns is-multiline">
        <div v-for="project in projects" :key="project.title" class="column is-half">
            <Project :title="project.title" :subtitle="project.subtitle" :tags="project.tags">
                <ProjectLink v-for="link in project.links" :key="link.title" v-bind="link"/>
            </Project>
        </div>
    </div>
</template>

<script setup lang="ts">
import projects from '~/data/projects.json';
</script>
