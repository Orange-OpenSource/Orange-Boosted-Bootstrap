# Buttons

Boosted's base `.btn` class is intended to be combined with a documented variant. The [Boosted 5.3 button guide](https://boosted.orange.com/docs/5.3/components/buttons/) lists variants, icon use, icon-only buttons, sizes, disabled states, links, and the button plugin.

The documented semantic variants include `btn-primary`, `btn-secondary`, `btn-success`, `btn-danger`, and `btn-link`. The page warns that inherited `btn-warning`, `btn-info`, `btn-light`, and `btn-dark` variants are incompatible with Orange design specifications; do not generate those variants for Orange-branded interfaces.

When choosing an element, use `<button>` for an action and `<a>` for navigation. A disabled-looking link is not automatically disabled; follow the guide's link functionality caveat and preserve keyboard expectations. For icon-only buttons, provide the accessible name required by the documented pattern.

Do not use OUDS button names (`btn-strong`, `btn-brand`, `btn-minimal`, `btn-negative`) in Boosted 5.3 markup.
