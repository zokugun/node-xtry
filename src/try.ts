import type { AsyncIterableResolvable, AsyncResolvable, MaybePromise, Resolvable, SyncIterableResolvable, SyncResolvable } from '@zokugun/ts-type-lite';

import { err, ok, type Result } from './result.js';
import { isAsyncIterable } from './utils/is-async-iterable.js';
import { isPromiseLike } from './utils/is-promise-like.js';
import { isSyncIterable } from './utils/is-sync-iterable.js';

type AsyncIterableResult<T, E> = AsyncIterable<VoidableResult<T, E>>;
type ErrorHandler<T> = (error: unknown) => T | undefined;
type SyncIterableResult<T, E> = Iterable<VoidableResult<T, E>>;
// eslint-disable-next-line ts/no-invalid-void-type
type VoidableResult<T, E> = E extends void ? Result<T, unknown> : Result<T, E>;
export function xtry<T, E = unknown>(iterable: SyncIterableResolvable<T>, handler?: ErrorHandler<E>): SyncIterableResult<T, E>;
export function xtry<T, E = unknown>(iterable: AsyncIterableResolvable<T>, handler?: ErrorHandler<E>): AsyncIterableResult<T, E>;
export function xtry<T, E = unknown>(func: SyncResolvable<T>, handler?: ErrorHandler<E>): VoidableResult<T, E>;
export function xtry<T, E = unknown>(func: AsyncResolvable<T>, handler?: ErrorHandler<E>): Promise<VoidableResult<T, E>>;
export function xtry<T, E = unknown>(func: AsyncIterableResolvable<T> | Resolvable<T> | SyncIterableResolvable<T>, handler?: ErrorHandler<E>): AsyncIterableResult<T, E> | MaybePromise<VoidableResult<T, E>> | SyncIterableResult<T, E> { // {{{
	try {
		const value = typeof func === 'function' ? func() : func;

		if(isPromiseLike(value as MaybePromise<T>)) {
			return Promise.resolve(value as MaybePromise<T>).then(
				// eslint-disable-next-line ts/no-unsafe-return, ts/no-explicit-any
				(value: T): VoidableResult<T, E> => ok(value) as any,
				// eslint-disable-next-line ts/use-unknown-in-catch-callback-variable
				(error) => handleError<T, E>(handler, error),
			);
		}

		if(isAsyncIterable<T>(value)) {
			return xtryAsyncIterable(value, handler);
		}

		if(isSyncIterable<T>(value)) {
			return xtrySyncIterable(value, handler);
		}

		// eslint-disable-next-line ts/no-unsafe-return, ts/no-explicit-any
		return ok(value) as any;
	}
	catch(error) {
		return handleError<T, E>(handler, error);
	}
} // }}}

export async function xtryAsync<T, E = unknown>(func: AsyncResolvable<T>, handler?: ErrorHandler<E>): Promise<VoidableResult<T, E>> { // {{{
	try {
		const value = await (func instanceof Promise || isAsyncIterable<T>(func) ? func : Promise.resolve().then(func));

		// eslint-disable-next-line ts/no-unsafe-return, ts/no-explicit-any
		return ok(value) as any;
	}
	catch(error) {
		return handleError<T, E>(handler, error);
	}
} // }}}

export function xtryAsyncIterable<T, E = unknown>(iterable: (() => MaybePromise<AsyncIterable<T>>) | AsyncIterable<T> | Promise<AsyncIterable<T>>, handler?: ErrorHandler<E>): AsyncIterable<VoidableResult<T, E>> { // {{{
	const generator = typeof iterable === 'function' ? iterable : (): AsyncIterable<T> | Promise<AsyncIterable<T>> => iterable;

	async function *iterate(): AsyncGenerator<VoidableResult<T, E>, void, undefined> {
		let source: AsyncIterable<T>;

		try {
			source = await Promise.resolve(generator());
		}
		catch(error) {
			yield handleError<T, E>(handler, error);
			return;
		}

		if(!source || typeof source[Symbol.asyncIterator] !== 'function') {
			yield handleError<T, E>(handler, new TypeError('xtryAsyncIterable expects an AsyncIterable'));
			return;
		}

		const iterator = source[Symbol.asyncIterator]();

		while(true) {
			let step: IteratorResult<T>;

			try {
				step = await iterator.next();
			}
			catch(error) {
				yield handleError<T, E>(handler, error);
				return;
			}

			if(step.done) {
				return;
			}

			// eslint-disable-next-line ts/no-explicit-any
			yield ok(step.value) as any;
		}
	}

	return iterate();
} // }}}

export function xtrySync<T, E = unknown>(func: SyncResolvable<T>, handler?: ErrorHandler<E>): VoidableResult<T, E> { // {{{
	try {
		const value = func();

		// eslint-disable-next-line ts/no-unsafe-return, ts/no-explicit-any
		return ok(value) as any;
	}
	catch(error) {
		return handleError<T, E>(handler, error);
	}
} // }}}

export function xtrySyncIterable<T, E = unknown>(iterable: (() => Iterable<T>) | Iterable<T>, handler?: ErrorHandler<E>): Iterable<VoidableResult<T, E>> { // {{{
	function *iterate(): Generator<VoidableResult<T, E>, void, undefined> {
		let generator: Iterable<T>;

		try {
			generator = typeof iterable === 'function' ? iterable() : iterable;
		}
		catch(error) {
			yield handleError<T, E>(handler, error);
			return;
		}

		if(!generator || typeof generator[Symbol.iterator] !== 'function') {
			yield handleError<T, E>(handler, new TypeError('xtryIterable expects an Iterable'));
			return;
		}

		const iterator = generator[Symbol.iterator]();

		while(true) {
			let step: IteratorResult<T>;

			try {
				step = iterator.next();
			}
			catch(error) {
				yield handleError<T, E>(handler, error);
				return;
			}

			if(step.done) {
				return;
			}

			// eslint-disable-next-line ts/no-explicit-any
			yield ok(step.value) as any;
		}
	}

	return iterate();
} // }}}

function handleError<T, E>(handler: ErrorHandler<E> | undefined, error: unknown): VoidableResult<T, E> { // {{{
	if(handler) {
		const newError = handler(error);

		if(newError !== undefined) {
			return err(newError) as VoidableResult<T, E>;
		}
	}


	return err(error) as VoidableResult<T, E>;
} // }}}
