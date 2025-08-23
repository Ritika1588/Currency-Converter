import React, { useState } from 'react';
import InputBox from './components/InputBOX';
import usecurrencyinfo from './hooks/usecurrencyinfo';

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = usecurrencyinfo(from);
  const currencyOptions = Object.keys(currencyInfo);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setAmount(convertedAmount);
    setConvertedAmount(amount);
  };

  const convert = () => {
    if (currencyInfo[to]) {
      setConvertedAmount((amount * currencyInfo[to]).toFixed(2));
    }
  };

  return (
    <div
      className="w-full h-screen flex items-center justify-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: "url('https://images.pexels.com/photos/259191/pexels-photo-259191.jpeg')",
      }}
    >
      <div className="w-full max-w-md mx-auto p-6 bg-white/30 backdrop-blur-md rounded-2xl shadow-lg">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            convert();
          }}
          className="flex flex-col gap-4"
        >
          {/* From Input */}
          <InputBox
            label="From"
            amount={amount}
            onAmountChange={setAmount}
            onCurrencyChange={setFrom}
            currencyOptions={currencyOptions}
            selectCurrency={from}
            amountDisable={false}
          />

          {/* Swap Button */}
          <div className="relative w-full flex items-center justify-center">
            <div className="border-t w-full border-gray-300 absolute" />
            <button
              type="button"
              className="z-10 bg-blue-600 text-white rounded-full px-4 py-2 font-semibold shadow-md"
              onClick={swap}
            >
              Swap
            </button>
          </div>

          {/* To Input (read-only amount, but dropdown works) */}
          <InputBox
            label="To"
            amount={convertedAmount}
            onCurrencyChange={setTo}
            currencyOptions={currencyOptions}
            selectCurrency={to}
            amountDisable={true}
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-bold transition"
          >
            Convert {from.toUpperCase()} to {to.toUpperCase()}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
