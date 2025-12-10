import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [calcValue, setCalcValue] = useState("0");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Имя: ${formData.name}\nEmail: ${formData.email}\nСчётчик: ${count}`);
  };

  const press = (val) => {
    if (val === "C") {
      setCalcValue("0");
      return;
    }
    if (val === "=") {
      try {
        const result = eval(calcValue);
        setCalcValue(String(result));
      } catch {
        setCalcValue("Ошибка");
      }
      return;
    }
    if (calcValue === "0" && "0123456789".includes(val)) {
      setCalcValue(val);
      return;
    }
    setCalcValue(calcValue + val);
  };

  return (
    <div className="page">

      {/* Форма */}
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Введите имя"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Введите email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <button className="submit">Отправить</button>
      </form>

      {/* Счётчик */}
      <div className="counter">
        <button onClick={() => setCount(count - 1)}>-</button>
        <span>{count}</span>
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>

      {/* Калькулятор */}
      <div className="calc">
        <div className="display">{calcValue}</div>
        <div className="buttons">

          <button onClick={() => press("C")} className="gray">C</button>
          <button onClick={() => press("%")} className="gray">%</button>
          <button onClick={() => press("/") } className="orange">÷</button>
          <button onClick={() => press("*") } className="orange">×</button>

          <button onClick={() => press("7")}>7</button>
          <button onClick={() => press("8")}>8</button>
          <button onClick={() => press("9")}>9</button>
          <button onClick={() => press("-") } className="orange">−</button>

          <button onClick={() => press("4")}>4</button>
          <button onClick={() => press("5")}>5</button>
          <button onClick={() => press("6")}>6</button>
          <button onClick={() => press("+") } className="orange">+</button>


          <button onClick={() => press("1")}>1</button>
          <button onClick={() => press("2")}>2</button>
          <button onClick={() => press("3")}>3</button>
          <button onClick={() => press("=")} className="orange">=</button>


          <button onClick={() => press("0")} className="zero">0</button>
          <button onClick={() => press(".")}>.</button>
        </div>
      </div>
    </div>
  );
}

export default App;