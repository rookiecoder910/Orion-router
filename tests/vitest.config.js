import { resolve, join } from "path";
import { mkdtempSync } from "fs";
import { tmpdir } from "os";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));

// Never let tests touch the real router database. Several tests create provider
// connections without isolating themselves ("RUN WITH AN ISOLATED DB"), so a plain
// `vitest run` used to write fixture accounts into the live data dir. Default every run
// to a throwaway DATA_DIR; an explicit DATA_DIR from the caller still wins.
const TEST_DATA_DIR = process.env.DATA_DIR || mkdtempSync(join(tmpdir(), "9router-test-"));

export default {
  test: {
    environment: "node",
    env: { DATA_DIR: TEST_DATA_DIR },
    globals: true,
    include: ["**/*.test.js"],
    // Don't scan into git worktrees nested under .claude/ — they carry their
    // own copies of the test files but lack an installed node_modules (open-sse,
    // etc.), which makes provider imports fail during collection.
    exclude: ["**/node_modules/**", "**/.claude/**", "**/dist/**"],
    // Allow many it.concurrent cases (real provider smoke runs ~50 providers in parallel)
    maxConcurrency: 60,
    // Suppress noisy console output from handlers under test
    silent: false,
  },
  resolve: {
    // Use array form so subpath aliases (e.g. "@/lib/db/index.js") resolve correctly.
    alias: [
      { find: /^open-sse\//, replacement: resolve(__dirname, "../open-sse") + "/" },
      { find: "open-sse", replacement: resolve(__dirname, "../open-sse") },
      { find: /^@\//, replacement: resolve(__dirname, "../src") + "/" },
    ],
  },
};
