<div align="center">
  <img src="./public/icon.png" width="128" alt="Cider">
</div>
<h1 align="center">Cider Website</h1>

This is the source for [cider.sh](https://cider.sh), the website for Cider. It is built with Nuxt, Vue and UnoCSS.

```sh
pnpm install
pnpm dev
```

`pnpm build` makes a production build and `pnpm typecheck` checks the types.

The changelog pages read release notes from [Rise](https://rise.cider.sh) and cache them for a minute, so a new release shows up without a rebuild. Set `NUXT_RISE_API_URL` to use another Rise.
