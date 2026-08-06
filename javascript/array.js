const fruits = [ "apple", "cherry", "banana","kiwi"];
const half = fruits.slice(0,2);
// console.log (fruits.length);

// console.log (fruits.indexOf(banana));

const oneFruit = fruits[2];

console.log(oneFruit);

fruits.push("grape");
fruits.pop();

fruits.unshift("grape");
fruits.shift();
console.log(fruits);

const car = {
    brand : "lambo",
    price : 999,
    speed :{
        top:100, 
        avg:40
    }
}
console.log(car.speed.avg)
