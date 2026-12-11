# Sass customization

Keep custom Sass in the consuming project. Avoid editing the installed Boosted package or copying its core Sass files into the app.

Boosted's [Sass guide](https://boosted.orange.com/docs/5.3/customize/sass/) describes the supported source import and compilation flow. Before changing a variable or map:

1. Confirm the variable exists in the source files for the exact Boosted version.
2. Apply defaults before importing the component styles that consume them.
3. Preserve required map keys and import order; Sass maps and loops generate component and utility styles.
4. Compile through the project's supported Sass toolchain and inspect the resulting CSS for the intended component.
5. Prefer a documented Sass variable or map override to a selector that overrides compiled styles, while keeping custom styles local to the application.

Consult the related [options](https://boosted.orange.com/docs/5.3/customize/options/), [color palette](https://boosted.orange.com/docs/5.3/customize/color-palette/), [color theme](https://boosted.orange.com/docs/5.3/customize/color-theme/), and [CSS variables](https://boosted.orange.com/docs/5.3/customize/css-variables/) pages. Do not assume a variable from Bootstrap or OUDS exists unchanged in Boosted.
