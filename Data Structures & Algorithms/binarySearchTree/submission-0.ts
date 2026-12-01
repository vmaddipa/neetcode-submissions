class TreeNode {
    key: number;
    val: number;
    left: TreeNode | null;
    right: TreeNode | null;

    constructor(key: number, val: number) {
        this.key = key;
        this.val = val;
        this.left = null;
        this.right = null;
    }
}

class TreeMap {
    constructor() { }
    private root: TreeNode | null = null;

    /**
     * @param {number} key
     * @param {number} val
     * @returns {void}
     */
    insert(key: number, val: number): void {
        const newNode = new TreeNode(key, val);

        if (!this.root) {
            this.root = newNode;
            return;
        }

        let cur = this.root;

        while (true) {
            if (key < cur.key) {
                if (!cur.left) {
                    cur.left = newNode;
                    return;
                }
                cur = cur.left;
            } else if (key > cur.key) {
                if (!cur.right) {
                    cur.right = newNode;
                    return;
                }
                cur = cur.right;
            } else {
                // Duplicate key: override value
                cur.val = val;
                return;
            }
        }
    }

    /**
     * @param {number} key
     * @returns {number}
     */
    get(key: number): number {
        let cur = this.root;

        while (cur) {
            if (key < cur.key) {
                cur = cur.left;
            } else if (key > cur.key) {
                cur = cur.right;
            } else {
                return cur.val;
            }
        }

        return -1;
    }

    /**
     * @returns {number}
     */
    getMin(): number {
        if (!this.root) return -1;

        let cur = this.root;
        while (cur.left) {
            cur = cur.left;
        }

        return cur.val;
    }

    /**
     * @returns {number}
     */
    getMax(): number {
        if (!this.root) return -1;

        let cur = this.root;
        while (cur.right) {
            cur = cur.right;
        }

        return cur.val;
    }

    /**
     * @param {number} key
     * @returns {void}
     */
    remove(key: number): void {
        this.root = this.removeHelper(this.root, key);
    }

    private removeHelper(node: TreeNode | null, key: number): TreeNode | null {
        if (!node) return null;

        if (key < node.key) {
            node.left = this.removeHelper(node.left, key);
        } else if (key > node.key) {
            node.right = this.removeHelper(node.right, key);
        } else {
            // Node found
            if (!node.left) return node.right;
            if (!node.right) return node.left;

            // Two children: find in-order successor
            const successor = this.findMinNode(node.right);
            node.key = successor.key;
            node.val = successor.val;
            node.right = this.removeHelper(node.right, successor.key);
        }

        return node;
    }

    private findMinNode(node: TreeNode): TreeNode {
        while (node.left) {
            node = node.left;
        }
        return node;
    }

    /**
     * @returns {number[]}
     */
    getInorderKeys(): number[] {
        const result: number[] = [];

        const inorder = (node: TreeNode | null) => {
            if (!node) return;

            inorder(node.left);
            result.push(node.key);
            inorder(node.right);
        };

        inorder(this.root);
        return result;
    }
}
