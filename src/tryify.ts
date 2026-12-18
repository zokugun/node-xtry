/* eslint-disable ts/no-explicit-any */

import type { AnyAsyncIterableFunction, AnyAsyncFunction, AnySyncFunction, AsyncFunctionFilter, NonPromise, SyncFunctionFilter, UnionToIntersection } from '@zokugun/ts-type-lite';
import type { Result } from './result.js';

import { xtryAsync, xtryAsyncIterable, xtrySync, xtrySyncIterable } from './try.js';

export type AsyncFunctionResult<T extends (...args: unknown[]) => unknown, Err extends Error> = Promise<Result<Awaited<ReturnType<T>>, Err>>;

export type AsyncIteratableFunctionResult<T extends (...args: unknown[]) => unknown, Err extends Error> = AsyncIterable<Result<AsyncIteratorElement<ReturnType<T>>, Err>, unknown, unknown>;

export type AsyncIteratorElement<T>
	= T extends Promise<infer P> ? AsyncIteratorElement<P>
		: T extends AsyncIterator<infer E> ? E
			: T extends AsyncIterable<infer E> ? E
				: T extends { [Symbol.asyncIterator]: (...args: unknown[]) => infer I } ? AsyncIteratorElement<I>
					: unknown;

export type PreserveAsyncIterableOverloads<Fn extends AnyAsyncIterableFunction, Err extends Error> = UnionToIntersection<WrapAsyncIterableOverload<OverloadsUnion<Fn>, Err>>;
export type PreserveAsyncOverloads<Fn extends AnyAsyncFunction, Err extends Error> = UnionToIntersection<WrapAsyncOverload<OverloadsUnion<Fn>, Err>>;

export type PreserveSyncIterableOverloads<Fn extends SyncIterableFunction, Err extends Error> = UnionToIntersection<WrapSyncIterableOverload<OverloadsUnion<Fn>, Err>>;
export type PreserveSyncOverloads<Fn extends AnySyncFunction, Err extends Error> = UnionToIntersection<WrapSyncOverload<OverloadsUnion<Fn>, Err>>;

export type SyncFunctionResult<T extends (...args: unknown[]) => NonPromise<unknown>, Err extends Error> = Result<ReturnType<T>, Err>;

export type SyncIterableFunction = (...args: any[]) => Iterable<unknown>;
export type SyncIteratableFunctionResult<T extends (...args: unknown[]) => unknown, Err extends Error> = Iterable<Result<SyncIteratorElement<ReturnType<T>>, Err>, unknown, unknown>;

export type SyncIteratorElement<T>
	= T extends Iterator<infer E> ? E
		: T extends Iterable<infer E> ? E
			: T extends { [Symbol.iterator]: (...args: unknown[]) => infer I } ? SyncIteratorElement<I>
				: unknown;

type HasEqual<Args extends readonly unknown[], Previous extends readonly (readonly unknown[])[]> = Previous extends readonly [
	infer Head extends readonly unknown[],
	...infer Tail extends readonly (readonly unknown[])[]
] ? IsEqual<Args, Head> extends true ? true : HasEqual<Args, Tail> : false;

type IsEqual<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;

// eslint-disable-next-line ts/no-unsafe-function-type
type OverloadsUnion<Fn extends Function> = Fn extends {
	(...args: infer A1): infer R1;
	(...args: infer A2): infer R2;
	(...args: infer A3): infer R3;
	(...args: infer A4): infer R4;
	(...args: infer A5): infer R5;
	(...args: infer A6): infer R6;
	(...args: infer A7): infer R7;
	(...args: infer A8): infer R8;
	(...args: infer A9): infer R9;
	(...args: infer A10): infer R10;
}
	? UniqueOverload<A1, R1, []>
	| UniqueOverload<A2, R2, [A1]>
	| UniqueOverload<A3, R3, [A1, A2]>
	| UniqueOverload<A4, R4, [A1, A2, A3]>
	| UniqueOverload<A5, R5, [A1, A2, A3, A4]>
	| UniqueOverload<A6, R6, [A1, A2, A3, A4, A5]>
	| UniqueOverload<A7, R7, [A1, A2, A3, A4, A5, A6]>
	| UniqueOverload<A8, R8, [A1, A2, A3, A4, A5, A6, A7]>
	| UniqueOverload<A9, R9, [A1, A2, A3, A4, A5, A6, A7, A8]>
	| UniqueOverload<A10, R10, [A1, A2, A3, A4, A5, A6, A7, A8, A9]>
	: Fn;

type UniqueOverload<Args extends readonly unknown[], Return, Previous extends readonly (readonly unknown[])[]> = HasEqual<Args, Previous> extends true ? never : (...args: Args) => Return;

type WrapAsyncIterableOverload<Fn extends AnyAsyncIterableFunction, Err extends Error> = Fn extends (...args: infer Args) => AsyncIterable<unknown>
	? (...args: Args) => AsyncIteratableFunctionResult<Fn, Err>
	: never;

type WrapAsyncOverload<Fn extends AnyAsyncFunction, Err extends Error> = Fn extends (...args: infer Args) => unknown
	? (...args: Args) => AsyncFunctionResult<Fn, Err>
	: never;

type WrapSyncIterableOverload<Fn extends SyncIterableFunction, Err extends Error> = Fn extends (...args: infer Args) => Iterable<unknown>
	? (...args: Args) => SyncIteratableFunctionResult<Fn, Err>
	: never;

type WrapSyncOverload<Fn extends AnySyncFunction, Err extends Error> = Fn extends (...args: infer Args) => unknown
	? (...args: Args) => SyncFunctionResult<Fn, Err>
	: never;

export function xtryifyAsync<Err extends Error, Fn extends AnyAsyncFunction = any>(fn: AsyncFunctionFilter<Fn>): PreserveAsyncOverloads<Fn, Err> {
	// eslint-disable-next-line func-names
	return async function(...args: Parameters<Fn>): AsyncFunctionResult<Fn, Err> {
		return xtryAsync(async () => fn(...args)) as AsyncFunctionResult<Fn, Err>;
	} as PreserveAsyncOverloads<Fn, Err>;
}

export function xtryifyAsyncIterable<Err extends Error, Fn extends AnyAsyncIterableFunction = any>(fn: Fn): PreserveAsyncIterableOverloads<Fn, Err> {
	// eslint-disable-next-line func-names
	return function(...args: Parameters<Fn>): AsyncIteratableFunctionResult<Fn, Err> {
		return xtryAsyncIterable(fn(...args)) as AsyncIteratableFunctionResult<Fn, Err>;
	} as PreserveAsyncIterableOverloads<Fn, Err>;
}

export function xtryifySync<Err extends Error, Fn extends AnySyncFunction = any>(fn: SyncFunctionFilter<Fn>): PreserveSyncOverloads<Fn, Err> {
	// eslint-disable-next-line func-names
	return function(...args: Parameters<Fn>): SyncFunctionResult<Fn, Err> {
		return xtrySync(() => fn(...args)) as SyncFunctionResult<Fn, Err>;
	} as PreserveSyncOverloads<Fn, Err>;
}

export function xtryifySyncIterable<Err extends Error, Fn extends SyncIterableFunction = any>(fn: Fn): PreserveSyncIterableOverloads<Fn, Err> {
	// eslint-disable-next-line func-names
	return function(...args: Parameters<Fn>): SyncIteratableFunctionResult<Fn, Err> {
		return xtrySyncIterable(fn(...args)) as SyncIteratableFunctionResult<Fn, Err>;
	} as PreserveSyncIterableOverloads<Fn, Err>;
}
