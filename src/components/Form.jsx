import React, {useState} from 'react'

const Form = () => {
  const [name, setName] = useState(null)
  const [email, setEmail] = useState(null)
  const [course, setCourse] = useState(null)

  const student = {
    name: name,
    email: email,
    course: course
  }

  

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(student)
    console.log('Form Submitted')

  }




  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input type="text" name = "name" onChange={(e) => setName(e.target.value)} />
        </label><br />
        <label>
          Email:
          <input type="email" name = "email" onChange={(e) => setEmail(e.target.value)} />
        </label><br />
        <label>
          Course:
          <input type="text" name = "course" onChange={(e) => setCourse(e.target.value)} />
        </label><br /><br />
        <button type='submit'>Submit Data</button>
      </form>
    </div>
  )
}

export default Form