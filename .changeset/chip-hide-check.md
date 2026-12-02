---
'@sveltier/ui': patch
---

Chip takes `hideCheck`, which leaves out the check a filter chip shows while on, for a row where exactly one is on and the fill already says which. The chip keeps its `prepend`, and screen readers still hear the state from `aria-pressed`.
