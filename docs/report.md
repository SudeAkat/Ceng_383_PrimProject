# Draft for sections 4 and 5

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
The CLI never creates frames. Include the final prim function from core.mjs in the PDF.

## 5. Testing

The CLI runner checks the exact output against Appendix A and verifies the generated
edge counts. The last measured T10 run took 228.5 ms including Node startup and input
parsing, excluding generation (Windows, Node v26.15.1). Timings vary by machine.

```
T1 weight 24 edges 6 connected yes
T2 weight 17 edges 4 connected yes
T3 weight 55 edges 9 connected yes
T4 weight 15 edges 4 connected yes
T5 weight 0 edges 0 connected yes
T6 weight 12 edges 4 connected no
T7 weight 3 edges 3 connected yes
T8 weight -3 edges 3 connected yes
T9 weight 6995 edges 999 connected yes
T10 weight 26733205 edges 99999 connected yes
T11 weight 6 edges 2 connected no
T12 weight 1 edges 2 connected yes
```

T11 isolates the starting vertex and the last vertex. The middle component costs
2 + 4 = 6. This catches implementations that stop when the first queue empties.
T12 includes a negative self-loop and parallel roads. The loop cannot connect
cities. The cheaper parallel road and the final link cost −2 + 3 = 1.

Playback tests compare all possible starting vertices on the ten small inputs,
check stale tickets, reject invalid choices, and revisit a tie after Back.
Before submission, compare Stage 6 and both quiz answers with the lecture notes,
cite the relevant pages and record any corrections.

## Personal reflection prompts for Sude

Write the half-page reflection in your own words. Trace how T1 changes city 4's key,
explain why a stale ticket is harmless, and describe one AI suggestion you personally
checked and how the evidence affected your decision.
