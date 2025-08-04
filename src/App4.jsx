//Video 066
import React, { useState} from 'react'

function App() {
  const [count, setCount] = useState(0)

  const incrementCount = () => {
    setCount(count + 1)
    console.log(`Count is: ${count}`)
  }

  const decrementCount = () => {
    setCount(count - 1)
    console.log(`Count is: ${count}`)
  }

  console.log(`Count is: ${count}`)
 
  return (
    <>
    <button onClick={incrementCount}>Increase</button>
    <h3>{count}</h3>
    <button onClick={decrementCount}>Decrease</button>
    
    </>
  )
}

export default App
