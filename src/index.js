import { Tree } from "./bst";
import "./styles.css";

const getRandomArray = (size) => {
    return Array.from({ length: size }, () => Math.floor(Math.random() * 100));
};

const randomNumbers = getRandomArray(15);
const tree = new Tree(randomNumbers);

console.log("--- Initial Tree Created ---");
tree.prettyPrint();

console.log("\nIs the tree balanced?", tree.isBalanced());

const printOrders = (t) => {
    const level = [];
    const pre = [];
    const post = [];
    const inOrder = [];

    t.levelOrderForEach(v => level.push(v));
    t.preOrderForEach(v => pre.push(v));
    t.postOrderForEach(v => post.push(v));
    t.inOrderForEach(v => inOrder.push(v));

    console.log("Level Order:", level.join(", "));
    console.log("Pre-Order:  ", pre.join(", "));
    console.log("Post-Order: ", post.join(", "));
    console.log("In-Order:   ", inOrder.join(", "));
};

printOrders(tree);

console.log("\n--- Adding values > 100 to unbalance ---");
tree.insert(150);
tree.insert(200);
tree.insert(250);
tree.insert(300);
tree.insert(350);

console.log("Is the tree balanced now?", tree.isBalanced());
tree.prettyPrint();

console.log("\n--- Rebalancing Tree ---");
tree.rebalance();

console.log("Is the tree balanced after rebalance?", tree.isBalanced());
tree.prettyPrint();

printOrders(tree);