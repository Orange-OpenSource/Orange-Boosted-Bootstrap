import type { ComponentCardData } from '@components/shortcodes/ComponentCard.astro'
import { getConfig } from '@libs/config'
import { getVersionedDocsPath } from '@libs/path'

export const componentsDetails: ComponentCardData[] = [
  {
    name: 'Accordion card item',
    slug: 'accordion-card-item',
    link: 'accordions#accordion-card-item',
    category: 'Content display',
    snippet: `
      <details class="item item-accordion w-75">
        <summary class="item-container item-interactive">
          <span class="item-content">
            <span class="item-text-container">
              <span class="item-label">Label</span>
            </span>
          </span>
        </summary>
      </details>`
  },
  {
    name: 'Accordion faq',
    slug: 'accordion-faq',
    link: 'accordions#accordion-faq',
    category: 'Content display',
    snippet: `
      <div class="item-list item-accordion-faq w-75">
        <details class="item item-accordion">
          <summary class="item-container item-interactive">
            <span class="item-content">
              <span class="item-text-container">
                <span class="item-label">Label</span>
              </span>
            </span>
          </summary>
        </details>
      </div>`
  },
  {
    name: 'Accordion list item',
    slug: 'accordion-list-item',
    link: 'accordions#accordion-list-item',
    category: 'Content display',
    snippet: `
      <div class="item-list w-75">
        <details class="item item-accordion" name="accordionExample">
          <summary class="item-container item-interactive">
            <span class="item-content">
              <span class="item-text-container">
                <span class="item-label">Label</span>
              </span>
            </span>
          </summary>
        </details>
        <details class="item item-accordion" name="accordionExample">
          <summary class="item-container item-interactive">
            <span class="item-content">
              <span class="item-text-container">
                <span class="item-label">Label</span>
              </span>
            </span>
          </summary>
        </details>
      </div>`
  },
  {
    name: 'Alert message',
    slug: 'alert-message',
    link: 'alerts#alert-message',
    category: 'Dialog',
    snippet: `
      <div class="alert alert-message alert-negative w-75">
        <div class="alert-icon"></div>
        <div class="alert-container">
          <div class="alert-text-container">
            <p class="alert-label">Label</p>
          </div>
        </div>
      </div>`
  },
  {
    name: 'Assistant button',
    slug: 'assistant-button',
    link: 'buttons#assistant-button',
    category: 'Assistant',
    snippet: `<button type="button" class="btn btn-assistant">Label</button>`
  },
  {
    name: 'Assistant icon',
    category: 'Assistant',
    slug: 'assistant-icon',
    link: 'icons#assistant-icon',
    snippet: `<button type="button" class="icon-assistant"><span class="visually-hidden">Assistant icon</span></button>`
  },
  {
    name: 'Badge',
    link: 'badges#badge',
    category: 'Indicator',
    snippet: `<p class="badge"><span class="visually-hidden">Warning</span></p>`
  },
  {
    name: 'Badge - Count',
    slug: 'badge-count',
    link: 'badges#badge---count',
    category: 'Indicator',
    snippet: `<p class="badge badge-count">1<span class="visually-hidden">error</span></p>`
  },
  {
    name: 'Badge - Icon',
    slug: 'badge-icon',
    link: 'badges#badge---icon',
    category: 'Indicator',
    snippet: `
      <p class="badge">
        <span class="badge-status-icon"></span>
        <span class="visually-hidden">Beware</span>
      </p>`
  },
  {
    name: 'Body',
    link: 'typography#body',
    category: 'Content display',
    snippet: `
      <p class="mb-none">
        Body
      </p>`
  },
  {
    name: 'Breadcrumb',
    category: 'Navigation',
    snippet: `
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><a href="#" title="Label">Label</a></li>
        <li class="breadcrumb-item active"><span title="Label">Label</span></li>
      </ol>`
  },
  {
    name: 'Bullet list',
    slug: 'bullet-list',
    category: 'Content display',
    snippet: `
      <ul class="bullet-list" style="margin-inline-start: calc(-1 * var(--bs-bullet-list-icon-container-width))">
        <li>Label</li>
      </ul>`
  },
  {
    name: 'Button',
    link: 'buttons',
    category: 'Actions',
    snippet: `<button type="button" class="btn btn-default">Label</button>`
  },
  {
    name: 'Categorical tag',
    slug: 'categorical-tag',
    link: 'tags#categorical-tag',
    category: 'Indicator',
    snippet: `<p class="tag tag-categorical-1">Label</p>`
  },
  {
    name: 'Checkbox',
    slug: 'checkbox',
    link: 'checkboxes#checkbox',
    category: 'Control',
    snippet: `
      <label class="checkbox-standalone">
        <input class="control-item-indicator" type="checkbox" id="checkbox[[id_prefix]]" checked tabindex="-1" />
        <span class="visually-hidden">Checkbox</span>
      </label>
    `
  },
  {
    name: 'Checkbox item',
    slug: 'checkbox-item',
    link: 'checkboxes#checkbox-item',
    category: 'Control',
    snippet: `
      <div class="checkbox-item" style="min-width: unset">
        <div class="control-item-assets-container">
          <input class="control-item-indicator" type="checkbox" value="" id="checkboxItem[[id_prefix]]" checked />
        </div>
        <div class="control-item-text-container">
          <label class="control-item-label" for="checkboxItem[[id_prefix]]">Label</label>
        </div>
      </div>`
  },
  {
    name: 'Code',
    link: 'typography#code',
    category: 'Content display',
    snippet: `
      <code>
        Code
      </code>`
  },
  {
    name: 'Display',
    link: 'typography#display',
    category: 'Content display',
    snippet: `
      <h1 class="display-small mb-none">
        Display
      </h1>`
  },
  {
    name: 'Divider',
    category: 'Layout',
    snippet: `<hr class="w-50" />`
  },
  {
    name: 'Dropdown',
    slug: 'dropdown',
    link: 'dropdown',
    category: 'Actions',
    snippet: `
      <ul class="dropdown-menu d-block">
        <li><a class="dropdown-item active" href="#">Label</a></li>
        <li><a class="dropdown-item" href="#">Label</a></li>
      </ul>`
  },
  {
    name: 'Expand button',
    slug: 'expand-button',
    link: 'buttons#expand-button',
    category: 'Actions',
    snippet: `
      <div class="dropdown">
        <button class="btn btn-default btn-expand" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          Label
        </button>
      </div>`
  },
  {
    name: 'Expand link',
    slug: 'expand-link',
    link: 'links#expand-link',
    category: 'Navigation',
    snippet: `
      <div class="dropdown">
        <button class="link link-expand" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          Label
        </button>
      </div>`
  },
  {
    name: 'Filter chip',
    slug: 'filter-chip',
    link: 'chips#filter-chip',
    category: 'Control',
    snippet: `
      <ul class="chips-container">
        <li class="chip chip-filter">
          <input type="checkbox" id="filterChip[[id_prefix]]" checked />
          <label class="chip-interactive" for="filterChip[[id_prefix]]">
            Label
          </label>
        </li>
      </ul>`
  },
  {
    name: 'Footer',
    category: 'Navigation',
    snippet: `
      <footer class="footer navbar w-75" data-bs-theme="dark">
        <h2 class="visually-hidden">Sitemap &amp; information</h2>
        <div class="container-fluid container-max-width footer-nav px-small 2xl:py-small lg:d-none sm:d-none md:d-block">
          <nav class="accordion">
            <div class="row">
              <div class="footer-column">
                <h3 class="accordion-header footer-heading">
                  <button class="accordion-button collapsed container-fluid container-max-width px-none md:d-none" type="button">Label</button>
                  <span class="d-none md:d-flex">Label</span>
                </h3>
                <div class="container-fluid container-max-width accordion-collapse collapse">
                  <ul class="navbar-nav ps-large md:ps-none">
                    <li><a class="nav-link" href="#">Label</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </nav>
        </div>
        <div class="border-bottom border-thin border-default lg:d-none sm:d-none md:d-block"></div>
        <div class="container-fluid container-max-width footer-terms px-small">
          <ul class="navbar-nav md:gap-large">
            <li>© Label</li>
            <li><a class="nav-link" href="#">Label</a></li>
          </ul>
        </div>
      </footer>`
  },
  {
    name: 'Fullscreen dialog',
    slug: 'fullscreen-dialog-web',
    link: 'modals#fullscreen-dialog',
    category: 'Dialog',
    snippet: `
      <dialog class="modal-base modal-fullscreen-dialog position-relative h-100 w-100" open style="transition: unset">
        <div class="modal-header 2xl:ps-xlarge">
          <h3 class="modal-title">Title</h3>
          <button type="button" class="btn btn-close">
            <span class="visually-hidden">Close</span>
          </button>
        </div>
      </dialog>`
  },
  {
    name: 'Header',
    category: 'Navigation',
    snippet: `
      <header class="header-minimized w-75">
        <nav class="navbar lg:navbar-expand">
          <div class="container-fluid container-max-width px-small">
            <div class="navbar-brand me-auto lg:me-xlarge">
              <a class="stretched-link" href="#">
                <img src="${getVersionedDocsPath(`/assets/brand/${getConfig().brand}-logo.svg`)}" width="50" height="50" alt="" loading="lazy">
              </a>
              <h1 class="title">Label</h1>
            </div>
            <button class="navbar-toggler collapsed" type="button">
              <span class="navbar-toggler-icon"></span>
            </button>
          </div>
        </nav>
        <nav class="navbar lg:navbar-expand">
          <div class="container-fluid container-max-width px-small">
            <div class="navbar-collapse collapse m-none">
              <ul class="navbar-nav">
                <li class="nav-item"><a class="nav-link" href="#">Label</a></li>
              </ul>
            </div>
          </div>
        </nav>
      </header>`
  },
  {
    name: 'Heading',
    link: 'typography#heading',
    category: 'Content display',
    snippet: `
      <h2 class="hl-marker mb-none">
        Heading
      </h2>`
  },
  {
    name: 'Inline alert',
    slug: 'inline-alert',
    link: 'alerts#inline-alert',
    category: 'Dialog',
    snippet: `
      <div class="alert alert-info">
        <div class="alert-icon"></div>
        <p class="alert-label">Label</p>
      </div>`
  },
  {
    name: 'Input tag',
    slug: 'input-tag',
    link: 'tags#input-tag',
    category: 'Indicator',
    snippet: `<button type="button" class="tag tag-input">Label</button>`
  },
  {
    name: 'Interactive icon',
    slug: 'interactive-icon',
    category: 'Actions',
    link: 'icons#interactive-icon',
    snippet: `
      <button type="button" class="icon-interactive">
        <span class="visually-hidden">Interactive icon</span>
        <svg aria-hidden="true">
          <use xlink:href="${getVersionedDocsPath('/assets/img/ouds-web-sprite.svg#heart-empty')}"/>
        </svg>
      </button>`
  },
  {
    name: 'Label',
    link: 'typography#label',
    category: 'Content display',
    snippet: `
      <p class="label-large mb-none">
        Label
      </p>`
  },
  {
    name: 'Linear progress indicator',
    slug: 'linear-progress-indicator',
    link: 'progress-indicator#linear-progress-indicator',
    category: 'Indicator',
    snippet: `
      <div class="progress w-75">
        <progress class="progress-bar" value="40" max="100" aria-label="Linear progress indicator"></progress>
      </div>`
  },
  {
    name: 'Link',
    link: 'links',
    category: 'Navigation',
    snippet: `<a class="link" href="#">Label</a>`
  },
  {
    name: 'Modal dialog',
    slug: 'modal-dialog-web',
    link: 'modals#modal-dialog',
    category: 'Dialog',
    snippet: `
      <dialog class="modal-base modal-dialog w-75 h-75 position-relative" open style="transition: unset">
        <div class="modal-header 2xl:ps-large">
          <h3 class="modal-title">Title</h3>
          <button type="button" class="btn btn-close">
            <span class="visually-hidden">Close</span>
          </button>
        </div>
      </dialog>`
  },
  {
    name: 'Navigation card item',
    slug: 'navigation-card-item',
    link: 'items#navigation-card-item',
    category: 'Control',
    snippet: `
      <div class="item item-navigation w-75">
        <div class="item-container">
          <div class="item-content">
            <div class="item-text-container">
              <a href="#" class="item-label item-interactive">Label</a>
            </div>
          </div>
        </div>
      </div>`
  },
  {
    name: 'Navigation list item',
    slug: 'navigation-list-item',
    link: 'items#navigation-list-item',
    category: 'Control',
    snippet: `
      <ul class="item-list w-75">
        <li class="item item-navigation">
          <div class="item-container">
            <div class="item-content">
              <div class="item-text-container">
                <a href="#" class="item-label item-interactive">Label</a>
              </div>
            </div>
          </div>
        </li>
      </ul>`
  },
  {
    name: 'Navigation button',
    slug: 'navigation-button',
    link: 'buttons#navigation-button',
    category: 'Actions',
    snippet: `<a class="btn btn-next btn-default" href="#">Next</a>`
  },
  {
    name: 'Password input',
    slug: 'password-input',
    category: 'Control',
    snippet: `
      <form class="w-75">
        <div class="text-input">
          <div class="text-input-container" style="min-width: unset">
            <label for="passwordInput[[id_prefix]]">Label</label>
            <div class="input-container">
              <input type="password" id="passwordInput[[id_prefix]]" class="text-input-field" placeholder=" " value="xxxxxx">
            </div>
            <button class="btn btn-minimal btn-icon" type="button" aria-pressed="false">
              <svg aria-hidden="true">
                <use xlink:href="${getVersionedDocsPath('/assets/img/ouds-web-sprite.svg#accessibility-vision')}"/>
              </svg>
              <span class="visually-hidden">Show password</span>
            </button>
          </div>
        </div>
      </form>` // form element is used here to prevent the browser from asking to save the password when leaving the page
  },
  {
    name: 'Radio button',
    slug: 'radio-button',
    link: 'radio-buttons#radio-button',
    category: 'Control',
    snippet: `
      <label class="radio-button-standalone">
        <input class="control-item-indicator" type="radio" value="" id="radio[[id_prefix]]" checked />
        <span class="visually-hidden">Radio button</span>
      </label>`
  },
  {
    name: 'Radio button item',
    slug: 'radio-button-item',
    link: 'radio-buttons#radio-button-item',
    category: 'Control',
    snippet: `
      <div class="radio-button-item" style="min-width: unset">
        <div class="control-item-assets-container">
          <input class="control-item-indicator" type="radio" value="" id="radioItem[[id_prefix]]" name="radio[[id_prefix]]" checked />
        </div>
        <div class="control-item-text-container">
          <label class="control-item-label" for="radioItem[[id_prefix]]">Label</label>
        </div>
      </div>`
  },
  {
    name: 'Select input',
    slug: 'select-input',
    category: 'Control',
    snippet: `
      <div class="select-input w-75">
        <div class="select-input-container">
          <label for="select[[id_prefix]]">Label</label>
          <select class="select-input-field" id="select[[id_prefix]]">
            <option value="" disabled selected></option>
            <option value="1">One</option>
          </select>
        </div>
      </div>`
  },
  {
    name: 'Skeleton',
    category: 'Indicator',
    snippet: `<div class="skeleton w-75 h-75"></div>`
  },
  {
    name: 'Suggestion chip',
    slug: 'suggestion-chip',
    link: 'chips#suggestion-chip',
    category: 'Control',
    snippet: `
      <ul class="chips-container">
        <li class="chip chip-suggestion">
          <button class="chip-interactive">
            Label
          </button>
        </li>
      </ul>`
  },
  {
    name: 'Static card item',
    slug: 'static-card-item',
    link: 'items#static-card-item',
    category: 'Control',
    snippet: `
      <div class="item w-75">
        <div class="item-container">
          <div class="item-content">
            <div class="item-text-container">
              <p class="item-label">Label</p>
            </div>
          </div>
        </div>
      </div>`
  },
  {
    name: 'Static list item',
    slug: 'static-list-item',
    link: 'items#static-list-item',
    category: 'Control',
    snippet: `
      <ul class="item-list w-75">
        <li class="item">
          <div class="item-container">
            <div class="item-content">
              <div class="item-text-container">
                <p class="item-label">Label</p>
              </div>
            </div>
          </div>
        </li>
      </ul>`
  },
  {
    name: 'Switch',
    slug: 'switch',
    link: 'switches#switch',
    category: 'Control',
    snippet: `
      <label class="switch-standalone">
        <input class="control-item-indicator" type="checkbox" role="switch" value="" id="switch[[id_prefix]]" />
        <span class="visually-hidden">Switch</span>
      </label>`
  },
  {
    name: 'Switch item',
    slug: 'switch-item',
    link: 'switches#switch-item',
    category: 'Control',
    snippet: `
      <div class="switch-item" style="min-width: unset">
        <div class="control-item-assets-container">
          <input class="control-item-indicator" type="checkbox" role="switch" value="" id="switchItem[[id_prefix]]" checked />
        </div>
        <div class="control-item-text-container">
          <label class="control-item-label" for="switchItem[[id_prefix]]">Label</label>
        </div>
      </div>`
  },
  {
    name: 'Table',
    category: 'Content display',
    snippet: `
      <table class="table w-75 mb-none">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">First</th>
            <th scope="col">Second</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">1</th>
            <td>Cell</td>
            <td>Cell</td>
          </tr>
        </tbody>
      </table>`
  },
  {
    name: 'Tag',
    link: 'tags#tag',
    category: 'Indicator',
    snippet: `
      <p class="tag tag-info">
        <span class="tag-status-icon"></span>
        Label
      </p>`
  },
  {
    name: 'Text area',
    slug: 'text-area',
    category: 'Control',
    snippet: `
      <div class="text-area w-75 h-75">
        <div class="text-area-container h-100">
          <label for="exampleTextArea[[id_prefix]]">Label</label>
          <textarea class="text-area-field h-100" id="exampleTextArea[[id_prefix]]" style="min-height: unset"></textarea>
        </div>
      </div>`
  },
  {
    name: 'Text input',
    slug: 'text-input',
    category: 'Control',
    snippet: `
      <div class="text-input w-75">
        <div class="text-input-container" style="min-width: unset">
          <label for="exampleTextInputWithPlaceholder[[id_prefix]]">Label</label>
          <input type="email" class="text-input-field" id="exampleTextInputWithPlaceholder[[id_prefix]]" placeholder=" ">
        </div>
      </div>`
  }
]
