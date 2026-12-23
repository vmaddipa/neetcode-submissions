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
        // Using BFS
        const q:number[] = [];
        const visited = new Set<number>();

        q.push(src);

        while(q.length){
            const len = q.length;
            const node = q.shift();
            for(let i=0; i< len; i++){
                if(this.graph.get(node).has(dst)) return true;

                if(visited.has(node)) continue;

                q.push(...this.graph.get(node)?? []);
                visited.add(node);
            }
        }
        return false;
    }
}
