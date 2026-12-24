export class Graph {
  constructor(n) {
    if (!Number.isInteger(n) || n < 1) throw Error("Expected at least one vertex");
    this.adj = Array.from({ length: n }, () => []);
    this.edges = [];
  }

  addEdge(u, v, w) {
    if (![u, v].every(x => Number.isInteger(x) && this.adj[x]) || !Number.isFinite(w))
      throw Error("Invalid endpoint or weight");
    const id = this.edges.length;
    this.edges.push({ id, u, v, w });
    this.adj[u].push({ id, v, w });
    this.adj[v].push({ id, v: u, w });
  }
}

export function parseGraph(text) {
  const [n, m, ...data] = text.trim().split(/\s+/).map(Number);
  if (!Number.isInteger(m) || data.length !== 3 * m) throw Error("Invalid edge count");
  const graph = new Graph(n);
  for (let i = 0; i < data.length; i += 3)
    graph.addEdge(data[i], data[i + 1], data[i + 2]);
  return graph;
}

// Binary min-heap implementing the priority queue. Equal keys may leave in any order.
export class MinPriorityQueue {
  items = [];

  push(key, vertex) {
    const a = this.items;
    let i = a.length;
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (a[parent].key <= key) break;
      a[i] = a[parent];
      i = parent;
    }
    a[i] = { key, vertex };
  }

  pop(preferred) {
    const a = this.items;
    if (!a.length) return;
    // Only interactive mode searches for a particular tied minimum.
    let i = preferred == null ? 0 :
      a.findIndex(x => x.key === a[0].key && x.vertex === preferred);
    if (i < 0) throw Error("Expected a minimum key");
    const min = a[i];
    const last = a.pop();
    if (i === a.length) return min;
    // Replacing a minimum never requires moving upward.
    while (2 * i + 1 < a.length) {
      let child = 2 * i + 1;
      if (child + 1 < a.length && a[child + 1].key < a[child].key) child++;
      if (last.key <= a[child].key) break;
      a[i] = a[child];
      i = child;
    }
    a[i] = last;
    return min;
  }
}

export function prim(graph, start = 0, record) {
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
