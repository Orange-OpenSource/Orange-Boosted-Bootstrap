# Progress

> **Not Bootstrap:** the progress component has been redesigned. Stripes (`.progress-bar-striped`, `.progress-bar-animated`), stacked bars (`.progress-stacked`), sizes (`.progress-xs`, `.progress-sm`) and labels inside the bar do not exist anymore. The indicator is a native `<progress class="progress-bar">` inside a `.progress` wrapper, and its color is set with a status class on `.progress`, not with a background utility on `.progress-bar`.

## Overview

A linear progress indicator is a non-interactive UI element that shows the progress of a task using a horizontal bar. It can be determinate (a `value` is set) or indeterminate (no `value`: something is in progress, with no measurable value).

- `.progress` is a `<div>` wrapper: it draws the track, the stop indicator and the indeterminate animation.
- The `<progress class="progress-bar">` inside carries the value and the semantics. Set `value` and `max`, and update it with `progress.value = 40`.

```html
<div class="progress">
  <progress class="progress-bar" value="40" max="100" aria-label="Upload"></progress>
</div>
```

### With a `<div>`

A `<div role="progressbar">` structure is also possible: the gap is then transparent in every browser, but the ARIA attributes and the width of `.progress-bar` must be kept in sync by the code. All classes below work the same way.

```html
<div class="progress" role="progressbar" aria-label="Upload" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar" style="width: 40%"></div>
</div>
```

For the indeterminate type, use `.progress-indeterminate` on `.progress` with no `.progress-bar` and no `aria-valuenow`.

## Accessibility

- The native `<progress>` exposes the `progressbar` role, the value and the maximum: no ARIA attribute is needed.
- An accessible name is mandatory (`aria-label`, `aria-labelledby` or a `<label>`).
- Always set `max` (the default is `1`) and keep `value` between `0` and `max`. Without `value`, the progress is indeterminate.
- Add `aria-valuetext` if the text is not enough (for example `40 % uploaded`), and link the helper text with `aria-describedby`.
- Progress indicators are not interactive: never make them focusable.
- With a `<div>` structure, `role="progressbar"`, `aria-valuenow`, `aria-valuemin` and `aria-valuemax` are mandatory and must match the width of `.progress-bar`.

## Browser support

The transparent gap between the indicator and the track of a `<progress>` relies on typed `attr()` (Chrome/Edge 133+, Firefox 155+, Safari 27.3+). Otherwise the gap is painted with `--bs-progress-gap-color` (primary background color by default: set it to the background behind the progress indicator if it differs). The gap of the indeterminate type is always painted. The component also relies on `:has()`.

## Indeterminate

Remove `value`: no extra class is needed. The helper text should use a progressive verb and no number or percentage.

```html
<div class="progress">
  <progress class="progress-bar" aria-label="Connecting to server" aria-describedby="helper"></progress>
</div>
<p class="progress-helper" id="helper">Connecting to server…</p>
```

- The animation is replaced by a static partial indicator with `prefers-reduced-motion: reduce`.
- After 5 seconds of animation, replace the indicator with a static one and a descriptive text, or hide it (WCAG 2.2.2).
- To become determinate, set `value` and `max`.

## Statuses

Add a status class on `.progress`: `.progress-neutral`, `.progress-accent` (default), `.progress-negative`, `.progress-positive`, `.progress-info`, `.progress-warning`.

```html
<div class="progress progress-positive">
  <progress class="progress-bar" value="40" max="100" aria-label="Upload"></progress>
</div>
```

## Gap size

The gap between the indicator and the track is `4px` by default. Add `.progress-gap-small` for `1px`.

## Stop indicator

Add `.progress-stop-indicator` on a determinate `.progress` to display a square (the height of the bar, same color as the indicator) at the end of the track. It is only a visual endpoint, not interactive, and is ignored by the indeterminate type.

```html
<div class="progress progress-stop-indicator">
  <progress class="progress-bar" value="40" max="100" aria-label="Upload"></progress>
</div>
```

## Rounded corners

Opt-in via `.use-rounded-corner-progress-indicator` on a parent container (for example `<body>`). The stop indicator becomes a circle.

## Helper text

`.progress-helper` follows `.progress` and is centered by default. Use `.progress-helper-start` or `.progress-helper-end` to align it, and `.progress-helper-split` with two children (percentage and description, in markup order) to place them on each side. Link it to the `<progress>` with `aria-describedby`.

```html
<div class="progress">
  <progress class="progress-bar" value="40" max="100" aria-label="Upload" aria-describedby="helper"></progress>
</div>
<div class="progress-helper progress-helper-split" id="helper">
  <span>40 %</span>
  <span>Uploading files</span>
</div>
```

In French, insert a non-breaking space between the number and the percent sign (`40&nbsp;%`).

## Layout

The progress indicator takes the width of its container. Its height is defined by a design token. The helper text wraps instead of overflowing when the space is limited.

## Migration from Boosted

`@ouds/web-migrate` warns about the removed classes (`progress-bar-striped`, `progress-bar-animated`, `progress-stacked`, `progress-xs`, `progress-sm`). Replace background utilities on `.progress-bar` with a status class on `.progress`, and the `.progress-bar` `<div>` by a `<progress class="progress-bar">`.
