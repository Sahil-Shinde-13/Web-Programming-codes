const inp1 = document.getElementById("base");
const inp2 = document.getElementById("expo");

const err1 = document.getElementById("inp1Err");
const err2 = document.getElementById("inp2Err");

const cal = document.getElementById("calculate");

function calculatePower(){
    if(inp1.value == ""){
        err1.innerText = "Please enter a number";
    }
    else if(inp2.value == ""){
        err2.innerText = "Please enter a number";
    }
    else{
            err1.innerText = "";
            err2.innerText = "";
        let result = Math.pow(inp1.value, inp2.value);
        cal.innerText = inp1.value + " to the power " + inp2.value + " is " + result;
    }
   
}