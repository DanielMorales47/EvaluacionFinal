import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const incrementar = () => {
    if (count < 25) {
      setCount(count + 1);
    }
  };

  const decrementar = () => {
    if (count > -25) {
      setCount(count - 1);
    }
  };

  return (
    <div className="container">
      <h1>Contador React</h1>

      <h2 className="count">{count}</h2>

      <div className="buttons">
        <button onClick={decrementar} disabled={count === -25}>
          - Disminuir
        </button>

        <button onClick={incrementar} disabled={count === 25}>
          + Incrementar
        </button>
      </div>

      <footer>
        <p>
          Creado por: <strong>Daniel Morales</strong>
        </p>
        <p>
          ID: <strong>000160392</strong>
        </p>
      </footer>
    </div>
  );
}

export default App;
