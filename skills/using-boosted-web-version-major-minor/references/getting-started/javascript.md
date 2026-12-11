# JavaScript components

Boosted 5.3 builds on Bootstrap's JavaScript plugin model and uses `data-bs-*` attributes for its data API. Do not assume a visible CSS component has JavaScript behavior, or that a plugin is included in every bundle.

Boosted's JavaScript plugins manipulate the DOM directly and are not fully compatible with frameworks such as React, Vue, and Angular, which also manage the DOM. For those projects, use a framework-aware component implementation where available instead of letting both systems control the same element.

Before adding an interactive component:

1. Check its Boosted 5.3 component page for required markup, data attributes, dependencies, and accessibility behavior.
2. Check the [JavaScript guide](https://boosted.orange.com/docs/5.3/getting-started/javascript/) for bundle choices, module imports, and initialization patterns.
3. Confirm whether the selected bundle includes Popper or requires it separately. Dropdowns, popovers, and tooltips have positioning dependencies.
4. Preserve plugin lifecycle and events when initializing programmatically; avoid initializing the same element twice.
5. Test keyboard interaction, focus movement, dismissal, and state attributes for the component being used.

The compiled JavaScript can be included as individual plugins or as a compiled bundle; do not include both forms. The default CDN bundle is `dist/js/boosted.bundle.min.js`. A project using modular imports should follow the installed package's documented entry points rather than inventing import paths.

Relevant docs: [JavaScript](https://boosted.orange.com/docs/5.3/getting-started/javascript/), [dropdowns](https://boosted.orange.com/docs/5.3/components/dropdowns/), [modal](https://boosted.orange.com/docs/5.3/components/modal/), [offcanvas](https://boosted.orange.com/docs/5.3/components/offcanvas/), [tooltips](https://boosted.orange.com/docs/5.3/components/tooltips/).
