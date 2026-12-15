# Orange branding and color modes

Boosted combines Bootstrap utilities and components with Orange styling and extra Orange components. A Bootstrap example is not automatically an approved Orange pattern. Check Boosted's page for the component and the relevant Orange design guidance before choosing a variant.

## Component variants

The [Boosted buttons guide](https://boosted.orange.com/docs/5.3/components/buttons/) documents variants such as primary, secondary, success, danger, and link. It explicitly warns against the inherited warning, info, light, and dark button variants because they do not follow Orange design specifications. Do not replace these with OUDS variants such as `.btn-strong` or `.btn-brand`.

The component docs are the source for Orange-approved variants and their use. Do not infer semantic meaning from color names or rely on color alone to convey meaning.

## Color modes

Boosted 5.3 includes light and dark color modes, added in 5.3.0. Use its documented `data-bs-theme` behavior and CSS variables when a page or component must render in a specific mode. The 5.3.3 release deprecated dark-specific component classes in favor of contextual color mode: apply `data-bs-theme="dark"` to the component or an ancestor. Do not copy color mode rules from newer OUDS Web, which has its own theme model and token system.

Read the [Color modes](https://boosted.orange.com/docs/5.3/customize/color-modes/) and [CSS variables](https://boosted.orange.com/docs/5.3/customize/css-variables/) pages before implementing a mode switch or overriding colors. Check contrast and focus visibility in each mode.

## Sass and CSS tokens

Boosted 5.3 customization is based on Bootstrap Sass variables, maps, mixins, and CSS custom properties. It does not use OUDS semantic classes such as `bg-surface-*`, `text-*`, or `p-medium`.
