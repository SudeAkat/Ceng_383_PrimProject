# CENG383 | Teaching Prim's algorithm (draft)

## 1. Team and roles

Sude Akat is responsible for the graph representation, the priority queue, Prim's algorithm, the terminal runner, automated checks and the step recorder. She also prepares the programming lesson and the technical sections of this report.

Ceren is responsible for the browser interface and the learner's path through the six stages. The browser and terminal now share the same Prim function. The map labels vertices 0 through 6 as buildings A through G.

## 2. The learner's path

### Teaching plan

1. Graphs. Start with a campus map. Click the library to highlight its neighbours, then switch to a graph without moving the buildings.

2. Weights and spanning trees. Give each road a cost. Ask which road can be removed from a cycle without disconnecting the map. A spanning tree connects all n cities with n - 1 roads and no cycle.

3. Minimum spanning trees. Ask the learner to build a cheap network on T1. Compare the sum with the result computed by Prim. Different trees can have the same minimum cost.

4. Prim's rule. Starting at 0 on T1, take road 0-2 for 3. Looking only at city 2 suggests paying 5 for 2-1. The whole tree offers 0-1 for 4. Ask which road Prim takes and why.

The campus stays in the same positions across all six stages. In stage 3, selecting the triangle ABC highlights the cycle in red. Appendix A shows each stage in Chrome.

## 2. The learner's path (continued)

### 5. Choosing the next city

T1 has seven cities and eleven roads. Its first two choices expose the difference between extending the latest road and looking at the entire tree. Later, city 4 offers a second challenge. After city 2 joins, the best known road to 4 costs 7. Once city 3 joins, that price drops to 2.

At a choice frame, a valid answer is any outside city whose finite key equals the minimum. An incorrect answer leaves the frame unchanged. The feedback distinguishes an included city, an unreachable city and a more expensive road. T7 offers a second exercise in which several answers are equally cheap.

### 6. From a road to a queue entry

A ticket stores a cost and a city number. The heap keeps a ticket with minimum cost at the top. When a road gets cheaper, the program pushes another ticket. The previous ticket remains until it reaches the top.

On T1, city 4 joins for 2. When the old ticket for 7 appears, the total stays at 15. The learner can compare this step with the guard immediately after the queue pop.

### Quiz and feedback

The four questions check priority order, an obsolete ticket, an improved key and a disconnected graph. The correct actions are to choose C at cost 3 over B at 8, skip the ticket for an included city, push the improved cost of 2, and start a new tree when no crossing road remains.

The four practice questions are optional. The score counts eleven first attempts across the course. Five lessons each have two checks and stage 3 has one tree-building task. Skips score zero. Review preserves the original score.

### Course material review

Codex compared the graph representation with CENG383_Intro_to_Graphs.pptx, slides 38–41, and the tree and cut definitions with CENG383_Algorithms_Kruskal.pdf, pp. 3–6. CENG383_Prim.pptx, slides 6–17, supports the campus example and the whole-tree rule.

For question 1, the minimum key goes first (Prim slides 41–42). For questions 2 and 3, the campus trace in CENG383_Algorithms_Prim.pdf, p. 15, shows the new ticket and the skipped old one. Question 4 follows exercise E8 on pp. 18–19. The heap implementation restarts when its queue empties. All four answers agree with the notes.

The updated lesson counts one road per offer (Prim notes, p. 5). Dijkstra adds the distance already travelled (CENG383_Shortest_Paths_From_BFS_to_Dijkstra_FinalVersion.pptx, slide 64). The team still needs to review the final interface text.

## 3. Design decisions

### One implementation for two modes

The ES module core.mjs has no dependency on a browser or on Node file APIs. The terminal entry point prim.mjs parses the course input and prints a single result line. The lesson module imports the same Prim function. Neither mode requires a third-party graph library.

Chrome blocked local module imports. The offline ZIP packages index.html, style.css and bundle.js. The build script combines the same sources for use without a server.

Anyone can open any lesson. Only explicit skips count as skipped answers. Results require all six lessons to be completed.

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

Ceren's graph improves the offer for vertex 1 from 50 to 9 to 1. The four links cost 2 + 3 + 1 + 20 = 26. This checks repeated improvements to the same vertex.

Playback tests compare all possible starting vertices on the ten small inputs,
check stale tickets, reject invalid choices, and revisit a tie after Back. On T1, Next stayed on the decision after a wrong answer in learner mode. Both modes finished at weight 24.

### Teaching checks

The T1 trace confirms that city 4 receives keys 7 and 2 in order. Three stale pops leave totals of 15, 24 and 24. Playback tests check the joining order and queue counts against CENG383_Prim.pptx, slides 43–52 and 56–66. T1 has 10 pops including 3 stale entries. T3 has 17 including 7 stale entries. The quiz tests check every option and reject an invalid index.

Run node tests/run.mjs, node tests/lesson.mjs and node tests/browser.js from the repository root. Chrome passed all six lessons offline and over HTTP. Jumping to stage 5 left scores and completion unchanged.

## 6. Learner testing

### Protocol for two first-time learners

Recruit two people unfamiliar with MSTs. Record anonymous identifiers and prior knowledge. Ask each person to complete the six stages independently. Observe their first incorrect choice on T1 and ask them to explain the difference between the two tickets for city 4.

Record correct first attempts out of 11 and the number skipped. Ask what the learner would do if no road reached a remaining city. Record any help given separately from the answer.

### Learner A

Prior experience, observed difficulty, first-attempt score out of 11, explanation and suggested change are pending.

### Learner B

Prior experience, observed difficulty, first-attempt score out of 11, explanation and suggested change are pending.

### Follow-up

After each session document the change made, the observation that motivated it and how it was checked. No learner observations or scores have been supplied.

## 7. Working with AI

### Scope and evidence

OpenAI Codex (GPT-6) generated the initial JavaScript implementation, tests, lesson text and report draft. The first request supplied the assignment and the division of work. Follow-up requests asked for measured results and clarified the scope. The team log in docs/log.md links to Ceren-prompt-log.md and records the original wording and distinguishes automated checks from pending human review.

### Reviewing generated work

The course handout provides independent expected outputs for T1 through T10. The runner checks all three fields and the generated edge counts. T11 and T12 add hand-calculable cases for isolated vertices, parallel roads and a negative loop. A matching total alone cannot establish that a learner saw the right step. Playback tests cover that gap.

### Three prompts with testable outcomes

Sude 9 identified a possible way to bypass a wrong choice and asked to preserve automatic playback. This gave two tests on T1. Next had to stay on an unanswered decision in learner mode and advance in automatic mode.

Ceren 5 asked for the cycle itself to turn red and for a short explanation. Selecting AB, AC and BC made the expected result visible. The browser test also checked that an unrelated edge stayed unmarked.

Sude 8 identified the difference between terminal output and saved timings. The runner now prints and saves the same line, so a reviewer can check the five-second limit from the recorded T10 result.

### Three prompts that left decisions open

Sude 1 listed the whole assignment but requested only one original test. The handout required two per team. A better first step would specify team-wide acceptance criteria alongside individual tasks.

Ceren 3 asked for a more professional interface. It left the visual criteria open. Ceren 7 later gave a measurable target for the True and False buttons, which the browser test checks for equal size and alignment.

Ceren 8 requested a results screen without a scoring scale. Ceren 9 added the 100-point requirement. Specifying the denominator and treatment of retries and skips together would have made the first request clearer.

These selections are proposed for team review. Both members still need to attach session exports or links and estimate the share of AI-generated code and text after reviewing the final files.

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

## 8. Reflection

### Sude Akat

Personal text pending. Describe one step of Prim that changed your understanding, a specific AI output you checked yourself and what you would do differently next time.

### Ceren

Personal text pending. Describe a design choice, how a learner responded to it and one AI suggestion you accepted or revised.

Each member should replace these prompts with half a page in their own words.

## Appendix A. From the campus to a tree

![Lesson 1](screens/lesson1.png)

![Lesson 2](screens/lesson2.png)

![Lesson 3](screens/lesson3.png)

## Appendix A. Choosing and tracing links

![Lesson 4](screens/lesson4.png)

![Lesson 5](screens/lesson5.png)

![Lesson 6](screens/lesson6.png)
