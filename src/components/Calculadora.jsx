import { useState } from "react";
import "./Calculadora.css";

function Calculadora() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    if (value === "=") {
      try {
        setInput(eval(input).toString()); 
      } catch {
        setInput("Error");
      }
    } else if (value === "C") {
      setInput("");
    } else {
      setInput(input + value);
    }
  };

  const buttons = ["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+","C"];

  return (
    <div className="calc-container">
      <div className="calc-card">
        <h2>Calculadora</h2>
        <input type="text" value={input} readOnly />
        <div className="calc-buttons">
          {buttons.map((btn, i) => (
            <button key={i} onClick={() => handleClick(btn)}>
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Calculadora;
