export class Dijkstra {
    constructor(nodes, edges) {
        this.nodes = nodes;
        this.edges = edges;
        this.adjacencyList = this.buildAdjacencyList();
    }

    buildAdjacencyList() {
        const list = {};
        this.nodes.forEach(node => {
            list[node.id] = [];
        });

        this.edges.forEach(edge => {
            if (list[edge.from] && list[edge.to]) {
                list[edge.from].push({ node: edge.to, weight: edge.weight });
                list[edge.to].push({ node: edge.from, weight: edge.weight }); // Undirected graph
            }
        });

        return list;
    }

    findShortestPath(startId, endId) {
        const distances = {};
        const previous = {};
        const queue = new PriorityQueue();

        this.nodes.forEach(node => {
            distances[node.id] = Infinity;
            previous[node.id] = null;
        });

        distances[startId] = 0;
        queue.enqueue(startId, 0);

        while (!queue.isEmpty()) {
            const currentId = queue.dequeue().element;

            if (currentId === endId) {
                // Path found
                const path = [];
                let current = endId;
                while (current) {
                    path.unshift(current);
                    current = previous[current];
                }
                return { path, distance: distances[endId] };
            }

            if (distances[currentId] === Infinity) continue;

            const neighbors = this.adjacencyList[currentId];
            if (neighbors) {
                neighbors.forEach(neighbor => {
                    const alt = distances[currentId] + neighbor.weight;
                    if (alt < distances[neighbor.node]) {
                        distances[neighbor.node] = alt;
                        previous[neighbor.node] = currentId;
                        queue.enqueue(neighbor.node, alt);
                    }
                });
            }
        }

        return { path: [], distance: Infinity }; // No path found
    }
}

class PriorityQueue {
    constructor() {
        this.items = [];
    }

    enqueue(element, priority) {
        const queueElement = { element, priority };
        let added = false;
        for (let i = 0; i < this.items.length; i++) {
            if (queueElement.priority < this.items[i].priority) {
                this.items.splice(i, 0, queueElement);
                added = true;
                break;
            }
        }
        if (!added) {
            this.items.push(queueElement);
        }
    }

    dequeue() {
        return this.items.shift();
    }

    isEmpty() {
        return this.items.length === 0;
    }
}
