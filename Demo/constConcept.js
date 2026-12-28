/**const keyword
 *1. redeclaration is not allowed
2. reinstatiation is not allowed
3. it has block scope
4. hoisting is allowed and but cannot be accessible before declaration - because of the exeution context and TDZ temporal dead zone
5. for const object or array the data change is alowed, but should be pointed to another object or array
**/

//hoistingg is allowed and cannot be accessible example
//console.log(name);

const name = 'test';

//it does have blocked scope
if (true) {
    const age = 20;
}
//console.log(age);

// redeclaration is not allowed throws error
const id = 200;
console.log(id);
//const id = 300;
//const id = 500;

console.log(id);

//for const object or array the data change is alowed, but should be pointed to another object or array

const data = { name : 'sumit'}
console.log(data);
console.log(data.name); // sumit

data.name = 'chicha'
console.log(data.name)

//similar with array

const num = [1,2,46,6]
//num = [0,2,46,6] // not allowed
num[0] = 15;
console.log(num[0])

