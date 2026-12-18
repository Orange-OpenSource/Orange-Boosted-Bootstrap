import { warnForClass } from '../utils/warnings.mjs'

export const getGapReplacement = (value, semantic) => {
  return [`(g[xy]?(-[a-z23]{0,3})?-n?)${value}`, `$1${semantic}`]
}

export const getSpacingReplacement = (value, semantic) => {
  return [`(([mp][tblrsexy]?|((row|column)-)?gap)(-[a-z23]{0,3})?-n?)${value}`, `$1${semantic}`]
}

export const getBreakpointsReplacement = value => {
  return [`([\\w-]+)-${value}-([\\w-]+)`, (...args) => `${value}:${args[1]}-${args[2]}`]
}

export const commonReplacements = [
  // Typography
  ['display-1', 'display-large'],
  ['display-2', 'display-medium'],
  ['display-3', 'display-small'],
  ['display-4', 'h1'],
  ['display-5', 'h2'],
  ['display-6', 'h3'],
  [...warnForClass('initialism', { link: 'https://web.unified-design-system.orange.com/docs/foundation/reboot' })],

  // Layout
  [...warnForClass('container', { link: 'https://web.unified-design-system.orange.com/docs/layout/containers' })],
  ['container-xxl', 'container-fluid container-max-width'],
  ['container-fluid( container-max-width)?', 'container-fluid container-max-width'],
  [...warnForClass('container-[a-z]{2,3}', { link: 'https://web.unified-design-system.orange.com/docs/layout/containers' })], // must be after container-xxl
  [...getGapReplacement(0, 'none')],

  // Spacing
  [...getSpacingReplacement(0, 'none')],

  // ----- Utilities -----
  // Background colors
  ['bg-white', 'bg-always-white'],
  ['bg-black', 'bg-always-black'],
  ['bg-primary', 'bg-surface-brand-primary'],
  ['bg-secondary', 'bg-inverse-high'],
  ['bg-success', 'bg-surface-status-positive-emphasized'],
  ['bg-danger', 'bg-surface-status-negative-emphasized'],
  ['bg-info', 'bg-surface-status-info-emphasized'],
  ['bg-warning', 'bg-surface-status-warning-emphasized'],
  ['bg-light', 'bg-secondary'], // TODO: When run multiple times, this replacement can cause bg-light to be replaced with bg-secondary and then bg-inverse-high
  ['bg-dark', 'bg-inverse-low'],
  ['bg-primary-subtle', 'bg-surface-brand-primary'],
  ['bg-secondary-subtle', 'bg-surface-inverse-high'],
  ['bg-success-subtle', 'bg-surface-status-positive-muted'],
  ['bg-danger-subtle', 'bg-surface-status-negative-muted'],
  ['bg-info-subtle', 'bg-surface-status-info-muted'],
  ['bg-warning-subtle', 'bg-surface-status-warning-muted'],
  ['bg-light-subtle', 'bg-surface-secondary'],
  ['bg-dark-subtle', 'bg-surface-inverse-low'],
  ['bg-body', 'bg-primary'], // TODO: When run multiple times, this replacement can cause bg-body to be replaced with bg-primary and then bg-surface-brand-primary
  ['bg-body-secondary', 'bg-secondary'], // TODO: When run multiple times, this replacement can cause bg-body-secondary to be replaced with bg-secondary and then bg-inverse-high
  ['bg-body-tertiary', 'bg-tertiary'],
  [...warnForClass('bg-supporting-[\\w-]+', { link: 'https://web.unified-design-system.orange.com/docs/utilities/background' })],
  [...warnForClass('bg-opacity-[\\d]+', { remove: true, link: 'https://web.unified-design-system.orange.com/docs/utilities/background' })],
  [...warnForClass('bg-gradient', { remove: true, link: 'https://web.unified-design-system.orange.com/docs/utilities/background' })],
  [...warnForClass('bg-[\\w-]+', { message: 'The utility class \'{class}\' in {file} needs to have the right `data-bs-theme` attached.', link: 'https://web.unified-design-system.orange.com/docs/utilities/background' })],

  // Border
  ['border(-(?:top|bottom|start|end))?-0', 'border$1-none'],
  ['border(-(?:top|bottom|start|end))?-1', 'border$1-small'],
  ['border(-(?:top|bottom|start|end))?-2', 'border$1-medium'],
  ['border(-(?:top|bottom|start|end))?-[3-5]', 'border$1-large'],
  ['border-[a-z]+-subtle', 'border-default'],
  ['border-primary', 'border-brand-primary'],
  ['border-white', 'border-always-white'],
  ['border-light', 'border-default'],
  ['border-success', 'border-status-positive'],
  ['border-danger', 'border-status-negative'],
  ['border-info', 'border-status-info'],
  ['border-warning', 'border-status-warning'],
  ['border-(secondary|dark)', 'border-emphasized'],
  ['border-black', 'border-always-black'],
  [...warnForClass('border-opacity-[\\d]+', { remove: true, link: 'https://web.unified-design-system.orange.com/docs/utilities/border' })],
  ['rounded(-(?:top|bottom|start|end))?-0', 'rounded$1-none'],
  ['rounded(-(?:top|bottom|start|end))?-1', 'rounded$1-small'],
  ['rounded(-(?:top|bottom|start|end))?-2', 'rounded$1-medium'],
  ['rounded(-(?:top|bottom|start|end))?-[3-5]', 'rounded$1-large'],

  // Color and background
  [...warnForClass('text-bg-(primary|secondary|success|danger|info|warning|light|dark)')],

  // Colors
  ['text-primary(-emphasis)?', 'text-brand-primary'],
  ['text-secondary(-emphasis)?', 'text-muted'],
  ['text-success(-emphasis)?', 'text-status-positive'],
  ['text-danger(-emphasis)?', 'text-status-negative'],
  ['text-info(-emphasis)?', 'text-status-info'],
  ['text-warning(-emphasis)?', 'text-status-warning'],
  ['text-light(-emphasis)?', 'text-disabled'],
  ['text-dark(-emphasis)?', 'text-default'],
  ['text-body(-emphasis)?', 'text-default'],
  ['text-body-secondary', 'text-muted'],
  ['text-body-tertiary', 'text-disabled'],
  ['text-black', 'text-always-black'],
  ['text-white', 'text-always-white'],
  ['text-black-50', 'text-muted'],
  ['text-white-50', 'text-muted'],
  [...warnForClass('text-opacity-[0-9]+', { remove: true, link: 'https://web.unified-design-system.orange.com/docs/utilities/text' })],

  // Interactions
  ['pe-none', 'pointer-events-none'],

  // Link
  [...warnForClass('link-opacity-[0-9]+(-hover)?', { link: 'https://web.unified-design-system.orange.com/docs/components/links' })],
  [...warnForClass('link-offset-[0-9]+(-hover)?', { link: 'https://web.unified-design-system.orange.com/docs/components/links' })],
  [...warnForClass('link-underline(-(primary|secondary|success|danger|info|warning|light|dark))?', { link: 'https://web.unified-design-system.orange.com/docs/components/links' })],
  [...warnForClass('link-underline-opacity-[0-9]+(-hover)?', { link: 'https://web.unified-design-system.orange.com/docs/components/links' })],
  ['link-chevron', 'link link-chevron'],
  [...warnForClass('link-body-emphasis', { remove: true, link: 'https://web.unified-design-system.orange.com/docs/components/links' })],
  [...warnForClass('icon-link', { remove: true, link: 'https://web.unified-design-system.orange.com/docs/components/links' })],
  [...warnForClass('link-(primary|secondary|success|danger|info|warning|light|dark)', { link: 'https://web.unified-design-system.orange.com/docs/components/links' })],

  // Opacity
  ['opacity-0', 'opacity-invisible'],
  ['opacity-25', 'opacity-weak'],
  ['opacity-50', 'opacity-medium'],
  ['opacity-75', 'opacity-strong'],
  ['opacity-100', 'opacity-opaque'],

  // Shadow
  ['shadow(-sm)?', 'shadow-elevated'],
  ['shadow-lg', 'shadow-emphasized'],

  // Text
  ['fs-1', 'fs-hxl'],
  ['fs-2', 'fs-hl'],
  ['fs-3', 'fs-hm'],
  ['fs-4', 'fs-hs'],
  ['fs-5', 'fs-bl'],
  ['fs-6', 'fs-bl'],
  ['fw-semibold', 'fw-medium'],
  [...warnForClass('lh-(1|sm|base|lg)', { link: 'https://web.unified-design-system.orange.com/docs/utilities/text' })],
  [...warnForClass('ll-(sm|md)', { link: 'https://web.unified-design-system.orange.com/docs/utilities/text' })],

  // Components
  // Accordions
  [
    ...warnForClass('accordion', {
      message: 'If the accordion using class \'{class}\' in {file} is outside a footer, update it to use the new accordion markup. Leave footer accordions unchanged.',
      link: 'https://web.unified-design-system.orange.com/docs/components/accordions'
    })
  ],

  // Alert
  [
    ...warnForClass('alert', {
      message: 'The component using class \'{class}\' in {file} needs to be updated to use the new component DOM.',
      link: 'https://web.unified-design-system.orange.com/docs/components/alerts'
    })
  ],
  ['alert( alert-message)?', 'alert alert-message'], // To avoid multiple alert-message classes being added when run multiple times
  ['alert-danger', 'alert-negative'],
  ['alert-success', 'alert-positive'],
  ['alert-heading', 'alert-label'],
  [...warnForClass('alert-(sm|dismissible)', { remove: true, link: 'https://web.unified-design-system.orange.com/docs/components/alerts#inline-alert' })],

  // Breadcrumb
  [
    ...warnForClass('breadcrumb-item', {
      message: 'The component using class \'{class}\' in {file} needs to be updated to use the new component DOM.',
      link: 'https://web.unified-design-system.orange.com/docs/components/breadcrumb'
    })
  ],

  // Footer
  [...warnForClass('footer-(social|title-content)', { link: 'https://web.unified-design-system.orange.com/docs/components/footer' })],
  [...warnForClass('footer-nav', {
    message: 'The component using class \'{class}\' in {file} needs to be updated to use the new component DOM.',
    link: 'https://web.unified-design-system.orange.com/docs/components/footer'
  })],

  // Forms
  [...warnForClass('btn-check', { link: 'https://web.unified-design-system.orange.com/docs/components/buttons' })],
  [...warnForClass('col-form-label(-[a-z]{1,2})?')],
  [...warnForClass('form-check', { link: 'https://web.unified-design-system.orange.com/docs/components/checkbox' })],
  [...warnForClass('form-control', { link: 'https://web.unified-design-system.orange.com/docs/components/text-input' })],
  [...warnForClass('form-select', { link: 'https://web.unified-design-system.orange.com/docs/components/select-input' })],
  [...warnForClass('form-switch', { link: 'https://web.unified-design-system.orange.com/docs/components/switch' })],
  [...warnForClass('form-(floating|text)')],
  [...warnForClass('input-group', { link: 'https://web.unified-design-system.orange.com/docs/components/text-input' })]
]
