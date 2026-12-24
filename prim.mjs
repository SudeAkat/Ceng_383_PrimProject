import { readFileSync } from "node:fs";
import { parseGraph, prim } from "./core.mjs";

try {
  const graph = parseGraph(readFileSync(process.argv[2] ?? 0, "utf8"));
  const { weight, edges, connected } = prim(graph);
  console.log("weight", weight, "edges", edges, "connected", connected ? "yes" : "no");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
