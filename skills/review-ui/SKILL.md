---
name: review-ui
description: Reviews the code of a web interface against the rules of this pack and lists findings by severity with rule id and source. Use when someone asks for a review, an audit or a second look at HTML, CSS or components before a release.
---

# Review an interface

Report only. Change nothing unless the user asks for fixes.

## Steps

1. Ask or find out what is in scope: files, a page or a diff.
2. Read the code. Load only the skills that fit it: a form needs `form-fields` and `interaction-states`, a landing page needs `ui-performance` and `typography`.
3. Go through the rules of these skills one by one. For each one, note: follows it, breaks it with file and line, or can't be seen in the code.
4. Check the finding again before you write it down. Is the line really used? Does another rule of the CSS fix it?
5. Sort by severity and write the report.

## Severity

| Level | Meaning | Example |
| --- | --- | --- |
| P0 | Somebody can't finish the task | zoom is switched off and the text is tiny |
| P1 | Works, but with errors or a lot of effort | an error shows before the user typed anything |
| P2 | Visible flaw, no harm to the task | text moves when the web font arrives |
| P3 | Could be better | margins where `gap` would be simpler |

Severity depends on the effect in this place, not on the rule.

## Report

```
P1 src/signup.css:41 [form-fields.validate-after-input]
   `input:invalid` paints the empty form red when the page opens.
   Fix: use `input:user-invalid`.
   Source: (the link of the rule)

Not visible in the code: motion.duration (values come from a library)
```

- One finding for each problem, even if it appears in ten places. List the places.
- Only findings with a rule id belong in this list. Put your own opinions under "Suggestions" and call them that.
- If there are no findings, say which rules you checked and which you couldn't.
