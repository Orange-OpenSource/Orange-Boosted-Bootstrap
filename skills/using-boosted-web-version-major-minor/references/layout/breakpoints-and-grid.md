# Breakpoints and grid

Boosted 5.3 uses a mobile-first, 12-column flexbox grid with six default breakpoint tiers:

| Tier | Class infix | Minimum width |
| --- | --- | ---: |
| Extra small | none | below 480px |
| Small | `sm` | 480px |
| Medium | `md` | 768px |
| Large | `lg` | 1024px |
| Extra large | `xl` | 1280px |
| Extra extra large | `xxl` | 1440px |

Responsive classes use Bootstrap's infix form: `col-md-6`, `d-none d-md-block`, and `flex-lg-row`. A class at a breakpoint applies at that width and above. Do not use OUDS's `md:col-6` prefix syntax.

Build page structure with `.container` or `.container-fluid`, `.row`, and `.col-*` classes. The grid supports auto-layout columns, row columns, nesting, and breakpoint-specific sizing; choose the simplest documented pattern for the layout.

The default tiers can be changed through source Sass, but that affects generated breakpoints and utilities. Read the [breakpoints](https://boosted.orange.com/docs/5.3/layout/breakpoints/) and [grid](https://boosted.orange.com/docs/5.3/layout/grid/) references before changing responsive Sass.
