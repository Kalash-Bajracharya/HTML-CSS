let x = "5";
let y = true;
console.log(y);

if (x===5){
    console.log("x is 5");
}else {
    console.log ("x is not 5");
}

// if (x!==5){
// console.log("x isnot 5");
// } 
// else{
//     console.log("x is 5")
// }
let marks=50;
// if (marks>40){
//     result="pass";
// }
// else { result="fail";}

let result = marks>40 ? "pass" : "fail";
console.log(result);

let age= 18;
let vote = age>=18 ? "vote":"no vote";
console.log(vote);

// let a = 1
// while (a<5) {
//     console.log(a)
//     a++
// }
// let a=0;
// do {
//     a++
//     console.log(a);
// } while (a<5);

// if( true){
//     console.log("chalxa yo")
// }

let ANDGATE=true && true;

let ORGATE=true||false;
console.log(ORGATE,"gate")

for (let i=0;i<=20;i++){
    if(i%3===0 && i%5===0 )
    {
        console.log(i,"fizzBuzz");
    }
    else if(i%5===0){
        console.log(i,"buzz")
    }
    else if(i%3===0){
        console.log(i,"fizz")
    }
    else{
        console.log(i,"ordinary")
    }
}
