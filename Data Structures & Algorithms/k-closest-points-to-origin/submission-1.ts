class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points: number[][], k: number): number[][] {
        const minHeap = new MinPriorityQueue((item)=> item[0]);
        const result:number[][] = [];
        for(const point of points){
            const [x, y]=point;
            const distFromOrigin = (x*x)+(y*y);

            minHeap.enqueue([distFromOrigin, x, y]);
        }

        while(k>0){
            const [, x , y] = minHeap.dequeue();
            result.push([x, y]);
            k--;
        }

        return result;
    }
}
