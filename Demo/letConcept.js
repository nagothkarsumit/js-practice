/**let keyword
 *1. redeclaration is not allowed
2. it does have blocked scope
3. hoisting is allowed and but cannot be accessible before declaration - because of the exeution context and TDZ temporal dead zone
**/

//hoistingg is allowed and cannot be accessible example
console.log(name);

let name;
name = 'test';

//it does have blocked scope
if (true) {
    let age = 20;
}
console.log(age);

// redeclaration is not allowed throws error
let id = 200;
console.log(id);
//let id = 300;
//let id = 500;

console.log(id);
