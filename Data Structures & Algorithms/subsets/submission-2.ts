class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums: number[]): number[][] {
        const result: number[][] = [];
        const subset: number[] = [];

        const dfs = (i: number) => {
            if(i>=nums.length){
                result.push([...subset]);
                return;
            }

            //include
            subset.push(nums[i]);
            dfs(i+1);

            //exclude
            subset.pop();
            dfs(i+1);
        };

        dfs(0);
        return result;
    }
}
