class Node{
    constructor(key, value, prevNode = null, nextNode = null){
        this.id = null;
        this.key = key; 
        this.value = value;
        this.prevNode = null;
        this.nextNode = null;
    }    
}
module.exports = Node;