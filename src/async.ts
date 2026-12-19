export type * from '@zokugun/ts-type-lite';

export type { XDeferAsync, XDeferSync } from './defer.js';
export { xdeferAsync as xdefer, xdeferSync, xdefer as xdeferSyncOrAsync } from './defer.js';

export { parseJSON, parseJson } from './json.js';

export type { AsyncYDResult, AsyncYResult, YDResult, YError, YIssue, YPResult, YResult, YSuccess } from './partial.js';
export { yech, yerr, yok, YOK, YOK_FALSE, YOK_NULL, YOK_TRUE, YOK_UNDEFINED, toYResult as toYResultSyncOrAsync, toYResultAsync as toYResult, toYResultSync, toYSuccess } from './partial.js';

export type { AsyncDResult, AsyncResult, DResult, Failure, Result, Success } from './result.js';
export { err, ok, OK, OK_FALSE, OK_NULL, OK_TRUE, OK_UNDEFINED } from './result.js';

export { stringifyError } from './stringify-error.js';

export { toStringFailure } from './to-string-failure.js';

export { xtryAsync as xtry, xtryAsyncIterable as xtryIterable, xtrySync, xtrySyncIterable, xtry as xtrySyncOrAsync } from './try.js';

export type { AsyncFunctionResult, AsyncIteratableFunctionResult, AsyncIteratorElement, PreserveAsyncIterableOverloads, PreserveAsyncOverloads, PreserveSyncIterableOverloads, PreserveSyncOverloads, SyncFunctionResult, SyncIterableFunction, SyncIteratableFunctionResult, SyncIteratorElement } from './tryify.js';
export { xtryifyAsync as xtryify, xtryifyAsyncIterable as xtryifyIterable, xtryifySync, xtryifySyncIterable } from './tryify.js';

export { map, match, unwrap, unwrapOr } from './unwrap.js';
