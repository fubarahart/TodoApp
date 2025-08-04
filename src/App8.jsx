//Video 068
import React, { useState } from 'react'

function App() {
  const [contact, setContact] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const contact = {
      name: name,
      email: email,
      phone: phone
    }
    console.log(contact)
    console.log('Contact Submitted')
    setContact(contact)
  }

  return (
    <>
    <div style={styles.container}>
      <div>
        <h1>Contact Form</h1>
      <p>Enter your contact information below:</p>
      <br />
      <form onSubmit={handleSubmit} style={styles.form}>
        <label>Name:</label>
        <input type="text" name="name" onChange={(e) => setName(e.target.value)} />

        <label>Email:</label>
        <input type="email" name="email" onChange={(e) => setEmail(e.target.value)} />

        <label>Phone:</label>
        <input type="text" name="phone" onChange={(e) => setPhone(e.target.value)} />
      <br />
      <button type='submit' style={styles.button}>Submit Contact</button>
    </form>

      </div>
      
      <br /><br /><br /><br /> <br />
      
      {contact &&(
        <div>
        <h3>Contact Info</h3>
        <p>Contact Name: {contact.name}</p>
        <p>Contact Email: {contact.email}</p>
        <p>Contact Phone: {contact.phone}</p>
      </div>
      )}
      
    </div>
    
    
    
    </>
  )
}

const styles = {
  container: {
    maxWidth: '400px',
    margin: 'auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginBottom: '20px',
  },

  button: {
    padding: '10px 15px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
};

export default App
