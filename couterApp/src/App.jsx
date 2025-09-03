import { useState, useEffect, use } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    alert("Welcome to the Counter App!")
  }, []);
  
  useEffect(() => {
    alert(`Count has changed to: ${count}`)
  }, [count])

  return (
    <>
    <div className="box w-full flex flex-col justify-center items-center p-4">
      <div className="couter-box">Count is: {count}</div>
      <button 
      className="btn border-amber-200 border-2 rounded-md p-1 bg-amber-100 hover:bg-amber-200 mt-2"
      onClick={() => setCount(count + 1)}
      >Click Me</button>
    </div>
    </>
  )
}

export default App
