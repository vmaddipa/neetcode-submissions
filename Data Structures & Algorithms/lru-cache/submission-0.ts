class Node {
    key: number;
    val: number;
    prev: Node | null = null;
    next: Node | null = null;

    constructor(key: number, val: number) {
        this.key = key;
        this.val = val;
    }
}

class LRUCache {
    private capacity: number;
    private cache = new Map<number, Node>();

    // Sentinels:
    // left is before LRU
    // right is after MRU
    private left = new Node(0, 0);
    private right = new Node(0, 0);

    constructor(capacity: number) {
        this.capacity = capacity;
        this.left.next = this.right;
        this.right.prev = this.left;
    }

    // Remove a node from the linked list
    private remove(node: Node): void {
        const prev = node.prev!;
        const next = node.next!;

        prev.next = next;
        next.prev = prev;
    }

    // Insert a node directly before the right sentinel
    private insert(node: Node): void {
        const prev = this.right.prev!;

        prev.next = node;
        node.prev = prev;
        node.next = this.right;
        this.right.prev = node;
    }

    get(key: number): number {
        const node = this.cache.get(key);

        if (!node) {
            return -1;
        }

        // Move node to most recently used
        this.remove(node);
        this.insert(node);

        return node.val;
    }

    put(key: number, value: number): void {
        // If key already exists, remove old node first
        if (this.cache.has(key)) {
            this.remove(this.cache.get(key)!);
        }

        const newNode = new Node(key, value);
        this.cache.set(key, newNode);
        this.insert(newNode);

        // If over capacity, evict least recently used
        if (this.cache.size > this.capacity) {
            const lru = this.left.next!;
            this.remove(lru);
            this.cache.delete(lru.key);
        }
    }
}