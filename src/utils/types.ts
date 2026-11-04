export type Callback<T, Args extends unknown[] = []> = NonPromiseCallback<T, Args> | PromiseCallback<T, Args>;
export type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
export type HasEqual<Args extends readonly unknown[], Previous extends readonly (readonly unknown[])[]> = Previous extends readonly [
	infer Head extends readonly unknown[],
	...infer Tail extends readonly (readonly unknown[])[]
] ? Equal<Args, Head> extends true ? true : HasEqual<Args, Tail> : false;
export type MaybePromise<T> = Promise<T> | T;
export type NonPromiseCallback<T, Args extends unknown[] = []> = (...args: Args) => NotPromise<T>;
export type NotPromise<T> = Exclude<T, Promise<unknown>>;
export type PromiseCallback<T, Args extends unknown[] = []> = ((...args: Args) => Promise<T>) | Promise<T>;
export type UniqueOverload<Args extends readonly unknown[], Return, Previous extends readonly (readonly unknown[])[]> = HasEqual<Args, Previous> extends true ? never : (...args: Args) => Return;
