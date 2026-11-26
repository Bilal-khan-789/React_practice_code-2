import {useRef} from 'react'

// useRef(uncontrolled component can not re-rendre your component)
// useState(controlled Component can perform re-render your component)

function UncontroledForm() {
    let nameRef = useRef(); // Refrence variable
    let emailRef = useRef(); // // Refrence variable

    let handleSubmit = (e) => {
        e.preventDefault()
        console.log("Name :", nameRef.current.value) // print the refrence variable value
        console.log("Email :", emailRef.current.value) // print the refrence variable value
    }

  return (
    <form onSubmit={handleSubmit}> 
        <h2>Uncontrolled Form</h2>

        <input type='text' ref={nameRef} placeholder='Name'></input>
        <br></br>
        <input type='email' ref={emailRef} placeholder='Email'></input>
        <br></br>
        <button type='submit'>Submit</button>
    </form>
  )
}

export default UncontroledForm