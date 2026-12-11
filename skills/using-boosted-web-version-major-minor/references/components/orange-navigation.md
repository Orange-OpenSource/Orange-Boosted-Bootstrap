# Orange navigation

Boosted has both the standard Bootstrap-based [navbar](https://boosted.orange.com/docs/5.3/components/navbar/) and an Orange-specific [Orange navbar](https://boosted.orange.com/docs/5.3/components/orange-navbar/). Check which pattern the page requires before composing navigation.

The Orange navbar is a responsive `<header>` that contains navigation elements:

- An optional supra bar above the global header.
- A required global header.
- An optional navigation-under bar below the global header.

The component is intended to sit at the top of the page. Its `.navbar-expand{-sm|-md|-lg|-xl|-xxl}` breakpoint controls when navigation bars display and when global header content collapses behind the menu button. The documented behavior can also be combined with `.fixed-top` or `.sticky-top` on the header.

Use the page's full examples and behavior sections for logos, search, mode selectors, menus, and responsive states. Do not substitute OUDS header markup or infer the Boosted structure from the generic `.navbar` examples.

For in-page or section navigation, consult the separate [local navigation](https://boosted.orange.com/docs/5.3/components/local-navigation/) guide.
