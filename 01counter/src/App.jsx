import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

   let [counter , setCounter]= useState(0)

   //let counter = 15
  const addValue= ()=>{
    counter = counter+1
    setCounter(counter)
    }
    const removevalue =()=>{
      // setCounter(counter-1)
      if (counter>0) {
        setCounter(counter-1);
        
      }
      else{
        alert("counter cannot go below 0")
      }
     
    }

  return (
    <>
   <h1>Counter by React</h1>
   <h2>counter value:{counter}</h2>
   <br />

   <button onClick={addValue} >Add value</button> <br/>
   <button onClick={removevalue}>Remove value </button>

   
   
   </>
  )
}

export default App
