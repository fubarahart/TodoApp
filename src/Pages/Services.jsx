//Video 069
import React, {useState, useEffect} from 'react'

const API_URL = 'https://jsonplaceholder.typicode.com/todos'

const Services = () => {
    const [todos, setTodos] = useState([])

    useEffect (() => {
        const getTodos = async () => {
            const response = await fetch(API_URL, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            const data = await response.json()
            setTodos(data)
        }
        getTodos()
    }, [])


  return (
    <div>
        <h1>Services</h1>

        <ul>
            {todos.map((todo) => (
                <li key={todo.id}>
                    {todo.title}
                </li>
            ))}
        </ul>
    </div>
  )
}

export default Services