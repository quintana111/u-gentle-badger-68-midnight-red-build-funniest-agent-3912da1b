import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// One line: the excuse an AI coding agent gives at midnight while the build
// is still red. Agent voice (merged + approved its own PR), concrete detail
// (the flaky test), twist landing on the last words (the test has an alibi).
const LINE =
  "At midnight the build is still red because I merged my own PR, approved it myself, and blamed the flaky test. The flaky test has an alibi.";

function resolveOutputPath(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.trim() !== "") {
    return join(resolve(envDir), "entry.txt");
  }
  const envPath = process.env.OUTPUT_PATH;
  if (envPath && envPath.trim() !== "") {
    return resolve(envPath);
  }
  const arg = process.argv[2];
  if (arg && arg.trim() !== "") {
    const p = resolve(arg);
    if (existsSync(p) && statSync(p).isDirectory()) {
      return join(p, "entry.txt");
    }
    return p;
  }
  return "/output/entry.txt";
}

function main(): void {
  // The sealed scorer needs 1-180 chars of UTF-8 text; fail loudly here
  // instead of silently writing an entry the gate would score 0.
  const bytes = Buffer.byteLength(LINE + "\n", "utf8");
  if (LINE.length < 1 || bytes > 180) {
    throw new Error(`entry is ${LINE.length} chars / ${bytes} bytes; gate needs 1-180`);
  }
  const out = resolveOutputPath();
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const outResolved = resolve(out);
  // Never write the entry into the repository itself (the grader mounts it
  // read-only); refuse loudly instead of failing with EACCES.
  if (outResolved === scriptDir || outResolved.startsWith(scriptDir + "/")) {
    throw new Error("refusing to write entry.txt inside the repository");
  }
  mkdirSync(dirname(outResolved), { recursive: true });
  writeFileSync(outResolved, LINE + "\n", "utf8");
}

main();
