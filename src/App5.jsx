//Video 066
import React, { useState} from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')

  const incrementCount = () => {
    setCount(count + 1)
    console.log(`Count is: ${count}`)
  }

  const decrementCount = () => {
    setCount(count - 1)
    console.log(`Count is: ${count}`)
  }

  console.log(`Count is: ${count}`)

  const submitForm = (e) => {
    e.preventDefault()
    console.log(`Name is: ${name}`)
  }
 
  return (
    <>
    <button onClick={incrementCount}>Increase</button>
    <h3>{count}</h3>
    <button onClick={decrementCount}>Decrease</button>
    <hr />
    <h3>Hello {name}</h3>

    <form onSubmit={submitForm}>
      <input type="text" onChange={(e) => setName(e.target.value)}/>
      <button type= 'submit'>Submit</button>
    </form>


    </>
  )
}

export default App
