//----------------CALL BACK FUNCTION------------------

//Example 1

function fun1(){

}
function fun2(fun1){
    fun1();
}

//Example 2
function add(x,y){
    return x+y;
}

function sub(x,y){
    return x-y;
}

function mul(x,y){
    return x*y;
}

function calc(x,y,callback){ //this callback is the reference for function whatever we want to call
    return callback(x,y);
}
let a = 20;
let b=40;
console.log(calc(a,b,sub));
console.log(calc(a,b,add));
console.log(calc(a,b,mul));

//----------------ARRAYS------------------

let ar = [10,20,30,40];
console.log(ar); //[10,20,30,40]

//There are many built-in methods in array class 

ar.push(50); //to add an element at the end
console.log(ar);//[10,20,30,40,50]

ar.unshift(60); //to add an element to the begining
console.log(ar);//[60,10,20,30,40,50]

let x = ar.pop(); //remove the last element
console.log(ar);//[60,10,20,30,40]
console.log(x);//50

let y = ar.shift(); //remove the first element
console.log(ar);//[10,20,30,40]
console.log(y);//60

let remove = ar.splice(2,1); //splice( startIndex , deleteCount , items )
console.log(ar);//[10,20,40]
console.log(remove);//[30]

ar = [10,20,30,40];

//we can also add elements with splice method
remove = ar.splice(2,0,50); //splice( startIndex , deleteCount=0 , value u want to add )
console.log(ar);//[10,20,50,30,40]
console.log(remove);//[] nothing removed :)

ar = [10,20,30,40];

//we can also replace elements with a new value
remove = ar.splice(2,1,50); //splice( startIndex , deleteCount=1 , value u want to add )
console.log(ar);//[10,20,50,40]
console.log(remove);//[30] 

ar = [10,20,30,40];

//we can also replace elements with new values
remove = ar.splice(2,2,50,60); //splice( startIndex , deleteCount=1 , values u want to add )
console.log(ar);//[10,20,50,60]
console.log(remove);//[30,40] 

ar = [10,20,30,40,50,30];
console.log(ar.indexOf(40));//3
console.log(ar.indexOf(90));//-1

console.log(ar.indexOf(30));//2 always give the 1st occurance
console.log(ar.lastIndexOf(30));//5 always give the last occurance

console.log(ar.includes(30));//true
console.log(ar.includes(100));//false

//---------------- MAP FUNCTION ---------------
let numbers = [1,4,9,16];

//------- 1st way
function squareRoot(x){

   return Math.sqrt(x);

}

let result1 = numbers.map(squareRoot);//map(callBackFunction)


//------- 2nd way
let result2 = numbers.map(function squareRoot(x){

    return Math.sqrt(x);

});


//------- 3rd way ---- 
// remove the name because only use it inside map function

let result3 = numbers.map(function(x){

    return Math.sqrt(x);

});

//------- 4th way ---- 
// remove the function keyword and make it an arrow function
let result4 = numbers.map((x) =>{

    return Math.sqrt(x);

});

//------- 5th way ---- 
// if we have only one line in function no need of brackets
let result5 = numbers.map((x) => Math.sqrt(x));

//------- 6th way ---- 
// if we have only have one parameter then brackets can remove 
let result6 = numbers.map(x => Math.sqrt(x));

console.log(numbers);// [1,4,9,16] 
console.log(result1);// [1,2,3,4]


//---------------- FILTER FUNCTION ----------------
let ages = [32,15,19,12,45];

function checkAge(x){
    if (x>18) {
        return true;
    } else {
     return false;   
    }
}

// result = ages.filter(checkAge);

result = ages.filter(x => x>18);
console.log(result);

//---------------- REDUCE FUNCTION -----------------
numbers = [1,4,9,16];

total = 0;
let res = numbers.reduce((total,x) => total+x , 0);
console.log(res);

// array.reduce((accumulator, currentValue) => {
//     return accumulator + currentValue;
// }, initialValue);


//------------ SOME FUNCTION -----------------
//we can just search for an element if entire array has one of that value it will return true 
let score = [85,72,90,67];

let hasGradeA = score.some(x => x>85);
//it checks every element if >85 if not move on to next element when this condition satisfied 
console.log(hasGradeA);


//------------ EVERY FUNCTION -----------------
//only if every element satisfy the condition it return true if any single element condition not true it will return false

let hasPass = score.every(x => x>50);
console.log(hasPass);

 
//------------ FIND FUNCTION -----------------
//returns the first value that statisfy the condition

let search = score.find(x => x>75);
console.log(search);//85

//--------- argument KEYWORD ---------------------
function argumentList(a,b,c){
    return arguments;
}

console.log(argumentList(10,20,30)); //[10,20,30] we can get a list of arguments in a function 

//but-----------------

// const arguList = (a,b,c) =>{
//     return arguments;
// }
// console.log(arguList(10,20,30)); 

// we cant use arguments keyword in an arrow function

//---------------- SPREAD OPERATOR ------------------
let arr1 = [10,20,30];

//argumentList(arr1);//wrong
argumentList(arr1[0],arr1[1],arr1[2]); //there is a more easier way

argumentList(...arr1); //this operator automatically runs argumentList(arr1[0],arr1[1],arr1[2]) like this

//With this we can combine arrays and objects 
let obj1 = {first:10 , second:20};
let obj2 = {third:30 , fourth:40};

let obj3 = {...obj1,...obj2};
console.log(obj3);

//we can get a copy of an array like [...array] with spread operator

let ar1 = [2,3,4,7];

let ar2 = [...ar1];

console.log(ar2);

//same as we can do it to an object {...obj}

//---------------- REST OPERATOR ------------------
//same symbol but different task

ar1 = [5,5,5,10,40];

function sum(...args){//rest operator
    let sum = 0;
    for (let arg of args) {
        sum += arg;
    }
    console.log(sum);
}

sum(...ar1);//methnath operator ek dnw

//----------------- ARRAY DESTRUCTURING ------------------
ar1 = [1,2,3,4,5,6,7];

const [first_element,second_element,...other_elements] = ar1;

console.log(first_element);  //1
console.log(second_element); //2
console.log(other_elements); //[3,4,5,6,7] when we use spread operator it gives other elements in an array

const [first,second,other_element] = ar1;

console.log(first);  //1
console.log(second); //2
console.log(other_element); //3

//------------------TEMPLATE LITERALS -----------------------

let text = `this is a 
text that can 
add mutli line
    and 
  spaces
, tabes`;

//no error with multi line and ouput will be the same

//--------- INTERPOLATION --------------

let name = 'oshadi';

console.log(`hi my name is ${name}`); //hi my name is oshadi