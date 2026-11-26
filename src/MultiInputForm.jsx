import {useState} from "react";

function MultiInputForm() {
    const [formData, setFormData] = useState({
        name:"",
        email:"",
        age:""
    })

    let handleSubmit = (e) => {
        e.preventDefault()
        console.log(formData)
    }

    let handleChange = (e) => {
        const {name, value} = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value 
        }))
    }

    



  return (
    <div>
        <form onSubmit={handleSubmit}>
            <h2>Multiple form Input</h2>

            <input type="text" placeholder="Name" name="name" value={formData.name} onChange={handleChange} />
            <br></br>
            <input type="email" placeholder="Email" name="email" value={formData.email} onChange={handleChange} />
            <br></br>
            <input type="number" placeholder="Age" name="age" value={formData.age} onChange={handleChange} />
            <br></br>
            <button type="submit">Submit</button>
        </form>
    </div>
     
  )
}

export default MultiInputForm