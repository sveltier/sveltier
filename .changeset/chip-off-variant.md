---
'@sveltier/ui': patch
---

Chip takes `offVariant`, the variant of a filter chip while it is off. It stays `'outlined'` by default; `offVariant="text"` gives a quiet off state with no outline and no fill, for a long row of filters, while the chips that are on keep their variant and check. Set it app-wide with `defaults={{ Chip: { offVariant: 'text' } }}`.
