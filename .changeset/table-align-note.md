---
'@sveltier/ui': patch
---

The Table docs say that a column lines up by its value, not by the text `format` makes of it: a timestamp shown as a date still lines up at the end like a number, so give that column `align: 'start'`.
