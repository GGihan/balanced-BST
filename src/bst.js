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
}