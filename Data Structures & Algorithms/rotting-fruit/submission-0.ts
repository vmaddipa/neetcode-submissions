class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid: number[][]): number {
        const q: number[][] = [];
        let fresh = 0;
        let time = 0;

        // Initial scan: count fresh, add all rotten to queue
        for (let r = 0; r < grid.length; r++) {
            for (let c = 0; c < grid[0].length; c++) {
                if (grid[r][c] === 1) fresh++;
                if (grid[r][c] === 2) q.push([r, c]);
            }
        }

        const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];
        while (fresh > 0 && q.length > 0) {
            const size = q.length; // Process only current level
            for (let i = 0; i < size; i++) {
                const [r, c] = q.shift();
                for (const [dr, dc] of directions) {
                    const nr = r + dr, nc = c + dc;
                    if (nr >= 0 && nr < grid.length && nc >= 0 && nc < grid[0].length && grid[nr][nc] === 1) {
                        grid[nr][nc] = 2;
                        q.push([nr, nc]);
                        fresh--;
                    }

                }
            }
            time++;

        }
        return fresh === 0 ? time : -1;

    }
}