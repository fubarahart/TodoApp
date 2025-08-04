import React from 'react'

const ListCard = (props) => {
  return (
    <div>
        <h3 id="list" style={{textAlign: "Left"}}>{props.List}</h3>
        <hr className="line"/>
    </div>
  )
}

export default ListCard