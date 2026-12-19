---
'@sveltier/ui': major
---

Sveltier 1.0: the API is stable. From here, a minor or patch update never breaks code that uses the public API: the exports and props with their types and defaults, the `--sv-*` custom properties (the theme contract, the colours and the shared scale) and the `SVxxxx` error codes. A renamed prop keeps working, marked `@deprecated` and with a warning in development, until the next major version. Class names and markup are not part of it.

The package ships `api.md`, the whole public API on one page, written by the build: every export, every prop with its type and default, the custom properties and the error codes. The docs have a Versioning page that says what is covered.

There is nothing to change from 0.2.
