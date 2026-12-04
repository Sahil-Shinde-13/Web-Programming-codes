const refToBtn1 = document.getElementById("btn1");
const refToBtn2 = document.getElementById("btn2");
const msg = document.getElementById("msg");
const ord = document.getElementById("ord");

let alert = undefined;
let res = undefined;

function start(){
   alert = setInterval(()=>{
       msg.innerText = "Your Order is being prepared...";
    }, 2000);

    res = setTimeout(()=>{
        ord.innerText = "Your order is ready! Please collect it.";
        msg.innerText = "";
    },6000);
}


function stop(){
    clearInterval(alert);
    msg.innerText = "";
}