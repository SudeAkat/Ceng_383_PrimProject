import { writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";

process.chdir(fileURLToPath(new URL("..", import.meta.url)));
function generate(test, n, steps, mod, m) {
  const lines = [n + " " + m];
  for (let i = 0; i < n; i++) {
    for (const d of steps) {
      const j = i + d;
      if (j < n) lines.push([i, j, (i + 1) * (j + 3) % mod + 1].join(" "));
    }
  }
  assert.equal(lines.length - 1, m);
  writeFileSync("tests/" + test + ".txt", lines.join("\n") + "\n");
}
generate("T9", 1000, [1,2,3,4,5,6,7,8,9,10], 101, 9945);
generate("T10", 100000, [1,7], 1009, 199992);

const expected = [
  [24,6], [17,4], [55,9], [15,4], [0,0], [12,4,"no"],
  [3,3], [-3,3], [6995,999], [26733205,99999], [6,2,"no"], [1,2], [26,4]
];
const results = expected.map(([weight, edges, connected = "yes"], i) => {
  const test = i === 12 ? "Ceren" : "T" + (i + 1);
  const start = performance.now();
  const output = execFileSync(process.execPath, ["prim.mjs", "tests/" + test + ".txt"],
    { encoding: "utf8" }).trim();
  const ms = performance.now() - start;
  const line = [test, output, ms.toFixed(1), "ms"].join(" ");
  console.log(line);
  assert.equal(output, ["weight", weight, "edges", edges, "connected", connected].join(" "));
  if (test === "T10") assert.ok(ms < 5000, "T10 exceeded time limit");
  return line;
});
writeFileSync("tests/results.txt", results.join("\n") + "\n");
