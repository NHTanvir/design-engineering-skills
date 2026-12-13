---
name: form-fields
description: Implementation rules for inputs, labels, autofill, mobile keyboards and validation messages. Use when you build or fix a form, a search box, a sign-in or a checkout.
---

# Form fields

Use the platform first: the right `type`, `autocomplete` and `inputmode` save the user more work than a custom widget.

## Rules

- [form-fields.label] Connect a visible `<label>` to each input: a click or tap on it focuses the field, so it also makes the target larger. Source: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label verified: 2026-12
- [form-fields.placeholder] Don't use `placeholder` as the label or for information that people need. Source: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input verified: 2026-12
- [form-fields.number-type] Use `type="number"` only for amounts that go up and down, not for card numbers or postal codes. Source: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/number verified: 2026-12
- [form-fields.inputmode] Ask for the matching virtual keyboard with `inputmode`, for example `numeric` for a code or `decimal` for a price. Source: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode verified: 2026-12
- [form-fields.autocomplete] Add the exact `autocomplete` value, such as `current-password` or `one-time-code`, so that the browser can fill the field. Source: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete verified: 2026-12
- [form-fields.validate-after-input] Show error styles with `:user-invalid`, which waits until the user has touched the field, not with `:invalid`. Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:user-invalid verified: 2026-12
- [form-fields.aria-invalid-timing] Don't set `aria-invalid="true"` on an empty required field before the user has tried to send the form. Source: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-invalid verified: 2026-12
- [form-fields.ios-zoom] Give inputs a font size of at least 16 px: Safari on iOS zooms into the page when a smaller one gets the focus. Source: https://css-tricks.com/16px-or-larger-text-prevents-ios-form-zoom/ verified: 2026-12
- [form-fields.button-type] Write `type="button"` on each button that must not send the form, because `submit` is the default inside a form. Source: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button verified: 2026-12
- [form-fields.allow-paste] Allow pasting and password managers in sign-in fields. Source: https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html verified: 2026-12

## A one-time code

```html
<label for="code">6-digit code</label>
<input id="code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" aria-describedby="code-help">
<p id="code-help">We sent it to your phone.</p>
```

One field, not six: pasting and autofill then work without extra code.

## Done when

- A password manager fills the form.
- The page doesn't zoom on an iPhone when a field gets the focus.
- No error shows up before the user did anything.
