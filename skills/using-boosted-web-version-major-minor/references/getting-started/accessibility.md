# Accessibility

Boosted's component documentation includes accessibility guidance alongside examples. Use the component's documented structure and behavior, then verify the surrounding page still provides accessible names, labels, focus, and status communication.

- Use semantic elements for their intended purpose: buttons for actions and links for navigation.
- Give form controls programmatically associated labels. Keep instructions and validation messages available to assistive technology.
- Preserve visible keyboard focus and the documented keyboard behavior of interactive components.
- Do not communicate state through color alone. Verify text and controls remain perceivable in the selected color mode.
- For overlays and disclosure controls, use Boosted's documented plugin and attributes so expanded state, focus, and dismissal stay synchronized.
- Add ARIA only when native HTML and the component's documented markup do not already provide the required semantics.
- Do not use the inherited Bootstrap button variants `btn-warning`, `btn-info`, `btn-light`, or `btn-dark` in Orange-branded interfaces; Boosted's button page marks these as incompatible with Orange design specifications.

Read the [Boosted accessibility guide](https://boosted.orange.com/docs/5.3/getting-started/accessibility/) and the specific component's accessibility section before changing interactive or form markup.
