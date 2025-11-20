/**
 * Type guard to check if an object has a logger with an info method.
 *
 * @param obj - The object to check
 * @returns True if the object has a logger with an info method, false otherwise
 *
 * @internal
 */
function hasLogger(
  obj: unknown
): obj is { logger: { info: (msg: string) => void } } {
  return (
    typeof obj === "object" &&
    obj !== null &&
    "logger" in obj &&
    typeof (obj as any).logger?.info === "function"
  );
}

/**
 * Creates a type-safe configuration manager with initialization tracking.
 * Provides setter and getter methods for configuration objects with optional logging.
 *
 * @typeParam T - The type of the configuration object
 * @param name - The name of the configuration for logging purposes
 * @returns An object with set and get methods for configuration management
 *
 * @example
 * ```typescript
 * interface DatabaseConfig {
 *   host: string;
 *   port: number;
 *   logger?: { info: (msg: string) => void };
 * }
 *
 * const dbConfig = createConfig<DatabaseConfig>("Database");
 *
 * // Set the configuration
 * dbConfig.set({
 *   host: "localhost",
 *   port: 5432,
 *   logger: console
 * });
 *
 * // Get the configuration
 * const config = dbConfig.get();
 * ```
 *
 * @public
 */
export function createConfig<T extends object>(name: string) {
  let _config: T | null = null;

  return {
    /**
     * Sets the configuration and logs initialization.
     *
     * @param options - The configuration object to set
     * @throws Will log to provided logger or console if no logger is available
     *
     * @public
     */
    set: (options: T) => {
      _config = options;
      if (hasLogger(options)) {
        options.logger.info(`[${name}Config] initialized`);
      } else {
        console.log(`[${name}Config] initialized`);
      }
    },

    /**
     * Gets the current configuration.
     *
     * @returns The current configuration object
     * @throws {Error} If the configuration has not been initialized
     *
     * @public
     */
    get: (): T => {
      if (!_config) throw new Error(`[${name}Config] is not initialized.`);
      return _config;
    },
  };
}
