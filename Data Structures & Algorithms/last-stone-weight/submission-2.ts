class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones: number[]): number {
            const maxHeap = new MaxPriorityQueue();

            for(const stone of stones){
                maxHeap.enqueue(stone);
            }

            while(maxHeap.size()>1){
                const x = maxHeap.dequeue();
                const y = maxHeap.dequeue();

                if(x!==y){
                    maxHeap.enqueue(x-y);
                }
                
            }

            return maxHeap.isEmpty() ? 0 : maxHeap.front();
    }
}
