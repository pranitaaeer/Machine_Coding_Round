
import { useState } from "react";
import "./App.css";

const App = () => {
  const [input, setInput] = useState("");
  const [previousInput, setPreviousInput] = useState("");
  const [operator, setOperator] = useState(null);
  const [resetInput, setResetInput] = useState(false);
  const [expression, setExpression] = useState("");

  const handleClick = (value) => {
    // Clear calculator
    if (value === "C") {
      setInput("");
      setPreviousInput("");
      setOperator(null);
      setResetInput(false);
      setExpression("");
      return;
    }

    // Delete last digit
    if (value === "X") {
      setInput((prev) => prev.slice(0, -1));
      return;
    }

    // Calculate result
    if (value === "=") {
      if (!operator || previousInput === "") return;

      const first = Number(previousInput);
      const second = Number(input);

      let result;

      switch (operator) {
        case "+":
          result = first + second;
          break;

        case "-":
          result = first - second;
          break;

        case "*":
          result = first * second;
          break;

        case "÷":
          result = second === 0 ? "Error" : first / second;
          break;

        default:
          return;
      }

      setExpression(`${previousInput} ${operator} ${input}`);

      setInput(
        result === "Error"
          ? result
          : String(Number(result.toFixed(10)))
      );

      setPreviousInput("");
      setOperator(null);
      setResetInput(true);
      return;
    }

    // Operators
    if (["+", "-", "*", "÷"].includes(value)) {
      if (input === "" || input === "Error") return;

      setPreviousInput(input);
      setOperator(value);
      setResetInput(true);
      setExpression("");
      return;
    }

    // Percentage
    if (value === "%") {
      if (input === "" || input === "Error") return;

      setExpression(`${input} %`);
      setInput(String(Number(input) / 100));
      setResetInput(true);
      return;
    }

    // Decimal point
    if (value === ".") {
      if (resetInput || input === "" || input === "Error") {
        setInput("0.");
        setResetInput(false);
        setExpression("");
        return;
      }

      if (!input.includes(".")) {
        setInput((prev) => prev + ".");
      }

      return;
    }

    // Number buttons
    if (resetInput || input === "Error") {
      setInput(String(value));
      setResetInput(false);
      setExpression("");
    } else {
      setInput((prev) => prev + String(value));
    }
  };

  const buttons = [
    { label: "C", type: "utility" },
    { label: "X", type: "utility" },
    { label: "%", type: "utility" },
    { label: "÷", type: "operator" },

    { label: "7", type: "number" },
    { label: "8", type: "number" },
    { label: "9", type: "number" },
    { label: "*", type: "operator" },

    { label: "4", type: "number" },
    { label: "5", type: "number" },
    { label: "6", type: "number" },
    { label: "-", type: "operator" },

    { label: "1", type: "number" },
    { label: "2", type: "number" },
    { label: "3", type: "number" },
    { label: "+", type: "operator" },

    { label: "0", type: "number zero" },
    { label: ".", type: "number" },
    { label: "=", type: "equal" },
  ];

  return (
    <div className="box">
      <div className="main">

        <div className="header">
          <span className="brand">CALCULATOR</span>
          <span className="status">● READY</span>
        </div>

        <div className="upper">
          <div className="expression">
            {operator
              ? `${previousInput} ${operator} ${resetInput ? "" : input}`
              : expression
                ? `${expression} =`
                : "\u00A0"}
          </div>

          <div className="ans">
            {input || "0"}
          </div>
        </div>

        <div className="buttons">
          {buttons.map((btn) => (
            <button
              key={btn.label}
              className={`calc-button ${btn.type}`}
              onClick={() => handleClick(btn.label)}
            >
              {btn.label === "*" ? "×" : btn.label}
            </button>
          ))}
        </div>

        <div className="footer">
          Designed with React
        </div>

      </div>
    </div>
  );
};

export default App;
