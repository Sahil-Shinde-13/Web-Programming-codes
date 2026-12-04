const inp = document.getElementById("inp");
const list = document.getElementById("list");

function add(){
console.log(inp.value);
    if(inp.value == ""){
        alert("Input is required");
        return;
    }
   
    
    const li = document.createElement("li");
    li.innerText = inp.value;

    list.appendChild(li);
    inp.value = "";
    
}


 
