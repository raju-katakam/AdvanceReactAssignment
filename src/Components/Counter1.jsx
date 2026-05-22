import React from "react";
import { useSelector, useDispatch } from "react-redux";

function Counter1() {
  // useSelector -> Read data from store
  const count = useSelector((state) => state.count);

  // useDispatch -> Dispatch actions
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Redux Counter App</h1>

      <h2>Count: {count}</h2>

      <button onClick={() => dispatch({ type: "INCREMENT" })}>
        Increment
      </button>

      <button
        onClick={() => dispatch({ type: "DECREMENT" })}
        style={{ marginLeft: "10px" }}
      >
        Decrement
      </button>
    </div>
  );
}

export default Counter1;