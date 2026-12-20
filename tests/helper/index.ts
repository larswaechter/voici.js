import 'mocha';
import assert from 'assert';

import {
  arrayIncludes,
  countOccurrences,
  isEmpty,
  isNil,
  isPlainObject,
  merge,
  orderBy,
  stringify
} from '../../dist/helper';

describe('Helper', () => {
  describe('isNil', () => {
    it('is true only for null and undefined', () => {
      assert.strictEqual(isNil(null), true);
      assert.strictEqual(isNil(undefined), true);
      for (const v of [0, '', false, NaN, [], {}]) assert.strictEqual(isNil(v), false);
    });
  });

  describe('isPlainObject', () => {
    it('accepts object literals and null-prototype objects', () => {
      assert.strictEqual(isPlainObject({}), true);
      assert.strictEqual(isPlainObject({ a: 1 }), true);
      assert.strictEqual(isPlainObject(Object.create(null)), true);
    });

    it('rejects everything else', () => {
      class Foo {}
      const values = [null, undefined, 1, 'a', [], new Date(), new Map(), new Set(), new Foo()];
      for (const v of values) assert.strictEqual(isPlainObject(v), false);
    });
  });

  describe('isEmpty', () => {
    it('detects empty values', () => {
      const values = [undefined, null, NaN, '', '   ', new Set(), new Map(), [], {}];
      for (const v of values) assert.strictEqual(isEmpty(v), true);
    });

    it('does not treat regular values as empty', () => {
      const values = [0, false, 'a', [0], { a: 1 }, new Set([1]), new Map([[1, 2]]), new Date()];
      for (const v of values) assert.strictEqual(isEmpty(v), false);
    });
  });

  describe('stringify', () => {
    it('converts values to strings', () => {
      assert.strictEqual(stringify(undefined), '');
      assert.strictEqual(stringify(null), '');
      assert.strictEqual(stringify(NaN), '');
      assert.strictEqual(stringify('a'), 'a');
      assert.strictEqual(stringify(12.5), '12.5');
      assert.strictEqual(stringify(true), 'true');
      assert.strictEqual(stringify(new Date(2020, 0, 2)), new Date(2020, 0, 2).toDateString());
      assert.strictEqual(stringify({ a: 1 }), '{"a":1}');
      assert.strictEqual(stringify([1, 'b']), '[1,"b"]');
      assert.strictEqual(stringify(new Set([1, 2])), '[1,2]');
      assert.strictEqual(stringify(new Map([['a', 1]])), '[["a",1]]');
    });
  });

  describe('countOccurrences', () => {
    it('counts values as strings and ignores nil', () => {
      const result = countOccurrences([1, '1', 2, null, undefined, 'a', 'a', 'a']);
      assert.deepStrictEqual(Array.from(result.entries()), [
        ['1', 2],
        ['2', 1],
        ['a', 3]
      ]);
    });
  });

  describe('arrayIncludes', () => {
    it('compares loosely', () => {
      assert.strictEqual(arrayIncludes(['1', '2'], 1), true);
      assert.strictEqual(arrayIncludes([1, 2], '2'), true);
      assert.strictEqual(arrayIncludes(['a'], 'b'), false);
      assert.strictEqual(arrayIncludes([], 'a'), false);
    });
  });

  describe('merge', () => {
    it('merges nested plain objects', () => {
      const result = merge({ a: { b: 1, c: 2 }, d: 3 }, { a: { c: 9 } });
      assert.deepStrictEqual(result, { a: { b: 1, c: 9 }, d: 3 });
    });

    it('replaces arrays instead of merging them by index', () => {
      assert.deepStrictEqual(merge({ a: [1, 2, 3] }, { a: [9] }), { a: [9] });
      assert.deepStrictEqual(merge({ a: ['x'] }, { a: [] }), { a: [] });
    });

    it('lets null override but ignores undefined', () => {
      assert.deepStrictEqual(merge({ a: 1, b: 2 }, { a: null, b: undefined }), { a: null, b: 2 });
    });

    it('keeps functions and replaces non-object targets', () => {
      const fn = () => 1;
      const result = merge({ a: null as unknown, b: 1 as unknown }, { a: { x: 1 }, b: fn });
      assert.deepStrictEqual(result.a, { x: 1 });
      assert.strictEqual(result.b, fn);
    });

    it('does not mutate or share references with its arguments', () => {
      const target = { a: { b: 1 }, arr: [1] };
      const source = { a: { c: 2 }, arr: [2], n: { d: 1 } };
      const result = merge(target, source);

      assert.deepStrictEqual(target, { a: { b: 1 }, arr: [1] });
      assert.deepStrictEqual(source, { a: { c: 2 }, arr: [2], n: { d: 1 } });
      assert.notStrictEqual(result.arr, source.arr);
      assert.notStrictEqual(result.n, source.n);
      assert.notStrictEqual(result.a, target.a);
    });
  });

  describe('orderBy', () => {
    const rows = [
      { a: 2, b: 'x' },
      { a: 1, b: 'y' },
      { a: 2, b: 'a' },
      { a: 1, b: 'b' }
    ];
    const bs = (arr: { b: string }[]) => arr.map((r) => r.b);

    it('sorts by a single column', () => {
      assert.deepStrictEqual(bs(orderBy(rows, ['a'], ['asc'])), ['y', 'b', 'x', 'a']);
      assert.deepStrictEqual(bs(orderBy(rows, ['a'], ['desc'])), ['x', 'a', 'y', 'b']);
    });

    it('sorts by multiple columns with individual directions', () => {
      assert.deepStrictEqual(bs(orderBy(rows, ['a', 'b'], ['asc', 'desc'])), ['y', 'b', 'x', 'a']);
      assert.deepStrictEqual(bs(orderBy(rows, ['a', 'b'], ['desc', 'asc'])), ['a', 'x', 'b', 'y']);
    });

    it('is stable and does not mutate the input', () => {
      const copy = rows.slice();
      assert.deepStrictEqual(bs(orderBy(rows, ['a'], ['asc'])), ['y', 'b', 'x', 'a']);
      assert.deepStrictEqual(rows, copy);
    });

    it('places null, NaN and undefined after regular values (reversed for desc)', () => {
      const data = [{ v: undefined }, { v: NaN }, { v: 2 }, { v: null }, { v: 1 }] as {
        v: unknown;
      }[];
      const vs = (arr: { v: unknown }[]) => arr.map((r) => r.v);

      assert.deepStrictEqual(vs(orderBy(data, ['v'], ['asc'])), [1, 2, null, NaN, undefined]);
      assert.deepStrictEqual(vs(orderBy(data, ['v'], ['desc'])), [undefined, NaN, null, 2, 1]);
    });

    it('sorts strings and dates', () => {
      const strs = [{ v: 'b' }, { v: 'a' }, { v: 'c' }];
      assert.deepStrictEqual(
        orderBy(strs, ['v'], ['asc']).map((r) => r.v),
        ['a', 'b', 'c']
      );

      const dates = [{ v: new Date(2021, 0, 1) }, { v: new Date(2019, 0, 1) }];
      assert.strictEqual(orderBy(dates, ['v'], ['asc'])[0].v.getFullYear(), 2019);
    });
  });
});
