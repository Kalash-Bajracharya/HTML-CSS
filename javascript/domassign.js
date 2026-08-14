function makeAlert(){
    alert("Alert msg")
}

const colorChange = document.getElementById('colorChange')
colorChange.addEventListener("mouseenter",()=>{
    colorChange.style.backgroundColor="black"
})

function changeColor(){
    const change=document.getElementById("colorChange")
    change.style.backgroundColor="red"

}

const msg=document.getElementById("msg")
msg.addEventListener("keydown",(event)=>{
    console.log(event.target.value,"test")
})


