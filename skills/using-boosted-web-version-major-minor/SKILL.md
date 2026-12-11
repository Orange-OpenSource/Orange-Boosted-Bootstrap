---
name: "using-boosted-web-version-major-minor"
description: "Provides version-specific guidance for Orange Boosted Web 5.3 projects. Use when creating or editing HTML, CSS, Sass, or JavaScript that uses Boosted components, utilities, layout, or Orange branding. Do not use for OUDS Web projects or migrations to OUDS Web."
---

# Boosted Web Library Reference

## Version check (do this first)

This skill is a versioned source copy. Its published name should be `using-boosted-web-version-<major>-<minor>` (for example, `using-boosted-web-version-5-3` for Boosted 5.3.x). Patch releases share the same skill. Before using this guidance, confirm it matches the Boosted version installed in the project.

1. Find the resolved `boosted` version, preferring `npm ls boosted`, the installed `node_modules/boosted/package.json`, or the lockfile. If the project does not install from npm, inspect the pinned CDN URL or downloaded release.
2. Read the major and minor from this skill's installed name. The source name `using-boosted-web-version-major-minor` is not a publishable version.
3. Compare the installed Boosted major and minor with the skill name. For example, Boosted `5.3.8` matches `using-boosted-web-version-5-3`.
4. Check the project's skill directories for duplicate or mismatched copies of this skill. Use only one copy matching the installed Boosted major and minor.
5. If Boosted is not installed yet, use this skill only when the project is explicitly targeting Boosted 5.3.x; otherwise establish the intended version first.

## Scope and source of truth

Boosted is Orange's branded, accessible frontend framework based on Bootstrap. This source copy describes the Boosted 5.3 line, anchored to the `v5.3.8` release. Use the [Boosted 5.3 documentation](https://boosted.orange.com/docs/5.3/) and, when details are unclear or the hosted documentation differs, inspect the [v5.3.8 source](https://github.com/Orange-OpenSource/Orange-Boosted-Bootstrap/tree/v5.3.8).

For source lookups in that tag, start with:

- `site/src/content/docs/components/` for Boosted and Bootstrap components
- `site/src/content/docs/forms/` for form patterns
- `site/src/content/docs/layout/` for grid and layout
- `site/src/content/docs/utilities/` for utility classes
- `site/src/content/docs/customize/` for Sass and theme customization
- `site/src/content/docs/getting-started/accessibility.mdx` and `javascript.mdx` for accessibility and JavaScript behavior

Read the matching local reference before implementation:

- [Installation and version detection](references/getting-started/installation.md)
- [JavaScript components](references/getting-started/javascript.md)
- [Accessibility](references/getting-started/accessibility.md)
- [Orange branding and color modes](references/foundation/orange-brand-and-color-modes.md)
- [Sass customization](references/foundation/sass.md)
- [Breakpoints and grid](references/layout/breakpoints-and-grid.md)
- [Layout helpers](references/layout/helpers.md)
- [Component catalog](references/components/index.md)
- [Buttons](references/components/buttons.md)
- [Forms](references/components/forms.md)
- [Orange navigation](references/components/orange-navigation.md)
- [Orange-specific components](references/components/orange-components.md)
- [Spacing utilities](references/utilities/spacing.md)
- [Other utility families](references/utilities/utility-families.md)

Treat the documentation and source for the installed Boosted version as authoritative. Do not infer Boosted markup from OUDS Web, a newer Boosted release, or unmodified Bootstrap documentation when the Boosted documentation covers the same feature.

## Boosted conventions

- Boosted 5.3 follows Bootstrap 5.3's standard breakpoint infix syntax: `col-md-6`, `d-none d-md-block`, and `flex-lg-row`. It does not use OUDS Web's `{breakpoint}:` prefix syntax.
- Use Bootstrap-style utility names and scales such as `p-3`, `mb-4`, `d-flex`, and `gap-2` where documented for the installed version. Do not substitute OUDS semantic spacing tokens such as `p-medium` or `gap-xsmall`.
- Use the component classes and variants documented by Boosted 5.3. Do not substitute OUDS-specific classes such as `.btn-strong`, `.btn-brand`, `.control-item-indicator`, or `.bg-surface-*`.
- Boosted includes Orange-specific patterns alongside Bootstrap components. Its documentation includes Orange navbar, local navigation, footer, stepped process, sticker, tags, and title bars. Use each component's Boosted documentation for its structure and responsive behavior; do not recreate it from a similarly named OUDS component.
- JavaScript components follow Bootstrap's data API and plugin patterns, including `data-bs-*` attributes. Check the Boosted JavaScript documentation for required initialization, dependencies, and accessibility behavior before implementing an interactive component.
- Prefer Boosted's grid, helpers, and Sass customization over one-off layout CSS when the documented framework already provides the needed behavior. Do not assume a utility exists without checking the 5.3 documentation.
- Preserve semantic HTML, labels, keyboard behavior, visible focus, and accessible names. Follow the component's documented markup and the Boosted accessibility guidance rather than adding ARIA attributes by guesswork.

## Installation reference

For a Boosted 5.3.8 project, pin the package version rather than using a floating URL or range:

```sh
npm install --save-exact boosted@5.3.8
```

For CDN usage, use the matching version for CSS and JavaScript:

```html
<link
  href="https://cdn.jsdelivr.net/npm/boosted@5.3.8/dist/css/boosted.min.css"
  rel="stylesheet"
/>
<script src="https://cdn.jsdelivr.net/npm/boosted@5.3.8/dist/js/boosted.bundle.min.js"></script>
```

Consult the [Boosted installation and contents documentation](https://boosted.orange.com/docs/5.3/getting-started/download/) before choosing files or a build setup. Keep the CSS and JavaScript on the same Boosted release.

## Component and utility lookup

Open the version 5.3 page for the requested area before writing markup:

- [Buttons](https://boosted.orange.com/docs/5.3/components/buttons/) and [Orange navbar](https://boosted.orange.com/docs/5.3/components/orange-navbar/)
- [Forms](https://boosted.orange.com/docs/5.3/forms/overview/)
- [Layout and grid](https://boosted.orange.com/docs/5.3/layout/grid/)
- [Spacing](https://boosted.orange.com/docs/5.3/utilities/spacing/) and [flex](https://boosted.orange.com/docs/5.3/utilities/flex/)
- [Sass customization](https://boosted.orange.com/docs/5.3/customize/sass/)
- [JavaScript](https://boosted.orange.com/docs/5.3/getting-started/javascript/)
- [Accessibility](https://boosted.orange.com/docs/5.3/getting-started/accessibility/)

The local references summarize common decisions and link to each exact version 5.3 page. Use those pages for full markup, variants, states, and Sass APIs.

When a component or utility is not documented in Boosted 5.3, say so and inspect the tagged source or ask for the expected design. Do not invent Orange-specific classes or silently fall back to OUDS markup.

## Distinguish Boosted from OUDS Web

Boosted 5.3 and OUDS Web are separate framework generations with different class names, tokens, responsive syntax, and component markup. A project using `boosted` should use this skill. A project using `@ouds/web-common` and an OUDS theme should use the matching `using-ouds-web-version-<major>-<minor>` skill instead. If both families appear in one project, identify the installed dependencies and the files being changed before choosing markup; do not mix the two systems in a single component.

For an intentional migration from Boosted to OUDS Web, use the `migrate-to-ouds-web` workflow and consult the OUDS Web skill for target markup.
