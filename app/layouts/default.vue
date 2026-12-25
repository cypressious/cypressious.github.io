<template>
    <div class="container">
        <nav class="navbar is-fixed-top is-primary" aria-label="main navigation">
            <div class="container">
                <div class="navbar-brand">
                    <NuxtLink class="navbar-item" to="/">
                        <strong>Kirill Rakhman</strong>
                    </NuxtLink>

                    <button type="button" class="navbar-burger" :class="{ 'is-active': isMenuOpen }"
                            aria-label="menu" :aria-expanded="isMenuOpen" @click="isMenuOpen = !isMenuOpen">
                        <span v-for="i in 4" :key="i" aria-hidden="true"/>
                    </button>
                </div>

                <div class="navbar-menu" :class="{ 'is-active': isMenuOpen }">
                    <div class="navbar-start">
                        <NuxtLink v-for="{ to, title } in links" :key="to" :to="to" class="navbar-item"
                                  :class="{ 'is-active': route.path.startsWith(to) }">
                            {{ title }}
                        </NuxtLink>
                    </div>
                </div>
            </div>
        </nav>

        <main class="container main-content">
            <slot/>
        </main>
    </div>
</template>

<script setup lang="ts">
const links = [
    { to: '/cv', title: 'CV' },
    { to: '/publications', title: 'Publications' },
    { to: '/talks', title: 'Talks' },
    { to: '/blog', title: 'Blog' }
];

const route = useRoute();
const isMenuOpen = ref(false);

watch(() => route.path, () => {
    isMenuOpen.value = false;
});
</script>

<style scoped lang="scss">
@use 'bulma/sass/utilities/initial-variables' as iv;

.container {
    max-width: 60em;
}

.navbar-burger {
    color: white;
}

.navbar-item.is-active {
    background-color: rgb(20, 142, 161);
}

.main-content {
    padding-top: 2rem;
    padding-bottom: 2rem;
}

@media (max-width: iv.$desktop) {
    .main-content {
        padding-left: .5rem;
        padding-right: .5rem;
    }
}
</style>
