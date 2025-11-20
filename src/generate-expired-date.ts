/**
 * Supported time units for time string formatting.
 *
 * @public
 */
export type TimeUnit = "ms" | "s" | "m" | "h" | "d";

/**
 * A valid time string in the format: number followed by time unit.
 * Examples: "10m", "1h", "7d", "30s", "500ms"
 *
 * @public
 */
export type ValidTimeString = `${number}${TimeUnit}`;

/**
 * Generates an expired date based on the given time string.
 * Calculates a future date by adding the specified time duration to the current time.
 *
 * @param timeString - A string in the format `${number}${TimeUnit}` (e.g., "10m", "7d", "60s", "1000ms")
 * @returns A Date object representing the expiration time
 * @throws {Error} If the time string format is invalid or uses unsupported time units
 *
 * @example
 * ```typescript
 * // Get a date 10 minutes from now
 * const expiry = generateExpiredDate("10m");
 *
 * // Get a date 7 days from now
 * const weekFromNow = generateExpiredDate("7d");
 *
 * // Get a date 30 seconds from now
 * const soon = generateExpiredDate("30s");
 * ```
 *
 * @public
 */
export function generateExpiredDate(timeString: ValidTimeString): Date {
  // Extract the numeric value and unit from the string
  const match = timeString.match(/^(\d+)([a-z]+)$/i);

  if (!match || !match[1] || !match[2]) {
    throw new Error(
      'Invalid time string format. Use format like "10m", "7d", "60s", or "1000ms"'
    );
  }

  const value = parseInt(match[1], 10);
  const unit = match[2].toLowerCase();

  const now = new Date();

  switch (unit) {
    case "ms":
      return new Date(now.getTime() + value);
    case "s":
      return new Date(now.getTime() + value * 1000);
    case "m":
      return new Date(now.getTime() + value * 60 * 1000);
    case "h":
      return new Date(now.getTime() + value * 60 * 60 * 1000);
    case "d":
      return new Date(now.getTime() + value * 24 * 60 * 60 * 1000);
    default:
      throw new Error(`Unsupported time unit: ${unit}. Use ms, s, m, h, or d`);
  }
}
