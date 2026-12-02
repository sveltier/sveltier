---
'@sveltier/ui': patch
---

Tabs take `mark`: `'underline'`, the default, or `'background'`, a wash of the tab's colour behind the selected tab on a list with no hairline, for tabs that read as a set of choices. The wash slides between tabs as the underline does. The values are exported as `TABS_MARKS`, and `defaults={{ Tabs: { mark: 'background' } }}` sets it app-wide.
