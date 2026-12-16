let name1 = "john document"; //เปลี่ยนค่าได้
let age = 32;
let isStudent = true;

const PI = 3.14; //เปลี่ยนค่าไม่ได้

console.log("Name:",name1);
console.log("Age:",age);

let num1 = 10;
let num2 = 20;

if(num1 === num2) {
    console.log("num1 is equal to num2");
}else if(num1 > num2) {
    console.log("num1 is greater than num2");
}else {
    console.log("num1 is less than num2");
}

let score = 85;
if(score >= 90) { 
    console.log("You got an A!");
} else if(score >= 80) {
    console.log("You got a B!");
} else {
    console.log("You need to study more.");
}