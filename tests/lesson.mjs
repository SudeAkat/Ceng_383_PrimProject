import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseGraph, prim } from "../core.mjs";
import { createLesson, code, checkQuiz, stage6 } from "../lesson.mjs";

const graph = i => parseGraph(readFileSync(new URL("T" + i + ".txt", import.meta.url), "utf8"));
function advance(l, event) {
  while (l.current.event !== event) {
    assert.notEqual(l.current.event, "done");
    l.next();
  }
  return l.current;
}
const learner = createLesson(graph(1), 0, { mode: "learner" });
const rootChoice = learner.next();
assert.equal(learner.requiresChoice, true);
assert.equal(learner.next(), rootChoice);
assert.equal(learner.choose(0).ok, true);
assert.equal(learner.requiresChoice, false);
const decision = advance(learner, "choose");
assert.equal(learner.next(), decision);
assert.equal(learner.choose(1).ok, false);
assert.equal(learner.next(), decision);
assert.equal(learner.choose(2).ok, true);
assert.equal(learner.current.event, "add");
assert.equal(learner.current.vertex, 2);
const revisited = learner.back();
assert.equal(learner.next(), revisited);
for (const v of [2,1,3,4,5,6]) {
  advance(learner, "choose");
  assert.equal(learner.choose(v).ok, true);
}
assert.equal(advance(learner, "done").weight, 24);
const auto = createLesson(graph(1), 0, { mode: "auto" });
assert.equal(auto.next().event, "choose");
assert.equal(auto.requiresChoice, false);
assert.equal(auto.next().event, "add");
assert.equal(advance(auto, "done").weight, 24);

const l = createLesson(graph(7));
advance(l, "choose");
l.next();
advance(l, "choose");
assert.equal(l.choose(0).ok, false);
assert.equal(l.choose(3).ok, true);
assert.equal(l.current.vertex, 3);
l.back();
assert.equal(l.current.vertex, 3, "Back should show the chosen tie");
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
const trace = createLesson(graph(1));
const changes = [];
const skipped = [];
while (trace.current.event !== "done") {
  const s = trace.current;
  const [a,b] = s.lines;
  if (s.event === "add")
    assert.equal(code.slice(a-1,b).join(" ").includes("weight +="), s.parentEdge[s.vertex] !== null);
  if (s.event === "update" && s.vertex === 4) changes.push(s.key[4]);
  if (s.event === "stale") skipped.push([s.vertex, s.cost, s.weight]);
  trace.next();
}
assert.deepEqual(changes, [7,2]);
assert.deepEqual(skipped, [[4,7,15],[5,9,24],[6,10,24]]);
assert.equal(stage6.quiz.length, 4);
for (const [index, answer] of [1,0,1,0].entries()) {
  for (const choice of stage6.quiz[index].options.keys())
    assert.equal(checkQuiz(index, choice).ok, choice === answer);
}
assert.throws(() => checkQuiz(0, -1), RangeError);
// CENG383_Prim slides 43–52 and 56–66. Check the queue operations as well as the result.
for (const [id, order, pops, stale] of [
  [1, [0,2,1,3,4,5,6], 10, 3],
  [3, [0,2,3,1,4,5,6,7,9,8], 17, 7]
]) {
  const lesson = createLesson(graph(id));
  const joined = [];
  let pushes = 0, skips = 0;
  while (lesson.current.event !== "done") {
    const { event, vertex } = lesson.current;
    if (event === "root" || event === "update") pushes++;
    if (event === "add") joined.push(vertex);
    if (event === "stale") skips++;
    lesson.next();
  }
  assert.deepEqual(joined, order);
  assert.equal(pushes, pops);
  assert.equal(joined.length + skips, pops);
  assert.equal(skips, stale);
  assert.equal(lesson.current.queue.length, 0);
}
console.log("Lesson tests passed");
