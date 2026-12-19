---
'@sveltier/ui': minor
---

Breaking, for one name per thing across the API:

- `Divider` takes `orientation="vertical"` in place of `vertical`, as `Stepper` does. The shared list is the new `ORIENTATIONS` export, with the `Orientation` type; `STEPPER_ORIENTATIONS` and `StepperOrientation` are gone.
- `Table` holds the rows whose detail shows in `expanded` (was `open`), the name `Tree` uses: `bind:expanded`.
- `PinPad` `error` takes what every field's `error` takes: a message, a list of messages of which the first shows, or `true` for wrong without a message.
- The `dismissable` and `typeahead` primitives take `ondismiss` and `onmatch` (were `onDismiss`, `onMatch`), lowercase like every other callback.
