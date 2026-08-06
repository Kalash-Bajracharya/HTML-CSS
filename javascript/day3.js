
function sq(a){
    let c=a*a;
    function add(){
        let d=c+10;
        return d;
    }
    return add()
}
console.log(sq(5));

const product = (a ,b ) =>{
    return a*b;
}
console.log(product(2,3))

const add = (a,b ) => a+b
console.log(add(5,10))


// isEvenOdd()
// isPositive()
// ctof()
// isLarge()
function isEvenOdd(a){
      if(a % 2 ===0){
        console.log("Even:",a);
    }
    else{
        console.log("odd:", a);
    }
}

function isPositive(num){
    if( num<0){
        console.log("Negative");
    }
    else if(num===0){
        console.log("0");
    }else if(num>0){
        console.log("postive");
    }
}

function isLarge(a,b){
    if(a>b){
        console.log(a ,"is larger");
    }
    else{
        console.log(b ," is greater");
    }
}

function ctof(a){
    let b = (9/5)*a+32;
    return b
}

isEvenOdd(5)
isPositive(-9)
console.log(ctof(2)) 
isLarge(6,5)

//Arrow function
const checkEvenOdd = (num) => {
    if (num % 2 === 0) {
        console.log("Even");
    } else {
        console.log("Odd");
    }
};

checkEvenOdd(10);



const checkPositiveNegative = (num) => {
    if( num<0){
        console.log("Negative");
    }
    else if(num===0){
        console.log("0");
    }else if(num>0){
        console.log("postive");
    }
};

checkPositiveNegative(2);

const celtoFer=(temp) =>{
    let convert=(9/5)*temp+32;
    console.log(convert)
}

celtoFer(5);

const larger= (num1,num2) =>{
    if( num1>num2){
        console.log(num1, "is larger")
    }
    else{
        console.log(num2 , "is larger")
    }
}

larger(1,2);
