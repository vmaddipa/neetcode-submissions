class Graph {
    private graph = new Map<number, Set<number>>();
    constructor() { }

    /**
     * @param {number} src
     * @param {number} dst
     * @return {void}
     */
    addEdge(src: number, dst: number): void {
        if (!this.graph.has(src)) this.graph.set(src, new Set<number>());
        if (!this.graph.has(dst)) this.graph.set(dst, new Set<number>());

        this.graph.get(src)!.add(dst);
    }

    /**
     * @param {number} src
     * @param {number} dst
     * @return {boolean}
     */
    removeEdge(src: number, dst: number): boolean {
        const adj = this.graph.get(src);
        if (!adj) return false;

        return adj.delete(dst);
    }

    /**
     * @param {number} src
     * @param {number} dst
     * @return {boolean}
     */
    hasPath(src: number, dst: number): boolean {
        if (src === dst) return true;
        // Using BFS
        const q: number[] = [];
        const visited = new Set<number>();

        q.push(src);
        visited.add(src);

        while (q.length) {
            const len = q.length;
            const node = q.shift();
            const neighbors = this.graph.get(node);
            if (!neighbors) continue;

            for (const neighbor of neighbors) {
                if (neighbor === dst) return true;

                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    q.push(neighbor);
                }
            }

        }
        return false;
    }
}
