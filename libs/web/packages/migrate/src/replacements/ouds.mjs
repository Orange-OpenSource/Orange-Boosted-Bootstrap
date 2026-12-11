import { warnForClass } from '../utils/warnings.mjs'
import { getBreakpointsReplacement } from './common.mjs'

const breakpoints = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl', '2xl', '3xl']

export const oudsReplacements = [
  // Breakpoints
  ...breakpoints.map(bp => [...getBreakpointsReplacement(bp)]),
  ...breakpoints.map(bp => [`offcanvas-${bp}`, `${bp}:offcanvas`]),
  ...breakpoints.map(bp => [`col-${bp}`, `${bp}:col`]),
  ...breakpoints.map(bp => [`table-responsive-${bp}`, `${bp}:table-responsive`]),
  ...breakpoints.map(bp => [`navbar-expand-${bp}`, `${bp}:navbar-expand`]),
  ...breakpoints.map(bp => [`list-group-horizontal-${bp}`, `${bp}:list-group-horizontal`]),

  // Clearfix
  ['clearfix', 'd-flow-root'],

  // Interactions
  ['pe-auto', 'pointer-events-auto'],

  // Shadow
  ['shadow-default', 'shadow-elevated'],

  // Ratio
  [...warnForClass('ratio')],

  // Components
  // Badge
  ['badge-disabled', 'disabled'],

  // Link
  [...warnForClass('back')],
  ['colored-bg', 'link-on-colored-bg'],

  // Form
  [
    ...warnForClass('was-validated', {
      message: 'The form using class \'{class}\' in {file} needs to be updated to use the new form validation style.'
    })
  ],

  ...['radio-button-item', 'radio-button-standalone'].map(className => warnForClass(className, {
    message: 'Review manual radio validation for \'{class}\' in {file}: move aria-invalid and the shared error aria-describedby, if present, from radio inputs to a named parent with role="radiogroup". Group structure must be updated manually.',
    link: 'https://web.unified-design-system.orange.com/docs/components/radio-buttons#invalid'
  })),

  // Modals
  [...warnForClass('modal', {
    message: 'The modal in {file} needs to be updated to use the new modal dialog or fullscreen dialog component.'
  })]
]
