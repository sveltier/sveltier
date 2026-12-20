# Changesets

A pull request that changes what users of `@sveltier/ui` get adds a changeset: a short Markdown
file that names the kind of bump and says what changed, for the people who upgrade.

```sh
pnpm changeset
```

The bump follows semantic versioning, so it says whether an upgrade is safe:

- `patch`: a fix, a clearer message, a new dev warning.
- `minor`: a new feature, a deprecation (the old name keeps working), a retuned token value, or a
  higher lowest Svelte version.
- `major`: a breaking change, such as a name gone from `packages/sveltier/api.md`. Its changeset
  says how to upgrade. CI asks for it when a name goes away.

To release, `pnpm changeset version` turns the pending changesets into the next version: it writes
the entry in `packages/sveltier/CHANGELOG.md` and the version in `package.json`. Merging that change
into `main` publishes the version on npm once CI passes.
