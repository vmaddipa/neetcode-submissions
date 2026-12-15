class Solution {
    /**
     * @param {number[][]} grid
     * @returns {number}
     */
    countPaths(grid: number[][]): number {
        const rows = grid.length;
        const cols = grid[0].length;
        const visited = new Set<string>();

        const dfs = (r: number, c: number) => {
            let count = 0;
            if (visited.has(`${r}, ${c}`) || Math.min(r, c) < 0 || r >= rows || c >= cols || grid[r][c] === 1) {
                return 0;
            }
            if (r === rows - 1 && c === cols - 1) {
                return 1;
            }
            visited.add(`${r}, ${c}`);

            count += dfs(r, c + 1);
            count += dfs(r - 1, c);
            count += dfs(r + 1, c);
            count += dfs(r, c - 1);

            visited.delete(`${r}, ${c}`);
            return count;
        };

        return dfs(0, 0);
    }
}
