/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node: Node | null): Node | null {
        if (!node) return null;

        const clones = new Map<Node, Node>();
        clones.set(node, new Node(node.val));

        const q = [node];

        while (q.length) {
            const curr = q.shift()!;
            const currClone = clones.get(curr)!;

            for (const neighbor of curr.neighbors) {
                if (!clones.has(neighbor)) {
                    clones.set(neighbor, new Node(neighbor.val));
                    q.push(neighbor);
                }
                currClone.neighbors.push(clones.get(neighbor)!);
            }
        }

        return clones.get(node)!;

    }
}
