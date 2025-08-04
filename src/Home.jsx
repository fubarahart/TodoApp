//Video 069
import React, {useEffect, useState} from 'react'
import People from './Data/People.jsx'

const Home = () => {

  const [People2, setPeople2] =useState([])
  useEffect(() => {
    setPeople2(People)
  }, [])

  console.log(People2)


  return (
    <>
    <h3>Employees List</h3>
    <a href="">New Employee</a>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Gender</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {People2.map((person, index) => (
            <tr key={index}>
              <td>{person.id}</td>
              <td>{person.name}</td>
              <td>{person.gender}</td>
              <td>{person.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    
    
    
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

export default Home
