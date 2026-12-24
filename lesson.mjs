import { prim } from "./core.mjs";

export const code = prim.toString().split("\n");
const ranges = {
  root: ["components++", "queue.push(0"],
  choose: ["const top", "queue.pop("],
  stale: ["queue.pop(", "continue;"],
  add: ["inTree[u] = true", "weight +="],
  startComponent: ["inTree[u] = true", "if (parentEdge[u]"],
  update: ["for (const { id", "queue.push(w"],
  done: ["return { weight", "return { weight"]
};

function linesFor(event) {
  const [first, last] = ranges[event];
  const from = code.findIndex(line => line.includes(first));
  const to = code.findIndex((line, i) => i >= from && line.includes(last));
  return [from + 1, to + 1];
}

// Replay only small classroom graphs. A new choice replaces the future after Back.
export function createLesson(graph, start = 0, { mode = "auto" } = {}) {
  if (mode !== "auto" && mode !== "learner") throw new RangeError("Invalid lesson mode");
  let index = 0;
  const choices = [];
  function replay() {
    const steps = [];
    let turn = 0;
    prim(graph, start, (event, state, weight, vertex, cost) => {
      const { key, inTree, tree, queue, parentEdge } = state;
      const candidates = graph.edges.filter(e => inTree[e.u] !== inTree[e.v]);
      steps.push({
        event, weight, cost, turn,
        vertex: event === "choose" ? choices[turn] ?? vertex : vertex,
        lines: linesFor(event === "add" && parentEdge[vertex] === null ? "startComponent" : event),
        key: [...key], inTree: [...inTree], parentEdge: [...parentEdge],
        tree: tree.map(id => graph.edges[id]), candidates,
        queue: queue.items.map(x => ({ ...x })).sort((a,b) => a.key - b.key)
      });
      if (event === "choose") return choices[turn++];
    });
    return steps;
  }

  let steps = replay();
  const requiresChoice = () => mode === "learner" && steps[index].event === "choose";
  return {
    get current() { return steps[index]; },
    get requiresChoice() { return requiresChoice(); },
    next() {
      if (!requiresChoice() && index < steps.length - 1) index++;
      return steps[index];
    },
    back() { return steps[index = Math.max(index - 1, 0)]; },
    choose(v) {
      const s = steps[index];
      const reject = message => ({ ok: false, message });
      if (s.event !== "choose") return reject("Advance to the next choice first.");
      if (!Number.isInteger(v) || v < 0 || v >= s.key.length) return reject("Unknown vertex.");
      if (s.inTree[v]) return reject("This vertex is already included. Pick a new vertex.");
      if (s.key[v] === Infinity) return reject("No road from the tree reaches this vertex yet. Check the component start or a crossing road.");
      const min = s.queue[0].key;
      if (s.key[v] !== min)
        return reject(`Your road costs ${s.key[v]}. A cheaper road from the tree costs only ${min}.`);
      choices.length = s.turn;
      choices.push(v);
      steps = replay();
      index++;
      return { ok: true, message: s.parentEdge[v] === null ?
        "This starts a component. No road is needed." : "Correct. This is a cheapest crossing road." };
    }
  };
}

export const stage6 = {
  title: "How does the program find the cheapest road?",
  sections: [
    ["root", "Start with a free first city. The other cities have key ∞ until we find a road to them."],
    ["update", "A key is the cost of the cheapest known road from the tree to an outside city. Count just that road. If reaching its starting city cost 6 and the new road costs 2, the offer is 2. Push a new (key, city) ticket whenever the key drops."],
    ["choose", "The priority queue gives us a lowest-cost ticket first. A binary heap keeps a minimum at its top. Equal cheapest roads are both valid."],
    ["add", "Mark the city as included. Add the road saved for it and count its cost once."],
    ["stale", "An old ticket can still turn up. Skip it if the city is included or its key has changed. On T1 watch city 4 improve from 7 to 2 after city 3 joins."],
    ["done", "Every city is included. If the queue emptied with cities still outside, the program started another tree. Together these trees form a minimum spanning forest."]
  ],
  quiz: [
    { question: "The queue holds (8, B) and (3, C). Both are current. Which comes first?",
      options: ["B", "C"], answer: 1, feedback: "3 is the smaller key, so C comes first." },
    { question: "City 4 joined for 2. Its old (7, 4) ticket appears. What now?",
      options: ["Skip it", "Add 7 to the cost"], answer: 0, feedback: "City 4 is already included. The old ticket buys no new connection." },
    { question: "A city has key 7. A new road from the tree costs 2. What does our code do?",
      options: ["Keep only the old ticket", "Push a ticket for 2", "Add both costs"], answer: 1,
      feedback: "Save the cheaper road, set the key to 2 and push a new ticket. The old ticket will be skipped." },
    { question: "The queue is empty but a city is still outside. What happens next?",
      options: ["Start a new tree", "Invent a free road"], answer: 0,
      feedback: "No road crosses the gap. The next component gets its own starting city without adding an edge." }
  ]
};

export function checkQuiz(index, choice) {
  const item = stage6.quiz[index];
  if (!Number.isInteger(index) || !item || !Number.isInteger(choice) ||
      choice < 0 || choice >= item.options.length) throw new RangeError("Invalid quiz selection");
  return { ok: choice === item.answer, message: item.feedback };
}
