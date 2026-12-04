const inp1 = document.getElementById("inp1");
const inp2 = document.getElementById("inp2");
const msg = document.getElementById("msg");

function goTo(){

    if(inp1.value == "" || inp2.value == ""){
        alert("Enter a value");
    }
    else{
        localStorage.setItem("Name",inp1.value);
    localStorage.setItem("Address",inp2.value);

    window.location = "http://127.0.0.1:5500/Assignment3/Details.html";
    }
    
}


function showDetails(){
    msg.innerText = "Welcome " + localStorage.getItem("Name") + " from " + localStorage.getItem("Address");
}