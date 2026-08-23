import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => (prev > 0 ? prev - 1 : 0));
  const reset = () => setCount(0);

  return (
    <div className="card">
      <h1>Counter Application</h1>
      <div className="count">{count}</div>
      <div className="message">
        {count === 0 ? "Minimum limit reached" : ""}
      </div>
      <div className="buttons">
        <button className="dec" onClick={decrement} disabled={count === 0}>
          Decrement
        </button>
        <button className="inc" onClick={increment}>
          Increment
        </button>
        <button className="reset" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;