const countmsg = document.getElementById("countmsg")


let count = 0

function decrease () {
    count--
    console.log(count)
    countmsg.innerText = count

}

const incbtn = document.getElementById("increase")

incbtn.addEventListener('click',()=>{
    count++
    countmsg.innerText = count
})

function reset() {
    count = 0
    countmsg.innerText = count

}