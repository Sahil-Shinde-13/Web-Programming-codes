import { useEffect, useState } from 'react'

import axios from 'axios';

function App() {

  const [emps, setEmps] = useState([]);
  const [emp, setEmp] = useState({No: 0, Name: ""});

  useEffect(()=>{
    function fetchEmp(){
      axios.get("http://localhost:5173/employee.json")
      .then((data) => setEmps(data.data))
      .catch((err) => console.log(err));
    }

    fetchEmp();
  },[]);
console.log(emps);

const handleAdd = () =>{
  
  var arr = emps.filter((e) => emp.No == e.No);

  if(arr.length >= 1){
    var newArr = emps.map((data) => {
      if(data.No == emp.No){
        data.Name = emp.Name;
      }
      return data;
    });
    setEmps(newArr);
  }else{
    setEmps([...emps, emp]);
    setEmp({No: 0, Name: ""});
  }
  
}

const handleDelete = (id) =>{
  var arr = emps.filter((data) => data.No != id);
  setEmps(arr);
}

const handleSelect = (e) =>{
  setEmp({No: e.No, Name: e.Name});
}

 

  return (
    <>
      <h1>Employee Information</h1>
      <span>No: </span>
      <input type="text" placeholder='Employee No' name='No' value={emp.No} onChange={(e)=> setEmp({...emp, No: e.target.value})}/>
      <span>Name: </span>
      <input type="text" placeholder='Employee Name' name='Name' value={emp.Name} onChange={(e) => setEmp({...emp, Name: e.target.value})}/>
      <button onClick={handleAdd}>Add</button>

      <div>
        {
          emps.map((e) =>{
           return <div key={e.No} style={{backgroundColor: "aqua"}}>
              <h2>{e.No}</h2>
              <h2>{e.Name}</h2>
              <button onClick={()=>handleDelete(e.No)}>Remove</button>
              <button onClick={()=>handleSelect(e)}>Select</button>
            </div>
          })
        }
      </div>
    </>
  )
}

export default App
