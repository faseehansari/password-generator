console.log("Hello, world");

function otp(){
    return Math.floor(1000 + Math.random() * 9000)
}
function generat(){
    document.getElementById("name").value = otp();
}
// console.log(otp());

//---------------------------------

let Upper ='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
let Lower= Upper.toLowerCase();
let number='123456789';
let symbol='!@#$%^&*+=*/';
// console.log(Upper);
// console.log(Lower);
// console.log(number);
// console.log(symbol);

let allCrat = Upper + Lower + number + symbol

// console.log(allCrat);
function code(){
    let length = 8;
    
    let password = "";
    
    for(let i=0; i< length; i++){
        let ramdom = Math.floor(Math.random() * allCrat.length)
        password += allCrat[ramdom]
    }
    
    // console.log(password);
    
    document.getElementById("name").value = password;

}





