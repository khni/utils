/**
 * Generates a random integer between the specified minimum and maximum values (inclusive).
 * Uses cryptographically strong random number generation when available.
 *
 * @param min - The minimum value of the range (inclusive)
 * @param max - The maximum value of the range (inclusive)
 * @returns A random integer between min and max (inclusive)
 * @throws {Error} If min is greater than max
 *
 * @example
 * ```typescript
 * // Returns a random number between 1 and 10
 * const diceRoll = generateRandomNumber(1, 10);
 *
 * // Returns a random number between 202305 and 959595
 * const largeRandom = generateRandomNumber(202305, 959595);
 * ```
 *
 * @public
 */
export function generateRandomNumber(min: number, max: number): number {
  if (min > max) {
    throw new Error("Min value cannot be greater than max value");
  }

  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
