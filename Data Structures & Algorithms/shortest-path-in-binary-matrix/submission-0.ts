class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    shortestPathBinaryMatrix(grid: number[][]): number {
        if (grid[0][0] === 1) return -1;

        const rows = grid.length;
        const cols = grid[0].length;
        if (grid[rows - 1][cols - 1] === 1) return -1;
        if (rows === 1 && cols === 1) return 1;

        const visited = Array(rows).fill(null).map(() => Array(cols).fill(false));
        visited[0][0] = true;

        const dirs = [[0, 1], [1, 0], [-1, 0], [0, -1], [1, 1], [-1, -1], [-1, 1], [1, -1]];
        const q: number[][] = [[0, 0]];
        let length = 1;

        while (q.length > 0) {
            const levelLength = q.length;
            for (let i = 0; i < levelLength; i++) {
                let [r, c] = q.shift()!;
                if (r === rows - 1 && c === cols - 1) {
                    return length;
                }

                for (let [dr, dc] of dirs) {
                    const i = r + dr;
                    const j = c + dc;
                    if (Math.min(i, j) < 0 || i >= rows || j >= cols || visited[i][j] || grid[i][j] === 1) {
                        continue;
                    }

                    visited[i][j] = true;
                    q.push([i, j]);
                }
            }
            length++;
        }
        return -1;
    }
}
