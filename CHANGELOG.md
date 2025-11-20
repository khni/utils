# @khni/utils

## 1.0.0

### Major Changes

- **Initial Release - v1.0.0**

  This is the first release of `@khni/utils`, a utility library providing essential TypeScript functions for common development tasks.

  **Configuration Management**

  - `createConfig()` - Type-safe configuration manager with initialization tracking and optional logging support

  **Time Utilities**

  - `generateExpiredDate()` - Generate future dates from time strings (e.g., "1h", "30m", "7d")
  - `parseTimeString()` - Parse time strings into human-readable formats with automatic pluralization
  - Types: `TimeUnit` and `ValidTimeString` for type-safe time operations

  **Number Utilities**

  - `generateRandomNumber()` - Cryptographically secure random number generation within ranges
  - `getSafeNumberFromEnv()` - Safe environment variable parsing with fallback values

  - Full TypeScript support with comprehensive type definitions
  - Comprehensive error handling with descriptive error messages
  - Built-in logging integration support
  - Proper input validation and sanitization
