<template>
    <div class="columns is-multiline">
        <div v-for="{ color, headings, items } in technologies" :key="color" class="column is-half">
            <div class="notification" :class="color">
                <div class="title level is-mobile">
                    <div class="level-left">
                        <template v-for="{ icon, title } in headings" :key="title">
                            <div class="level-item">
                                <FontAwesomeIcon :icon="icon"/>
                            </div>
                            <div class="level-item">{{ title }}</div>
                        </template>
                    </div>
                </div>
                <ul class="is-size-5">
                    <li v-for="item in items" :key="item">{{ item }}</li>
                </ul>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

const technologies = [
    {
        color: 'is-link',
        headings: [
            { icon: ['fab', 'java'], title: 'JVM &' },
            { icon: ['fab', 'android'], title: 'Android' }
        ],
        items: ['Java', 'Kotlin', 'Spring Boot', 'Android', 'Gradle', 'IntelliJ IDEA']
    },
    {
        color: 'is-danger',
        headings: [{ icon: ['fab', 'microsoft'], title: '.NET' }],
        items: ['C#', 'ASP.NET Core', 'JetBrains Rider']
    },
    {
        color: 'is-success',
        headings: [{ icon: ['fas', 'database'], title: 'Databases' }],
        items: ['MongoDB', 'PostgreSQL', 'Redis']
    },
    {
        color: 'is-warning',
        headings: [{ icon: ['fab', 'html5'], title: 'Web' }],
        items: ['Typescript', 'Vue.js', 'Angular', 'React', 'WebStorm']
    }
];
</script>

<style scoped>
.notification {
    height: 100%;
}
</style>
