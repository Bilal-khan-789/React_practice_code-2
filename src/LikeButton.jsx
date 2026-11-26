import React, { useState } from 'react'

function LikeButton() {

    const [liked, setLiked] = useState(false)
    
  return (
    <div>
        <button onClick={() => setLiked(!liked)}>
            {liked ? " ❤️Liked":" 🤍Like"}
        </button>
        {liked ? <p> 😊Like Button is Clicked</p> : <p>Please Click the Like button</p>}
      
    </div>
  )
}

export default LikeButton