class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @returns {number[][]}
     */
    combinationSum(nums: number[], target: number): number[][] {
        const result: number[][] = [];
        const sub: number[] = [];

        const dfs = (i: number, remaining: number) => {
            if (remaining === 0) {
                result.push([...sub]);
                return;
            }

            if (remaining < 0 || i >= nums.length) {
                return;

            }

            //include
            sub.push(nums[i]);
            dfs(i, remaining - nums[i]);

            //exclude
            sub.pop();
            dfs(i + 1, remaining);
        };

        dfs(0, target);
        return result;

    }
}
