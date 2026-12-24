# Learner’s path and interface · draft

1. The campus gives each vertex a familiar meaning. The learner traces the direct connections from the library before working with costs.
2. The same map gains cost labels. The triangle ABC shows how a redundant link creates a cycle. Counting new buildings explains why six links are necessary.
3. Clicking a cost toggles a cable. The check distinguishes missing connections, cycles and expensive trees. It compares the learner's sum with Prim's result without revealing the answer in advance.
4. After AC, following only C would cost 5 to reach B. The tree offers AB for 4. The exchange argument explains why the cheapest crossing edge is safe.
5. The learner can replay a trace or choose vertices. Solid and dashed strokes distinguish tree and candidate edges. Keys show the cheapest offer for each outside building. Changing the start changes the order. With distinct weights the MST is unique. With ties different trees can have the same optimal cost.
6. The code view includes stale removals. The offer for E improves from 7 to 2. The old pair stays visible until removal, when the algorithm skips it.

## Design and checks
HTML controls overlay an SVG graph. Saving snapshots for the seven-building lesson lets Back restore the queue as well as the tree. The CLI skips recording to avoid copying large states.

Ceren's extra graph improves vertex 1 from 50 to 9 to 1. The chosen weights are 2, 3, 1 and 20. The expected total is 26 with four edges. Charging an outdated offer would inflate it. See tests/preview-results.txt for preliminary results only.

## Review still needed
Add a screenshot per stage after integration. Compare each definition, quiz and trace with lecture notes. Repeat tests on the final core. Record two beginner sessions separately with prior knowledge, first-attempt scores out of six, difficulties, observations and changes. Include the full Codex session export in the evidence list.

## AI review note
The initial queue lesson described B offering D a link without showing an actual replacement. Tracing the campus edges showed that C offers E a link of 7 before D offers 2. The revised lesson follows this specific stale entry. This was an AI self-review, pending team verification.

## Custom practice and AI error review
In lesson 5 a learner can change the vertex count, edit undirected links and compare starts. The editor requires a connected graph so the exercise always produces one tree. The CLI continues to support disconnected graphs. Solid and dashed lines, a text list and keyboard focus indicators supplement colour. The new link pulses unless reduced motion is enabled.

Code inspection exposed a limitation when extending the original campus exercise. The old pick function accepted any minimum key but advanced a fixed trace. With AB = AC = 1, choosing C from A could add B. The original campus had distinct weights and hid this issue. The preview now replays the prefix with the selected vertex preferred among ties. The browser test uses four equal offers, chooses E then D, goes Back and chooses C, and checks the actual vertex identities. This was verified by Codex. Team review remains pending.
