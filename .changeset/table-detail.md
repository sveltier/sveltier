---
'@sveltier/ui': patch
---

Table rows can open a detail right under themselves. Give the table a `detail` snippet: the row's name becomes a button with a caret, a press on the row opens its detail across the table (or under its block on a stacked table), and `close()` closes it and gives the focus back to the row. `open` holds the `itemKey` value of the open row, so it stays open while the table sorts and while live items are replaced; `multiple` lets several rows be open at once. New dev warnings: SV4013 (a detail with `rowHref` or `onrowclick`) and SV4014 (a detail without `itemKey`).
