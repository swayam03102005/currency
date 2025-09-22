function InputField({ amount, setAmount, fromCurrency, setFromCurrency, toCurrency, setToCurrency }) {
  return (
    <div className="input-field">
      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
        <option value="INR">Rupee (INR)</option>
        <option value="USD">Dollar (USD)</option>
      </select>
      <span> → </span>
      <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
        <option value="USD">Dollar (USD)</option>
        <option value="INR">Rupee (INR)</option>
      </select>
    </div>
  );
}

export default InputField;
