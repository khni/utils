import { TimeUnit, ValidTimeString } from "./types.js";

/**
 * Mapping of time units to their singular and plural names.
 *
 * @internal
 */
const unitMap: Record<TimeUnit, { singular: string; plural: string }> = {
  ms: { singular: "millisecond", plural: "milliseconds" },
  s: { singular: "second", plural: "seconds" },
  m: { singular: "minute", plural: "minutes" },
  h: { singular: "hour", plural: "hours" },
  d: { singular: "day", plural: "days" },
};

/**
 * Parses a time string into its numeric value and human-readable unit.
 * Useful for generating user-friendly time descriptions.
 *
 * @param input - A valid time string in the format `${number}${TimeUnit}`
 * @returns An object containing the numeric value and properly pluralized unit name
 * @throws {Error} If the time string format is invalid
 *
 * @example
 * ```typescript
 * // Returns { timeValue: 10, timeUnit: "minutes" }
 * const result1 = parseTimeString("10m");
 *
 * // Returns { timeValue: 1, timeUnit: "hour" }
 * const result2 = parseTimeString("1h");
 *
 * // Returns { timeValue: 500, timeUnit: "milliseconds" }
 * const result3 = parseTimeString("500ms");
 * ```
 *
 * @public
 */
export function parseTimeString(input: ValidTimeString): {
  timeValue: number;
  timeUnit: string;
} {
  const match = input.match(/^(\d+)(ms|s|m|h|d)$/);

  if (!match) {
    throw new Error(`Invalid time string: ${input}`);
  }

  const [, rawValue, timeUnit] = match;
  const timeValue = Number(rawValue);
  const names = unitMap[timeUnit as TimeUnit];

  return {
    timeValue,
    timeUnit: timeValue === 1 ? names.singular : names.plural,
  };
}
