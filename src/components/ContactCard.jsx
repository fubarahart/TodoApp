import React from 'react'

const ContactCard = ({ contact }) => {
  return (
    <div>
        <h3>Contact Info</h3>
        <p>Contact Name: {contact.name}</p>
        <p>Contact Email: {contact.email}</p>
        <p>Contact Phone: {contact.phone}</p>
      </div>
  )
}

export default ContactCard