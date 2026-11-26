import { useState } from "react";

function State() {

    let [count, setCount] = useState(0)  
    // count = "it is a variable name", setCount = "it is a state setter fuction"

    function Increase () {
      setCount(count + 1)
    }

    function decrease () {
      setCount(count - 1)
    }


  return (
    <div>
        <h1>STATE IN REACT JS</h1>
        <br></br>
        <h2>Count:{count}</h2>
        <button onClick = {Increase}>Increase Count</button>
        <button onClick = {decrease}>Decrease Count</button>
    </div>
  )
}

export default State