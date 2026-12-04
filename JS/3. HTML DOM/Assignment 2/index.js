const imgDiv = document.getElementById("img-div");
const btn = document.getElementById("btn");

let leftCounter = 50;
let downCounter = 15;

function start(){
    if(leftCounter > 1000){
        btn.disabled = true;
       let userQue = confirm("Do you have license");

       if(!userQue){
        imgDiv.style.transform = "rotate(45deg)";
            let timer = setInterval(()=>{
                
                downCounter += 15;
                imgDiv.style.marginTop = downCounter + "px";
                if(downCounter > window.innerHeight){
                    clearInterval(timer);
                }
            },50);
       }
    }

    imgDiv.style.marginLeft = leftCounter + "px";
    leftCounter += 50;
}