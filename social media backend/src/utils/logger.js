// /**
//  * Logging utility with different verbosity levels
//  */

// const LOG_LEVELS = {
// 	VERBOSE: "verbose",
// 	CRITICAL: "critical",
// };

// const currentLogLevel = process.env.LOG_LEVEL || LOG_LEVELS.VERBOSE;

// /**
//  * Log verbose messages (debug, info, etc.)
//  * @param {...any} args - Arguments to log
//  */
// const verbose = (...args) => {
// 	if (currentLogLevel === LOG_LEVELS.VERBOSE) {
// 		console.log("[VERBOSE]", new Date().toISOString(), ...args);
// 	}
// };

// /**
//  * Log critical messages (errors, warnings, etc.)
//  * @param {...any} args - Arguments to log
//  */
// const critical = (...args) => {
// 	console.error("[CRITICAL]", new Date().toISOString(), ...args);
// };

// module.exports = {
// 	verbose,
// 	critical,
// 	LOG_LEVELS,
// };


















// src/utils/logger.js
/**
 * Logging utility with different verbosity levels
 */

const LOG_LEVELS = {
  VERBOSE: "verbose",
  CRITICAL: "critical",
};

const currentLogLevel = process.env.LOG_LEVEL || LOG_LEVELS.VERBOSE;

/**
 * Log verbose messages (debug, info, etc.)
 * @param {...any} args - Arguments to log
 */
const verbose = (...args) => {
  if (currentLogLevel === LOG_LEVELS.VERBOSE) {
    console.log("[VERBOSE]", new Date().toISOString(), ...args);
  }
};

/**
 * Log critical messages (errors, warnings, etc.)
 * @param {...any} args - Arguments to log
 */
const critical = (...args) => {
  console.error("[CRITICAL]", new Date().toISOString(), ...args);
};

/**
 * Useful aliases
 */
const error = (...args) => critical(...args);
const warn = (...args) => {
  if (currentLogLevel === LOG_LEVELS.VERBOSE) {
    console.warn("[WARN]", new Date().toISOString(), ...args);
  } else {
    console.error("[WARN]", new Date().toISOString(), ...args);
  }
};

module.exports = {
  verbose,
  critical,
  error,
  warn,
  LOG_LEVELS,
};
