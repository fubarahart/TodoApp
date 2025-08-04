import React from 'react'

const StudentCard = () => {
    const students = [
        {
            id: 1,
            name: 'James',
            age: 20
        },
        {
            id: 2,
            name: 'John',
            age: 21
        },
        {
            id: 3,
            name: 'Jane',
            age: 22
        },
        {
            id: 4,
            name: 'Jill',
            age: 23
        }

    ]
  return (
    <div>
        <h3>Student Data</h3>
        <hr />
        <ul>
            {students.map((student, index) => {
                return <li key={index}>{student.name} - {student.age}</li>
            })}
            
        </ul>
    </div>
  )
}

export default StudentCard