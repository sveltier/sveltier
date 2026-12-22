---
'@sveltier/ui': minor
---

Add `Splitter`, the line between two panes that resizes one of them: dragged with a pointer it holds, or moved with the arrow keys, Home and End, as the ARIA window splitter. `value` is the pane's size in pixels, bindable, between `min` and `max`; `onchange` reports it once the line is let go. `orientation="horizontal"` lies between rows, and `reverse` sizes the pane after the line.
