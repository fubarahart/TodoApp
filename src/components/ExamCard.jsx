import React from 'react'

const ExamCard = (props) => {
  return (
    <div>
      <h3>Name: {props.student.name}</h3>
      <p>Course: {props.student.course}</p>
    </div>
  )
}

export default ExamCard