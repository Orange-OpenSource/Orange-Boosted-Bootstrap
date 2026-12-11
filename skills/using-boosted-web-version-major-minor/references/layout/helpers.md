# Layout helpers

Use Boosted's documented layout utilities before adding one-off CSS for display, flex alignment, sizing, positioning, or visibility. Check the 5.3 utility page because utilities are generated from Sass maps and may differ from newer Bootstrap or OUDS releases.

Common families include:

- Display: `d-flex`, `d-none`, and responsive forms such as `d-md-block`.
- Flex: `flex-row`, `flex-column`, `justify-content-*`, `align-items-*`, with breakpoint infixes when needed.
- Sizing and positioning: use documented `w-*`, `h-*`, `position-*`, and offset helpers where they match the design.
- Responsive utility format: `{utility}-{breakpoint}-{value}`, for example `d-lg-flex`; the smallest tier often omits the breakpoint infix.

Do not treat Boosted's responsive classes as Tailwind variants. They are precompiled Bootstrap-style classes and do not support arbitrary-value brackets or on-demand compilation.

References: [layout utilities](https://boosted.orange.com/docs/5.3/layout/utilities/), [display](https://boosted.orange.com/docs/5.3/utilities/display/), [flex](https://boosted.orange.com/docs/5.3/utilities/flex/), [position](https://boosted.orange.com/docs/5.3/utilities/position/), [visibility](https://boosted.orange.com/docs/5.3/utilities/visibility/).
