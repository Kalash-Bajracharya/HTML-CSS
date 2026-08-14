const nmsg=document.getElementById("nmsg")
const emsg=document.getElementById("emsg")
const phmsg=document.getElementById("phmsg")
const amsg=document.getElementById("amsg")
const pwmsg=document.getElementById("pwmsg")
const cpmsg=document.getElementById("cpmsg")
const gmsg=document.getElementById("gmsg")
const cmsg=document.getElementById("cmsg")


function handleSubmit(){
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    nmsg.innerText=""
    emsg.innerText=""
    phmsg.innerText=""
    amsg.innerText=""
    pwmsg.innerText=""
    cpmsg.innerText=""
    gmsg.innerText=""
    cmsg.innerText=""

    const fullname= document.getElementById("fullname").value
    const email= document.getElementById("email").value
    const phone= document.getElementById("phone").value
    const age= document.getElementById("age").value
    const pw= document.getElementById("pw").value
    const cPw= document.getElementById("cPw").value
    const gender = document.querySelector('input[name="gender"]:checked')
    const city= document.getElementById("city").value

    let isValid=true

    if( fullname.length===0){
        nmsg.innerText="ENTER NAME"
        nmsg.style.color = "red";
        isValid=false
    }
     if( fullname.length<3){
        nmsg.innerText="MUST CONTAIN 3 CHARACTERS"
        nmsg.style.color = "red";
        isValid=false
    }
     if( email.length===0){
        emsg.innerText="enter email"
        emsg.style.color = "red";
        isValid=false
    }
     if( !emailRegex.test(email)){
        emsg.innerText="enter name"
        emsg.style.color = "red";
        isValid=false
    }
     if( phone.length===0){
        phmsg.innerText="enter number"
        phmsg.style.color = "red";
        isValid=false
    }
     if( phone.length<10){
        phmsg.innerText="number must be 10 digit"
        phmsg.style.color = "red";
        isValid=false
    }
     if( age.length===0){
        amsg.innerText="enter age"
        amsg.style.color = "red";
        isValid=false
    }
     if( age<18){
        amsg.innerText="must be 18 and above"
        amsg.style.color = "red";
        isValid=false
    }
     if( pw.length===0){
        pwmsg.innerText="enter password"
        pwmsg.style.color = "red";
        isValid=false
    }
     if( pw.length<8){
        pwmsg.innerText="must be 8 charcters or more "
        pwmsg.style.color = "red";
        isValid=false
    }
     if( cPw.length===0){
        cpmsg.innerText="enter confirm password "
        cpmsg.style.color = "red";
        isValid=false
    }
     if( cPw!==pw){
        cpmsg.innerText="password doesn't match "
        cpmsg.style.color = "red";
        isValid=false
    }
    if (!gender) {
        gmsg.innerText = "Please select your gender";
        gmsg.style.color = "red";
        isValid=false
    }
    if (city === "") {
        cmsg.innerText = "Please select your city";
        cmsg.style.color = "red";
    }
    
    if (!isValid) {
        alert("ERROR");
        return;
    }

    alert("Form submitted successfully");


}