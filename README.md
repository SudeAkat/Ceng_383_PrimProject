# Campus Links · CENG 383
Ceren and Sude — an interactive introduction to minimum spanning trees.

Open index.html directly in Google Chrome on Windows. No installation or server is needed. Complete each check to unlock the next lesson. In lesson 3 click cost labels to select cables. In lesson 5 choose Pick vertices to answer on the map. Start resets the walkthrough. Use Tab and Enter to operate buttons.

## Testing
Run from the project root with Node.js (tested with 26.15.1).

- `node preview.js tests/T6.txt` runs one graph.
- `node tests/run.js` generates T9 and T10 locally, runs T6–T10 and Ceren's case and saves tests/preview-results.txt. Timing includes process startup.
- `node tests/run.js prim.js` repeats these checks against Sude's Node CLI once available and saves tests/integration-results.txt.
- `node tests/browser.js` checks the six lessons in headless Chrome. Set CHROME to the executable path if installed elsewhere. Uses a temporary browser profile.

## Integration
Ceren's UI currently uses preview.js for both the CLI and browser. Sude's final core and T1–T5 are pending. The lesson 6 draft must follow the final implementation. Keep prim(n, edges, start, record) or update trace() in app.js. Edges use [u,v,weight]. The callback receives mutable state after each pop and relaxation or stale skip. trace() copies it immediately. The highlighted excerpt in walk() depends on the exact source and must be reviewed when replacing the core. The campus example has distinct weights. The optional fifth argument tieOrder preserves valid learner choices when keys tie. Keep that behaviour when integrating.

## Credits
The CENG 383 Project II handout supplied the campus graph, T6–T8, the generator rules and required outputs. OpenAI Codex (GPT-6) generated the initial teaching text, UI, reference algorithm, automated tests and documentation. Human review pending. No third-party runtime libraries.


## Custom practice
In lesson 5 expand **Build your own graph**. Choose 2–7 vertices and enter one cost per undirected pair. Blank removes a link. Use integers from −99 to 99. Run Prim requires a connected graph. Campus map returns to the example. Custom edits last only within the lesson.

Try four vertices with AB = 1, AC = 1 and AD = 2. Start at A and select Pick vertices. Both B and C are valid. Choose C, go Back and try B. Both runs should cost 4. Use Tab or Shift+Tab to move, Enter or Space to activate buttons and arrow keys on selects.

## Quick Check scores
The final score is round(100 × correct first attempts / 11). Each check has equal weight. Five lessons each have two questions. Lesson 3 scores the first Check my tree submission. Edits before submission are free. Choose Skip question or Skip activity to move on without answering. Skipping an unanswered check earns zero. A prior first answer stays recorded. Results open after all six lessons and show the score out of 100 and the number of correct first attempts. Review keeps the original scores. Starting a new attempt or reloading the page clears this session.
