Changelog
=========

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog][keepachangelog], and this project adheres to [Semantic Versioning][semver].

[v0.13.1] | 2026-12-19
----------------------

### Removed

- remove `yerr` function to avoid conflict with previous `yerr` (renamed as `yech`) when upgrading (will be readded later)

### Changed

- rename `YError` to `YFailure`

[v0.13.0] | 2026-12-19
----------------------

### Breaking

- rename partial-result helpers: `yep` to `toYSuccess`, `yres` to `toYResult`, and `YFailure` to `YIssue`
- redefine `yerr` as a hard-error helper and add `yech` for recoverable issues
- rename hybrid entry-point aliases: `xtryUnknown` to `xtrySyncOrAsync`, `xdeferUnknown` to `xdeferSyncOrAsync`, and `yresUnknown` to `toYResultSyncOrAsync`
- rename type helpers: `AsyncFunction` to `AsyncFunctionFilter` and `SyncFunction` to `SyncFunctionFilter`

### Changed

- use types from `ts-type-lite` and bundle them

### Added

- add `YError` partial-result type

[v0.12.2] | 2026-11-04
----------------------

### Fixed

- deduplicate overloaded types for `xtryify` function

[v0.12.1] | 2026-08-30
----------------------

### Changed

- remove `undefined` from possible `Result` value in unwrap functions

### Added

- add error transformer in `unwrap` function

[v0.12.0] | 2026-08-29
----------------------

### Breaking

- rename `miscue` as `issue` in partial result

### Changed

- replace `xo` with `eslint`

### Added

- add unwrap helpers
- add helpers types for partial result

[v0.11.6] | 2026-05-10
----------------------

### Changed

- the `bind` argument of `xdefer` is renamed as `thisArg` and allows `null`

[v0.11.5] | 2026-04-21
----------------------

### Fixed

- fix `xdefer` typings

[v0.11.4] | 2026-04-07
----------------------

### Changed

- readd GitHub Environment when publishing

[v0.11.3] | 2026-04-07
----------------------

### Changed

- testing NPM environment requirement

[v0.11.2] | 2026-04-07
----------------------

### Changed

- use locked dependencies
- use GitHub Environment to publish

[v0.11.1] | 2026-03-04
----------------------

### Changed

- `xtryAsync` awaits async iterator

[v0.11.0] | 2026-03-01
----------------------

### Breaking

- rename extends `AsyncResult` type as `AsyncFunctionResult` (`SyncResult` => `SyncFunctionResult`)

### Added

- add `AsyncResult`, `DResult` and `AsyncDResult` types

[v0.10.1] | 2026-02-12
----------------------

### Changed

- update dev dependencies

[v0.10.0] | 2026-01-14
----------------------

### Breaking

- in `xtryify`, move error type first so it can be specified

[v0.9.1] | 2026-01-12
---------------------

### Fixed

- export all types to help to build a cohesive `xtryify`

[v0.9.0] | 2026-01-12
---------------------

### Changed

- improve `xtryify` so it preserves the typing of the given function even if it's an overloaded function

### Added

- add `OK_UNDEFINED` prebuilt
- xtryify `JSON.parse` as `parseJson`
- expose modules `result` and `json`

[v0.8.0] | 2026-01-10
---------------------

### Added

- add `xtryifySync`, `xtryifyAsync`, `xtryifySyncIterable` and `xtryifyAsyncIterable` helpers

[v0.7.2] | 2026-01-09
---------------------

### Added

- add `bind` and `...args` to `xdefer`

[v0.7.1] | 2026-01-09
---------------------

### Fixed

- fix `toStringFailure` to take a `Failure<unknown>`

[v0.7.0] | 2026-01-09
---------------------

### Added

- add `trySyncIterable` and `tryAsyncIterable` to support itearables
- add `toStringFailure` helper
- `async` and `sync` are exporting all functions

[v0.6.4] | 2026-01-08
---------------------

### Fixed

- fix `xdefer` typing

### Changed

- use `tsc-leda` to generate CJS and ESM files

[v0.6.3] | 2026-01-06
---------------------

### Fixed

- incorporate all required files into the published package

[v0.6.2] | 2026-01-06
---------------------

### Changed

- use `tsdown` to generate CJS and ESM files

[v0.6.1] | 2026-01-06
---------------------

### Fixed

- publish `.cjs` files

[v0.6.0] | 2026-01-06
---------------------

### Added

- generate `.cjs` files

[v0.5.0] | 2026-01-06
---------------------

### Changed

- allow empty `yok()`

### Added

- add `xdefer` (hybrid, async and sync functions)
- add hybrid function for `xtry` and `yres`
- add frozen `OK` values


[v0.4.1] | 2025-12-31
---------------------

### Changed

- allow empty `ok()`

[v0.4.0] | 2025-12-30
---------------------

### Breaking

- rename partial's error to `miscue`
- use `undefined` instead of `null`

### Added

- add `yep` and `yres` helpers

[v0.3.0] | 2025-12-20
---------------------

### Changed

- `xtry`'s error handler can transform error

### Added

- add `stringifyError` helper

[v0.2.0] | 2025-12-19
---------------------

### Added

- add partial helpers

[v0.1.0] | 2025-03-23
---------------------

### Added

- initial release

[keepachangelog]: https://keepachangelog.com/en/2.0.0/
[semver]: https://semver.org/spec/v2.0.0.html
[unreleased]: https://github.com/zokugun/node-xtry/compare/v0.13.1...HEAD
[v0.13.1]: https://github.com/zokugun/node-xtry/releases/tag/v0.13.1
[v0.13.0]: https://github.com/zokugun/node-xtry/releases/tag/v0.13.0
[v0.12.2]: https://github.com/zokugun/node-xtry/releases/tag/v0.12.2
[v0.12.1]: https://github.com/zokugun/node-xtry/releases/tag/v0.12.1
[v0.12.0]: https://github.com/zokugun/node-xtry/releases/tag/v0.12.0
[v0.11.6]: https://github.com/zokugun/node-xtry/releases/tag/v0.11.6
[v0.11.5]: https://github.com/zokugun/node-xtry/releases/tag/v0.11.5
[v0.11.4]: https://github.com/zokugun/node-xtry/releases/tag/v0.11.4
[v0.11.3]: https://github.com/zokugun/node-xtry/releases/tag/v0.11.3
[v0.11.2]: https://github.com/zokugun/node-xtry/releases/tag/v0.11.2
[v0.11.1]: https://github.com/zokugun/node-xtry/releases/tag/v0.11.1
[v0.11.0]: https://github.com/zokugun/node-xtry/releases/tag/v0.11.0
[v0.10.1]: https://github.com/zokugun/node-xtry/releases/tag/v0.10.1
[v0.10.0]: https://github.com/zokugun/node-xtry/releases/tag/v0.10.0
[v0.9.1]: https://github.com/zokugun/node-xtry/releases/tag/v0.9.1
[v0.9.0]: https://github.com/zokugun/node-xtry/releases/tag/v0.9.0
[v0.8.0]: https://github.com/zokugun/node-xtry/releases/tag/v0.8.0
[v0.7.2]: https://github.com/zokugun/node-xtry/releases/tag/v0.7.2
[v0.7.1]: https://github.com/zokugun/node-xtry/releases/tag/v0.7.1
[v0.7.0]: https://github.com/zokugun/node-xtry/releases/tag/v0.7.0
[v0.6.4]: https://github.com/zokugun/node-xtry/releases/tag/v0.6.4
[v0.6.3]: https://github.com/zokugun/node-xtry/releases/tag/v0.6.3
[v0.6.2]: https://github.com/zokugun/node-xtry/releases/tag/v0.6.2
[v0.6.1]: https://github.com/zokugun/node-xtry/releases/tag/v0.6.1
[v0.6.0]: https://github.com/zokugun/node-xtry/releases/tag/v0.6.0
[v0.5.0]: https://github.com/zokugun/node-xtry/releases/tag/v0.5.0
[v0.4.1]: https://github.com/zokugun/node-xtry/releases/tag/v0.4.1
[v0.4.0]: https://github.com/zokugun/node-xtry/releases/tag/v0.4.0
[v0.3.0]: https://github.com/zokugun/node-xtry/releases/tag/v0.3.0
[v0.2.0]: https://github.com/zokugun/node-xtry/releases/tag/v0.2.0
[v0.1.0]: https://github.com/zokugun/node-xtry/releases/tag/v0.1.0
