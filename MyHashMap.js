const myNode = require('./MyNode.js');

class myHashMap {
    constructor() {        
        this.size = 16;
        this.map = new Array(this.size).fill(null);
        this.A  = (Math.sqrt(5) - 1) / 2;
        this.count = 0;
        this.loadFactor = 0.75;
    }
    //Хэш-функция, использующая метод умножения
    CalcHash(key){
        let hash = 0;
        
        for(let i = 0; i<key.length; i++){
            hash += key.charCodeAt(i);
        }; 
        hash = this.size * ( ( hash * this.A ) % 1);
        return Math.floor(hash);
    };
        //добавление узла в хэш-таблицу
    //Основной метод мэппинга массива строк в хэш-таблицу
    mapArray(arr){
        arr.forEach(element => {
            this.put(element.key, element);
        } );
    }
    put(key, value) {
        let ind = this.CalcHash(key);
        //this.#recursivePut(key, value, node)

        if (this.map[ind] === null) {   
            let newNode = new myNode(key, value);
            this.map[ind] = newNode;
        }
        else{
            this.#recursivePut(key, value, this.map[ind]);
        }
        this.count++;
        this.#checkLoadFactor();
    }
    //Получение значения по ключу из хэш-таблицы
    get(key) {
        let node = this.map[this.CalcHash(key)];
        if(node !== null){
            return this.#recursiveFind(node, key).value;
        }
        else{
            return null;
        }        
    }
    //Удаление ключа из хэш-таблицы
    remove(key) {
        let ind = this.CalcHash(key);
        let node = this.map[ind];
        
        if(node === null) return false;

        if(node.key === key){
            this.map[ind] = null
        }
        else{
            this.#recursiveRemove(this.map[ind], key);
        }
    }
    //Внутренний процесс рекурсивного удаления элемента
    #recursiveRemove(currentNode, key){
        if(currentNode === null) return null;

        if(currentNode.key === key){ //Нашёл нод с верным ключём
            if(currentNode.newNode !== null){ //В связаном списке есть последующие элементы
                currentNode.prevNode.nextNode = currentNode.nextNode;
            }
            if(currentNode.prevNode !== null){
                currentNode.nextNode.prevNode = currentNode.prevNode;
            }
            this.count --;
            return true
                        
        }
        return this.#recursiveRemove(currentNode.nextNode, key);
    }
    //Проверка наличия ключа в хэш-таблице
    contains(key) {
        
    }

    //Рекурсивный поиск узла по ключу в связанном списке
    #recursiveFind(node, key){
        if(node.key === key){
             return node;
        }
        else if(node.nextNode !== null){
            return this.#recursiveFind(node.nextNode, key);
        }
        else{
            return null;
        }
    }
 

        //Рекурсивная вставка узла в связанный список
    #recursivePut(key, value, currentNode){
        if(currentNode.nextNode === null){
            let newNode = new myNode(key, value);
            currentNode.nextNode = newNode;
            newNode.prevNode = currentNode;
        }
        else{
            this.#recursivePut(key, value, currentNode.nextNode);
        }
        
    }


    #checkLoadFactor(){
        if(this.count/this.size > this.loadFactor){
            this.#rehash();
        }
    }

    #rehash(){
        let oldMap = this.map;
        console.log("rehash из", this.size, "в", this.size * 2)
        this.size = this.size *2;
        this.map = new Array(this.size).fill(null);
        let currNode = null;
        
        oldMap.forEach(node => {
            if(node !== null){
                currNode = node;
                this.put(currNode.key, currNode.value);
                while(currNode.nextNode !== null){
                    this.put(currNode.nextNode.key, currNode.nextNode.value);
                    currNode = currNode.nextNode;
                }
            }
        });
    }    
}

module.exports = myHashMap;