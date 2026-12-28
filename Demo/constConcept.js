/**const keyword
 *1. redeclaration is not allowed
 2. reinstatiation is not allowed
2. it has block scope
3. hoisting is allowed and but cannot be accessible before declaration - because of the exeution context and TDZ temporal dead zone
**/

//hoistingg is allowed and cannot be accessible example
console.log(name);

const name = 'test';

//it does have blocked scope
if (true) {
    const age = 20;
}
console.log(age);

// redeclaration is not allowed throws error
const id = 200;
console.log(id);
//const id = 300;
//const id = 500;

console.log(id);
