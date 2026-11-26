import React, { useState } from 'react'

function ToggleMsg() {

    const [isVisible, setisVisible] = useState(false)
    
  return (
    <div>
        <button onClick={() => setisVisible(!isVisible)}>
            {isVisible ? "hide":"show"}
        </button>
        {isVisible && <p>This is a secret text</p>}
    </div>
  )
}

export default ToggleMsg