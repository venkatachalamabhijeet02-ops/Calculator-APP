import { useState } from "react";
import "./App.css";

const API_URL = "http://localhost:8000";

const BUTTONS = [
  "7", "8", "9", "/",
  "4", "5", "6", "*",
  "1", "2", "3", "-",
  "0", ".", "C", "+",
];

const OPERATORS = ["+", "-", "*", "/"];

export default function App() {
  const [display, setDisplay] = useState("0");
  const [firstNumber, setFirstNumber] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForSecond, setWaitingForSecond] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleNumber(digit) {
    setError("");
    if (waitingForSecond) {
      setDisplay(digit === "." ? "0." : digit);
      setWaitingForSecond(false);
      return;
    }
    if (digit === "." && display.includes(".")) return;
    setDisplay(display === "0" && digit !== "." ? digit : display + digit);
  }

  function handleClear() {
    setDisplay("0");
    setFirstNumber(null);
    setOperation(null);
    setWaitingForSecond(false);
    setError("");
  }

  function handleOperator(op) {
    setError("");
    const current = parseFloat(display);
    if (firstNumber !== null && operation && !waitingForSecond) {
      runCalculation(firstNumber, current, operation, op);
      return;
    }
    setFirstNumber(current);
    setOperation(op);
    setWaitingForSecond(true);
  }

  async function runCalculation(a, b, op, nextOp = null) {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}/calculate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ a, b, operation: op }),
      });
      const data = await response.json();
      if (!response.ok) {
        const msg =
          typeof data.detail === "string"
            ? data.detail
            : "Something went wrong";
        throw new Error(msg);
      }
      const result = String(data.result);
      setDisplay(result);
      setFirstNumber(nextOp ? data.result : null);
      setOperation(nextOp);
      setWaitingForSecond(!!nextOp);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot reach server. Is the backend running?"
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  function handleEquals() {
    if (firstNumber === null || !operation) return;
    const second = parseFloat(display);
    runCalculation(firstNumber, second, operation);
  }

  function handleButton(label) {
    if (label === "C") {
      handleClear();
    } else if (OPERATORS.includes(label)) {
      handleOperator(label);
    } else {
      handleNumber(label);
    }
  }

  return (
    <div className="app">
      <header>
        <h1>Personal Calculator</h1>
        <p className="subtitle">React + FastAPI</p>
      </header>

      <div className="calculator">
        <div className={`display ${error ? "display-error" : ""}`}>
          {loading ? "..." : error || display}
        </div>

        <div className="buttons">
          {BUTTONS.map((label) => (
            <button
              key={label}
              type="button"
              className={
                OPERATORS.includes(label)
                  ? "btn operator"
                  : label === "C"
                    ? "btn clear"
                    : "btn"
              }
              onClick={() => handleButton(label)}
              disabled={loading}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            className="btn equals"
            onClick={handleEquals}
            disabled={loading}
          >
            =
          </button>
        </div>
      </div>

      <p className="hint">Start the backend: uvicorn main:app --reload</p>
    </div>
  );
}
