---
name: layout-spacing
description: Implementation rules for flexbox, grid, gaps, sticky elements, stacking and overflow with real content. Use when you build a page layout or a component, or when something overflows, overlaps or doesn't stick.
---

# Layout and spacing

Test with the longest real content you can find. Most layout bugs are sizes that content was never allowed to go below.

## Rules

- [layout-spacing.flex-min-width] Set `min-width: 0` on a flex item that has to shrink below its content, because its automatic minimum is the size of the content. Source: https://www.w3.org/TR/css-flexbox-1/ verified: 2026-12
- [layout-spacing.grid-fr-minimum] Write `minmax(0, 1fr)` instead of `1fr` for equal grid columns with long content: a plain `1fr` means `minmax(auto, 1fr)`. Source: https://www.w3.org/TR/css-grid-2/ verified: 2026-12
- [layout-spacing.gap] Space siblings in flex and grid containers with `gap` instead of margins on the children. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap verified: 2026-12
- [layout-spacing.logical-sides] Use `margin-inline`, `padding-inline` and their relatives, so that spacing follows the writing direction. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-inline verified: 2026-12
- [layout-spacing.container-query] Let a reusable component react to its container with `container-type: inline-size` and `@container`, not to the window. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries verified: 2026-12
- [layout-spacing.visual-order] Don't use `order` to change the sequence of content: it moves things on the screen but not in the logical or tab order. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/order verified: 2026-12
- [layout-spacing.sticky-overflow] If `position: sticky` does nothing, look for an ancestor with `overflow: hidden`, `auto` or `scroll`: the element sticks to that one. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position verified: 2026-12
- [layout-spacing.isolate] Put `isolation: isolate` on a component that uses `z-index` inside, so that its layers stay in their own stacking context. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/isolation verified: 2026-12

## A row that can't be pushed open

```css
.row { display: flex; gap: 1rem; }
.row > .text { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.row > .actions { flex: none; }
```

## Done when

- A name with 60 letters and no spaces stays inside its box.
- The layout holds with no items, one item and many items.
- The `z-index` values of one component can't cover another one.
