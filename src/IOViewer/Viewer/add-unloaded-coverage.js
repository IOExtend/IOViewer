// Node reports only the modules the tests loaded. Add the other sources to the LCOV report as uncovered.
import { appendFileSync, globSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const report = "test-results/coverage/lcov.info";
const reported = new Set(
  readFileSync(report, "utf8")
    .split(/\r?\n/)
    .filter((line) => line.startsWith("SF:"))
    .map((line) => resolve(line.slice(3))),
);

for (const file of globSync("src/**/*.js").sort()) {
  if (reported.has(resolve(file))) continue;
  // Count lines as Node does for loaded modules: every line, comments and blanks included.
  const lines = readFileSync(file, "utf8").replace(/\n$/, "").split("\n");
  const data = lines.map((_, index) => `DA:${index + 1},0\n`).join("");
  appendFileSync(report, `TN:\nSF:${file}\n${data}LH:0\nLF:${lines.length}\nend_of_record\n`);
}
