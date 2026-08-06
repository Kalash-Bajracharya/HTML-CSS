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
