# solid-start: `inlineCss` still links a code-split route's CSS

`tanstackStart({ server: { build: { inlineCss: true } } })`, with a root route and one code-split route (`/styled`) that imports `styled.css`.

```sh
npm install
npm run repro   # vite build, then render /styled with the built server and print the <head> CSS tags
```

Solid (`@tanstack/solid-start` 2.0.0-rc.12, solid-js 2.0.4), this folder:

```
inline <style data-tsr-inline-css>: 1
  <style suppressHydrationWarning data-tsr-inline-css="" ...>.repro-marker{color:#0c2238}</style>
<link rel="stylesheet">: 1
  <link rel="stylesheet" href="/assets/styled-CBsT00vp.css">
```

React control (`@tanstack/react-start` 1.169.7), in `react/`: same app, same command.

```
inline <style data-tsr-inline-css>: 1
  <style data-tsr-inline-css="">.repro-marker{color:#0c2238}</style>
<link rel="stylesheet">: 0
```

Expected: Solid matches React, with no `<link rel="stylesheet">` for CSS that is already inlined.
