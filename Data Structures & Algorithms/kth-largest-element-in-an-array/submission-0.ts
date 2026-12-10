class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    findKthLargest(nums: number[], k: number): number {
        const maxHeap = new MaxPriorityQueue();

        for(const num of nums){
            maxHeap.enqueue(num);
        }

        while(k-1>0){
            maxHeap.dequeue();
            k--;
        }

        return maxHeap.size()>0?maxHeap.front(): 0;

    }
}
