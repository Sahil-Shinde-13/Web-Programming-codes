import { useContext } from 'react'
import './App.css'
import { CountContext } from './countContext';



function App() {

  const {count,counter} = useContext(CountContext); 

  return (
    <>
      <h1>count:{count}</h1>
      <button onClick={counter}>Add</button>
    </>
  )
}

export default App
