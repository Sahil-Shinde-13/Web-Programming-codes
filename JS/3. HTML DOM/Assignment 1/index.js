const refToDiv = document.getElementById("main");
const refToBtn = document.getElementById("btn");

let flag = true;
let nextNotice = () =>{
    

    if(flag){
        refToDiv.innerText = "Tomorrow is a Holiday!";
        refToDiv.style.backgroundColor = "green";
        flag=false;
    }
    else{
        refToDiv.innerText = "Welcome to our college";
        refToDiv.style.backgroundColor = "aqua";
        flag = true;
    }

}
