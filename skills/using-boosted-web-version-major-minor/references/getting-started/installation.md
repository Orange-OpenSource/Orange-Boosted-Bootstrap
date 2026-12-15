# Installation and version detection

## Identify the installed release

Use the version resolved by the project rather than a version range:

1. Check `npm ls boosted` or the installed `node_modules/boosted/package.json`.
2. If dependencies are not installed, check the lockfile (`package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`, or `bun.lock`).
3. For a CDN or downloaded distribution, read the pinned version in the URL or archive name.

The source skill name `using-boosted-web-version-major-minor` is a template. A project on `5.3.x` should use the installed skill `using-boosted-web-version-5-3`; patch releases share that skill.

## Pin compatible assets

Keep CSS and JavaScript on the same Boosted release. For example, a project intentionally using the 5.3.8 release can install the exact package:

```sh
npm install --save-exact boosted@5.3.8
```

The compiled distribution contains `dist/css/boosted.min.css` and JavaScript bundles under `dist/js/`. Consult the [Boosted download and contents guide](https://boosted.orange.com/docs/5.3/getting-started/download/) before choosing a bundle or integrating with a bundler. Do not copy an import path from another Boosted or Bootstrap version without checking the package contents.

For source Sass, keep your own Sass files separate from the package and follow [Sass customization](../foundation/sass.md).

## Version references

- [Boosted 5.3 documentation](https://boosted.orange.com/docs/5.3/)
- [Boosted v5.3.8 source tag](https://github.com/Orange-OpenSource/Orange-Boosted-Bootstrap/tree/v5.3.8)
- In the tag, installation documentation is in `site/src/content/docs/getting-started/download.mdx`; package metadata is in `package.json`.
