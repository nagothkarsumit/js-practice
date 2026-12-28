/**var keyword
1. redeclaration is allowed
2. it does not have blocked scope
3. hoisting is allowed and can be accessible before declaration - because of the exeution context, memory component
**/

//hoistingg is allowed and can be accessible example
console.log(name);

var name;
name = 'test';

//it doesnot have blocked scope
if (true) {
    var age = 20;
}
console.log(age);

// redeclaration is allowed
var id = 200;
console.log(id);
var id = 300;
var id = 500;

console.log(id);
