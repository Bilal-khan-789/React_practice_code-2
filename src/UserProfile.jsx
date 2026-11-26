import React, { useState } from 'react'

function UserProfile() {

    const [name, setName] = useState("Guest")
    const [age, setAge] = useState(18)
  
  return (
    <div>
      <h2>Name:{name}</h2>
      <h3>Age:{age}</h3>
      <button onClick={() => setName("Bilal khan")}>change name</button>
      <button onClick={() => setAge(25)}>Change Age</button>
    </div>
  )
}

export default UserProfile