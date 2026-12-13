---
name: motion
description: Implementation rules for CSS transitions and keyframe animations, from easing and duration to fill mode and reduced motion. Use when you add, change or debug movement in a web page.
---

# Motion

Movement is worth its cost when it explains a change: where something came from, or that an action worked.

## Rules

- [motion.transform-opacity] Animate `transform` and `opacity` only, because other properties can trigger layout or paint in each frame. Source: https://web.dev/articles/animations-guide verified: 2026-12
- [motion.ease-out] Use `ease-out` for interface elements and avoid `ease-in`, which feels slow to start. Source: https://web.dev/articles/the-basics-of-easing verified: 2026-12
- [motion.duration] Keep eased interface animations between 200 and 500 ms. Source: https://web.dev/articles/choosing-the-right-easing verified: 2026-12
- [motion.transform-traps-fixed] Keep `position: fixed` elements out of any ancestor with a `transform`, because that ancestor becomes their containing block. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform verified: 2026-12
- [motion.fill-mode-traps-fixed] Don't leave `animation-fill-mode: forwards` or `both` on a finished animation of `transform`: the browser keeps treating the element as if it had `will-change: transform`, even if the last frame is `none`. Source: https://www.w3.org/TR/css-animations-1/ verified: 2026-12
- [motion.reduced-motion] Remove, shorten or replace movement that isn't essential when `prefers-reduced-motion: reduce` matches. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion verified: 2026-12
- [motion.starting-style] To fade in an element that comes from `display: none`, give it `@starting-style` values and transition `display` with `allow-discrete`. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@starting-style verified: 2026-12
- [motion.pause-control] Give people a way to pause, stop or hide movement that starts by itself and runs longer than five seconds next to other content. Source: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html verified: 2026-12

## Enter animation without the fill mode trap

```css
@keyframes enter { from { opacity: 0; transform: translateY(0.5rem); } }

@media (prefers-reduced-motion: no-preference) {
  .panel { animation: enter 240ms ease-out backwards; }
}
```

There is no `to` frame: the animation ends on the normal styles of the element. `backwards` covers the delay before the start and ends with the animation.

## Done when

- A dialog or toast inside an animated parent still sticks to the window after the animation.
- With reduced motion switched on, everything still works and nothing slides.
- The performance panel shows no layout work while the animation runs.
