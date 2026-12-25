<template>
    <a :href="href" target="_blank" rel="noopener" class="button is-link">
        <span class="icon"><FontAwesomeIcon :icon="[iconCategory, icon]"/></span>
        <span>{{ title }}</span>
    </a>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import type { LinkProps } from '~/types/link';

const { iconCategory = 'fab' } = defineProps<LinkProps>();
</script>
