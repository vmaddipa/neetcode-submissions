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
        const visited = new Set<number>();

        const dfs = (node: number) : boolean => {
            if(node === dst){
                return true;
            }

            visited.add(node);
            for(const neighbor of this.graph.get(node)?? []){
                if(!visited.has(neighbor) && dfs(neighbor)){
                    return true;
                }
            }
            return false;

        }



        return dfs(src);
    }
}
