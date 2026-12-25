<template>
    <a :href="href" target="_blank" :rel="['noopener', ...rels].join(' ')" :title="title" class="social-icon">
        <FontAwesomeLayers class="fa-3x has-text-primary">
            <FontAwesomeIcon icon="circle"/>
            <FontAwesomeIcon :icon="[iconCategory, icon]" transform="shrink-7" class="the-icon has-text-white"/>
        </FontAwesomeLayers>
    </a>
</template>

<script setup lang="ts">
import { FontAwesomeIcon, FontAwesomeLayers } from '@fortawesome/vue-fontawesome';
import type { LinkProps } from '~/types/link';

const { iconCategory = 'fab', rels = [] } = defineProps<LinkProps & { rels?: string[] }>();
</script>

<style scoped>
.social-icon {
    margin-right: 1rem;
}

.the-icon {
    width: 100%;
}
</style>
