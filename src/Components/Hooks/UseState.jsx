import React, { useState } from 'react'

function UseState() {
    const [count, setCount] = useState(0);
    // Increment function
    const increment = () => {
        setCount(count + 1);
    };

  // Decrement function
  const decrement = () => {
    // Prevent negative values
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <div>
      <h2>Counter App</h2>

      <h3>Count: {count}</h3>

      <button onClick={increment}>Increment</button>

      <button onClick={decrement} style={{ marginLeft: "10px" }}>
        Decrement
      </button>
    </div>
  );
}
export default UseState
