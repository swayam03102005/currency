import { useState } from "react";

// Fixed conversion rates
const rates = {
  USD: { INR: 88, USD: 1, EUR: 0.92 },
  INR: { USD: 1 / 88, INR: 1, EUR: 0.0105 },
  EUR: { USD: 1.09, INR: 95, EUR: 1 },
};

function CurrencyConverter() {
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("INR");
  const [toCurrency, setToCurrency] = useState("USD");
  const [result, setResult] = useState(null);

  const convertCurrency = () => {
    if (!amount || isNaN(amount)) {
      setResult("Please enter a valid amount");
      return;
    }

    const converted = amount * rates[fromCurrency][toCurrency];
    setResult(`${amount} ${fromCurrency} = ${converted.toFixed(2)} ${toCurrency}`);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Currency Converter</h2>
      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
        {Object.keys(rates).map((currency) => (
          <option key={currency} value={currency}>
            {currency}
          </option>
        ))}
      </select>
      <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
        {Object.keys(rates).map((currency) => (
          <option key={currency} value={currency}>
            {currency}
          </option>
        ))}
      </select>
      <button onClick={convertCurrency}>Convert</button>

      {result && <h3 style={{ marginTop: "20px" }}>{result}</h3>}
    </div>
  );
}

export default CurrencyConverter;
