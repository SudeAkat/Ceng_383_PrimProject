# CENG383 | Teaching Prim's algorithm

## 1. Team and roles

### Ceren Ataberk — interface and learning activities

Ceren Ataberk developed the six lesson screens in index.html, style.css and app.js. She designed the transition from campus buildings to vertices, the neighbour highlights and the cycle warning in the tree-building exercise. She added the graph editor, starting vertex selector and playback controls. The map and code panel show the selected links, candidates, keys, queue and executing lines.

Ceren Ataberk developed the graded questions, hints and results screen. She prepared T6–T8, generated T9 and T10 for the preview and contributed a graph with repeated key improvements. She also developed browser tests and documented the learning activities.

### Sude Akat — algorithm and integration

Sude implemented the adjacency lists, binary min-heap and Prim forest algorithm in core.mjs. She built the command-line runner and the recorder that validates choices, handles ties and replays decisions after Back. She prepared T1–T5, T11 and T12 and automated the integrated suite, including T9 and T10 generation and timing.

Sude connected the interface to the shared core, developed four additional programming questions, packaged the offline build and extended browser coverage to both launch modes. She documented the algorithm and testing. Both members kept individual prompt logs.

## 2. The learner's path

### Teaching plan

1. Graphs. Switch between buildings and vertices. Selecting A highlights B and C. D is reachable through B but is not a neighbour of A.

2. Weights and spanning trees. Learners count how many links a tree needs on seven vertices, then decide whether six links alone guarantee a spanning tree. A triangle can leave another building isolated.

3. Minimum spanning trees. Select prices to build a network. A red dashed loop identifies every link on a cycle. The learner can remove one and compare the resulting cost with Prim's minimum.

4. Prim’s rule. After AC costs 3, extending only from C suggests CB for 5. Prim considers the entire tree and takes AB for 4. FG costs 1 but has neither endpoint in the tree.

The same seven buildings A–G represent vertices 0–6 throughout the campus example. Appendix A illustrates all six lessons.

## 2. The learner's path (continued)

### 5. Choosing the next city

T1 has seven cities and eleven roads. Its first two choices expose the difference between extending the latest road and looking at the entire tree. Later, city 4 offers a second challenge. After city 2 joins, the best known road to 4 costs 7. Once city 3 joins, that price drops to 2.

At a choice frame, a valid answer is any outside city whose finite key equals the minimum. An incorrect answer leaves the frame unchanged. The feedback distinguishes an included city, an unreachable city and a more expensive road. To try a tie, enter AB = AC = 1 and AD = 2 in the editor. Start at A, choose C, then go Back and choose B. Either choice leads to total cost 4.

### 6. From a road to a queue entry

A ticket stores a cost and a city number. The heap keeps a ticket with minimum cost at the top. When a road gets cheaper, the program pushes another ticket. The previous ticket remains until it reaches the top.

On T1, city 4 joins for 2. When the old ticket for 7 appears, the total stays at 15. The learner can compare this step with the guard immediately after the queue pop.

### Quiz and feedback

The four questions check priority order, an obsolete ticket, an improved key and a disconnected graph. The correct actions are to choose C at cost 3 over B at 8, skip the ticket for an included city, push the improved cost of 2, and start a new tree when no crossing road remains.

The four extra questions are ungraded. Five lessons pair a multiple-choice question with a true/false statement. Lesson 3 scores the first submitted tree. The grade is round(100 × correct first attempts / 11). Review preserves the score.

### Course material review

Codex compared the graph representation with CENG383_Intro_to_Graphs.pptx, slides 38–41, and the tree and cut definitions with CENG383_Algorithms_Kruskal.pdf, pp. 3–6. CENG383_Prim.pptx, slides 6–17, supports the campus example and the whole-tree rule.

For question 1, the minimum key goes first (Prim slides 41–42). For questions 2 and 3, the campus trace in CENG383_Algorithms_Prim.pdf, p. 15, shows the new ticket and the skipped old one. Question 4 follows exercise E8 on pp. 18–19. The heap implementation restarts when its queue empties. All four answers agree with the notes.

The updated lesson counts one road per offer (Prim notes, p. 5). Dijkstra adds the distance already travelled (CENG383_Shortest_Paths_From_BFS_to_Dijkstra_FinalVersion.pptx, slide 64). The team still needs to review the final interface text.

## 3. Design decisions

### One implementation for two modes

The ES module core.mjs has no dependency on a browser or on Node file APIs. The terminal entry point prim.mjs parses the course input and prints a single result line. The lesson module imports the same Prim function. Neither mode requires a third-party graph library.

Chrome blocked local module imports. The offline ZIP packages index.html, style.css and bundle.js. The build script combines the same sources for use without a server.

Opening a lesson leaves unanswered checks open. Each lesson displays completed, correct and skipped counts. After all six lessons are complete, the results list explicitly skipped items by lesson and topic. An unanswered skip earns zero. The learner can revisit the topic without changing the first score.

### Recording a decision

The optional recorder observes six events. Root creates a component. Choose shows the decision before a valid removal. Add marks the city as included. Update replaces a cheaper connection's key and parent. Stale records a discarded ticket. Done reports the final forest.

Each snapshot contains the included cities, selected roads, crossing roads, current keys, parent edge IDs and a sorted copy of the queue. The queue view includes obsolete tickets. A crossing road need not be the cheapest road for its outside endpoint. During individual updates, keys reflect only the roads scanned so far.

### Moving through the lesson

Next advances automatic playback. Pick vertices disables Next until a valid choice advances the lesson. Back lets the learner try another tied city. The recorder replays the choices to rebuild later steps. Each frame groups a removal with its key updates. Stage 5 hides stale removals and stage 6 displays them.

The code panel can read the source of prim directly. Each frame supplies a one-based line range. This design assumes unminified source. A source change can affect these ranges, so the playback tests check range bounds and root highlighting.

### Limits

The terminal runner never stores snapshots. Recording a full history of arrays and sorted queues for a large input would dominate memory use. T9 and T10 therefore exercise the terminal path. Chrome tests cover all six lessons, manual ties, negative costs, skips, review and reset. A full accessibility review remains open.

## 4. The Prim core

Each undirected road has a unique ID and appears in both endpoint adjacency lists.
For each outside vertex v, key[v] is the cheapest crossing edge cost found so far.
parentEdge[v] stores that edge's ID, so parallel roads remain distinguishable.
inTree marks vertices already reached. Initially all keys are infinite except the
chosen root, whose zero ticket starts the component without purchasing an edge.

After scanning a new vertex, each outside key is the minimum over all roads to
the visited set, since only roads from the new vertex can improve the previous
minimum. A binary min-heap returns the cheapest ticket. Every improvement inserts
a new ticket. The pop check discards tickets for included vertices and outdated
costs. Thus the next valid ticket selects a cheapest crossing edge.

To see why this works, take a minimum tree containing the roads selected so far.
If the new road is absent, adding it forms a cycle. Another edge on the cycle
crosses the same cut and cannot be cheaper. Replacing that edge keeps the tree
optimal and preserves the earlier choices. When no ticket remains, no road leads
outside the component. Restarting at an unseen vertex gives a minimum forest.

Each edge is scanned twice and causes at most one improvement. The CLI takes
O(n + m log(m + 2)) time and O(n + m) memory. Root tickets are processed in
otherwise empty queues. The optional recorder copies arrays, collects crossing
edges and sorts queue snapshots for small examples. Back revisits stored frames.
Choosing a tied minimum replays the recorded choices and replaces subsequent frames.
The CLI never creates frames.

## 4. Prim implementation

```
function prim(graph, start = 0, record) {
  const n = graph.adj.length;
  if (!Number.isInteger(start) || !graph.adj[start]) throw Error("Invalid start");
  const key = Array(n).fill(Infinity);
  const inTree = Array(n).fill(false);
  const parentEdge = Array(n).fill(null);
  const queue = new MinPriorityQueue();
  const tree = [];
  let weight = 0, components = 0;
  const state = { key, inTree, parentEdge, queue, tree };

  for (let offset = 0; offset < n; offset++) {
    const root = (start + offset) % n;
    if (inTree[root]) continue;
    components++;
    key[root] = 0;
    queue.push(0, root);
    record?.("root", state, weight, root);

    while (queue.items.length) {
      const top = queue.items[0];
      let preferred;
      if (record && !inTree[top.vertex] && top.key === key[top.vertex])
        preferred = record("choose", state, weight, top.vertex);
      const { key: cost, vertex: u } = queue.pop(preferred);
      if (inTree[u] || cost !== key[u]) {
        record?.("stale", state, weight, u, cost);
        continue;
      }
      inTree[u] = true;
      if (parentEdge[u] !== null) {
        tree.push(parentEdge[u]);
        weight += cost;
      }
      record?.("add", state, weight, u);
      for (const { id, v, w } of graph.adj[u]) {
        if (!inTree[v] && w < key[v]) {
          key[v] = w;
          parentEdge[v] = id;
          queue.push(w, v);
          record?.("update", state, weight, v);
        }
      }
    }
  }
  record?.("done", state, weight);
  return { weight, edges: tree.length, connected: components === 1, tree, components };
}
```

## 5. Testing

The CLI runner checks the exact output against Appendix A and verifies the generated
edge counts. One measured T10 run took 196.6 ms (limit 5000 ms) including Node startup and input
parsing, excluding generation (Windows, Node v26.15.1). The runner writes identical timed results to the terminal and tests/results.txt. Timings vary by machine.

```
T1 weight 24 edges 6 connected yes 43.7 ms
T2 weight 17 edges 4 connected yes 49.8 ms
T3 weight 55 edges 9 connected yes 49.1 ms
T4 weight 15 edges 4 connected yes 42.4 ms
T5 weight 0 edges 0 connected yes 45.3 ms
T6 weight 12 edges 4 connected no 43.1 ms
T7 weight 3 edges 3 connected yes 44.1 ms
T8 weight -3 edges 3 connected yes 45.5 ms
T9 weight 6995 edges 999 connected yes 54.8 ms
T10 weight 26733205 edges 99999 connected yes 196.6 ms
T11 weight 6 edges 2 connected no 47.0 ms
T12 weight 1 edges 2 connected yes 46.3 ms
Ceren weight 26 edges 4 connected yes 41.6 ms
```

T11 isolates the starting vertex and the last vertex. The middle component costs
2 + 4 = 6. This catches implementations that stop when the first queue empties.
T12 includes a negative self-loop and parallel roads. The loop cannot connect
cities. The cheaper parallel road and the final link cost −2 + 3 = 1.

Ceren Ataberk's graph improves the offer for vertex 1 from 50 to 9 to 1. The four links cost 2 + 3 + 1 + 20 = 26. This checks repeated improvements to the same vertex.

Playback tests compare all possible starting vertices on the ten small inputs,
check stale tickets, reject invalid choices, and revisit a tie after Back. On T1, Next stayed on the decision after a wrong answer in learner mode. Both modes finished at weight 24.

### Teaching checks

The T1 trace confirms that city 4 receives keys 7 and 2 in order. Three stale pops leave totals of 15, 24 and 24. Playback tests check the joining order and queue counts against CENG383_Prim.pptx, slides 43–52 and 56–66. T1 has 10 pops including 3 stale entries. T3 has 17 including 7 stale entries. The quiz tests check every option and reject an invalid index.

Run node tests/run.mjs, node tests/lesson.mjs and node tests/browser.js from the repository root. Chrome passed all six lessons offline and over HTTP. Jumping to stage 5 left scores and completion unchanged.

## 6. Learner testing

Two learners, labelled A and B, reported no previous knowledge of Prim’s algorithm or minimum spanning trees. The results cover eleven graded activities. The four optional programming questions do not affect the score.

### First attempts

| Learner | Correct | Incorrect | Skipped | Percentage | Score / 100 |
|---|---|---|---|---|---|
| A | 8 | 2 | 1 | 72.73% | 73 |
| B | 9 | 2 | 0 | 81.82% | 82 |

Both learners answered two questions incorrectly. A skipped one additional question. The application divides correct first attempts by 11 and rounds the percentage to the nearest whole point. Learner A completed the application in 28 minutes and Learner B in 24 minutes.

### Learner A — building a minimum spanning tree

A found building a tree independently the most useful activity and also found lesson 3 the most difficult. A needed help choosing low-cost edges and wanted the entire cycle to stand out when a new link closed a loop.

The current interface marks cycle edges with red dashed lines and displays a warning. A useful follow-up would be to ask A to close the triangle ABC, identify all three links and remove one without disconnecting the triangle’s vertices.

### Learner B — connecting keys to the priority queue

B found the graph colours and step-by-step playback useful. The hardest part of lesson 5 was relating each vertex’s key to the entries in the priority queue. B wanted a clearer indication of which vertex had the smallest key and why it was selected.

A proposed improvement is to explain the choice immediately after the learner selects a vertex. For example, after AC, B can join for 4 while E would cost 7. Showing that comparison after the choice would preserve the opportunity to predict the next step.

### Follow-up status

The test notes record suggestions. They do not establish when the cycle highlighting was introduced or whether either learner tested a revised version.

## 7. Working with AI

### Scope and evidence

OpenAI Codex (GPT-6) assisted with code, tests, lessons and documentation. See Ceren-prompt-log.md and Sude-prompt-log.md for prompts and checks. We submit the chat archives separately, including Ceren-sohbet.pdf.

### Reviewing generated work

The runner compares T1–T10 with the handout. Section 5 gives the calculations for T11 and T12. Playback tests also check individual decisions that a correct final total could conceal.

### Three prompts with testable outcomes

Sude 9 identified a possible way to bypass a wrong choice and asked to preserve automatic playback. This gave two tests on T1. Next had to stay on an unanswered decision in learner mode and advance in automatic mode.

Ceren Ataberk’s prompt 5 asked for the cycle itself to turn red and for a short explanation. Selecting AB, AC and BC made the expected result visible. The browser test also checked that an unrelated edge stayed unmarked.

Sude 8 identified the difference between terminal output and saved timings. The runner now prints and saves the same line, so a reviewer can check the five-second limit from the recorded T10 result.

### Three prompts that left decisions open

Sude 1 listed the whole assignment but requested only one original test. The handout required two per team. A better first step would specify team-wide acceptance criteria alongside individual tasks.

Ceren Ataberk’s prompt 3 asked for a more professional interface. It left the visual criteria open. Ceren Ataberk’s prompt 7 later gave a measurable target for the True and False buttons, which the browser test checks for equal size and alignment.

Ceren Ataberk’s prompt 8 requested a results screen without a scoring scale. Ceren Ataberk’s prompt 9 added the 100-point requirement. Specifying the denominator and treatment of retries and skips together would have made the first request clearer.

### How we used AI

We used AI tools to generate source code, but we divided the work ourselves, made our own design decisions and developed original ideas. We manually tested the application, identified bugs and guided the improvements. We used AI primarily to turn our ideas into working code, debug the application and help integrate its components. Throughout the project, we directed the development process and checked the results.

## 7. Working with AI (continued)

### AI mistake 1 — incomplete event coverage in the test

Codex started collecting T1 events after advancing to the second choice.
The original assertion in tests/lesson.mjs failed with 5 !== 6 because root had already passed.
Codex rewound the lesson to root before collecting and checked the exact set of six event names.
Running node tests/lesson.mjs then printed "Lesson tests passed". See the session for the original failure.

### AI mistake 2 — root highlighting

On T1 the original add frame showed lines 30–33 for vertex 0, including the weight update.
Its parent edge is null, so execution skips that update. Codex shortened the range for
component roots and added a test that checks the highlighted source for every T1 addition.

### AI mistake 3 — tie replay

After choosing 3 on T7 and going Back, Codex observed “1 !== 3” in the new regression test.
The recorder had stored the heap's default vertex even when replaying a learner choice.
It now stores the chosen vertex when available. The test goes back, verifies 3, picks 2
instead and finishes at weight 3. Both fixes passed node tests/lesson.mjs.

### Review by Sude

Sude spotted the untracked handout in git status. Codex added a root-specific ignore rule and verified that the report remained tracked. Sude also noticed that the saved results omitted timings. The test runner now saves each printed line, including elapsed time.

Sude questioned whether Next could bypass a wrong choice. Codex reproduced this on T1. The previous recorder rejected vertex 1 but still advanced on Next. The learner mode guard now requires a valid choice. Separate tests preserve automatic playback.

### AI mistake 4 — misaligned campus link

Ceren Ataberk noticed that the line from D to F sloped down even though the two buildings belonged in the same row. The generated coordinates placed D at y = 52 and F at y = 64. Aligning F at 52 fixed the drawing. A check confirmed that DF still cost 9 and the campus tree still cost 24.

## 8. Reflection

### Sude Akat

I learned how easily a correct final result can hide a problem in an interactive lesson. In our campus example, Prim starts at A. The link to B costs 4 and the link to C costs 3, so C should join first. I wondered what would happen if a learner chose B and then pressed Next. The program rejected B but still let the learner advance. The tree could end up costing 24 even though the learner had missed the very first decision.

When I asked Codex to investigate, I wanted to keep automatic playback working. That distinction helped me state exactly what to test. In manual mode, a wrong choice should leave the learner at the same step. In automatic mode, Next should demonstrate the cheapest valid choice.

I also noticed that the terminal showed test times while the saved results left them out. Anyone reading the file would have had to rerun T10 to check the five-second limit. Next time I would specify what evidence each test should save when I ask an AI tool to help write it.

### Ceren Ataberk

I wanted learners to recognise the campus even after the buildings turned into vertices. I asked Codex to keep each building in the same place and highlight its neighbours in purple. Selecting A makes the distinction clear. B and C connect directly to A, while reaching D requires another step through B.

Designing the tree-building exercise helped me understand why Prim only considers links with one endpoint in the tree. Once AB and AC are selected, adding BC closes a triangle without reaching a new building. I asked for all three links to turn red so learners could try removing different edges and see why the three buildings stayed connected.

I also spotted a small slope in the line from D to F. Correcting the drawing left the minimum cost at 24, so checking the total alone would never have caught it. Working with AI taught me to describe what a learner should see as precisely as I describe what the program should calculate. Next time I would include a visual check alongside each new interaction from the start.

## Appendix A. From the campus to a tree

![Lesson 1](screens/lesson1.png)

![Lesson 2](screens/lesson2.png)

![Lesson 3](screens/lesson3.png)

## Appendix A. Choosing and tracing links

![Lesson 4](screens/lesson4.png)

![Lesson 5](screens/lesson5.png)

![Lesson 6](screens/lesson6.png)
