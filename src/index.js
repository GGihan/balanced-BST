import { Tree } from "./bst";
import "./styles.css";

const dataArray = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const testTree = new Tree(dataArray);
testTree.prettyPrint();