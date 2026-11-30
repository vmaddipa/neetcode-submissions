/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    private result: number[] = [];
    /**
     * @param {TreeNode} root
     * @return {number[]}
     */
    rightSideView(root: TreeNode | null): number[] {
        if (!root) return [] as number[];

        let q = [root];
        let result = [];

        while (q.length) {
            const levelSize = q.length;
            let rightMost: TreeNode | null = null;
            for (let i = 0; i < levelSize; i++) {
                const node = q.shift();
                if (node) {
                    rightMost = node;
                    q.push(node.left);
                    if (node.left) q.push(node.left);
                    if (node.right) q.push(node.right);
                }
            }
            if (rightMost) result.push(rightMost.val);
        }
        return result;

    }
}
