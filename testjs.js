//string,number,boolean
let name = "john";//string
let age = 30;
let isStudent = false;

const pi = 3.14;//constant 


name = "Jane";//reassigning the value of name variable

console.log("Name: " + name + ", Age: " + age + ", Is Student: " + isStudent);
console.log("PI"+ pi);

/*
== คือ เท่ากับ
!= คือ ไม่เท่ากับ
< คือ น้อยกว่า
> คือ มากกว่า
<= คือ น้อยกว่าหรือเท่ากับ
>= คือ มากกว่าหรือเท่ากับ
*/


/*
+ คือ บวก
- คือ ลบ
* คือ คูณ
/ คือ หาร
% คือ หารเอาเศษ
*/

let x = "1";
let y = "1";

let sum = x + y; //บวก
console.log("คำตอบ:"+sum);

let a = 10;
let b = 3;
let c = a < b;
console.log("คำตอบ:" + c);


x = 1;
y = 5;
//if statement
/*
if (x > y) {
    console.log("x is greater than y");
}
*/
//if else statement
if(x > y){
    console.log("x is greater than y");
}else{
    console.log("x is less than or equal to y");
}

//if else if statement
if (condition1) {
    // code to be executed if condition1 is true
}else if (condition2) {
    // code to be executed if condition2 is true
}else {
    // code to be executed if both condition1 and condition2 are false
}

score = 85;
if (score >= 90) {
    console.log("Grade: A");
}else if (score >= 80) {
    console.log("Grade: B");
}else if (score >= 70) {
    console.log("Grade: C");
}else if (score >= 60) {
    console.log("Grade: D");
}else {
    console.log("Grade: F");
}