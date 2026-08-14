console.log("hle")

// const selectedH1=document.getElementById("text")
// selectedH1.style.color="red"

// const para = document.getElementsByTagName("p")
// para[0].style.color="green"

const button= document.getElementsByClassName("btn")

for (let i=0;i<button.length;i++){
    button[i].style.backgroundColor="black"
    button[i].style.color="white"
    button[i].innerText="chnaged"
}

const div1=document.getElementsByClassName("divclass")

// div1[0].innerHTML="<h1>hlo</h1>"

// div1[0].style.color="yellow"
// para[4].innerText="changed"


// const pOfDiv =document.querySelector(".divclass p")
// pOfDiv.style.color="purple"






function makeAlert(){
    alert("this is alert")
}

function changeColor(){
    const ptag =document.querySelectorAll("p")

console.log(ptag)
for(i=0;i<ptag.length;i++){
ptag[i].style.color="aqua"
}
}
function mode() {
    const switchBetween = document.body;
    const button = document.getElementById("modeBtn")

    if (switchBetween.style.backgroundColor === "black") {
        switchBetween.style.backgroundColor = "white"
        switchBetween.style.color = "black"
        button.innerText="Darkmode"
    
    } else {
        switchBetween.style.backgroundColor = "black"
        switchBetween.style.color = "white"
        button.innerText="Light Mode"
        
    }
}

const alertbtn=document.getElementById("btn1")
alertbtn.addEventListener("click",(event)=>{
    console.log("event")
    makeAlert()
})


const nameInput = document.getElementById('nameinput')
nameInput.addEventListener("keypress",(event)=>{
    console.log(event.target.value,"key is down")
})

const hide=document.getElementById("hide")
const msg=document.getElementById("msg")

hide.addEventListener('click',()=>{
    msg.classList.toggle("hidecss")
})












