import type { Result } from '../src/result.js';

import { expect, expectTypeOf, it } from 'vitest';

import { failsSync, successSync } from './utils/helpers.js';
import { xtryifySync } from '../src/index.js';

function overloaded(value: number): number;
function overloaded(value: string): string;
function overloaded(value: number | string): number | string {
	return value;
}

it('sucess', () => { // {{{
	const wrapped = xtryifySync(successSync);
	const result = wrapped();

	expect(result.fails).to.equals(false);
	expect(result.value).to.equals(0);
}); // }}}

it('fails', () => { // {{{
	const wrapped = xtryifySync(failsSync);
	const result = wrapped();

	expect(result.fails).to.equals(true);
	expect(result.error).to.be.instanceOf(Error);
	expect(result.error!.message).to.equals('fails-sync');
}); // }}}

it('argument', () => { // {{{
	const wrapped = xtryifySync((a: number, b: number) => a + b);
	const result = wrapped(2, 3);

	expect(result.fails).to.equals(false);
	expect(result.value).to.equals(5);
}); // }}}

it('overload.2', () => { // {{{
	const wrapped = xtryifySync(overloaded);

	expectTypeOf(wrapped(1)).toEqualTypeOf<Result<number, Error>>();
	expectTypeOf(wrapped('value')).toEqualTypeOf<Result<string, Error>>();
}); // }}}
