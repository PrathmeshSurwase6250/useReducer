import React from "react";
import { useReducer } from "react";
const UseReducer = () => {
  const reducer = (state, action) => {
    if (action.type === "INCREMENT") {
      return state + 1;
    } else if (action.type === "DECREMENT") {
      return state - 1;
    } else {
      return state;
    }
  };
  const [count, dispatch] = useReducer(reducer, 0);
  return (
    <div>
      <h1>Use Reducer</h1>
      <h2>{count}</h2>
      <button onClick={() => dispatch({ type: "INCREMENT" })}>Increment</button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>Decrement</button>
    </div>
  );
};

export default UseReducer;
