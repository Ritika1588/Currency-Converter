import React from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  currencyOptions = [],
  selectCurrency = "usd",
  onCurrencyChange,
  amountDisable = false,
}) {
  return (
    <div className="bg-white bg-opacity-50 p-4 rounded-lg shadow-md border">
      <label className="text-gray-700 font-semibold mb-2 block">{label}</label>
      <div className="flex items-center justify-between">
        {/* Input box (without + -) */}
        <input
          type="number"
          value={amount}
          onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
          disabled={amountDisable}
          className="w-1/2 p-2 border border-gray-300 rounded-md text-gray-800 text-center outline-none disabled:opacity-70"
        />

        {/* Currency dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Currency Type</label>
          <select
            value={selectCurrency}
            onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
            className="p-2 border border-gray-300 rounded-md bg-white text-gray-800 outline-none"
          >
            {currencyOptions.map((currency) => (
              <option key={currency} value={currency}>
                {currency.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default InputBox;
