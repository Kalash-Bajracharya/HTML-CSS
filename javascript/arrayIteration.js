const number=[1,2,3,4,5,6,7]
const names =["a","b","c","d"]



const abc= names.map((item,array) =>{
    return item
})
console.log(abc)


number.forEach((item,index) => {
    console.log(item,index)
})


const evens=number.filter((item,index)=>{
    return item%2===0
})


//day6
// names.push("e")
// ...
// console.log(names)

const newName=[...names,"e"]
console.log(newName,"new")

const products = [
  {
    id: 1,
    name: "iPhone 16",
    price: 999,
    inStock: true,
    category: "Smartphones",
  },
  {
    id: 2,
    name: "MacBook Air M3",
    price: 1299,
    inStock: true,
    category: "Laptops",
  },
  {
    id: 3,
    name: "Samsung Galaxy S24",
    price: 899,
    inStock: false,
    category: "Smartphones",
  },
  {
    id: 4,
    name: "Sony WH-1000XM5",
    price: 399,
    inStock: true,
    category: "Headphones",
  },
  {
    id: 5,
    name: "Apple Watch Series 10",
    price: 499,
    inStock: false,
    category: "Smartwatches",
  },
  {
    id: 6,
    name: "iPad Air",
    price: 699,
    inStock: true,
    category: "Tablets",
  },
  {
    id: 7,
    name: "Logitech MX Master 3S",
    price: 99,
    inStock: true,
    category: "Accessories",
  },
];

const prices=products.map((item,index)=>{
    return item.price+1
})
console.log(prices,"prices")


const more=products.filter((item,index)=>{
    return item.price<1000
})
console.log(more,"prices")

const stock=products.filter((item,index)=>{
    return !item.inStock
})
console.log(stock,"instock")


const students = [
        {name: "Ram", marks : 50},
        {name: "Shyam", marks : 30},
        {name: "Hari", marks : 60},
        {name: "Sita", marks : 20},
        {name: "Gita", marks : 90},
]

const pass=students.filter((item,index)=>{
    return item.marks>40
}
)
console.log(pass,"pass")

const fail=students.filter((item,index)=>{
    return item.marks<40
}
)

console.log(fail,"f")

const na=fail.map((item,index)=>{
    return item.name
}
)
console.log(na,"fail name")


