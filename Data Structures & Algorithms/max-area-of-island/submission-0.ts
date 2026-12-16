class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid: number[][]): number {
        const rows = grid.length;
        const cols = grid[0].length;
        const visited = Array(rows).fill(null).map(()=> Array(cols).fill(false));
      
        let maxCount = 0;
        const dfs = (r: number, c: number): number => {
            let count = 1;
            if (
                r < 0 ||
                c < 0 ||
                r >= rows ||
                c >= cols ||
                grid[r][c] === 0 ||
                visited[r][c]
            ) {
                return 0;
            }
            visited[r][c]=true;

            count+=dfs(r + 1, c);
            count+=dfs(r - 1, c);
            count+=dfs(r, c + 1);
            count+=dfs(r, c - 1);

            return count;

        };

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === 1 && !visited[r][c]) {
                    maxCount = Math.max(dfs(r, c), maxCount);
                    dfs(r, c);
                }
            }
        }

        return maxCount;

    }
}
