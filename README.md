# Campus Links · CENG 383

Campus Links teaches minimum spanning trees and Prim's algorithm through six interactive lessons on a campus map.

## Team contributions

### Ceren — User interface and learning activities

- Built the six lesson screens, campus map and graph view in [index.html](index.html), [style.css](style.css) and [app.js](app.js).
- Designed the neighbour highlighting, cycle warnings and hands-on activity where learners build a minimum spanning tree.
- Implemented the custom graph editor, starting vertex selector, Back and Next controls, and visual displays for the tree, candidate edges, keys and priority queue.
- Developed the graded Quick Checks, feedback, scoring and results screen.
- Prepared T6–T8, contributed [a test graph with repeated key improvements](tests/Ceren.txt) and developed the [browser tests](tests/browser.js).
- Documented the learner's path in the [interface notes](Ceren-report.md) and recorded [Ceren's AI prompts](Ceren-prompt-log.md).

### Sude Akat — Prim's algorithm, testing and integration

- Implemented the weighted graph, binary min-heap priority queue and Prim's algorithm in [core.mjs](core.mjs), including stale entry checks and minimum spanning forests for disconnected graphs.
- Built the [terminal runner](prim.mjs) and the [step recorder](lesson.mjs). The recorder validates vertex choices, accepts tied minimum keys and supports replay after Back.
- Prepared T1–T5 and two original graphs, T11 and T12. Automated the [combined test suite](tests/run.mjs), including T9–T10 generation and [performance measurements](tests/results.txt).
- Developed the four ungraded Lesson 6 practice questions and [tests for playback, choices and quiz answers](tests/lesson.mjs).
- Connected Ceren's interface to the shared Prim implementation, added the [offline build](build.mjs) and extended browser tests to cover offline and server-based use.
- Prepared the algorithm and testing sections of the [project report](docs/report.pdf) and recorded [Sude's AI prompts](Sude-prompt-log.md).

## Run on Windows

Extract the ZIP first, then double-click **index.html** to open it in Chrome.
Keep **index.html**, **style.css** and **bundle.js** in the same folder.
The lessons work offline without Node.js, a terminal or a server.

Open any lesson from the top menu or use Continue without answering. Moving between lessons
does not record a skip or mark a lesson complete. Finish or explicitly skip the checks in
all six lessons to see the final score. Select cable costs in lesson 3.
In lesson 5 choose Pick vertices to answer on the map. Back restores the previous decision.
Answering or explicitly skipping both quiz questions earns the lesson tick. Incorrect answers
and skips earn no points. Results list skipped checks by lesson, number and topic.
Returning to a lesson preserves the first score and any skips.
Lesson 6 shows the live Prim source and stale pops. Its four extra practice questions are ungraded.

## Test

Development and terminal tests require Node.js (tested with v26.15.1). No npm packages are needed.
After editing core.mjs, lesson.mjs or app.js, run `node build.mjs` and include the updated
bundle.js in the submission. Run `node build.mjs --check` to verify it is current.
For live development, `node server.js` serves the source modules at http://127.0.0.1:3830/.

```powershell
node prim.mjs tests/T1.txt
node tests/run.mjs
node tests/lesson.mjs
node tests/browser.js
```

The CLI accepts a filename or stdin. Use n m followed by m lines u v w with zero-based endpoints.
The first command prints `weight 24 edges 6 connected yes`. The second regenerates T9 and T10,
checks T1–T12 and Ceren's graph, and replaces [timed results](tests/results.txt) when all pass.
Times include Node startup and reading the graph, excluding generation. T10 must finish under 5000 ms.
The third command checks playback and quiz logic. The last runs all six lessons both offline and on a
temporary local server in headless Chrome, falling back to Edge. Set CHROME to override the browser path.

## Integration

Both the UI and CLI import core.mjs. In app.js each completed queue removal groups the add and update
snapshots from lesson.mjs. Lesson 5 skips stale frames. Lesson 6 displays them. A manual click uses
the recorder's choose method before advancing. The start selector supplies the initial vertex.
Use prim directly for large graphs. Full playback is intended for small classroom graphs.

## Credits

The CENG383 project handout supplies T1–T8 and generation rules for T9–T10. Course notes are cited
in the report and [interface notes](Ceren-report.md). OpenAI Codex (GPT-6) assisted with JavaScript,
HTML/CSS, tests, lesson text, integration and documentation.

## Custom practice
In lesson 5 expand **Build your own graph**. Choose 2–7 vertices and enter one cost per undirected pair. Blank removes a link. Use integers from −99 to 99. Run Prim requires a connected graph. Campus map returns to the example. Custom edits last only within the lesson.

Try four vertices with AB = 1, AC = 1 and AD = 2. Start at A and select Pick vertices. Both B and C are valid. Choose C, go Back and try B. Both runs should cost 4. Use Tab or Shift+Tab to move, Enter or Space to activate buttons and arrow keys on selects.

## Quick Check scores
The final score is round(100 × correct first attempts / 11). Each check has equal weight. Five lessons each have two questions. Lesson 3 scores the first Check my tree submission. Edits before submission are free. Choose Skip question or Skip activity to move on without answering. Skipping an unanswered check earns zero. A prior first answer stays recorded. Results open after all six lessons and show the score out of 100 and the number of correct first attempts. Review keeps the original scores. Starting a new attempt or reloading the page clears this session.
