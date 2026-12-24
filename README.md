# Ceng_383_PrimProject
An interactive educational app for Prim's Algorithm and Minimum Spanning Trees.

Sude Akat develops the algorithm and tests. Ceren develops the interface.
This branch contains the core and classroom API. The visual interface is pending.
Install Node.js (tested on Windows with v26.15.1). No npm packages are required.
Run these commands from the repository root.

```powershell
node prim.mjs tests/T1.txt
node tests/run.mjs
node tests/lesson.mjs
```

The first command prints `weight 24 edges 6 connected yes`. Omit the filename to read stdin.
Use a first line of n m followed by m undirected edges u v w, numbered from 0.
The second command generates T9 and T10 locally, checks all 12 outputs and writes
[results](tests/results.txt) after all checks pass. Each time in milliseconds includes
Node startup, input reading and computation, excluding graph generation. T10 must take
less than 5000 ms. Rerunning replaces the previous timings.
The third command checks step playback and choices.

## Browser integration

Use unbundled ES modules over HTTP. Adjust paths relative to the importing module.

```js
import { parseGraph } from "./core.mjs";
import { createLesson, code, stage6 } from "./lesson.mjs";
const graph = parseGraph(await (await fetch("./tests/T1.txt")).text());
const lesson = createLesson(graph, 0);
console.log(lesson.current, code, stage6);
```

The default mode is automatic. For learner-driven playback use
`createLesson(graph, 0, { mode: "learner" })`. Set `nextButton.disabled = lesson.requiresChoice`
on each render. In this mode Next stays on every choose frame, including after Back,
until a correct choice advances the lesson. Render immediately after choose without calling next.

Bind Back and Next to `lesson.back()` and `lesson.next()`. Render `lesson.current`
after each action. Use tree and candidates as edge objects, inTree and key as arrays
indexed by city, and queue as sorted tickets including old entries. Display Infinity as ∞.
Highlight the inclusive 1-based lines range in code. At choose, call
`lesson.choose(vertexNumber)` and display its message. Wrong picks leave the frame unchanged.
The first choice in each component is its assigned root. A valid choice advances to add.
At done, show the total weight. Treat graph and frames as read-only and recreate the lesson
after edits. Use small graphs for playback. Use prim(graph, start) for large inputs.
Stage 6 sections pair event names with explanations. Import `checkQuiz` from lesson.mjs
and call `checkQuiz(questionIndex, optionIndex)` for zero-based indices. Display the
returned `message` and use `ok` to indicate correctness.

## Credits

Course handout Appendix A supplies T1–T8 and generation rules for T9–T10.
OpenAI Codex (GPT-6) generated the initial core, lesson module, tests and draft documentation.
See [process log](docs/log.md) and [report draft](docs/report.md).
