
export class PriorityQueue {
    #first = 0;
    #last = 0;
    #count = 0;
    #data;
    #prioritydata;
    #sequenceData;
    #arraySize;
    #nextSequence = 0;

    /**
     * A queue based on a circular array stored in the variable #data .
     * 
     * @param {number} maxNumItems - Maximum number of items that the queue can hold.
     */
    constructor(maxNumItems) {
        this.#data = new Array(maxNumItems);
        this.#prioritydata = new Array(maxNumItems);
        this.#sequenceData = new Array(maxNumItems);
        this.#arraySize = maxNumItems;
    }

    
    /**
     * Adds item to the queue.
     * Throws an error if the queue is full
     * @template Item - Can be any type
     * @param {Item} item - The item to be enqueued
     */
    enqueue(item,priority) {
        if (this.#count === this.#arraySize) {
            throw new Error("queue is full");
        }

        this.#data[this.#last] = item;
        this.#prioritydata[this.#last] = this.#normalizePriority(priority);
        this.#sequenceData[this.#last] = this.#nextSequence++;
        this.#last++;
        this.#last %= this.#arraySize;
        this.#count++;
    }
    

    dequeue() {
        if (this.isEmpty()) {
            return undefined;
        }

        const index = this.#findLowestPriorityIndex();
        const item = this.#data[index];
        this.#data[index] = undefined;
        this.#prioritydata[index] = undefined;
        this.#sequenceData[index] = undefined;
        this.#count--;

        if (this.#count === 0) {
            this.#first = this.#last;
        } else if (index === this.#first) {
            this.#advanceFirst();
        }

        return item;
    }

    peek() {
        if (this.isEmpty()) {
            return undefined;
        }
        return this.#data[this.#findLowestPriorityIndex()];
    }

    isEmpty() {
        return this.#count === 0;
    }

    #normalizePriority(priority) {
        if (priority === undefined || priority === null || Number.isNaN(priority)) {
            return 0;
        }
        return priority;
    }

    #findLowestPriorityIndex() {
        let lowestIndex = -1;
        let lowestPriority = Infinity;
        let lowestSequence = Infinity;

        for (let offset = 0; offset < this.#arraySize; offset++) {
            const index = (this.#first + offset) % this.#arraySize;
            if (this.#sequenceData[index] === undefined) {
                continue;
            }

            const priority = this.#prioritydata[index];
            const sequence = this.#sequenceData[index];
            if (priority < lowestPriority ||
                (priority === lowestPriority && sequence < lowestSequence)) {
                lowestIndex = index;
                lowestPriority = priority;
                lowestSequence = sequence;
            }
        }

        return lowestIndex;
    }

    #advanceFirst() {
        do {
            this.#first++;
            this.#first %= this.#arraySize;
        } while (this.#sequenceData[this.#first] === undefined);
    }
}