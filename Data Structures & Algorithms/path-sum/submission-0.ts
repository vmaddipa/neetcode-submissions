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
    /**
     * @param {TreeNode} root
     * @param {number} targetSum
     * @return {boolean}
     */
    hasPathSum(root: TreeNode | null, targetSum: number): boolean {

        const hasPath = (node: TreeNode | null, currSum: number): boolean => {
            if (!node) return false;
            currSum = currSum+node.val;

            if (!node.left && !node.right){
                return currSum === targetSum;
            }
            if(hasPath(node.left, currSum)){
                return true;
            }
             if(hasPath(node.right, currSum)){
                return true;
            }
            return false;
        }

        return hasPath(root, 0);

    }
}
