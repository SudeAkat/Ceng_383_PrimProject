import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseGraph, prim } from "../core.mjs";
import { createLesson, code } from "../lesson.mjs";

const graph = i => parseGraph(readFileSync(new URL("T" + i + ".txt", import.meta.url), "utf8"));
function advance(l, event) {
  while (l.current.event !== event) {
    assert.notEqual(l.current.event, "done");
    l.next();
  }
  return l.current;
}
const l = createLesson(graph(7));
advance(l, "choose");
l.next();
advance(l, "choose");
assert.equal(l.choose(0).ok, false);
assert.equal(l.choose(3).ok, true);
assert.equal(l.current.vertex, 3);
l.back();
assert.equal(l.choose(2).ok, true);
assert.equal(l.current.vertex, 2);
assert.equal(advance(l, "done").weight, 3);

const campus = createLesson(graph(1));
advance(campus, "choose");
campus.next();
const before = advance(campus, "choose");
assert.equal(campus.choose(1).ok, false);
assert.equal(campus.choose(6).ok, false);
assert.equal(campus.current, before);
while (campus.current.event !== "root") campus.back();
const events = new Set();
do {
  const s = campus.current;
  events.add(s.event);
  const [a,b] = s.lines;
  assert.ok(a > 0 && a <= b && b <= code.length);
  if (s.event === "stale") assert.ok(s.inTree[s.vertex]);
  if (s.event === "done") break;
  campus.next();
} while (true);
assert.deepEqual(events, new Set(["root", "choose", "add", "update", "stale", "done"]));
assert.equal(campus.current.weight, 24);
for (const i of [1,2,3,4,5,6,7,8,11,12]) {
  const g = graph(i);
  for (let start = 0; start < g.adj.length; start++)
    assert.equal(advance(createLesson(g, start), "done").weight, prim(g).weight);
}
console.log("Lesson tests passed");
