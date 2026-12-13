---
name: interaction-states
description: Implementation rules for hover, focus, pressed, expanded, disabled and loading states of controls. Use when you build or restyle buttons, links, toggles, tooltips or anything that loads.
---

# Interaction states

Decide on all states before you write the CSS: default, hover, focus, active, disabled, loading, empty, error. A missing state is a decision too, so write it down.

## Rules

- [interaction-states.focus-visible] Style the keyboard focus with `:focus-visible`, which the browser matches when a focus indicator helps, not on every mouse click. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible verified: 2026-12
- [interaction-states.link-order] Write link styles in the order `:link`, `:visited`, `:hover`, `:active`, so that a later state is not overruled. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:hover verified: 2026-12
- [interaction-states.aria-disabled] If a control stays focusable with `aria-disabled="true"`, block its action in JavaScript and style it yourself: the attribute only changes what assistive technology says. Source: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled verified: 2026-12
- [interaction-states.expanded-on-control] Put `aria-expanded` on the button that opens something, not on the thing that opens. Source: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-expanded verified: 2026-12
- [interaction-states.toggle-label] Keep the label of a toggle button the same in both states and change only `aria-pressed`. Source: https://www.w3.org/WAI/ARIA/apg/patterns/button/ verified: 2026-12
- [interaction-states.busy-region] Set `aria-busy="true"` on a live region while several parts of it load, and back to `false` when all are there. Source: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy verified: 2026-12
- [interaction-states.status-message] Give messages like "Saved" or "5 results" a role such as `status`, so that they are announced without moving the focus. Source: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html verified: 2026-12
- [interaction-states.hover-content] Content that appears on hover or focus can be closed without moving away, can be hovered itself, and stays until the user leaves. Source: https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html verified: 2026-12

## A button that loads

```html
<button type="button" aria-disabled="true">Save</button>
<p role="status">Saving...</p>
```

The button keeps its focus and its width. The click handler returns early while `aria-disabled` is `true`. The empty status element is in the page before the first message.

## Done when

- You have seen every state on the screen, not only in the code.
- Tab shows where you are on every control.
- A second click while saving sends nothing.
