import React from 'react'

const TodoCard = () => {
    const todos = [
        'Learn React',
        'Learn React Native',
        "Learn Python",

    ]
  return (
    <div>
        <h3>Todo List</h3>
        <hr />

        <ul>
            {todos.map((todo, index) => {
                return <li key={index}>{todo}</li>
            })}
        </ul>
    </div>
  )
}

export default TodoCard