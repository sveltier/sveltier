---
'@sveltier/ui': minor
---

`Sheet` with `side="bottom"` is swiped down to close it on a touch screen: it shows a handle, follows the finger, and closes when let go far enough or fast enough, with `onclose` receiving `'outside'`. A `persistent` sheet does not. Content that is scrolled down, or that has `touch-action: none`, keeps the finger to itself.
