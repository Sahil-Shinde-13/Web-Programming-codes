
import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const[count,setCount] = useState(10);

  useEffect(()=>{
    console.log("useEffect called");
  },[]);

  const add = () =>{
    setCount(count + 1);
  }
  return (
   <>
    <h1>Counter: {count}</h1>
    <button onClick={add}>click</button>
   </>
  )
}

export default App
