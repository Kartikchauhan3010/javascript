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
// document.getElementById("increment").onclick = function(){
//     let count = Number(document.getElementById("counter").textContent);
//     count++;
//     document.getElementById("counter").textContent = count;
// }
// document.getElementById('decrement').onclick = function(){
//     let count = Number(document.getElementById('counter').textContent);
//     count--;
//     document.getElementById('counter').textContent = count;
// }
// document.getElementById('reset').onclick = function(){
//     document.getElementById('counter').textContent = 0;
// }


// let x = 3;
// let y = 2;
// let z;

// z = Math.round(x);
// z = Math.floor(x);
// z = Math.ceil(x);

// z = Math.trunc(x);
// z = Math.pow(x,y);
// z = Math.sqrt(x);

// console.log(z);


// const myButton = document.getElementById("myButton");
// const myLabel1= document.getElementById("label1");
// const myLabel2= document.getElementById("label2");
// const myLabel3= document.getElementById("label3");

// const min = 1;
// const max = 6;

// myButton.onclick = function(){
//     randomNumber1 = Math.floor(Math.random() * max) +min;
//     randomNumber2 = Math.floor(Math.random() * max) +min;
//     randomNumber3 = Math.floor(Math.random() * max) +min;
//     myLabel1.textContent = randomNumber1;
//     myLabel2.textContent = randomNumber2;
//     myLabel3.textContent = randomNumber3;
//     console.log(randomNumber1, randomNumber2, randomNumber3);
// }


// let age = window.prompt("how old are you ");
// age = Number(age);

// if(age >=18){
//     console.log("you are an adult");
// }
// else{
//     console.log("you are a minor");
// }

// let isStudent = true;

// if(isStudent){
//     console.log("you are a student");
// }

// else{
//     console.log("you are not a student");
// }

// let age  = 24;
// let haveLicense = false;

// if(age >= 18 ){
//     console.log('you are old enough to drive ')
//     if (haveLicense){
//         console.log(`you have a license you can drive`);

//     }
//     else{
//         console.log(`you don't have a license yet`);
//     }
    
// }
// else{
//     console.log(`you are not old enough to drive `);
// }

// const checkbox = document.getElementById("myCheckbox");
// const visa = document.getElementById("visa");
// const mastercard = document.getElementById("mastercard");
// const paypal = document.getElementById("paypal");
// const submitButton = document.getElementById("submit");
// let subresult = document.getElementById("subresult");
// let result = document.getElementById("result");

// submitButton.onclick = function(){
//     if(checkbox.checked){
//         subresult.textContent = "you have subscribed";
//         if(visa.checked){
//             result.textContent = "you have selected visa";
//         }
        

//         else if(mastercard.checked){
//             result.textContent = "you have selected mastercard";
//         }
//         else if(paypal.checked){
//             result.textContent = "you have selected paypal";
//         }
//         else{
//             result.textContent = "please select a payment method";
//         
        
        
//     }
//     else{
//         subresult.textContent = "you have not subscribed yet";
//         result.textContent = "";
//     }
// }

// let age = 24;
// let message = age>=18 ? "you are an adult" : "you are a minor";
// console.log(message);

// App.jsx


// function Child({ name, age }) {
//   return (
//     <div>
//       <h3>Name: {name}</h3>
//       <h3>Age: {age}</h3>
//     </div>
//   );
// }

// function App() {
//   const name = "Harry";
//   const age = 21;

//   return (
//     <div>
//       <h2>Parent Component</h2>
//       <Child name={name} age={age} />
//     </div>
//   );
// }


let examScore = 65;
let examGrade;

switch (true) {
  case examScore >=85:
    examGrade ="A";
    break;
  case examScore >=75:
    examGrade ="B";
    break;
  case examScore >=65:
    examGrade ="C";
    break;
  case examScore >=55:
    examGrade ="D";
}
console.log(`your grade is ${examGrade}`);
