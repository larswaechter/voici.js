const isString = (value: unknown): value is string => typeof value === 'string';
const isNumber = (value: unknown): value is number => typeof value === 'number';
const isSet = (value: unknown): value is Set<unknown> => value instanceof Set;
const isMap = (value: unknown): value is Map<unknown, unknown> => value instanceof Map;
const isDate = (value: unknown): value is Date => value instanceof Date;

/**
 * Checks whether the given value is `null` or `undefined`.
 */
export const isNil = (value: unknown): value is null | undefined => value == null;

/**
 * Checks whether the given value is a plain object (created by `{}`, `new Object()` or `Object.create(null)`).
 */
export const isPlainObject = (value: unknown): value is Record<string, unknown> => {
  if (typeof value !== 'object' || value === null) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === null || proto === Object.prototype;
};

/**
 * Deeply merges `source` into a copy of `target`. Neither argument is mutated.
 * Plain objects are merged recursively, arrays and all other values are replaced.
 * `undefined` values in `source` are ignored.
 *
 * @param target the base object
 * @param source the object whose values take precedence
 * @returns the merged copy
 */
export const merge = <T extends object, S extends object>(target: T, source: S): T & S => {
  const result: Record<string, unknown> = { ...(target as Record<string, unknown>) };

  for (const [key, value] of Object.entries(source)) {
    if (value === undefined) continue;

    if (isPlainObject(value))
      result[key] = merge(isPlainObject(result[key]) ? (result[key] as object) : {}, value);
    else result[key] = Array.isArray(value) ? value.slice() : value;
  }

  return result as T & S;
};

/**
 * Sorts the given rows (stable) by the given columns and directions.
 * `null` values are placed after regular values, followed by `NaN` and `undefined` (reversed for `desc`).
 *
 * @param rows the rows to sort
 * @param columns the columns to sort by
 * @param directions the sort direction of each column
 * @returns the sorted copy
 */
export const orderBy = <T>(
  rows: T[],
  columns: PropertyKey[],
  directions: ('asc' | 'desc')[]
): T[] => {
  const rank = (value: unknown) =>
    value === undefined ? 3 : isNumber(value) && isNaN(value) ? 2 : value === null ? 1 : 0;

  return rows
    .map((row, index) => ({ row, index }))
    .sort((a, b) => {
      for (let i = 0; i < columns.length; i++) {
        const x = (a.row as Record<PropertyKey, unknown>)[columns[i]];
        const y = (b.row as Record<PropertyKey, unknown>)[columns[i]];

        let result = rank(x) - rank(y);
        if (result === 0 && rank(x) === 0)
          result = (x as number) > (y as number) ? 1 : (x as number) < (y as number) ? -1 : 0;
        if (result !== 0) return directions[i] === 'desc' ? -result : result;
      }

      return a.index - b.index;
    })
    .map(({ row }) => row);
};

/**
 * Extract the types of the according attributes.
 */
export type InferAttributesTypes<T extends object, Key extends keyof T = keyof T> = T[Key];

/**
 * Convert an union to array union.
 *
 * @example
 * ```ts
 * UnionToArray<string | number> // Array<string> | Array<number>
 * ```
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type UnionToArray<T> = T extends any ? T[] : never;

/**
 * Checks whether the given value is empty.
 *
 * @param value the value to check
 * @returns whether the value is empty
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const isEmpty = (value: any) => {
  if (value === undefined || value === null) return true;
  if (typeof value === 'number' && isNaN(value)) return true;
  if (isString(value) && !value.trim().length) return true;
  if (isSet(value) && !value.size) return true;
  if (isMap(value) && !value.size) return true;
  // Only plain objects and arrays can be "empty" (not e.g. `Date`)
  if ((isPlainObject(value) || Array.isArray(value)) && !Object.keys(value).length) return true;

  return false;
};

/**
 * Converts the given value to a string.
 *
 * @param value the value to stringify
 * @returns the strinified value
 */
export const stringify = (value: unknown): string => {
  if (value == null) return '';
  if (typeof value === 'number' && isNaN(value)) return '';
  if (isString(value)) return value;
  if (isNumber(value)) return value.toString();
  if (isDate(value)) return value.toDateString();
  if (isPlainObject(value) || Array.isArray(value)) return JSON.stringify(value);
  if (isSet(value)) return JSON.stringify(Array.from(value.values()));
  if (isMap(value)) return JSON.stringify(Array.from(value.entries()));
  return String(value) || '';
};

/**
 * Counts the occurrences of each value.
 * The values `null` and `undefined` are ignored.
 *
 * @param data  the dataset
 * @returns a `Map<Value, Occurrences>` map
 */
export const countOccurrences = (data: unknown[]) => {
  const table = new Map<string, number>();

  for (const value of data) {
    if (value === null || value === undefined) continue;

    const str = String(value);
    if (str === 'undefined') continue;
    if (table.has(str)) table.set(str, table.get(str) + 1);
    else table.set(str, 1);
  }

  return table;
};

/**
 * Checks whether given `array` contains the given `val`.
 * There is NO strict comparison.
 * Can be useful when working with numeric attributes and their string counterparts.
 *
 * @param array array to search in
 * @param val value to search
 * @returns whether `val` is included or not
 */
export const arrayIncludes = (array: string[] | number[], val: string | number) => {
  for (const item of array) if (val == item) return true;
  return false;
};
