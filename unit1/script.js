// console.log(`hello`);
// console.log(`i like do coding `);

// // window.alert(`welcom everyone`);
// // window.alert(`i like to convey message to everyone`);

// //this is a comment this is used to understand
// /*this 
// is 
// a comment 
// */

// document.getElementById(`myh1`).textContent = `Hello`;
// document.getElementById(`myp`).textContent  = `i like to do coding`;


// variable is used to store value 
// 
// let name = "kartik";
// let age = 18;
// let isStudent = true;
// let email = "kartik@example.com";

// console.log(`my name is ${name} and my age is ${age}`);
// console.log(`am i a student ${isStudent}`);
// console.log(typeof name);
// console.log(name);
// console.log(`your email is ${email}`);


// let fullName = "kartik";
// let age = 18;
// let isStudent = true;

// document.getElementById("p1").textContent = "my name is " + fullName;
// document.getElementById("p2").textContent = "my age is " + age;
// document.getElementById("p3").textContent = "enrolled: " + isStudent;

// let student = 30;
// student += 5;
// student -= 7;
// student *= 2;
// student /= 4;
// student **= 2;
// student %= 3;
// student ++;
// student --;

// console.log(student);

/* operator precedence
1. parentheses ()
2. exponentiation (**)
3. multiplication (*), division (/), modulus (%)
4. addition (+), subtraction (-)
5. assignment (=, +=, -=, *=, /=, %=, **=)
6. increment (++) and decrement (--)
7. comparison (==, !=, ===, !==, >, <, >=, <=)
8. logical (&&, ||, !)
9. conditional (?:)
10. comma (,)
*/
// let result = 10 + 5 * 2; 
// console.log(result);


// let userName;

// userName = window.prompt("what is you user name")

// document.getElementById("myButton").onclick = function(){
//     username = document.getElementById("myText").value
//     document.getElementById("myh1").textContent =  `hello ${username}`;
//     console.log(username);
// }
// let age = window.prompt("how old are you?");
//  age = Number(age);
// age+=1;
// console.log(age, typeof age);

// let x ;
// let y ;
// let z ;

// x = Number(x);
// y = String(y);
// z = Boolean(z);

// console.log(x, typeof x);
// console.log(y, typeof y);
// console.log(z, typeof z);

// const PI = 3.14;  
// let radius;
// let circumfeence;
// document.getElementById("myButton").onclick = function(){
//     radius = document.getElementById("myText").value;
//     radius = Number(radius);
//     circumference = 2 * PI * radius;
//     console.log(`the circumference is ${circumference}`);
//     document.getElementById("myh3").textContent = `the circumference is ${circumference}`;
// }
// // radious = window.prompt("enter the radious of cicle");
document.getElementById("increment").onclick = function(){
    let count = Number(document.getElementById("counter").textContent);
    count++;
    document.getElementById("counter").textContent = count;
}
document.getElementById('decrement').onclick = function(){
    let count = Number(document.getElementById('counter').textContent);
    count--;
    document.getElementById('counter').textContent = count;
}
document.getElementById('reset').onclick = function(){
    document.getElementById('counter').textContent = 0;
}

