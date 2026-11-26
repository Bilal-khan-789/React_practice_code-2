import {useState} from 'react'

function AdvancedForm() {

    const [formData, setFormData] = useState({
        gender:'',
        agree:false,
        country:'India'
    })

    let handleSubmit = (e) => {
        e.preventDefault()
        console.log(formData)
    }

     let handleChange = (e) => {
        const {name, value,type,checked} = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checbox" ? checked : value 
        }))
    }

  return (
    <form onSubmit={handleSubmit}>
        <h2>Form withchecbox, Radio & Select</h2>

        <label>
            <input 
            type='radio'
            name='gender'
            value='Male'
            checked={formData.grnder === "Male"}
            onChange={handleChange}
            />
            Male
        </label>

         <label>
            <input 
            type='radio'
            name='gender'
            value='Female'
            checked={formData.grnder === "Female"}
            onChange={handleChange}
            />
            Female
           
            
        </label>
        <br></br>

        <lable>
            Country:
            <select name='country'  onChange={handleChange} value={formData.country}>
                <option value="India">India</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
            </select>
        </lable>
        <br></br>

        <lable>
            <input type='checkbox' name='agree' onChange={handleChange} checked={formData.agree}/>
            I agree to terms and conditions
        </lable>
        <br></br>

        <button type='submit'>Submit</button>
    </form>
    
  )
}

export default AdvancedForm