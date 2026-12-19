import type { MaybePromise, NonPromise } from '@zokugun/ts-type-lite';
import type { Failure, Result, Success } from './result.js';

import { isPromiseLike } from './utils/is-promise-like.js';

export type AsyncYDResult<T = void, E = string, I = string> = Promise<YResult<T, E, I>>;

export type AsyncYResult<T, E, I> = Promise<YResult<T, E, I>>;

export type YDResult<T = void, E = string, I = string> = YResult<T, E, I>;

export type YFailure<E> = Failure<E> & { success?: false | undefined };

export type YIssue<I> = {
	error: undefined;
	fails: false;
	issue: I;
	success: false;
	value: undefined;
};

export type YPResult<T, E> = YFailure<E> | YSuccess<T>;

export type YResult<T, E, I> = YFailure<E> | YIssue<I> | YSuccess<T>;

export type YSuccess<T> = Success<T> & { success: true };

export function toYResult<T, E>(result: NonPromise<Result<T, E>>): YPResult<T, E>;
export function toYResult<T, E>(result: Promise<Result<T, E>>): Promise<YPResult<T, E>>;
export function toYResult<T, E>(result: MaybePromise<Result<T, E>>): MaybePromise<YPResult<T, E>> {
	if(isPromiseLike(result)) {
		return result.then(toYResultSync);
	}

	return toYResultSync(result);
}

export async function toYResultAsync<T, E>(promise: Promise<Result<T, E>>): Promise<YPResult<T, E>> {
	return promise.then(toYResultSync);
}

export function toYResultSync<T, E>(result: NonPromise<Result<T, E>>): YPResult<T, E> {
	if(result.fails) {
		return result;
	}

	return toYSuccess(result);
}

export function toYSuccess<T>(result: Success<T>): YSuccess<T> {
	return {
		...result,
		success: true,
	};
}

export function yech<I>(issue: I): YIssue<I> {
	return {
		error: undefined,
		fails: false,
		issue,
		success: false,
		value: undefined,
	};
}

// export function yerr<E>(error: E): YError<E> {
// 	return {
// 		error,
// 		fails: true,
// 		success: false,
// 		value: undefined,
// 	};
// }

export function yok(): YSuccess<void>;
export function yok<T>(value: T): YSuccess<T>;
export function yok<T>(value?: T): YSuccess<T> {
	return {
		error: undefined,
		fails: false,
		success: true,
		value: value as T,
	};
}

export const YOK = Object.freeze(yok());
export const YOK_FALSE = Object.freeze(yok(false));
export const YOK_NULL = Object.freeze(yok(null));
export const YOK_TRUE = Object.freeze(yok(true));
export const YOK_UNDEFINED = Object.freeze(yok(undefined));
