// NOTICE!!! Initially embedded in our docs this JavaScript
// file contains elements that can help you create reproducible
// use cases in StackBlitz for instance.
// In a real project please adapt this content to your needs.
// ++++++++++++++++++++++++++++++++++++++++++

/*
 * JavaScript for Bootstrap's docs (https://getbootstrap.com/)
 * Copyright 2011-2026 The Bootstrap Authors
 * Licensed under the Creative Commons Attribution 3.0 Unported License.
 * For details, see https://creativecommons.org/licenses/by/3.0/.
 */

/* global oudsWeb: false */

export default () => {
  // storybook-start overview
  // --------
  // Tooltips
  // --------
  // Instantiate all tooltips in a docs or StackBlitz
  // storybook-start tooltips
  document.querySelectorAll('[data-bs-toggle="tooltip"]')
    .forEach(tooltip => {
      new oudsWeb.Tooltip(tooltip)
    })
  // storybook-end tooltips

  // --------
  // Popovers
  // --------
  // Instantiate all popovers in docs or StackBlitz
  // storybook-start popovers
  document.querySelectorAll('[data-bs-toggle="popover"]')
    .forEach(popover => {
      new oudsWeb.Popover(popover)
    })
  // storybook-end popovers
  // storybook-end overview

  // -------------------------------
  // Toasts
  // -------------------------------
  // Used by 'Placement' example in docs or StackBlitz
  // storybook-start toasts
  if (document.getElementById('toastPlacement')) {
    document.getElementById('selectToastPlacement').addEventListener('change', function () {
      if (!document.getElementById('toastPlacement').dataset.originalClass) {
        document.getElementById('toastPlacement').dataset.originalClass = document.getElementById('toastPlacement').className
      }

      document.getElementById('toastPlacement').className = `${document.getElementById('toastPlacement').dataset.originalClass} ${this.value}`
    })
  }

  // Instantiate all toasts in docs pages only
  document.querySelectorAll('.bd-example .toast')
    .forEach(toastNode => {
      const toast = new oudsWeb.Toast(toastNode, {
        autohide: false
      })

      toast.show()
    })

  // Instantiate all toasts in docs pages only
  // js-docs-start live-toast
  if (document.getElementById('liveToastBtn')) {
    document.getElementById('liveToastBtn').addEventListener('click', () => {
      oudsWeb.Toast.getOrCreateInstance(document.getElementById('liveToast')).show()
    })
  }
  // js-docs-end live-toast
  // storybook-end toasts

  // -------------------------------
  // Alerts
  // -------------------------------
  // Used in 'Show live alert' example in docs or StackBlitz

  // OUDS mod: adapted innerHTML to have the icon and so added a parameter within `appendAlert()` and a tooltip on `.btn-close`
  // storybook-start alerts
  // js-docs-start live-alert
  function appendAlert(message, type, typeVisuallyHidden) {
    const wrapper = document.createElement('div')
    wrapper.innerHTML = [
      `<div class="alert alert-message alert-${type}" ${type === 'negative' ? 'role="alert"' : ''}>`,
      '  <div class="alert-icon">',
      `    <p class="visually-hidden">${typeVisuallyHidden} alert</p>`,
      '  </div>',
      '  <div class="alert-container">',
      '    <div class= "alert-text-container">',
      `      <h5 class="alert-label">${message}</h5>`,
      '      <p>This is a small paragraph.</p>',
      '    </div>',
      '  </div>',
      '  <div class="alert-action-container">',
      '    <div class="alert-close-container">',
      '      <button class="btn-close" data-bs-dismiss="alert">',
      `        <span class="visually-hidden">Close ${type} alert</span>`,
      '      </button>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('')

    document.getElementById('liveAlertPlaceholder').append(wrapper.firstChild)
  }

  if (document.getElementById('liveAlertBtn')) {
    const functionalArray = ['positive', 'negative', 'info', 'warning']
    document.getElementById('liveAlertBtn').addEventListener('click', () => {
      const type = functionalArray[Math.floor(Math.random() * functionalArray.length)]
      appendAlert(`Nice, you triggered this ${type} alert message!`, type, type)
    })
  }
  // js-docs-end live-alert
  // storybook-end alerts

  // --------
  // Carousels
  // --------
  // Instantiate all non-autoplaying carousels in docs or StackBlitz
  // storybook-start carousel
  document.querySelectorAll('.carousel:not([data-bs-ride="carousel"])')
    .forEach(carousel => {
      oudsWeb.Carousel.getOrCreateInstance(carousel)
    })
  // storybook-end carousel

  // -------------------------------
  // Checks & Radios
  // -------------------------------
  // Indeterminate checkbox example in docs and StackBlitz
  // storybook-start checksradios
  document.querySelectorAll('.bd-example-indeterminate [type="checkbox"]')
    .forEach(checkbox => {
      if (checkbox.id.includes('Indeterminate')) {
        checkbox.indeterminate = true
      }
    })
  // storybook-end checksradios

  // -------------------------------
  // Links
  // -------------------------------
  // Disable empty links in docs examples only
  document.querySelectorAll('.bd-content [href="#"]')
    .forEach(link => {
      link.addEventListener('click', event => {
        event.preventDefault()
      })
    })

  // -------------------------------
  // Modal
  // -------------------------------
  // Modal 'JS' example in docs
  if (document.getElementById('modalDialogJs')) {
    // js-docs-start modal-js
    const dialog = document.getElementById('modalDialogJs')
    const openingButton = document.querySelector('[data-open-modal="modalDialogJs"]')
    const closeButton = document.querySelector('[data-close-modal="modalDialogJs"]')

    openingButton.addEventListener('click', () => {
      dialog.showModal()
    })

    closeButton.addEventListener('click', () => {
      dialog.close()
    })

    // this is necessary for "light dismiss" (closing dialog on backdrop click)
    dialog.addEventListener('click', event => {
      if (event.target === event.currentTarget) {
        dialog.close()
      }
    })
    // js-docs-end modal-js
  }

  // -------------------------------
  // Offcanvas
  // -------------------------------
  // 'Offcanvas components' example in docs only
  // storybook-start offcanvas
  document.querySelectorAll('.bd-example-offcanvas .offcanvas')
    .forEach(offcanvas => {
      offcanvas.addEventListener('show.bs.offcanvas', event => {
        event.preventDefault()
      }, false)
    })
  // storybook-end offcanvas

  // -------------------------------
  // Skeletons
  // -------------------------------
  // First example
  if (document.querySelector('.bd-skeleton-replace')) {
  // js-docs-start skeleton-first-example
    const skeletonToReplace = document.querySelector('.bd-skeleton-replace')
    const originalContent = skeletonToReplace.innerHTML

    function replaceSkeleton() {
      setTimeout(() => {
        skeletonToReplace.innerHTML = `<div class="d-flex gap-medium mb-medium">
          <img class="flex-shrink-0 w-50 ratio-1x1 object-fit-cover" src="https://placecats.com/500/500" alt="" />
          <div class="flex-grow-1 d-flex flex-column">
            <h4 class="h1">Placeholder title</h4>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nec risus et risus consectetur dignissim volutpat ut lorem. Aenean posuere elementum massa, ac elementum magna auctor quis. Aliquam erat volutpat. Ut quam turpis, interdum non ex at, imperdiet ornare mi.</p>
          </div>
        </div>
        <button class="btn btn-default" onclick="window.relaunchAnim()">Relaunch animation</button>
        <p class="visually-hidden" role="alert">Content loaded.</p>`
      }, 8000)
    }

    document.addEventListener('DOMContentLoaded', () => {
      replaceSkeleton()
    })

    window.relaunchAnim = () => {
      skeletonToReplace.innerHTML = originalContent
      replaceSkeleton()
    }
    // js-docs-end skeleton-first-example

    // Second example
    // js-docs-start skeleton-second-example
    const skeletonToReplace2 = document.querySelector('.bd-skeleton-replace2')

    function removeSkeletons() {
      setTimeout(() => {
        skeletonToReplace2.firstElementChild.removeAttribute('inert')
        skeletonToReplace2.firstElementChild.setAttribute('aria-busy', 'false')
        skeletonToReplace2.lastElementChild.textContent = 'Form loaded.'
      }, 8000)
    }

    document.addEventListener('DOMContentLoaded', () => {
      removeSkeletons()
    })

    window.relaunchAnim2 = () => {
      skeletonToReplace2.firstElementChild.setAttribute('inert', '')
      skeletonToReplace2.firstElementChild.setAttribute('aria-busy', 'true')
      skeletonToReplace2.lastElementChild.textContent = 'Loading form ...'
      removeSkeletons()
    }
    // js-docs-end skeleton-second-example
  }

  // Polyfill for accordion name attribute support

  // js-docs-start accordion-name-polyfill
  // Add support for the `name` attribute on HTMLDetailsElement for accordion-like behavior
  if (!('name' in HTMLDetailsElement.prototype)) {
    const observer = new MutationObserver(mutations => {
      // Process the latest openings first so they take precedence over earlier ones.
      const processedNames = new Set()
      for (const mutation of mutations.reverse()) {
        const { target } = mutation
        if (!(target instanceof HTMLDetailsElement) || mutation.oldValue !== null || !document.contains(target)) {
          continue
        }

        const name = target.getAttribute('name')
        if (!name || processedNames.has(name)) {
          continue
        }

        processedNames.add(name)
        for (const other of document.querySelectorAll(`details[name="${CSS.escape(name)}"][open]`)) {
          if (other !== target) {
            other.open = false
          }
        }
      }
    })
    observer.observe(document, {
      attributes: true,
      attributeFilter: ['open'],
      attributeOldValue: true,
      subtree: true
    })
  }
  // js-docs-end accordion-name-polyfill

  // -------------------------------
  // Show password live example
  // -------------------------------
  // Used by 'password input' live example in docs or StackBlitz
  // storybook-start password-input
  // js-docs-start live-show-password
  // Toggle password visibility
  const togglePasswordButton = document.querySelector('#liveShowPasswordExample #togglePassword')
  if (togglePasswordButton) {
    const passwordInput = document.querySelector('#liveShowPasswordExample #liveInputPassword')
    const iconUse = togglePasswordButton.querySelector('use')
    const buttonLabel = togglePasswordButton.querySelector('.visually-hidden')

    togglePasswordButton.addEventListener('click', event => {
      event.preventDefault()

      // Toggle the type attribute to make the password visible or hidden
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password'
      passwordInput.setAttribute('type', type)

      // Toggle the aria-pressed attribute, the button's label and the icon to reflect the change in state
      if (type === 'text') {
        togglePasswordButton.setAttribute('aria-pressed', 'true')
        buttonLabel.textContent = 'Hide password'
        iconUse.setAttribute('xlink:href', iconUse.getAttribute('xlink:href').replace('accessibility-vision', 'hide'))
      } else {
        togglePasswordButton.setAttribute('aria-pressed', 'false')
        buttonLabel.textContent = 'Show password'
        iconUse.setAttribute('xlink:href', iconUse.getAttribute('xlink:href').replace('hide', 'accessibility-vision'))
      }
    })
  }
  // js-docs-end live-show-password
  // storybook-end password-input

  // -------------------------------
  // Table
  // -------------------------------
  // Indeterminate checkbox in table example in docs and StackBlitz
  // storybook-start table
  // js-docs-start live-row-selection-checkboxes
  // Manage checkboxes states: select/deselect all rows, update header checkbox state, update data-bs-theme on selected rows
  const tableSelectAll = document.querySelector('#tableWithCheckboxes #tableSelectAll')
  const allCheckboxes = document.querySelectorAll('#tableWithCheckboxes tbody input[type="checkbox"]')

  function updateSelectAllState() {
    const checkedCheckboxes = document.querySelectorAll('#tableWithCheckboxes tbody input[type="checkbox"]:checked')

    if (checkedCheckboxes.length === 0) {
      // None are checked
      tableSelectAll.checked = false
      tableSelectAll.indeterminate = false
    } else if (checkedCheckboxes.length === allCheckboxes.length) {
      // All are checked
      tableSelectAll.checked = true
      tableSelectAll.indeterminate = false
    } else {
      // Some are checked
      tableSelectAll.checked = false
      tableSelectAll.indeterminate = true
    }
  }

  function updateSelectedRows() {
    const selectedRows = document.querySelectorAll('#tableWithCheckboxes tbody tr:has(input[type="checkbox"]:checked)')

    if (selectedRows.length >= 1) {
      selectedRows.forEach(row => row.setAttribute('data-bs-theme', 'dark'))
    }

    const unselectedRows = document.querySelectorAll('#tableWithCheckboxes tbody tr:has(input[type="checkbox"]:not(:checked))')
    if (unselectedRows.length >= 1) {
      unselectedRows.forEach(row => row.removeAttribute('data-bs-theme'))
    }

    updateSelectAllState()
  }

  if (tableSelectAll) {
    tableSelectAll.addEventListener('change', event => {
      allCheckboxes.forEach(checkbox => {
        checkbox.checked = event.target.checked
      })
      updateSelectedRows()
    })

    // Add change listener to all row checkboxes
    allCheckboxes.forEach(checkbox => {
      checkbox.addEventListener('change', updateSelectedRows)
    })

    // Initialize the state on load
    updateSelectAllState()
  }
  // js-docs-end live-row-selection-checkboxes

  // js-docs-start live-row-selection-radios
  // Manage radio buttons states: update data-bs-theme on selected row
  const allRadios = document.querySelectorAll('#tableWithRadios tbody input[type="radio"]')
  // Add change listener to all row radios
  allRadios.forEach(radio => {
    radio.addEventListener('change', event => {
      const selectedRow = event.target.closest('tr')
      const allRows = document.querySelectorAll('#tableWithRadios tbody tr')

      // Remove data-bs-theme from all rows
      allRows.forEach(row => row.removeAttribute('data-bs-theme'))

      // Add data-bs-theme="dark" to the selected row
      if (selectedRow) {
        selectedRow.setAttribute('data-bs-theme', 'dark')
      }
    })
  })
  // js-docs-end live-row-selection-radios
  // storybook-end table
}
