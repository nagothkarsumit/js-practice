
/**Strings - primitive data type in JavaScript
1. Immutable in nature - modification of string is not possible and it creates the new string if any changes happens
2. Can be created using single quotes, double quotes and backticks
3. Can be created using String constructor
4. Can be accessed using index
5. Its a sequence of characters
6. Can be concatenated using + operator
7. Can be compared using == and === operators
**/

/**
 * string value gets stored in heap memory and reference gets stored in stack memory
 */

let str = 'Sumit';
let str1 = "Sumit";
let str2 = `Sumit`;

console.log(str === str1); //true
console.log(str === str2); //true

let a = 'sum' + 'it';
console.log(str === a); //true -- as it points to the same reference in heap memory

let b = 'sum' + 'it' + '1';
console.log(str === b); //false -- as it points to different reference in heap memory

let c = new String('Sumit'); //it creates the new object in heap memory
console.log(str === c); //false -- as it points to different reference in heap memory
console.log(str == c); //true -- as it compares the values

let data = 'Sumit';
let userMsg = `Hey ${data}!, this is the message for you`;
console.log(userMsg); //Hey Sumit!, this is the message for you
