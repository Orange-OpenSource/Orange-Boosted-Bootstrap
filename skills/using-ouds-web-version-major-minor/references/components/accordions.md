# Accordions

OUDS Web accordions use native `<details>` and `<summary>` elements. They do not require JavaScript for core expand/collapse behavior.

Accordions are built on the [items component](items.md). Use `.item` and `.item-accordion` on `<details>`, `.item-container` and `.item-interactive` on `<summary>`, `.item-content` and `.item-text-container` for the summary content, and `.item-accordion-body` for the expandable content.

## Component types

### Accordion card item

Use a standalone card-shaped accordion when a more prominent visual grouping is needed.

```html
<details class="item item-accordion">
  <summary class="item-container item-interactive">
    <span class="item-content">
      <span class="item-text-container">
        <span class="item-label">Label</span>
      </span>
    </span>
  </summary>
  <div class="item-accordion-body">
    <p class="mb-none">Accordion content</p>
  </div>
</details>
```

### Accordion FAQ

Use `.item-list.item-accordion-faq` around an FAQ list. The FAQ variant has restricted options:

- Leading icon only without a size modifier.
- No extra label or label slot.
- Trailing text only in `.item-trailing-container`.
- No `.item-outlined` or `.use-rounded-corner-items`; FAQ accordions are always lists.
- No small size.

```html
<div class="item-list item-accordion-faq">
  <details class="item item-accordion">
    <summary class="item-container item-interactive">
      <span class="item-content">
        <span class="item-text-container">
          <span class="item-label">Question</span>
        </span>
      </span>
    </summary>
    <div class="item-accordion-body">
      <p class="mb-none">Answer</p>
    </div>
  </details>
</div>
```

### Accordion list item

Use `.item-list` around stacked accordion list items.

```html
<div class="item-list">
  <details class="item item-accordion">
    <summary class="item-container item-interactive">
      <span class="item-content">
        <span class="item-text-container">
          <span class="item-label">Label</span>
        </span>
      </span>
    </summary>
    <div class="item-accordion-body">
      <p class="mb-none">Accordion content</p>
    </div>
  </details>
</div>
```

Do not mix accordion card items and accordion list items in a small area.

## Summary content

The summary follows the fixed item structure:

1. Optional `.item-leading-container`
2. Required `.item-text-container`
3. Optional `.item-trailing-container`

The text container supports, in order:

1. `.item-overline`
2. `.item-label`, optionally with `.fw-bold`
3. `.item-extra-label`
4. `.item-description`

Use `.item-slot` for custom content. Slots can be placed in the leading, text, or trailing container, or as a direct child of `.item-container`. Slots must not contain interactive elements because `<summary>` is itself interactive.

Example:

```html
<details class="item item-accordion">
  <summary class="item-container item-interactive">
    <span class="item-content">
      <span class="item-leading-container item-leading-large">
        <svg class="w-100 h-100" aria-hidden="true">
          <use xlink:href="path/to/ouds-web-sprite.svg#heart-empty"></use>
        </svg>
      </span>
      <span class="item-text-container">
        <span class="item-overline">Overline</span>
        <span class="item-label fw-bold">Label</span>
        <span class="item-extra-label">Extra label</span>
        <span class="item-description">Description</span>
      </span>
      <span class="item-trailing-container">
        <span class="tag">Tag</span>
      </span>
    </span>
  </summary>
  <div class="item-accordion-body">
    <p class="mb-none">Accordion content</p>
  </div>
</details>
```

### Leading and trailing assets

- Leading/trailing icon: use `.item-leading-container`/`.item-trailing-container`; add `.item-leading-large` or `.item-trailing-large` for a large size.
- Leading image: `.item-leading-large`, `.item-leading-xlarge`, and optionally `.item-leading-rounded`.
- Trailing image: `.item-trailing-large`, `.item-trailing-xlarge`, and optionally `.item-trailing-rounded`.
- Status icon: add `.item-icon` plus `.item-status-positive`, `.item-status-warning`, `.item-status-info`, or `.item-status-negative`.
- Trailing text: use `.item-label`, with optional `.item-extra-label`, `.text-muted`, or `.fw-bold`.
- Trailing badge/tag: use any existing [badge](badges.md) or [tag](tags.md) variant.

### Alternative icon

Add `.item-accordion-alt` to `.item` to replace the default expand/collapse icon. Do not mix this icon style with the default icon in the same accordion list.

```html
<details class="item item-accordion item-accordion-alt">
  <summary class="item-container item-interactive">
    <span class="item-content">
      <span class="item-text-container">
        <span class="item-label">Label</span>
      </span>
    </span>
  </summary>
  <div class="item-accordion-body">
    <p class="mb-none">Accordion content</p>
  </div>
</details>
```

## Grouping

Each accordion is independent unless its `<details>` elements share the same `name` attribute. Opening one closes the others in that exclusive group. Use a distinct name for each separate group.

```html
<ul class="item-list">
  <li>
    <details class="item item-accordion" name="account">
      <summary class="item-container item-interactive">
        <span class="item-content">
          <span class="item-text-container">
            <span class="item-label">Account</span>
          </span>
        </span>
      </summary>
      <div class="item-accordion-body">
        <p class="mb-none">Account content</p>
      </div>
    </details>
  </li>
  <li>
    <details class="item item-accordion" name="account">
      <summary class="item-container item-interactive">
        <span class="item-content">
          <span class="item-text-container">
            <span class="item-label">Security</span>
          </span>
        </span>
      </summary>
      <div class="item-accordion-body">
        <p class="mb-none">Security content</p>
      </div>
    </details>
  </li>
</ul>
```

Items can also be wrapped in `<ul><li>` elements. Exclusive grouping may require a polyfill in older browsers that do not support `name` on `<details>`.

## States and variants

### Expanded

Add `open` to `<details>` to open it initially.

```html
<details class="item item-accordion" open>
  <summary class="item-container item-interactive">
    <span class="item-content">
      <span class="item-text-container">
        <span class="item-label">Label</span>
      </span>
    </span>
  </summary>
  <div class="item-accordion-body">
    <p class="mb-none">Accordion content</p>
  </div>
</details>
```

### Disabled

Accordion items can be disabled by adding `[aria-disabled="true"]` to `.item` or to a compatible disabled ancestor. If an item is in a disabled context with an ancestor using `[disabled]` or `[aria-disabled="true"]`, it adapts automatically.

When an item is disabled, remove it from the tab sequence to prevent keyboard users from focusing on an element that provides no feedback or action. Add `tabindex="-1"` to the summary of a disabled item, whether disabled explicitly or through an ancestor.

Manage slots yourself for accessibility and design.

```html
<details class="item item-accordion" aria-disabled="true">
  <summary class="item-container item-interactive" tabindex="-1">
    <span class="item-content">
      <span class="item-text-container">
        <span class="item-label">Label</span>
      </span>
    </span>
  </summary>
  <div class="item-accordion-body">
    <p class="mb-none">Accordion content</p>
  </div>
</details>
```

### Skeleton

Wrap the skeleton context with `aria-busy="true"` and `inert`.

```html
<div aria-busy="true" inert>
  <details class="item item-accordion">
    <summary class="item-container item-interactive">
      <span class="item-content">
        <span class="item-text-container">
          <span class="item-label">Label</span>
        </span>
      </span>
    </summary>
  </details>
</div>
```

### Small size

Add `.item-small` to `.item` or `.item-list`. In small accordions:

- Do not add size classes to leading/trailing assets, except badges and tags.
- Do not use slots.
- Use only a label and/or description in the text container.
- Do not use the small size for accordion FAQ.

### Background

Card items have a background by default; list items do not. Override with `.item-no-bg` or `.item-bg` on `.item` or `.item-list`.

### Divider

Use `.item-no-divider` on `.item` or `.item-list` to remove the divider.

### Outlined

Use `.item-outlined` on a card item to transform the divider into an outline. Use `.item-no-outline` to remove the outline, and combine with `.item-no-divider` for a different rendering. Do not use outlined variants for accordion list items because list items are visually joined.

### Rounded corners

For Orange and Orange Compact, add `.use-rounded-corner-items` to a top-level container such as `<body>` for project-wide rounded card items. Keep square corners for standard or business-oriented usage. Accordion list items do not receive rounded corners.

### Reverse layout

Add `.item-reverse` to display the accordion icon before the content.

### Top alignment

Add `.item-top` to `.item` or `.item-list` to vertically top-align summary content instead of centering it.

### Max width

Add `.component-max-width` to `.item` or `.item-list` to limit the width on wide containers.

## Accessibility

- Use a clear, descriptive label in `<summary>`.
- Native `<details>` and `<summary>` provide keyboard interaction and expanded/collapsed state; do not add redundant ARIA state attributes.
- Use semantic elements inside `.item-accordion-body`.
- Never place `<button>` or `<a>` inside `<summary>`; interactive controls must not be nested.
- Do not put interactive content in accordion slots.
- Adapt heading levels and text semantics to the surrounding page structure.
- Keep actions and status icons close to their descriptive labels.

## JavaScript

Core behavior is native. Listen for the `toggle` event or manipulate the `open` property:

```js
const accordionItem = document.querySelector('.item-accordion')

accordionItem.addEventListener('toggle', event => {
  if (event.target.open) {
    console.log('Accordion opened')
  } else {
    console.log('Accordion closed')
  }
})

accordionItem.open = true
accordionItem.open = false
accordionItem.open = !accordionItem.open
```

Some accordion behaviors depend on browser support:

- Expand/collapse animations require support for `interpolate-size`.
- The icon state requires support for the `:open` pseudo-class.
- Exclusive grouping requires support for `name` on `<details>`; older browsers may need a polyfill.
