class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

export class Tree {
    #root;

    constructor(array) {
        const sortedArray = [...new Set(array)].sort((a, b) => a - b);
        this.#root = this.#buildTree(sortedArray);
    }

    #buildTree(array) {
        if (array.length === 0) return null;

        const mid = Math.floor(array.length / 2);
        const node = new Node(array[mid]);

        node.left = this.#buildTree(array.slice(0, mid));
        node.right = this.#buildTree(array.slice(mid + 1));

        return node;
    }

    get root() {
        return this.#root;
    }

    prettyPrint(node = this.#root, prefix = '', isLeft = true) {
        if (node === null) return;

        if (node.right !== null) {
            this.prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
        }

        console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
        
        if (node.left !== null) {
            this.prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
        }
    }

    includes(value) {
        let current = this.#root;

        while (current !== null) {
            if (value === current.data) {
                return true;
            }

            if (value < current.data) {
                current = current.left;
            } else {
                current = current.right;
            }
        }

        return false;
    }

    insert(value) {
        this.#root = this.#insertNode(this.#root, value);
    }

    #insertNode(node, value) {
        if (node === null) return new Node(value);
 
        if (value === node.data) return node;

        if (value < node.data) {
            node.left = this.#insertNode(node.left, value);
        } else {
            node.right = this.#insertNode(node.right, value);
        }

        return node;
    }

    deleteItem(value) {
        this.#root = this.#deleteNode(this.#root, value);
    }

    #deleteNode(node, value) {
        if (node === null) return null;

        if (value < node.data) {
            node.left = this.#deleteNode(node.left, value);
        } else if (value > node.data) {
            node.right = this.#deleteNode(node.right, value);
        } else {
            if (node.left === null) return node.right;
            if (node.right === null) return node.left;

            const successor = this.#getMinValue(node.right);
            node.data = successor.data;
            node.right = this.#deleteNode(node.right, successor.data);
        }
        return node;
    }

    #getMinValue(node) {
        let current = node;
        while (current.left !== null) {
            current = current.left;
        }
        return current;
    }

    levelOrderForEach(callback) {
        if (typeof callback !== 'function') {
            throw new Error("A callback function is required.");
        }

        const queue = [this.#root];
        this.#processQueue(queue, callback);
    }

    #processQueue(queue, callback) {
        
        if (queue.length === 0) return;

        const node = queue.shift();

        if (node) {
            callback(node.data);

            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }

        this.#processQueue(queue, callback);
    }

    inOrderForEach(callback) {
        if (typeof callback !== 'function') throw new Error("Callback required.");
        this.#inOrder(this.#root, callback);
    }

    #inOrder(node, callback) {
        if (node === null) return;
        this.#inOrder(node.left, callback);
        callback(node.data);
        this.#inOrder(node.right, callback);
    }

    preOrderForEach(callback) {
        if (typeof callback !== 'function') throw new Error("Callback required.");
        this.#preOrder(this.#root, callback);
    }

    #preOrder(node, callback) {
        if (node === null) return;
        callback(node.data);
        this.#preOrder(node.left, callback);
        this.#preOrder(node.right, callback);
    }

    postOrderForEach(callback) {
        if (typeof callback !== 'function') throw new Error("Callback required.");
        this.#postOrder(this.#root, callback);
    }

    #postOrder(node, callback) {
        if (node === null) return;
        this.#postOrder(node.left, callback);
        this.#postOrder(node.right, callback);
        callback(node.data);
    }

    height(value) {
        const node = this.#find(this.#root, value);
        if (!node) return undefined;
        return this.#calculateHeight(node);
    }

    #calculateHeight(node) {
        if (node === null) return -1;

        const leftHeight = this.#calculateHeight(node.left);
        const rightHeight = this.#calculateHeight(node.right);

        return Math.max(leftHeight, rightHeight) + 1;
    }

    #find(node, value) {
        if (node === null || node.data === value) return node;
        return value < node.data 
            ? this.#find(node.left, value) 
            : this.#find(node.right, value);       
    }

    depth(value) {
        return this.#calculateDepth(this.#root, value, 0);
    }

    #calculateDepth(node, value, currentDepth) {
        if (node === null) return undefined;
        if (node.data === value) return currentDepth;

        if (value < node.data) {
            return this.#calculateDepth(node.left, value, currentDepth + 1);
        } else {
            return this.#calculateDepth(node.right, value, currentDepth + 1);
        }
    }

    isBalanced() {
        return this.#checkBalance(this.#root);
    }

    #checkBalance(node) {
        
        if (node === null) return true;

        const leftHeight = this.#calculateHeight(node.left);
        const rightHeight = this.#calculateHeight(node.right);

        const diff = Math.abs(leftHeight - rightHeight);

        if (diff <= 1 && 
            this.#checkBalance(node.left) && 
            this.#checkBalance(node.right)) {
            return true;
        }

        return false;
    }

    rebalance() {
        const values = [];
        
        this.inOrderForEach((val) => values.push(val));
        
        this.#root = this.#buildTree(values);
    }
}