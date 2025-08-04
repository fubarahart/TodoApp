import React from 'react'

const TodoForm = () => {
  return (
    <div style= {{display: "flex", justifyContent: "center"}}>
        <form>
            <input type="text" className="newtask" placeholder="Add a nes task"></input>
        </form>
        <button className="addbutton">Add</button>
    </div>
  )
}

export default TodoForm