import { PriorityQueue } from './PriorityQueue.js';

/**
 * Finds a shortest path from start node s to terminal node t
 * using Dijkstra's shortest path algorithm.
 *
 * The graph G must have non-negative edge weights.
 *
 * @template TNode
 * @param {TNode} s - Start node.
 * @param {TNode} t - Terminal node.
 * @param {object} G - The graph.
 * @returns {TNode[]} A shortest path from s to t,
 * or an empty list if no path exists.
 */
export function shortestPathDijkstra(s, t, G) {

    // Let distMap and prevMap be empty maps.
    const distMap = new Map();
    const prevMap = new Map();

    // Let visitedSet be an empty set.
    const visitedSet = new Set();

    // Let PQ be an empty priority queue.
    const PQ = new PriorityQueue(G.numberOfNodes());

    // Insert s into PQ with priority 0.
    PQ.enqueue(s, 0);

    // Set distMap(s) = 0.
    distMap.set(G.key(s), 0);

    // While PQ is not empty:
    while (!PQ.isEmpty()) {

        // Let n be the node in PQ with the smallest priority,
        // and remove it from PQ.
        const n = PQ.dequeue();
        const nKey = G.key(n);

        // If n is visited:
        if (visitedSet.has(nKey)) {
            // Continue to next iteration.
            continue;
        }

        // Add n to visitedSet.
        visitedSet.add(nKey);

        // If n is the terminal node t:
        if (G.identicalNodes(n, t)) {

            // Reconstruct the path from s to t
            // by following prevMap backwards from t.
            const path = [];
            let current = n;

            while (current !== undefined) {
                path.push(current);
                current = prevMap.get(G.key(current));
            }

            // Reverse it, and return it.
            return path.reverse();
        }

        // For each neighbor m of n:
        for (const [m, weight] of G.neighbors(n)) {

            const mKey = G.key(m);

            // If m is in visitedSet:
            if (visitedSet.has(mKey)) {
                // Continue to next iteration.
                continue;
            }

            // Let newDist = distMap(n) + weight.
            const newDist =
                distMap.get(nKey) + weight;
            // If m is not in distMap
            // or newDist < distMap(m):
            if (
                !distMap.has(mKey) ||
                newDist < distMap.get(mKey)
            ) {

                // Set distMap(m) = newDist.
                distMap.set(mKey, newDist);

                // Set prevMap(m) = n.
                prevMap.set(mKey, n);

                // Insert m into PQ with priority newDist.
                PQ.enqueue(m, newDist);
            }
        }
    }

    // Return an empty list.
    return [];
}