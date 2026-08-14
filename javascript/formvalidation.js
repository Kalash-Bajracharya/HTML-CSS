const vmsg = document.getElementById("vmsg");
const pmsg = document.getElementById("pmsg");

function handleSubmit() {
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    vmsg.innerText = "";
    pmsg.innerText = "";

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    let isValid = true;

    if (email.length === 0) {
        vmsg.innerText = "email error";
        vmsg.style.color = "red";
        isValid = false;
    }

    if (email.length>0 && !emailRegex.test(email)) {
         vmsg.innerText = "wrong email";
        vmsg.style.color = "red";
        isValid = false;}

    if (password.length === 0) {
        pmsg.innerText = "password is required";
        pmsg.style.color = "red";
        isValid = false;
    }

     if (password.length > 0 && password.length < 8) {
        pmsg.innerText = "password minimum 8 characters required";
        pmsg.style.color = "red";
        isValid = false;
    }

    if (!isValid) {
        alert("Invalid email or password");
        return;
    }

    alert("Form submitted successfully");
}