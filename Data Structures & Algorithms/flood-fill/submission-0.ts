class Solution {
    /**
     * @param {number[][]} image
     * @param {number} sr
     * @param {number} sc
     * @param {number} color
     * @return {number[][]}
     */
    floodFill(
        image: number[][],
        sr: number,
        sc: number,
        color: number,
    ): number[][] {
        const originalColor = image[sr][sc];
        if (color === originalColor) {
            return image;
        }

        const dfs = (r: number, c: number) => {
            if (Math.min(r, c) < 0 || r >= image.length || c >= image[0].length) {
                return;
            }

            if (image[r][c] !== originalColor) {
                return;
            }
            image[r][c] = color;

            dfs(r, c + 1);
            dfs(r - 1, c);
            dfs(r + 1, c);
            dfs(r, c - 1);
        }

        dfs(sr, sc);
        return image;
    }
}
