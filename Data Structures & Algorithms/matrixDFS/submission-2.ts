class Solution {
    /**
     * @param {number[][]} grid
     * @returns {number}
     */
    countPaths(grid: number[][]): number {
        const rows = grid.length;
        const cols = grid[0].length;
        const visited = Array(rows).fill(null).map(() => Array(cols).fill(false));

        const dfs = (r: number, c: number) => {
            if (grid[0][0] === 1 || grid[rows - 1][cols - 1] === 1) return 0;

            let count = 0;
            if (Math.min(r, c) < 0 || r >= rows || c >= cols || visited[r][c] || grid[r][c] === 1) {
                return 0;
            }
            if (r === rows - 1 && c === cols - 1) {
                return 1;
            }
            visited[r][c] = true;

            count += dfs(r, c + 1);
            count += dfs(r - 1, c);
            count += dfs(r + 1, c);
            count += dfs(r, c - 1);

            visited[r][c] = false;
            return count;
        };

        return dfs(0, 0);
    }
}
