import React, { useState } from 'react'

function Student() {

    const [student, setStudent] = useState({
        name:"jhon",
        grade:"A",
        city:"bhopal"
    })

    let changeCity = () => {
        setStudent({...student, city:"Mumbai"})
    }

  return (

    <div>
        <h2>Name: {student.name}</h2>
        <h3>Grade:{student.grade}</h3>
        <h3>City: {student.city}</h3>
        <button onClick={changeCity}>change city</button>
    </div>
  )
}

export default Student