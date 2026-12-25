<template>
    <DatedElement :title="talk.title" :sub-title="talk.where" :date="formatIsoDate(talk.date)">
        <div class="buttons">
            <ProjectLink v-if="talk.page" icon="eye" icon-category="fas" title="Page" :href="talk.page"/>
            <ProjectLink v-if="talk.slides" icon="file-pdf" icon-category="fas" title="Slides" :href="talk.slides"/>
            <ProjectLink v-if="talk.recording" icon="video" icon-category="fas" title="Recording"
                         :href="talk.recording"/>
        </div>
    </DatedElement>
</template>

<script setup lang="ts">
import type { TalksCollectionItem } from '@nuxt/content';

defineProps<{ talk: TalksCollectionItem }>();
</script>
