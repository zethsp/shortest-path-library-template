export class WeightedMatrixGraph {

    #arr; 
    #numRows; 
    #numCols; 

    /**
    * A grid graph backed by a 2D binary matrix.
    * Nodes are [row, col] pairs, and the grid cell at those coordinates is
    * either open (0) or blocked (1).
    *
    * @param {number[][]} arr    - The grid as a 2D array of 0 (open) / 1 (blocked).
    * @param {number} numRows    - Number of rows in the grid.
    * @param {number} numCols    - Number of columns in the grid.
    */
    constructor(arr, numRows, numCols) {
        this.#arr = arr;
        this.#numRows = numRows;
        this.#numCols = numCols;
    }
    /**
     * the price of moving to this node
     * @param {number[]} node - the coordinates of the node
     */
    valueAt(node) {
        return this.#arr[node[0]][node[1]];
    }

    inBounds(node) {
        let validRow = node[0] >= 0 && node[0] < this.#numRows;
        let validCol = node[1] >= 0 && node[1] < this.#numCols;
        return validRow && validCol;
    }

    /**
     * Given the node n, the method returns the list of neighbors of node and the price of moving to the node 
     * @param {number[]} node - a node in the form of a two-element array containing the row- and column index
     * @returns {number[][]} - an array of an array of nodes and their price of moving to them
     */
    neighbors(node) {
        const [row, col] = node;
        const candidates = [
            [[row - 1, col],this.valueAt([row - 1, col])],
            [[row + 1, col],this.valueAt([row + 1, col])],
            [[row, col - 1],this.valueAt([row, col - 1])],
            [[row, col + 1],this.valueAt([row, col + 1])],
        ];

        return candidates.filter(candidate =>
            this.inBounds(candidate[0]) && candidate[1] !== 0
        );
    }

    identicalNodes(node1, node2) {
        return node1[0] === node2[0] && node1[1] === node2[1];
    }

    key(node) {
        return node[0] + ',' + node[1];
    }

    numberOfNodes() {
        return this.#numCols * this.#numRows;
    }
}

