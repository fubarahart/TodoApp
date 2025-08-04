//Video 068
import React, { useState, useEffect, use } from 'react'
import ContactCard from './components/ContactCard'
import ContactForm from './components/ContactForm'

function App() {
  const [contact, setContact] = useState('');
  const [count, setCount] = useState(0);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    document.title = `Count: ${count}`
    console.log('You got to this Page!!!')
  })

  useEffect (() => {
    const interval = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(interval)
  }, [time])


  const handleContactInfo = (data) => {
    setContact(data)
    console.log('Contact Submitted')
  }
  
  

  

  return (
    <>
    <div style={styles.container}>

      <ContactForm handleContactInfo={handleContactInfo} />
      
      
      {contact.map &&(
        <ContactCard contact={contact} />
      )}

      <hr /><br />

      <button onClick={() => setCount(count + 1)} style={styles.button}>Click Here</button>

      <br />
      <hr />
      <h4>Time: {time.toLocaleTimeString()}</h4>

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
