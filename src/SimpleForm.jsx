// ** FORM HANDLING IN REACT **//

import React, { useState } from 'react'

function SimpleForm() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")

    let handleSubmit = (e) => {
        e.preventDefault()
        console.log("Name: ", name)
        console.log("Email ", email)
    }

    
    
  return (
    <div>
        <h2>Name:{name}</h2>
        <h3>Email:{email}</h3>
        
        <form onSubmit={handleSubmit}>
            <h2>React Form Example</h2>

            <lable>Name:</lable>
            <input 
            type='text'
            value={name}

            onChange={(e) => setName(e.target.value) }
            />
            <br></br>

            <lable>Email:</lable>
            <input type='email' value={email} onChange={(e) => setEmail(e.target.value)}/>
            <br></br>

            <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default SimpleForm