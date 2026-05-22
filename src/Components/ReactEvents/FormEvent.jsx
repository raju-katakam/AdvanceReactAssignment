import React, { useState } from 'react'

function FormEvent() {
const  [text, setText] = useState(""); 

  return (
    <div>
    <h2>React Input Form</h2>
      <form>
        <input
          type="text"
          placeholder="Type something..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </form>

      <p>You typed: {text}</p>
    </div>
  )
}

export default FormEvent
