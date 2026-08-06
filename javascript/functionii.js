const product = (a ,b ) =>{
    return a*b;
}
console.log(product(2,3))

function mul(a,b){
    console.log(a*b);

}
function div(a,b){
    return a/b ;

}

console.log(div(14,7));

const add = (a,b ) => a+b
console.log(add(5,10))

const calculation = (num1,num2,operation) => {
   return operation(num1,num2)

}
console.log(calculation(4,5,add))

// const calculation = (num1,num2,operation) => {
//    return operation(num1,num2)

// }
console.log(calculation(4,5,product))
console.log(calculation(4,5,div))

function greet(name){
    console.log("hello",name);
}
greet("abc")

function actions(cb,name){
    cb(name)

}