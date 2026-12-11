# Spacing utilities

Boosted 5.3 spacing utilities use a numeric scale and standard Bootstrap shorthand, not OUDS semantic tokens.

The general forms are:

- `m{side}-{size}` for margin and `p{side}-{size}` for padding.
- Side suffixes: `t`, `b`, `s` (start), `e` (end), `x`, `y`, or blank for all sides.
- Base breakpoint examples: `mt-0`, `ms-1`, `px-2`, `p-3`, `mx-auto`.
- Responsive forms add the breakpoint infix before the size, for example `mt-md-3`.
- Sizes are generated from the `$spacers` map; the default documented scale includes `0` through `5` and `auto` for margins.
- Gap utilities support row and column gaps; use them for spacing between flex or grid children when the layout calls for `gap`.

These utilities are generated from Sass maps and can be customized. Confirm a requested value exists in the installed CSS or source Sass before using it. See [Boosted spacing documentation](https://boosted.orange.com/docs/5.3/utilities/spacing/) for complete notation, negative margin behavior, and the Sass utilities API.

Do not use OUDS token spellings such as `p-medium`, `mb-large`, or `gap-xsmall` in Boosted 5.3.
