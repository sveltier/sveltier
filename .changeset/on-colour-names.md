---
'@sveltier/ui': minor
---

Breaking: the text colour on a filled colour is now `--sv-color-on-<name>` (`--sv-color-on-primary`), not `--sv-on-<name>`. Every colour of a theme is named `--sv-color-` and its key, so the names can be guessed. Rename the variable in your own CSS.

`color` takes `on-<colour>`, which draws in the text colour of that fill: a pattern or a button on a card filled with `primary` takes `color="on-primary"`. `SecureMask` takes `color` for its reveal button.
