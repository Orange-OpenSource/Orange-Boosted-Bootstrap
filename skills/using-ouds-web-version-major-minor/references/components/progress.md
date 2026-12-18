# Progress

> **Not Bootstrap:** the progress component has been redesigned. Stripes (`.progress-bar-striped`, `.progress-bar-animated`), stacked bars (`.progress-stacked`), sizes (`.progress-xs`, `.progress-sm`) and labels inside the bar do not exist anymore. The color is set with a status class on `.progress`, not with a background utility on `.progress-bar`.

## Overview

A linear progress indicator is a non-interactive UI element that shows the progress of a task using a horizontal bar. It can be determinate (a value is known) or indeterminate (something is in progress, with no measurable value).

- `.progress` is the container and defines the track.
- `.progress-bar` is the indicator of the `<div>` structure: set its width with `style="width: …"`.
- A native `<progress class="progress-bar">` inside `.progress` is also supported (`.progress` is always a `<div>`), the gap between the indicator and the track is transparent in browsers supporting typed `attr()` (Chrome/Edge 133+, Firefox 155+, Safari 27.3+), and painted with `--bs-progress-gap-color` otherwise. The gap of the indeterminate type is always painted.

```html
<div class="progress" role="progressbar" aria-label="Upload" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar" style="width: 40%"></div>
</div>
```

## Accessibility

- Always give an accessible name (`aria-label` or `aria-labelledby`).
- `<div>` structure: `role="progressbar"` is mandatory, as well as `aria-valuenow`, `aria-valuemin` and `aria-valuemax` for a determinate progress, kept in sync with the width of `.progress-bar`.
- Progress indicators are not interactive: never make them focusable.

## Indeterminate

Add `.progress-indeterminate` on `.progress` (no `.progress-bar`, no `aria-valuenow`). A native `<progress class="progress-bar">` without `value` is indeterminate too, with no extra class.

```html
<div class="progress progress-indeterminate" role="progressbar" aria-label="Connecting to server"></div>
<div class="progress">
  <progress class="progress-bar" aria-label="Connecting to server"></progress>
</div>
```

- The animation is replaced by a static partial indicator with `prefers-reduced-motion: reduce`.
- After 5 seconds of animation, replace the indicator with a static one and a descriptive text, or hide it (WCAG 2.2.2).
- Do not display a number or a percentage in the helper text.

## Statuses

Add a status class on `.progress`: `.progress-neutral`, `.progress-accent` (default), `.progress-negative`, `.progress-positive`, `.progress-info`, `.progress-warning`.

```html
<div class="progress progress-positive" role="progressbar" aria-label="Upload" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar" style="width: 40%"></div>
</div>
```

## Gap size

The gap between the indicator and the track is `4px` by default. Add `.progress-gap-small` for `1px`.

## Stop indicator

Add `.progress-stop-indicator` on a determinate `.progress` to display a square (the height of the bar, same color as the indicator) at the end of the track. It is only a visual endpoint, not interactive, and is ignored by the indeterminate type.

```html
<div class="progress progress-stop-indicator" role="progressbar" aria-label="Upload" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar" style="width: 40%"></div>
</div>
```

## Rounded corners

Opt-in via `.use-rounded-corner-progress-indicator` on a parent container (for example `<body>`). The stop indicator becomes a circle.

## Helper text

`.progress-helper` follows `.progress` and is centered by default. Use `.progress-helper-start` or `.progress-helper-end` to align it, and `.progress-helper-split` with two children (percentage and description, in markup order) to place them on each side.

```html
<div class="progress" role="progressbar" aria-label="Upload" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar" style="width: 40%"></div>
</div>
<div class="progress-helper progress-helper-split">
  <span>40 %</span>
  <span>Uploading files</span>
</div>
```

In French, insert a non-breaking space between the number and the percent sign (`40&nbsp;%`).

## Layout

The progress indicator takes the width of its container. Its height is defined by a design token. The helper text wraps instead of overflowing when the space is limited.

## Migration from Boosted

`@ouds/web-migrate` warns about the removed classes (`progress-bar-striped`, `progress-bar-animated`, `progress-stacked`, `progress-xs`, `progress-sm`). Replace background utilities on `.progress-bar` with a status class on `.progress`.
