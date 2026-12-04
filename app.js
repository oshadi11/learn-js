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

console.log(calc(x,y,sub));
console.log(calc(x,y,add));
console.log(calc(x,y,mul));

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