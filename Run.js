const MyHashMap = require('./MyHashMap.js');
const TestData = require('./Test.js');

newMap = new MyHashMap();
data = new TestData();
let innitdataSize = data.testCases.length;

newMap.mapArray(data.testCases);

console.log("Innitial Data Size:", innitdataSize);

let found = 0;
let foundVal = null;
data.testCases.forEach(element => {
    foundVal = null;
    foundVal = newMap.get(element.key)
    if (foundVal !== null) found ++;
});
console.log("Найденно элементов", found);
console.log("");

newMap.remove("name");
found = 0;
data.testCases.forEach(element => {
    foundVal = null;
    foundVal = newMap.get(element.key)
    if (foundVal !== null) found ++;
});
console.log("Найденно элементов", found);


newMap.put(data.testCases[0].key, data.testCases[0]);

found = 0;
data.testCases.forEach(element => {
    foundVal = null;
    foundVal = newMap.get(element.key)
    if (foundVal !== null) found ++;
});
console.log("Найденно элементов", found);
console.log("Размер Хэш таблицы", newMap.size);

