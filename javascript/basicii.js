//1. age verification
function verify(){
    let age= 18;
    let hasID = false;
    if (age>=18 && hasID===true){
        console.log("Entry Allowed");
    } 
    else{
        console.log("Entry Denied");
    }
}

//2. Wheather Decision
function forecast(){
    let isRaining= true;
    let hasUmbrella =false;
    if(isRaining===false || hasUmbrella===true)
    {
        console.log( "GO Outside");
    }else{
        console.log("Stay in");
    }
}

//3.Student Pass
function result()
{
    let theoryMarks=60;
    let practicalMarks =30;
    if( theoryMarks>=40 && practicalMarks>=40)
    {
        console.log( "PASS");
    }else{
        console.log("FAIL");
    }
}

//4. Online shoping
function onlineShopping(){
    let purchaseAmount =4999;
let isMember= false;
if (purchaseAmount>=5000 || isMember===true)
{
    console.log("Free shipping");
}
else{
    console.log("Shipping Charges Apply");
}
}

//5. System login
function loginPage(){
    let username="admin";
    let password="1234";
    if( username==="admin" && password==="1234")
    {
        console.log("Login Successfully");
    }
    else{
        console.log("invalid")
    }
}

verify()
forecast()
result()
onlineShopping()
loginPage()