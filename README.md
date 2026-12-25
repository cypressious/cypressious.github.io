# Personal website of Kirill Rakhman

Built using

- Nuxt with Nuxt Content, generated as a static site
- Vue
- SASS
- Bulma

Hosted on GitHub Pages

## Build instructions

Requires Node 24.15+ or 26+.

### Installing dependencies
```
yarn
```

### Local development
```
yarn dev
```

### Building production
```
yarn generate
```

The result is written to `.output/public`. Use `yarn preview` to serve it locally.

### Checking types
```
yarn typecheck
```

## Deployment

Website is automatically built and deployed on push using GitHub Actions.

See [.github/workflows/deploy.yml](.github/workflows/deploy.yml)
