import { useState} from "react";


function BasicValidationForm() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [age, setAge] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name || !email || !age) {
            setError("please fill all fields");
        } else {
            setError("")
            console.log("Form Submitted :", {name, email,age})
            alert("Form submitted successfully!!")
        }
    }

  return (
    <form onSubmit={handleSubmit}>
        <h2>Bsaic Form Validation</h2>

        <input
          type="text"
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
          value={name} />
        <br />

        <input 
          type="email" 
          placeholder="Enter your email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} />
        <br />

         <input 
          type="number" 
          placeholder="Enter your age" 
          value={age} 
          onChange={(e) => setAge(e.target.value)} />
        <br />

        {error && <p style={{color : "red"}}>{error}</p>}

        <button type="submit">Submit</button>
    </form>
  );
}

export default BasicValidationForm