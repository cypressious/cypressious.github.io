const siteName = 'Kirill Rakhman';

export default defineNuxtConfig({
    compatibilityDate: '2026-12-01',
    modules: ['@nuxt/content', '@nuxtjs/sitemap'],
    css: ['~/assets/styles/index.scss'],

    site: {
        url: 'https://rakhman.info',
        name: siteName,
        trailingSlash: true
    },

    app: {
        head: {
            titleTemplate: `%s - ${siteName}`,
            htmlAttrs: { lang: 'en' },
            bodyAttrs: { class: 'has-navbar-fixed-top' },
            meta: [
                { name: 'viewport', content: 'width=device-width, initial-scale=1' },
                { name: 'description', content: `Personal Website & Blog of ${siteName}` },
                { name: 'google-site-verification', content: 'iUq6VtnS5zRh-s4b27kdrA1sx9a1YdgEr35fwUd4lGg' }
            ],
            link: [
                { rel: 'icon', type: 'image/png', href: '/favicon.png' },
                { rel: 'apple-touch-icon', href: '/favicon.png' },
                {
                    rel: 'alternate',
                    type: 'application/rss+xml',
                    title: `RSS Feed for ${siteName}'s Dev Blog`,
                    href: '/rss.xml'
                }
            ]
        }
    },

    build: {
        // Makes the server use a single copy of the icon library. Otherwise, it can't find the registered icons.
        transpile: [/@fortawesome/]
    },

    vite: {
        css: {
            preprocessorOptions: {
                // Bulma triggers deprecation warnings in current Sass versions.
                scss: { quietDeps: true }
            }
        }
    },

    experimental: {
        defaults: {
            nuxtLink: { trailingSlash: 'append' }
        }
    },

    content: {
        // Use Node's built-in SQLite so that no native module has to be installed.
        experimental: { sqliteConnector: 'native' },
        build: {
            markdown: {
                highlight: {
                    theme: 'one-dark-pro',
                    langs: ['kotlin', 'groovy', 'json', 'html', 'vue', 'bash']
                }
            }
        }
    },

    hooks: {
        // Nuxt still sets the option under its old name, which Vite warns about.
        'vite:extendConfig'(config) {
            const css: { devSourcemap?: boolean } | undefined = config.css;
            if (css?.devSourcemap === undefined) return;

            Object.assign(config, { dev: { ...config.dev, sourcemap: { css: css.devSourcemap } } });
            delete css.devSourcemap;
        }
    },

    // Prerendered as static pages that redirect using a meta refresh tag.
    routeRules: {
        '/gh': { redirect: 'https://github.com/cypressious/' },
        '/so': { redirect: 'https://stackoverflow.com/users/615306/kirill-rakhman/' },
        '/twitter': { redirect: 'https://twitter.com/Cypressious/' },
        '/linkedin': { redirect: 'https://www.linkedin.com/in/kirillrakhman/' },
        '/xing': { redirect: 'https://www.xing.com/profile/Kirill_Rakhman/cv' }
    },

    nitro: {
        rollupConfig: {
            // On Windows, Nuxt references its cache driver by file URL. Node can load it, but Rollup can't bundle it.
            external: [/^file:\/\/\//]
        },
        prerender: {
            failOnError: true,
            // Nuxt renders both /cv and /cv/, which share a cache file. Writing it concurrently fails on Windows.
            concurrency: 1,
            // Pages that aren't linked from anywhere, so the crawler can't discover them.
            routes: [
                '/', '/recipe-plan/privacy-policy', '/rss.xml',
                '/gh', '/so', '/twitter', '/linkedin', '/xing'
            ]
        }
    }
});
