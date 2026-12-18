---
'@sveltier/ui': patch
---

Motion that feels like a response. Menus, dialogs, sheets, toasts and tooltips go quicker than they come, so a closed surface gets out of the way; a sheet slides in over the slow duration and never lifts off its edge on a theme whose curve overshoots. A new toast comes up from its own height. The command palette opens and closes at once. A tooltip shows with no fade from the keyboard or right after another one.

A pressed Button or pressable Chip shrinks to 97% instead of moving down a pixel: the new `--sv-press-scale` token holds it (1 under reduced motion) and replaces `--sv-press-offset`. Monolith and Maison ease out harder with the same durations: `cubic-bezier(0.236, 1, 0.382, 1)` and `cubic-bezier(0.382, 0.764, 0, 1)`.

Hover and press washes fade in on close buttons, the Accordion header, toast actions and the BottomNavigation icon, as they do on buttons; checkbox, switch and radio washes fade too, and the radio dot grows in. A field's error rises into place, a dismissed Alert fades out, a Chip's check and a new Badge grow in, and the calendar's weeks slide a little when its buttons step a month. The Tabs mark turns from where it is when another tab is chosen mid-slide, and progress loops run at an even pace.
