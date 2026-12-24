class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses: number, prerequisites: number[][]): boolean {
        const adj: number[][] = Array.from(
            { length: numCourses },
            () => []
        );

        for (const [course, prereq] of prerequisites) {
            adj[course].push(prereq);
        }

        const visiting = new Set<number>();
        const visited = new Set<number>();
        const dfs = (course: number): boolean => {
            if (visiting.has(course)) return false; // cycle detected
            if (visited.has(course)) return true;   // already checked

            visiting.add(course);

            for (const prereq of adj[course]) {
                if (!dfs(prereq)) {
                    return false;
                }
            }

            visiting.delete(course);
            visited.add(course);
            return true;
        };

        for (let course = 0; course < numCourses; course++) {
            if (!dfs(course)) {
                return false;
            }
        }

        return true;

    }
}
