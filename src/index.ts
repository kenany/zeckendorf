import forEachRight from 'lodash.foreachright';

/**
 * Calculates the Zeckendorf representation of an integer.
 *
 * @param n The non-negative integer to represent.
 * @returns A number whose decimal digits are the Zeckendorf representation of
 *   `n`, from the largest Fibonacci number down to `1`. For long representations
 *   use {@link zeckendorfDigits} to avoid rounding.
 *
 * @example
 * ```ts
 * zeckendorf(33);
 * // => 1010101
 * ```
 */
export function zeckendorf(n: number): number {
  return Number.parseInt(zeckendorfDigits(n), 10);
}

/**
 * Returns the Zeckendorf digits without converting them to a decimal number.
 *
 * @param n The non-negative safe integer to represent.
 * @returns The digits from the largest Fibonacci number down to `1`.
 */
export function zeckendorfDigits(n: number): string {
  if (n === 0) {
    return '0';
  }

  const fibs = [1];
  let next = 2;
  while (next <= n) {
    fibs.push(next);
    next += fibs.at(-2) as number;
  }

  let sb = '';
  forEachRight(fibs, (fib) => {
    sb += fib <= n ? '1' : '0';
    if (fib <= n) {
      n -= fib;
    }
  });
  return sb;
}
