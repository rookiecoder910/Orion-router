import chalk from "chalk";

/**
 * UI Helper Functions
 */

export function success(message) {
  console.log(chalk.green(`\n✓ ${message}\n`));
}

export function error(message) {
  console.log(chalk.red(`\n✗ ${message}\n`));
}

export function info(message) {
  console.log(chalk.blue(`\n${message}\n`));
}

export function warn(message) {
  console.log(chalk.yellow(`\n⚠ ${message}\n`));
}

export function gray(message) {
  console.log(chalk.gray(message));
}

// Minimal ora-compatible spinner (start/stop/succeed/fail/text) — the `ora`
// dependency was dropped, so this logs one line per state change instead of animating.
export function spinner(text) {
  const s = {
    text,
    start(t) { if (t) s.text = t; console.log(chalk.gray(`… ${s.text}`)); return s; },
    stop() { return s; },
    succeed(t) { console.log(chalk.green(`✓ ${t || s.text}`)); return s; },
    fail(t) { console.log(chalk.red(`✗ ${t || s.text}`)); return s; },
  };
  return s;
}

export function printSection(title) {
  console.log(chalk.blue(`\n${title}\n`));
}

export function printKeyValue(key, value, isSuccess = false) {
  const color = isSuccess ? chalk.green : chalk.gray;
  console.log(color(`  ${key}: ${value}`));
}

export function printList(items, isSuccess = false) {
  const symbol = isSuccess ? "✓" : "✗";
  const color = isSuccess ? chalk.green : chalk.gray;
  items.forEach((item) => {
    console.log(color(`  ${symbol} ${item}`));
  });
}
