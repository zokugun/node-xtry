export type * from '@zokugun/ts-type-lite';

export type { XDeferAsync, XDeferSync } from './defer.js';
export { xdeferSync as xdefer, xdeferAsync, xdefer as xdeferSyncOrAsync } from './defer.js';

export { parseJSON, parseJson } from './json.js';

export type { AsyncYDResult, AsyncYResult, YDResult, YError, YIssue, YPResult, YResult, YSuccess } from './partial.js';
export { yech, yerr, yok, YOK, YOK_FALSE, YOK_NULL, YOK_TRUE, YOK_UNDEFINED, toYResult as toYResultSyncOrAsync, toYResultAsync, toYResultSync as toYResult, toYSuccess } from './partial.js';

export type { AsyncDResult, AsyncResult, DResult, Failure, Result, Success } from './result.js';
export { err, ok, OK, OK_FALSE, OK_NULL, OK_TRUE, OK_UNDEFINED } from './result.js';

export { stringifyError } from './stringify-error.js';

export { toStringFailure } from './to-string-failure.js';

export { xtrySync as xtry, xtryAsync, xtryAsyncIterable, xtrySyncIterable as xtryIterable, xtry as xtrySyncOrAsync } from './try.js';

export type { AsyncFunctionResult, AsyncIteratableFunctionResult, AsyncIteratorElement, PreserveAsyncIterableOverloads, PreserveAsyncOverloads, PreserveSyncIterableOverloads, PreserveSyncOverloads, SyncFunctionResult, SyncIterableFunction, SyncIteratableFunctionResult, SyncIteratorElement } from './tryify.js';
export { xtryifySync as xtryify, xtryifyAsync, xtryifyAsyncIterable, xtryifySyncIterable as xtryifyIterable } from './tryify.js';

export { map, match, unwrap, unwrapOr } from './unwrap.js';
